import "server-only";
import nodemailer from "nodemailer";
import { siteConfig } from "./config";
import { inquiryRows, type Inquiry } from "./inquiry";

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

/** Mail settings from .env.local. Returns null until the app password is there. */
function mailSettings() {
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, ""); // Google shows it in groups of four.
  if (!user || !pass) return null;
  const port = Number(process.env.SMTP_PORT || 465);
  return {
    user,
    to: process.env.INQUIRY_TO_EMAIL?.trim() || user,
    transport: { host: process.env.SMTP_HOST?.trim() || "smtp.gmail.com", port, secure: port === 465, auth: { user, pass } },
  };
}

export const isMailConfigured = () => mailSettings() !== null;

export async function sendInquiryEmail(inquiry: Inquiry, page: string) {
  const settings = mailSettings();
  if (!settings) throw new Error("GMAIL_USER or GMAIL_APP_PASSWORD is not set");

  const rows = [...inquiryRows(inquiry), ...(page ? [["Sent from", page] as [string, string]] : [])];
  const digits = inquiry.mobile.replace(/\D/g, "").replace(/^0+/, "");
  const phone = digits.length === 10 ? `91${digits}` : digits;
  const subject = `New inquiry: ${[inquiry.fullName, inquiry.package || inquiry.destination].filter(Boolean).join(", ")}`;

  const transporter = nodemailer.createTransport({
    ...settings.transport,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  await transporter.sendMail({
    from: { name: `${siteConfig.name} website`, address: settings.user },
    to: settings.to,
    replyTo: inquiry.email || undefined,
    subject,
    text: `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nCall: +${phone}\nWhatsApp: https://wa.me/${phone}`,
    html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;border:1px solid #ddd9cb;border-radius:12px;overflow:hidden">
<div style="background:#0b2d0e;border-bottom:3px solid #e3ab27;color:#fff;padding:18px 22px"><div style="font-size:20px;font-weight:bold">New inquiry</div><div>${escapeHtml(inquiry.package || inquiry.destination || "General inquiry")}</div></div>
<table style="width:100%;border-collapse:collapse;font-size:15px;color:#252d28">${rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:10px 22px;border-bottom:1px solid #eee;color:#56615a;vertical-align:top;width:120px">${escapeHtml(k)}</td><td style="padding:10px 22px;border-bottom:1px solid #eee;font-weight:bold">${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`,
      )
      .join("")}</table>
<div style="padding:18px 22px"><a href="https://wa.me/${phone}" style="display:inline-block;background:#1f8f4e;color:#fff;text-decoration:none;padding:11px 18px;border-radius:8px;font-weight:bold">Reply on WhatsApp</a> &nbsp; <a href="tel:+${phone}" style="display:inline-block;background:#e3ab27;color:#0b2d0e;text-decoration:none;padding:11px 18px;border-radius:8px;font-weight:bold">Call +${phone}</a></div>
</div>`,
  });
}
