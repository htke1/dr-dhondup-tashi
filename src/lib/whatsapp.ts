/**
 * Client integration library for self-hosted WhatsApp Notification Microservice
 * Designed to be completely non-blocking: failures never impede or crash booking checkout flows.
 */

export interface WhatsAppBookingNotificationData {
  patientName: string;
  patientPhone: string;
  appointmentDate: string; // YYYY-MM-DD or readable string
  slotTime: string;        // "18:30" or "6:30 PM"
  googleMeetLink?: string;
  bookingRef?: string;
  consultationFee?: number | string;
  isFirstFree?: boolean;
  preferredLanguage?: string;
}

/**
 * Triggers an automated WhatsApp confirmation message to the patient.
 * Fully non-blocking with error catching and timeout protection.
 */
export async function sendWhatsAppBookingConfirmation(
  data: WhatsAppBookingNotificationData
): Promise<{ success: boolean; skipped?: boolean; error?: string }> {
  // If no patient phone number was provided, skip silently
  if (!data.patientPhone || !data.patientPhone.trim()) {
    return { success: false, skipped: true, error: "No phone number provided." };
  }

  const serviceUrl =
    process.env.WHATSAPP_SERVICE_URL || "http://localhost:3001";
  const apiKey =
    process.env.WHATSAPP_SERVICE_API_KEY || "drdhondup_wa_internal_sec_2026";

  const endpoint = `${serviceUrl.replace(/\/$/, "")}/send-booking-confirmation`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8-second safety timeout

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        patientName: data.patientName,
        patientPhone: data.patientPhone,
        appointmentDate: data.appointmentDate,
        slotTime: data.slotTime,
        googleMeetLink: data.googleMeetLink,
        bookingRef: data.bookingRef,
        consultationFee: data.consultationFee,
        isFirstFree: data.isFirstFree,
        preferredLanguage: data.preferredLanguage,
        doctorName: "Dr. Dhondup Tashi",
        kmcRegistration: "1,05,969",
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const result = await res.json().catch(() => ({}));

    if (!res.ok) {
      console.warn(
        `[WhatsApp Client] Service responded with status ${res.status}:`,
        result?.error || result?.message || "Unknown error"
      );
      return {
        success: false,
        error: result?.error || `HTTP ${res.status}`,
      };
    }

    console.log(
      `[WhatsApp Client] Booking confirmation dispatched to ${data.patientPhone} for ${data.patientName}.`
    );
    return { success: true };
  } catch (err: any) {
    // Non-blocking warning: Never crash or throw to the caller
    console.warn(
      `[WhatsApp Client] Non-blocking dispatch warning for ${data.patientPhone}:`,
      err?.name === "AbortError" ? "Request timed out" : err?.message || err
    );
    return {
      success: false,
      error: err?.message || "Connection error",
    };
  }
}

