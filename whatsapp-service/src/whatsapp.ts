import makeWASocket, {
  DisconnectReason,
  useMultiFileAuthState,
  WASocket,
  fetchLatestBaileysVersion,
  proto,
} from "@whiskeysockets/baileys";
import { Boom } from "@hapi/boom";
import pino from "pino";
import qrcodeTerminal from "qrcode-terminal";
import QRCode from "qrcode";
import fs from "fs";
import path from "path";
import { emailAlerter } from "./email-alerter";

export type ConnectionStatus = "disconnected" | "connecting" | "qr_ready" | "connected";

class WhatsAppClient {
  public socket: WASocket | null = null;
  public status: ConnectionStatus = "disconnected";
  public qrRaw: string | null = null;
  public qrDataUrl: string | null = null;
  public connectedJid: string | null = null;
  public connectedPhone: string | null = null;
  public startedAt: Date = new Date();

  private authDir: string;
  private reconnectAttempts = 0;
  private readonly MAX_RECONNECT_ATTEMPTS = 10;
  private isConnecting = false;
  private reconnectTimer: NodeJS.Timeout | null = null;

  constructor() {
    this.authDir = process.env.AUTH_DIR
      ? path.resolve(process.env.AUTH_DIR)
      : path.resolve(process.cwd(), "auth_info_baileys");

    if (!fs.existsSync(this.authDir)) {
      fs.mkdirSync(this.authDir, { recursive: true });
    }
  }

  public async init() {
    if (this.isConnecting) return;
    this.isConnecting = true;
    this.status = "connecting";

    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    if (this.socket) {
      try {
        this.socket.ev.removeAllListeners("connection.update");
        this.socket.ev.removeAllListeners("creds.update");
        this.socket.end(undefined);
      } catch (e) {
        // ignore error during cleanup
      }
      this.socket = null;
    }

    try {
      console.log(`[WhatsApp] Initializing Baileys socket with auth dir: ${this.authDir}`);
      const { state, saveCreds } = await useMultiFileAuthState(this.authDir);
      const { version, isLatest } = await fetchLatestBaileysVersion().catch(() => ({
        version: [2, 3000, 1015901307] as [number, number, number],
        isLatest: false,
      }));

      console.log(`[WhatsApp] Using WA v${version.join(".")}, isLatest: ${isLatest}`);

      const logger = pino({
        level: process.env.LOG_LEVEL || "silent",
      });

      this.socket = makeWASocket({
        version,
        logger,
        auth: state,
        printQRInTerminal: false,
        generateHighQualityLinkPreview: true,
        browser: ["Ubuntu", "Chrome", "20.0.04"],
        syncFullHistory: false,
        markOnlineOnConnect: false,
        getMessage: async () => undefined,
        connectTimeoutMs: 60000,
        keepAliveIntervalMs: 25000,
      });

      // Handle credentials update
      this.socket.ev.on("creds.update", saveCreds);

      // Handle connection updates
      this.socket.ev.on("connection.update", async (update) => {
        const { connection, lastDisconnect, qr } = update;

        if (qr) {
          this.qrRaw = qr;
          this.status = "qr_ready";
          try {
            this.qrDataUrl = await QRCode.toDataURL(qr);
          } catch (e) {
            console.error("[WhatsApp] Failed to generate QR data URL:", e);
          }

          console.log("\n=======================================================");
          console.log("👉 SCAN THIS QR CODE WITH WHATSAPP (Phone: 6006157145):");
          console.log("=======================================================\n");
          qrcodeTerminal.generate(qr, { small: true });
          console.log(`\nAlternatively view in browser at: http://localhost:${process.env.PORT || 3001}/qr\n`);
        }

        if (connection === "open") {
          this.status = "connected";
          this.qrRaw = null;
          this.qrDataUrl = null;
          this.reconnectAttempts = 0;
          this.connectedJid = this.socket?.user?.id || null;
          this.connectedPhone = this.connectedJid
            ? this.connectedJid.split(":")[0].replace("@s.whatsapp.net", "")
            : null;

          console.log(`\n✅ [WhatsApp] Connected successfully as ${this.connectedPhone || this.connectedJid}!\n`);
        }

        if (connection === "close") {
          this.status = "disconnected";
          const statusCode = (lastDisconnect?.error as Boom)?.output?.statusCode;
          const isLoggedOut = statusCode === DisconnectReason.loggedOut;

          console.warn(`[WhatsApp] Connection closed. StatusCode: ${statusCode}, isLoggedOut: ${isLoggedOut}`);

          if (isLoggedOut) {
            console.error("🚨 [WhatsApp] Session logged out! Clearing auth cache. Re-scan required.");
            this.clearAuth();
            emailAlerter.alertSessionDisconnected("WhatsApp session was logged out by device.", true).catch(() => {});
            this.reconnectAttempts = 0;
            // Re-initiate to generate fresh QR
            this.reconnectTimer = setTimeout(() => this.init(), 2000);
          } else {
            // Transient network disconnect
            this.reconnectAttempts++;
            const backoffDelay = Math.min(3000 * Math.pow(1.5, this.reconnectAttempts - 1), 30000);

            console.log(
              `[WhatsApp] Reconnecting (attempt ${this.reconnectAttempts}/${this.MAX_RECONNECT_ATTEMPTS}) in ${Math.round(
                backoffDelay / 1000
              )}s...`
            );

            if (this.reconnectAttempts > 5) {
              emailAlerter
                .alertSessionDisconnected(
                  `Transient reconnection retry limit approached (${this.reconnectAttempts} attempts).`,
                  false
                )
                .catch(() => {});
            }

            this.reconnectTimer = setTimeout(() => this.init(), backoffDelay);
          }
        }
      });
    } catch (err: any) {
      console.error("[WhatsApp] Error initializing socket:", err);
      this.status = "disconnected";
      this.reconnectTimer = setTimeout(() => this.init(), 5000);
    } finally {
      this.isConnecting = false;
    }
  }

