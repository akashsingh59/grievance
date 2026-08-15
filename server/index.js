import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sgMail from "@sendgrid/mail";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 8787);

app.use(cors());
app.use(express.json());

const sendgridApiKey = process.env.SENDGRID_API_KEY;
const senderEmail = process.env.SENDER_EMAIL;
const recipientEmail = process.env.RECIPIENT_EMAIL;

const missingConfig = [
  !sendgridApiKey ? "SENDGRID_API_KEY" : null,
  !senderEmail ? "SENDER_EMAIL" : null,
  !recipientEmail ? "RECIPIENT_EMAIL" : null,
].filter(Boolean);

if (sendgridApiKey) {
  sgMail.setApiKey(sendgridApiKey);
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    sendgridConfigured: missingConfig.length === 0,
    missingConfig,
  });
});

app.post("/api/send-email", async (req, res) => {
  if (missingConfig.length > 0) {
    return res.status(500).json({
      error: "Server email provider is not configured.",
      missingConfig,
      hint: "Set SENDGRID_API_KEY, SENDER_EMAIL, and RECIPIENT_EMAIL in .env and restart backend with `npm run server`.",
    });
  }

  const { anger, severity, selectedOptions, submittedAt } = req.body ?? {};

  if (!severity || !Array.isArray(selectedOptions) || selectedOptions.length === 0) {
    return res.status(400).json({ error: "Missing grievance data." });
  }

  const submissionTime = submittedAt ? new Date(submittedAt) : new Date();
  const formattedSubmittedAt = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(submissionTime);

  const emailBody = [
    "🚨 New Grievance Submitted",
    "",
    `Anger Level: ${Number(anger) || 0}/100`,
    `Severity: ${severity}`,
    `Resolution Options: ${selectedOptions.join(", ")}`,
    `Submitted At (IST): ${formattedSubmittedAt}`,
  ].join("\n");

  const msg = {
    to: recipientEmail,
    from: senderEmail,
    subject: `🚨 Grievance Submitted - Severity: ${severity}`,
    text: emailBody,
  };

  try {
    const info = await sgMail.send(msg);
    return res.json({ ok: true, messageId: info[0].headers["x-message-id"] });
  } catch (error) {
    const errorMessage = error?.message || "Failed to send email.";

    // eslint-disable-next-line no-console
    console.error("SendGrid send error:", errorMessage);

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
