import nodemailer from "nodemailer";
import fs from "node:fs/promises";
import path from "node:path";

export type Application = {
  name: string;
  email: string;
  phone: string;
  state: string;
  license_status: string;
  years_experience: string;
  current_agency?: string;
  why: string;
  referral_source?: string;
  submitted_at: string;
  ip?: string;
  user_agent?: string;
};

export async function persistApplication(app: Application) {
  const dataDir = path.join(process.cwd(), "data");
  await fs.mkdir(dataDir, { recursive: true });
  const file = path.join(dataDir, "applications.jsonl");
  await fs.appendFile(file, JSON.stringify(app) + "\n", "utf8");
}

export async function sendConfirmationEmail(app: Application) {
  const host = process.env.SMTP_HOST;
  const from =
    process.env.SMTP_FROM ||
    "Koino Capital Insurance <careers@koinocapital.com>";

  const subject = "We got your application — next steps inside";
  const text = `Hi ${app.name.split(" ")[0] || "there"},

Thanks for applying to join the team. A real human (probably me) reads every application and we'll reply within 24 hours with a calendar link for a 15-minute intro call.

In the meantime, here's what happens next:
1. Contract review on a 15-min call
2. License verification + carrier appointments started
3. Platform login + lead flow turned on
4. First-week onboarding 1:1

If anything's urgent, just reply to this email.

Ian
${process.env.NEXT_PUBLIC_ORG_NAME || "Koino Capital Insurance"}
`;

  if (!host) {
    console.log("[notify] SMTP not configured — would have sent:", {
      to: app.email,
      from,
      subject,
    });
    return { sent: false, reason: "smtp-not-configured" as const };
  }

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: process.env.SMTP_USER
      ? {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        }
      : undefined,
  });

  await transporter.sendMail({ from, to: app.email, subject, text });
  return { sent: true };
}

export async function notifyTelegram(app: Application) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.log("[notify] Telegram not configured — would have alerted:", {
      app: app.email,
    });
    return { sent: false, reason: "telegram-not-configured" as const };
  }
  const text =
    `🎯 NEW RECRUIT APPLICATION\n` +
    `\n` +
    `*${app.name}* — ${app.state}\n` +
    `${app.email} | ${app.phone}\n` +
    `License: ${app.license_status}\n` +
    `Experience: ${app.years_experience} yrs\n` +
    `Current: ${app.current_agency || "—"}\n` +
    `Source: ${app.referral_source || "—"}\n` +
    `\n` +
    `_Why:_ ${app.why.slice(0, 400)}`;
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "Markdown",
      }),
    });
    if (!r.ok) {
      const err = await r.text().catch(() => "");
      console.warn("[notify] Telegram non-200:", r.status, err);
      return { sent: false, reason: "telegram-error" as const };
    }
    return { sent: true };
  } catch (e) {
    console.warn("[notify] Telegram threw:", e);
    return { sent: false, reason: "telegram-throw" as const };
  }
}
