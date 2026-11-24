import nodemailer from "nodemailer";

export interface BookingAlertDetails {
  patientName: string;
  patientPhone: string;
  appointmentDate: string;
  slotTime: string;
  bookingRef?: string;
  consultationFee?: number | string;
  errorReason: string;
}

class EmailAlerter {
  private transporter: nodemailer.Transporter | null = null;
  private alertEmail: string;
  private lastDisconnectAlertTime = 0;
  private readonly DISCONNECT_COOLDOWN_MS = 30 * 60 * 1000; // 30 minutes

  constructor() {
    this.alertEmail = process.env.ALERT_EMAIL || "sheraptenzin98@gmail.com";
    this.initTransporter();
  }

  private initTransporter() {
    const host = process.env.SMTP_HOST;
    const port = parseInt(process.env.SMTP_PORT || "587", 10);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (host && user && pass) {
      this.transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
      });
      console.log(`[EmailAlerter] SMTP configured: ${host}:${port} (Recipient: ${this.alertEmail})`);
    } else {
      console.warn(
        `[EmailAlerter] SMTP credentials not fully set. Alerts will be logged to console. (Recipient target: ${this.alertEmail})`
      );
    }
  }

  /**
   * Send alert when WhatsApp session disconnects or logs out.
   * Debounced to max 1 alert per 30 minutes.
   */
  async alertSessionDisconnected(reason: string, requiresScan: boolean) {
    const now = Date.now();
    if (now - this.lastDisconnectAlertTime < this.DISCONNECT_COOLDOWN_MS) {
      console.log(
        `[EmailAlerter] Disconnect alert suppressed due to 30-min cooldown (last alert sent ${Math.round(
          (now - this.lastDisconnectAlertTime) / 60000
        )} mins ago).`
      );
      return;
    }

    this.lastDisconnectAlertTime = now;
    const subject = requiresScan
      ? `🚨 ACTION REQUIRED: WhatsApp Session Disconnected (Re-scan Needed)`
      : `⚠️ WARNING: WhatsApp Service Network Interruption`;

    const serverUrl = process.env.PUBLIC_SERVICE_URL || `http://localhost:${process.env.PORT || 3001}`;
    const qrUrl = `${serverUrl}/qr`;

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #c53030; margin-top: 0;">WhatsApp Notification Service Alert</h2>
        <p>Your WhatsApp notification service for <strong>Dr. Dhondup Tashi Consultations</strong> encountered an issue:</p>
        
        <div style="background-color: #fff5f5; border-left: 4px solid #e53e3e; padding: 12px; margin: 16px 0;">
          <strong>Disconnect Reason:</strong> ${reason}<br>
          <strong>Status:</strong> ${requiresScan ? "Logged Out (Needs QR re-scan)" : "Connection lost / Reconnecting"}
        </div>

        ${
          requiresScan
            ? `<p><strong>How to reconnect:</strong></p>
               <ol>
                 <li>Open your terminal to view the QR code, OR</li>
                 <li>Open the protected web QR interface at: <a href="${qrUrl}">${qrUrl}</a></li>
                 <li>Scan the QR code with WhatsApp on phone number <strong>6006157145</strong>.</li>
               </ol>`
            : `<p>The service will attempt to automatically reconnect. If the problem persists, check the server logs.</p>`
        }

        <p style="font-size: 12px; color: #718096; margin-top: 24px; border-top: 1px solid #edf2f7; padding-top: 12px;">
          Timestamp: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST<br>
          Recipient: ${this.alertEmail}
        </p>
      </div>
    `;

    await this.sendMail(subject, html);
  }

  /**
   * Send alert when a booking confirmation message fails to deliver over WhatsApp.
   */
  async alertBookingMessageFailed(details: BookingAlertDetails) {
    const subject = `⚠️ WhatsApp Booking Notification Failed: ${details.patientName} (${details.appointmentDate})`;

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #dd6b20; margin-top: 0;">WhatsApp Delivery Failure</h2>
        <p>An automated WhatsApp booking confirmation message could not be delivered to the patient. Please review and contact the patient manually if necessary.</p>

        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr style="background-color: #f7fafc;">
            <td style="padding: 8px; border: 1px solid #edf2f7; font-weight: bold; width: 140px;">Patient Name</td>
            <td style="padding: 8px; border: 1px solid #edf2f7;">${details.patientName}</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #edf2f7; font-weight: bold;">Phone Number</td>
            <td style="padding: 8px; border: 1px solid #edf2f7;">${details.patientPhone}</td>
          </tr>
          <tr style="background-color: #f7fafc;">
            <td style="padding: 8px; border: 1px solid #edf2f7; font-weight: bold;">Appointment</td>
            <td style="padding: 8px; border: 1px solid #edf2f7;">${details.appointmentDate} at ${details.slotTime} IST</td>
          </tr>
          ${
            details.bookingRef
              ? `<tr>
                  <td style="padding: 8px; border: 1px solid #edf2f7; font-weight: bold;">Booking Ref</td>
                  <td style="padding: 8px; border: 1px solid #edf2f7;">${details.bookingRef}</td>
                </tr>`
              : ""
          }
          <tr style="background-color: #fff5f5;">
            <td style="padding: 8px; border: 1px solid #feb2b2; font-weight: bold; color: #c53030;">Failure Reason</td>
            <td style="padding: 8px; border: 1px solid #feb2b2; color: #c53030;">${details.errorReason}</td>
          </tr>
        </table>

        <p style="font-size: 13px; color: #4a5568;">
          Note: The patient's booking is still confirmed in the database, and their confirmation email was dispatched if email was configured.
        </p>

        <p style="font-size: 12px; color: #718096; margin-top: 24px; border-top: 1px solid #edf2f7; padding-top: 12px;">
          Timestamp: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST<br>
          Recipient: ${this.alertEmail}
        </p>
      </div>
    `;

    await this.sendMail(subject, html);
  }

  private async sendMail(subject: string, html: string) {
    if (!this.transporter) {
      console.warn(`[EmailAlerter LOG] Would send email to: ${this.alertEmail}\nSubject: ${subject}`);
      return;
    }

    try {
      const fromAddress = process.env.EMAIL_FROM || `"WhatsApp Notification Service" <${process.env.SMTP_USER || "no-reply@drdhondupconsultation.in"}>`;
      await this.transporter.sendMail({
        from: fromAddress,
        to: this.alertEmail,
        subject,
        html,
      });
      console.log(`[EmailAlerter] Alert email sent successfully to ${this.alertEmail}: "${subject}"`);
    } catch (err: any) {
      console.error(`[EmailAlerter] Failed to send email alert to ${this.alertEmail}:`, err?.message || err);
    }
  }
}

export const emailAlerter = new EmailAlerter();

