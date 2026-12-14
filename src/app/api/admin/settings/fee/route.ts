import { NextRequest, NextResponse } from "next/server";
import { isAuthenticatedAdmin } from "@/lib/auth";
import {
  MAX_CONSULTATION_FEE_INR,
  MIN_CONSULTATION_FEE_INR,
  formatFeeINR,
  getConsultationFeeINR,
  isFeePinConfigured,
  setConsultationFeeINR,
  validateConsultationFeeINR,
  verifyFeeChangePin,
} from "@/lib/clinic-settings";

export async function GET() {
  const isAuthed = await isAuthenticatedAdmin();
  if (!isAuthed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const consultationFee = await getConsultationFeeINR();

  return NextResponse.json({
    consultationFee,
    consultationFeeDisplay: formatFeeINR(consultationFee),
    minFee: MIN_CONSULTATION_FEE_INR,
    maxFee: MAX_CONSULTATION_FEE_INR,
    pinConfigured: isFeePinConfigured(),
  });
}

export async function POST(request: NextRequest) {
  const isAuthed = await isAuthenticatedAdmin();
  if (!isAuthed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => ({}));
    const { consultationFee, pin } = body as {
      consultationFee?: unknown;
      pin?: unknown;
    };

    const feeValidation = validateConsultationFeeINR(consultationFee);
    if (!feeValidation.valid) {
      return NextResponse.json({ error: feeValidation.error }, { status: 400 });
    }

    const pinCheck = verifyFeeChangePin(pin);
    if (!pinCheck.ok) {
      const status = pinCheck.configured ? 403 : 500;
      return NextResponse.json({ error: pinCheck.error }, { status });
    }

    const updatedFee = await setConsultationFeeINR(feeValidation.fee);

    return NextResponse.json({
      success: true,
      consultationFee: updatedFee,
      consultationFeeDisplay: formatFeeINR(updatedFee),
      message: `Consultation fee updated to ${formatFeeINR(updatedFee)}.`,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update consultation fee.";
    console.error("[Admin Fee Update Error]:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
