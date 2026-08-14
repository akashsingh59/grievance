import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 8787);

app.use(cors());
app.use(express.json());

const gmailUser = process.env.GMAIL_USER;
const gmailPassword = process.env.GMAIL_PASSWORD;
const recipientEmail = process.env.RECIPIENT_EMAIL;

const missingConfig = [
  !gmailUser ? "GMAIL_USER" : null,
  !gmailPassword ? "GMAIL_PASSWORD" : null,
  !recipientEmail ? "RECIPIENT_EMAIL" : null,
].filter(Boolean);

const transporter = gmailUser && gmailPassword
  ? nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPassword,
      },
    })
  : null;

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    gmailConfigured: missingConfig.length === 0,
    missingConfig,
  });
});

app.post("/api/send-email", async (req, res) => {
  if (!transporter || missingConfig.length > 0) {
    return res.status(500).json({
      error: "Server email provider is not configured.",
      missingConfig,
      hint: "Set GMAIL_USER, GMAIL_PASSWORD, and RECIPIENT_EMAIL in .env and restart backend with `npm run server`.",
    });
  }

  const { anger, severity, selectedOptions } = req.body ?? {};

  if (!severity || !Array.isArray(selectedOptions) || selectedOptions.length === 0) {
    return res.status(400).json({ error: "Missing grievance data." });
  }

  const emailBody = [
    "🚨 New Grievance Submitted",
    "",
    `Anger Level: ${Number(anger) || 0}/100`,
    `Severity: ${severity}`,
    `Resolution Options: ${selectedOptions.join(", ")}`,
    `Submitted At: ${new Date().toLocaleString()}`,
  ].join("\n");

  const mailOptions = {
    from: gmailUser,
    to: recipientEmail,
    subject: `🚨 Grievance Submitted - Severity: ${severity}`,
    text: emailBody,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    return res.json({ ok: true, messageId: info.messageId });
  } catch (error) {
    const errorMessage = error?.message || "Failed to send email.";

    // eslint-disable-next-line no-console
    console.error("Email send error:", errorMessage);

    return res.status(500).json({
      error: errorMessage,
    });
  }
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Grievance API server listening on http://localhost:${port}`);
});

app.use((error, _req, res, _next) => {
  // eslint-disable-next-line no-console
  console.error("Unhandled API error:", error);

  if (error?.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON request body." });
  }

  return res.status(500).json({ error: "Unexpected server error." });
});
