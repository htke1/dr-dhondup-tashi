import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { waClient } from "./whatsapp";
import { messageQueue, BookingNotificationPayload } from "./message-queue";
import { normalizeWhatsAppNumber } from "./utils/phone";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const API_KEY = process.env.WHATSAPP_SERVICE_API_KEY || "drdhondup_wa_internal_sec_2026";

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/**
 * Authentication Middleware: Protects endpoints via 'x-api-key' header
 * Also accepts '?key=...' query parameter for easy browser QR code access.
 */
function requireApiKey(req: Request, res: Response, next: NextFunction) {
  const headerKey = req.headers["x-api-key"] as string | undefined;
  const queryKey = req.query.key as string | undefined;
  const providedKey = headerKey || queryKey;

  if (!providedKey || providedKey !== API_KEY) {
    return res.status(401).json({
      error: "Unauthorized",
      message: "Valid 'x-api-key' header or '?key=' parameter is required.",
    });
  }

  next();
}

/**
 * Pairing Code Endpoint: Link by phone number without scanning QR
 */
app.get("/pairing-code", requireApiKey, async (req: Request, res: Response) => {
  const phone = (req.query.phone as string) || "6006157145";
  try {
    const code = await waClient.requestPairingCode(phone);
    res.json({
      success: true,
      phone,
      pairingCode: code,
      instructions: "In WhatsApp > Linked Devices > Link with phone number instead > enter this code.",
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err?.message || "Failed to generate pairing code." });
  }
});

/**
 * Public Health Check
 */
app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
    service: "whatsapp-notification-service",
    whatsappStatus: waClient.status,
    timestamp: new Date().toISOString(),
  });
});

/**
 * Protected Status Endpoint
 */
app.get("/status", requireApiKey, (req: Request, res: Response) => {
  res.json({
    ...waClient.getStatus(),
    configuredTargetPhone: "6006157145",
    alertEmail: process.env.ALERT_EMAIL || "sheraptenzin98@gmail.com",
  });
});

/**
 * Protected Scannable QR Web Interface
 * Accessible via browser with ?key=<API_KEY>
 */
