import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import twilio from "twilio";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 8787);

app.use(cors());
app.use(express.json());

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const whatsappFrom = process.env.TWILIO_WHATSAPP_FROM;
const defaultCountryCode = process.env.DEFAULT_COUNTRY_CODE || "+91";

const client = accountSid && authToken ? twilio(accountSid, authToken) : null;
const missingConfig = [
  !accountSid ? "TWILIO_ACCOUNT_SID" : null,
  !authToken ? "TWILIO_AUTH_TOKEN" : null,
  !whatsappFrom ? "TWILIO_WHATSAPP_FROM" : null,
].filter(Boolean);

const formatWhatsappTo = (rawNumber) => {
  if (!rawNumber || typeof rawNumber !== "string") return null;

  const cleaned = rawNumber.replace(/[^\d+]/g, "");
  if (!cleaned) return null;

  if (cleaned.startsWith("+")) return `whatsapp:${cleaned}`;
  return `whatsapp:${defaultCountryCode}${cleaned}`;
};

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    twilioConfigured: missingConfig.length === 0,
    missingConfig,
  });
});

app.post("/api/send-whatsapp", async (req, res) => {
  if (!client || !whatsappFrom || missingConfig.length > 0) {
    return res.status(500).json({
      error: "Server WhatsApp provider is not configured.",
      missingConfig,
      hint: "Set values in .env and restart backend with `npm run server`.",
    });
  }

  if (!whatsappFrom.startsWith("whatsapp:")) {
    return res.status(500).json({
      error: "TWILIO_WHATSAPP_FROM must start with `whatsapp:`.",
    });
  }

  const { to, anger, severity, selectedOptions } = req.body ?? {};
  const toWhatsapp = formatWhatsappTo(to);

  if (!toWhatsapp) {
    return res.status(400).json({ error: "Invalid recipient number." });
  }

  if (!severity || !Array.isArray(selectedOptions) || selectedOptions.length === 0) {
    return res.status(400).json({ error: "Missing grievance data." });
  }

  const messageBody = [
    "New Grievance Submitted",
    `Anger Level: ${Number(anger) || 0}/100`,
    `Severity: ${severity}`,
    `Make-it-up Options: ${selectedOptions.join(", ")}`,
    `Sent At: ${new Date().toISOString()}`,
  ].join("\n");

  try {
    const message = await client.messages.create({
      from: whatsappFrom,
      to: toWhatsapp,
      body: messageBody,
    });

    return res.json({ ok: true, sid: message.sid });
  } catch (error) {
    const errorMessage = error?.message || "Failed to send WhatsApp message.";
    const errorCode = error?.code || null;
    const moreInfo = error?.moreInfo || null;

    // eslint-disable-next-line no-console
    console.error("Twilio send error:", { errorMessage, errorCode, moreInfo });

    return res.status(500).json({
      error: errorMessage,
      code: errorCode,
      moreInfo,
    });
  }
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`WhatsApp API server listening on http://localhost:${port}`);
});

app.use((error, _req, res, _next) => {
  // eslint-disable-next-line no-console
  console.error("Unhandled API error:", error);

  if (error?.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON request body." });
  }

  return res.status(500).json({ error: "Unexpected server error." });
});
