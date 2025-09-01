import nodemailer from "nodemailer";
import axios from "axios";

export async function sendEmail(to: string, subject: string, body: string) {
  if (!process.env.EMAIL || !process.env.EMAIL_PASS) {
    console.log("⚠️ Email not configured, skipping...");
    return;
  }

  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL, pass: process.env.EMAIL_PASS },
  });

  await transporter.sendMail({ from: process.env.EMAIL, to, subject, text: body });
}

export async function sendTelegram(message: string) {
  if (!process.env.TELEGRAM_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
    console.log("⚠️ Telegram not configured, skipping...");
    return;
  }

  const token = process.env.TELEGRAM_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  await axios.get(`https://api.telegram.org/bot${token}/sendMessage`, {
    params: { chat_id: chatId, text: message },
  });
}
