import crypto from "crypto";
import { APP_CONFIG } from "@/lib/config";
import { getAdminSupabase } from "@/lib/supabase/admin";

export const MIN_CONSULTATION_FEE_INR = 400;
export const MAX_CONSULTATION_FEE_INR = 1200;
export const SETTINGS_OVERRIDE_DATE = "9999-12-31";

export function formatFeeINR(fee: number): string {
  return `₹${fee.toLocaleString("en-IN")}`;
}

export function validateConsultationFeeINR(
  value: unknown
): { valid: true; fee: number } | { valid: false; error: string } {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num) || !Number.isInteger(num)) {
    return {
      valid: false,
      error: "Consultation fee must be a whole number in INR.",
    };
  }
  if (num < MIN_CONSULTATION_FEE_INR || num > MAX_CONSULTATION_FEE_INR) {
    return {
      valid: false,
      error: `Consultation fee must be between ₹${MIN_CONSULTATION_FEE_INR} and ₹${MAX_CONSULTATION_FEE_INR}.`,
    };
  }
  return { valid: true, fee: num };
}

export function isFeePinConfigured(): boolean {
  const configured = process.env.ADMIN_FEE_PIN?.trim() || "";
  return /^\d{4}$/.test(configured);
}

export function verifyFeeChangePin(pin: unknown): {
  ok: boolean;
  configured: boolean;
  error?: string;
} {
  const configuredPin = process.env.ADMIN_FEE_PIN?.trim() || "";
  if (!/^\d{4}$/.test(configuredPin)) {
    return {
      ok: false,
      configured: false,
      error:
        "ADMIN_FEE_PIN is not configured on the server. Add a 4-digit ADMIN_FEE_PIN environment variable in Vercel.",
    };
  }

  if (typeof pin !== "string" || !/^\d{4}$/.test(pin.trim())) {
    return {
      ok: false,
      configured: true,
      error: "Please enter a valid 4-digit numeric PIN.",
    };
  }

  const providedBuf = Buffer.from(pin.trim(), "utf8");
  const expectedBuf = Buffer.from(configuredPin, "utf8");
  const match =
    providedBuf.length === expectedBuf.length &&
    crypto.timingSafeEqual(providedBuf, expectedBuf);

  return {
    ok: match,
    configured: true,
    error: match ? undefined : "Incorrect 4-digit PIN.",
  };
}

/**
 * Fetches the active consultation fee (INR) from Supabase (`schedule_overrides`
 * sentinel row), falling back to APP_CONFIG.consultationFee if unset or offline.
 */
export async function getConsultationFeeINR(): Promise<number> {
  const fallback = APP_CONFIG.consultationFee;
  try {
    const supabase = getAdminSupabase();
    const { data, error } = await supabase
      .from("schedule_overrides")
      .select("reason")
      .eq("override_date", SETTINGS_OVERRIDE_DATE)
      .maybeSingle();

    if (error || !data?.reason) {
      return fallback;
    }

    const parsed = JSON.parse(data.reason) as { consultationFeeINR?: unknown };
    const check = validateConsultationFeeINR(parsed?.consultationFeeINR);
    return check.valid ? check.fee : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Persists the consultation fee (INR) in Supabase using the `schedule_overrides`
 * settings row so it takes effect immediately without requiring new migrations.
 */
export async function setConsultationFeeINR(
  fee: number,
  updatedBy = "admin"
): Promise<number> {
  const check = validateConsultationFeeINR(fee);
  if (!check.valid) {
    throw new Error(check.error);
  }

  const supabase = getAdminSupabase();
  const payload = JSON.stringify({
    consultationFeeINR: check.fee,
    updatedAt: new Date().toISOString(),
    updatedBy,
  });

  const { error } = await supabase.from("schedule_overrides").upsert(
    {
      override_date: SETTINGS_OVERRIDE_DATE,
      is_available: true,
      reason: payload,
    },
    { onConflict: "override_date" }
  );

  if (error) {
    throw new Error(`Failed to save consultation fee: ${error.message}`);
  }

  return check.fee;
}
