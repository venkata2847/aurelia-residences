import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import nodemailer from "nodemailer";

const port = Number(process.env.PORT || 3001);
const allowedOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:3000";
const app = new Elysia()
  .use(cors({ origin: allowedOrigin.split(",").map(s => s.trim()), methods: ["GET","POST","OPTIONS"], allowedHeaders: ["Content-Type"] }))
  .get("/", () => ({ service: "Aurelia Residences API", status: "online" }))
  .get("/health", () => ({ ok: true }))
  .post("/api/book", async ({ body, set }) => {
    const { name, email, phone, date, message = "" } = body;
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.BOOKING_TO) {
      set.status = 503;
      return { error: "Booking email is not configured yet. Please contact the sales team directly." };
    }
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      });
      await transporter.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        to: process.env.BOOKING_TO,
        replyTo: email,
        subject: `Aurelia viewing request — ${name}`,
        text: `New viewing request\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nPreferred date: ${date}\nMessage: ${message}`
      });
      if (process.env.SEND_VISITOR_CONFIRMATION === "true") {
        await transporter.sendMail({
          from: process.env.MAIL_FROM || process.env.SMTP_USER, to: email,
          subject: "We received your Aurelia viewing request",
          text: `Hello ${name},\n\nThank you for your interest in Aurelia Residences. We have received your viewing request for ${date} and our team will contact you shortly.\n\nAurelia Residences`
        });
      }
      return { ok: true, message: "Your request has been sent." };
    } catch (error) {
      console.error("SMTP error:", error);
      set.status = 502;
      return { error: "We could not send your request right now. Please try again later." };
    }
  }, {
    body: t.Object({
      name: t.String({ minLength: 2, maxLength: 100 }),
      email: t.String({ format: "email", maxLength: 254 }),
      phone: t.String({ minLength: 7, maxLength: 30 }),
      date: t.String({ minLength: 8, maxLength: 20 }),
      message: t.Optional(t.String({ maxLength: 2000 }))
    })
  })
  .listen(port);
console.log(`Aurelia API listening on http://localhost:${port}`);