app.get("/qr", requireApiKey, (req: Request, res: Response) => {
  const status = waClient.status;
  const qrDataUrl = waClient.qrDataUrl;
  const connectedPhone = waClient.connectedPhone;
  const apiKey = (req.headers["x-api-key"] as string) || (req.query.key as string) || "";

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>WhatsApp Service Pairing · Dr. Dhondup Tashi</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: #FAF7F2;
      color: #2D2A26;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
      padding: 16px;
    }
    .card {
      background: #FFFFFF;
      border: 1px solid #E6DED6;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
      max-width: 460px;
      width: 100%;
      padding: 32px 24px;
      text-align: center;
    }
    .header {
      margin-bottom: 24px;
      border-bottom: 2px solid #7B2D3E;
      padding-bottom: 12px;
    }
    h1 {
      color: #7B2D3E;
      font-size: 20px;
      margin: 0 0 4px;
    }
    .subtitle {
      color: #78716C;
      font-size: 13px;
      margin: 0;
    }
    .badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      margin-bottom: 20px;
    }
    .badge-connected { background: #DCFCE7; color: #166534; }
    .badge-qr { background: #FEF3C7; color: #92400E; }
    .badge-disconnected { background: #FEE2E2; color: #991B1B; }
    .qr-container {
      background: #FFFFFF;
      border: 2px dashed #E6DED6;
      border-radius: 8px;
      padding: 16px;
      display: inline-block;
      margin: 16px 0;
    }
    .qr-img {
      display: block;
      width: 256px;
      height: 256px;
      margin: 0 auto;
    }
    .instructions {
      text-align: left;
      font-size: 13px;
      line-height: 1.6;
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 12px 16px;
      margin-top: 20px;
    }
    .instructions ol { margin: 8px 0 0; padding-left: 20px; }
    .footer {
      font-size: 11px;
      color: #A8A29E;
      margin-top: 24px;
    }
  </style>
  ${status !== "connected" ? `<meta http-equiv="refresh" content="8">` : ""}
</head>
<body>
  <div class="card">
    <div class="header">
      <h1>Dr. Dhondup Tashi Consultation</h1>
      <p class="subtitle">Self-Hosted WhatsApp Notification Service</p>
    </div>

    ${
      status === "connected"
        ? `
        <span class="badge badge-connected">● WhatsApp Connected</span>
        <div style="font-size: 48px; margin: 16px 0;">✅</div>
        <h2 style="font-size: 18px; color: #166534; margin: 0 0 8px;">Device Successfully Paired</h2>
        <p style="font-size: 14px; color: #4B5563;">Linked Phone: <strong>+${connectedPhone || "6006157145"}</strong></p>
        <p style="font-size: 12px; color: #6B7280;">Your service is active and listening for automated booking confirmations.</p>
      `
        : status === "qr_ready" && qrDataUrl
        ? `
        <span class="badge badge-qr">⌛ Awaiting QR Scan</span>
        <div class="qr-container">
          <img class="qr-img" src="${qrDataUrl}" alt="WhatsApp QR Code" />
        </div>
        <p style="font-size: 12px; color: #6B7280; margin: 4px 0;">QR refreshes automatically. Scan with phone <strong>6006157145</strong>.</p>
        <div class="instructions">
          <strong>Steps to pair:</strong>
          <ol>
            <li>Open WhatsApp on phone <strong>6006157145</strong>.</li>
            <li>Tap <strong>Settings</strong> or <strong>Three Dots ⋮</strong> &gt; <strong>Linked Devices</strong>.</li>
            <li>Tap <strong>Link a Device</strong> and point your camera at this QR code.</li>
          </ol>
        </div>
      `
        : `
        <span class="badge badge-disconnected">● Connecting / Initializing</span>
        <div style="padding: 32px 0;">
          <p style="font-size: 14px; color: #6B7280;">Initializing WhatsApp connection socket...<br>Page will refresh automatically in a few seconds.</p>
        </div>
      `
    }

    <div class="footer">
      Internal Service Status · Alert Recipient: sheraptenzin98@gmail.com
    </div>
  </div>
</body>
</html>
  `;

  res.setHeader("Content-Type", "text/html");
  res.send(html);
});

/**
 * Protected Endpoint: Trigger Booking Confirmation WhatsApp Message
 */
app.post("/send-booking-confirmation", requireApiKey, async (req: Request, res: Response) => {
  const payload = req.body as BookingNotificationPayload;

  if (!payload || !payload.patientName || !payload.patientPhone || !payload.appointmentDate || !payload.slotTime) {
    return res.status(400).json({
      error: "Bad Request",
      message: "patientName, patientPhone, appointmentDate, and slotTime are required fields.",
    });
  }

  try {
    const result = await messageQueue.enqueueBookingNotification(payload);
    return res.status(200).json({
      success: true,
      message: "Booking confirmation dispatched over WhatsApp.",
      details: result,
    });
  } catch (err: any) {
    console.error("[API] Error processing booking WhatsApp notification:", err);
    return res.status(500).json({
      success: false,
      error: err?.message || "Failed to deliver WhatsApp message",
    });
  }
});

/**
 * Protected Test Endpoint: Send a direct test ping
 */
app.post("/send-test", requireApiKey, async (req: Request, res: Response) => {
  const targetPhone = req.body.phone || "6006157145";
  const customMessage = req.body.message || "Test ping from Dr. Dhondup Tashi WhatsApp notification service.";

  const normalized = normalizeWhatsAppNumber(targetPhone);
  if (!normalized.isValid || !normalized.jid) {
    return res.status(400).json({ error: "Invalid phone number provided." });
  }

  try {
    if (waClient.status !== "connected") {
      return res.status(503).json({
        error: "Service unavailable",
        whatsappStatus: waClient.status,
        message: "WhatsApp socket is not connected. Scan the QR code first.",
      });
    }

    const check = await waClient.checkOnWhatsApp(normalized.jid);
    if (!check.exists) {
      return res.status(404).json({ error: `Phone ${targetPhone} is not registered on WhatsApp.` });
    }

    const sent = await waClient.sendTextMessage(check.jid, customMessage);
    return res.json({
      success: true,
      recipient: check.jid,
      messageId: sent?.key?.id,
      timestamp: new Date().toISOString(),
    });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || "Failed to send test message." });
  }
});

// Start Express server & initialize Baileys
app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`\n======================================================`);
  console.log(`🚀 WhatsApp Notification Service running on port ${PORT}`);
  console.log(`🔒 Authentication: Protected with 'x-api-key' header`);
  console.log(`📱 Target WhatsApp Phone: 6006157145`);
  console.log(`📧 Error Alert Recipient: sheraptenzin98@gmail.com`);
  console.log(`🌐 QR Web Interface: http://localhost:${PORT}/qr?key=${API_KEY}`);
  console.log(`======================================================\n`);

  waClient.init().catch((err) => {
    console.error("[WhatsApp] Startup init error:", err);
  });
});

