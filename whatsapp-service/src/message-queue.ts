import { waClient } from "./whatsapp";
import { normalizeWhatsAppNumber } from "./utils/phone";
import { emailAlerter, BookingAlertDetails } from "./email-alerter";

export interface BookingNotificationPayload {
  patientName: string;
  patientPhone: string;
  appointmentDate: string; // YYYY-MM-DD or readable
  slotTime: string;        // "18:30" or "6:30 PM"
  googleMeetLink?: string;
  bookingRef?: string;
  consultationFee?: number | string;
  isFirstFree?: boolean;
  preferredLanguage?: string;
  doctorName?: string;
  kmcRegistration?: string;
}

interface QueuedItem {
  id: string;
  payload: BookingNotificationPayload;
  resolve: (value: { success: boolean; messageId?: string; jid?: string }) => void;
  reject: (reason: any) => void;
}

class MessageQueue {
  private queue: QueuedItem[] = [];
  private isProcessing = false;
  private readonly DELAY_MS = 2500; // 2.5s delay between outbound messages for ban-safety

  public enqueueBookingNotification(payload: BookingNotificationPayload): Promise<{ success: boolean; messageId?: string; jid?: string }> {
    return new Promise((resolve, reject) => {
      const item: QueuedItem = {
        id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        payload,
        resolve,
        reject,
      };

      this.queue.push(item);
      this.processQueue();
    });
  }

  private async processQueue() {
    if (this.isProcessing || this.queue.length === 0) {
      return;
    }

    this.isProcessing = true;
    const item = this.queue.shift()!;

    try {
      const result = await this.sendBookingMessage(item.payload);
      item.resolve(result);
    } catch (err: any) {
      item.reject(err);
    } finally {
      // Pacing delay before processing next item in queue
      setTimeout(() => {
        this.isProcessing = false;
        this.processQueue();
      }, this.DELAY_MS);
    }
  }

  private async sendBookingMessage(payload: BookingNotificationPayload): Promise<{ success: boolean; messageId?: string; jid?: string }> {
    const { patientName, patientPhone, appointmentDate, slotTime, googleMeetLink, bookingRef, consultationFee, isFirstFree } = payload;

    // 1. Phone number validation & normalization
    const normalized = normalizeWhatsAppNumber(patientPhone);
    if (!normalized.isValid || !normalized.jid) {
      const errorMsg = `Invalid phone number format provided: "${patientPhone}"`;
      console.warn(`[MessageQueue] ${errorMsg}`);
      
      await emailAlerter.alertBookingMessageFailed({
        patientName,
        patientPhone,
        appointmentDate,
        slotTime,
        bookingRef,
        consultationFee,
        errorReason: errorMsg,
      });

      throw new Error(errorMsg);
    }

    // 2. Ensure WhatsApp is connected
    if (waClient.status !== "connected") {
      const errorMsg = `WhatsApp service is not currently connected (status: ${waClient.status}).`;
      console.error(`[MessageQueue] ${errorMsg}`);

      await emailAlerter.alertBookingMessageFailed({
        patientName,
        patientPhone: normalized.formattedDisplay,
        appointmentDate,
        slotTime,
        bookingRef,
        consultationFee,
        errorReason: `${errorMsg} Message could not be delivered in real-time.`,
      });

      throw new Error(errorMsg);
    }

    // 3. Verify recipient number exists on WhatsApp
    const waCheck = await waClient.checkOnWhatsApp(normalized.jid);
    if (!waCheck.exists) {
      const errorMsg = `Phone number ${normalized.formattedDisplay} is not registered on WhatsApp.`;
      console.warn(`[MessageQueue] ${errorMsg}`);

      await emailAlerter.alertBookingMessageFailed({
        patientName,
        patientPhone: normalized.formattedDisplay,
        appointmentDate,
        slotTime,
        bookingRef,
        consultationFee,
        errorReason: errorMsg,
      });

      throw new Error(errorMsg);
    }

    const targetJid = waCheck.jid || normalized.jid;

    // 4. Construct clean, professional message
    const doctorName = payload.doctorName || "Dr. Dhondup Tashi";
    const kmcNo = payload.kmcRegistration || "1,05,969";
    const meetUrl = googleMeetLink || "https://meet.google.com";

    // Format human readable date
    let displayDate = appointmentDate;
    try {
      if (appointmentDate.includes("-") && !appointmentDate.includes(",")) {
        displayDate = new Date(`${appointmentDate}T00:00:00`).toLocaleDateString("en-IN", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        });
      }
    } catch {
      // keep original
    }

    const feeText = isFirstFree || consultationFee === 0 || consultationFee === "0"
      ? "FREE (₹0 · Waived)"
      : (typeof consultationFee === "number" ? `₹${consultationFee}` : consultationFee || "Paid");

    const messageText = 
`🩺 *CONSULTATION CONFIRMED*
*${doctorName}*
KMC Registration No.: ${kmcNo}
Website: https://drdhondupconsultation.in
────────────────────────────
Dear *${patientName}*,

Your online medical teleconsultation has been confirmed. Below are your appointment details:

📅 *Date:* ${displayDate}
⏰ *Time:* ${slotTime} IST
💰 *Consultation Fee:* ${feeText}
${bookingRef ? `🔖 *Booking Reference:* ${bookingRef}\n` : ""}
🔗 *Google Meet Consultation Room:*
${meetUrl}

📋 *Preparation Guidelines:*
• Please join the Google Meet link 5 minutes before your scheduled slot.
• Keep any previous medical records, lab reports, or prescriptions ready on your phone/device.
• Ensure you are in a quiet, well-lit room with stable internet connectivity.

Need help or have questions? You can reply directly to this message or email us at appointments@drdhondupconsultation.in.

Wishing you good health!
*Dr. Dhondup Tashi Clinical Care Team*`;

    // 5. Send message via Baileys
    try {
      console.log(`[MessageQueue] Sending booking confirmation to ${targetJid} (${patientName})...`);
      const sentMsg = await waClient.sendTextMessage(targetJid, messageText);
      console.log(`✅ [MessageQueue] Sent WhatsApp booking confirmation to ${targetJid}.`);

      return {
        success: true,
        messageId: sentMsg?.key?.id || undefined,
        jid: targetJid,
      };
    } catch (err: any) {
      console.error(`❌ [MessageQueue] Failed sending message to ${targetJid}:`, err);

      await emailAlerter.alertBookingMessageFailed({
        patientName,
        patientPhone: normalized.formattedDisplay,
        appointmentDate: displayDate,
        slotTime,
        bookingRef,
        consultationFee,
        errorReason: `Baileys send error: ${err?.message || "Unknown error"}`,
      });

      throw err;
    }
  }
}

export const messageQueue = new MessageQueue();

