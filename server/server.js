import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";

/* ── Load .env from project root (works regardless of cwd) ── */
const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: resolve(__dirname, "..", ".env") });

const app = express();
const PORT = process.env.PORT || 3001;

/* ── Middleware ── */
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5175",
    ],
  })
);
app.use(express.json({ limit: "50kb" }));

/* ── Validation helpers ── */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitize(str, maxLen = 500) {
  if (typeof str !== "string") return "";
  return str.trim().slice(0, maxLen);
}

/* ── Create transporter once at startup ── */
let transporter = null;

const hasEmailConfiguration =
  process.env.EMAIL_USER &&
  process.env.EMAIL_APP_PASSWORD &&
  process.env.EMAIL_APP_PASSWORD !== "your_app_password_here";

if (hasEmailConfiguration) {
  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD,
    },
  });

  /* Verify credentials on startup so you see errors immediately */
  transporter.verify((error) => {
    if (error) {
      console.error("❌ Nodemailer configuration error:", error.message);
      console.error(
        "   Make sure EMAIL_APP_PASSWORD is a valid Google App Password."
      );
    } else {
      console.log("✅ Email server is ready — Gmail credentials verified.");
    }
  });
} else {
  console.error(
    "⚠️  Missing EMAIL_USER or EMAIL_APP_PASSWORD in .env — contact form will not work."
  );
}

/* ── POST /api/contact ── */
app.post("/api/contact", async (req, res) => {
  try {
    const name = sanitize(req.body.name, 100);
    const email = sanitize(req.body.email, 254);
    const subject = sanitize(req.body.subject, 200);
    const message = sanitize(req.body.message, 5000);

    /* Server-side validation */
    if (name.length < 2) {
      return res
        .status(400)
        .json({ success: false, error: "Name must be at least 2 characters." });
    }
    if (!isValidEmail(email)) {
      return res
        .status(400)
        .json({ success: false, error: "A valid email address is required." });
    }
    if (subject.length < 3) {
      return res
        .status(400)
        .json({ success: false, error: "Subject must be at least 3 characters." });
    }
    if (message.length < 10) {
      return res
        .status(400)
        .json({ success: false, error: "Message must be at least 10 characters." });
    }

    /* Check transporter */
    if (!transporter) {
      console.error("CONTACT ERROR: Transporter not configured — check .env");
      return res.status(500).json({
        success: false,
        error: "Email service is not configured on the server.",
      });
    }

    /* Send email */
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: "sushantrawat71@gmail.com",
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      text: [
        "New message from your portfolio",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    console.log(`✅ Contact email sent — from ${name} <${email}>`);
    return res.json({ success: true, message: "Message sent successfully" });
  } catch (err) {
    console.error("CONTACT EMAIL ERROR:", err);
    return res.status(500).json({
      success: false,
      error: "Unable to send your message. Please try again.",
    });
  }
});

/* Always return JSON for API errors so the frontend never has to parse an
   HTML error page as JSON. */
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({
      success: false,
      error: "Invalid request data. Please try again.",
    });
  }
  return next(error);
});

app.use("/api", (req, res) => {
  res.status(404).json({ success: false, error: "Contact service route not found." });
});

/* ── Start ── */
app.listen(PORT, () => {
  console.log(`\n🚀 Contact API server running on http://localhost:${PORT}\n`);
});
