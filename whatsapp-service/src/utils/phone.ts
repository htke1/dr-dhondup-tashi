/**
 * Phone number normalization utility for WhatsApp (Baileys)
 * Normalizes phone numbers to E.164 (without '+') and appends '@s.whatsapp.net'
 */

export interface NormalizedPhone {
  cleanNumber: string; // e.g. "916006157145"
  jid: string;         // e.g. "916006157145@s.whatsapp.net"
  isValid: boolean;
  formattedDisplay: string; // e.g. "+91 60061 57145"
}

export function normalizeWhatsAppNumber(rawPhone: string, defaultCountryCode = "91"): NormalizedPhone {
  if (!rawPhone || typeof rawPhone !== "string") {
    return { cleanNumber: "", jid: "", isValid: false, formattedDisplay: "" };
  }

  // Strip all non-digit characters except leading plus
  let cleaned = rawPhone.trim().replace(/[^\d+]/g, "");

  // Remove leading plus
  if (cleaned.startsWith("+")) {
    cleaned = cleaned.slice(1);
  }

  // Handle leading zeros (e.g., Indian local STD prefix "06006157145" -> "6006157145")
  if (cleaned.startsWith("0") && cleaned.length === 11) {
    cleaned = cleaned.slice(1);
  }

  // If 10 digits, assume default country code (India 91)
  if (cleaned.length === 10) {
    cleaned = `${defaultCountryCode}${cleaned}`;
  }

  // Basic sanity check: International numbers generally range between 10 and 15 digits
  const isValid = cleaned.length >= 10 && cleaned.length <= 15;
  const jid = isValid ? `${cleaned}@s.whatsapp.net` : "";

  // Human readable format
  let formattedDisplay = `+${cleaned}`;
  if (cleaned.startsWith("91") && cleaned.length === 12) {
    formattedDisplay = `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  }

  return {
    cleanNumber: cleaned,
    jid,
    isValid,
    formattedDisplay,
  };
}

