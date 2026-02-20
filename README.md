# Grievance App

## Run

1. Install packages:
   `npm install`
2. Create `.env` from `.env.example` and fill in your Twilio credentials.
3. Start backend API:
   `npm run server`
4. In another terminal, start frontend:
   `npm run dev`

## WhatsApp Backend

- API endpoint: `POST /api/send-whatsapp`
- Server file: `server/index.js`
- Default recipient is sent from the frontend payload (`9870576022` in `GrievancePage.jsx`).
- Twilio WhatsApp sender comes from `TWILIO_WHATSAPP_FROM` (example: `whatsapp:+14155238886`).

Note:
- Twilio WhatsApp sandbox only sends to numbers that joined your sandbox.
- For production sending to any number, you need an approved WhatsApp Business sender.