  private clearAuth() {
    try {
      if (fs.existsSync(this.authDir)) {
        const files = fs.readdirSync(this.authDir);
        for (const file of files) {
          fs.unlinkSync(path.join(this.authDir, file));
        }
      }
      this.connectedJid = null;
      this.connectedPhone = null;
      console.log("[WhatsApp] Auth directory cleared successfully.");
    } catch (err) {
      console.error("[WhatsApp] Failed to clear auth directory:", err);
    }
  }

  /**
   * Request 8-digit pairing code for phone number (Alternative to QR scan)
   */
  public async requestPairingCode(phone: string): Promise<string> {
    if (!this.socket) {
      throw new Error("WhatsApp socket is not initialized yet.");
    }
    const cleanNumber = phone.replace(/\D/g, "");
    const formatted = cleanNumber.length === 10 ? `91${cleanNumber}` : cleanNumber;
    console.log(`[WhatsApp] Requesting pairing code for: ${formatted}`);
    const code = await this.socket.requestPairingCode(formatted);
    console.log(`[WhatsApp] Pairing code generated: ${code}`);
    return code;
  }

  /**
   * Check if recipient number is registered on WhatsApp
   */
  public async checkOnWhatsApp(jid: string): Promise<{ exists: boolean; jid: string }> {
    if (!this.socket || this.status !== "connected") {
      throw new Error(`WhatsApp socket is not connected (current status: ${this.status})`);
    }

    try {
      const results = await this.socket.onWhatsApp(jid);
      if (results && results.length > 0 && results[0].exists) {
        return { exists: true, jid: results[0].jid };
      }
      return { exists: false, jid };
    } catch (err: any) {
      console.warn(`[WhatsApp] onWhatsApp check failed for ${jid}:`, err?.message || err);
      return { exists: true, jid };
    }
  }

  /**
   * Direct message sender
   */
  public async sendTextMessage(jid: string, text: string): Promise<proto.WebMessageInfo | undefined> {
    if (!this.socket || this.status !== "connected") {
      throw new Error(`WhatsApp socket is not connected (current status: ${this.status})`);
    }

    return await this.socket.sendMessage(jid, {
      text,
      linkPreview: {
        "canonical-url": "https://drdhondupconsultation.in",
        "matched-text": text,
        title: "Dr. Dhondup Tashi Consultation",
        description: "Official Online Medical Consultation",
      },
    });
  }

  public getStatus() {
    return {
      status: this.status,
      connectedPhone: this.connectedPhone,
      connectedJid: this.connectedJid,
      hasQr: !!this.qrRaw,
      uptimeSeconds: Math.floor((Date.now() - this.startedAt.getTime()) / 1000),
    };
  }
}

export const waClient = new WhatsAppClient();
