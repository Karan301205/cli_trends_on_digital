import { env } from '../config/env.js';

let transporterPromise;

const isConfigured = () => Boolean(env.mail.host && env.mail.user && env.mail.pass);

async function getTransporter() {
  if (!transporterPromise) {
    transporterPromise = import('nodemailer').then(({ default: nodemailer }) =>
      nodemailer.createTransport({
        host: env.mail.host,
        port: env.mail.port,
        secure: env.mail.secure,
        auth: { user: env.mail.user, pass: env.mail.pass },
      }),
    );
  }
  return transporterPromise;
}

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/**
 * Emails a notification to the site owner. If SMTP is not configured (see .env.example)
 * the submission is still saved to disk, and this becomes a no-op.
 */
export async function notifyOwner({ subject, fields, replyTo }) {
  if (!isConfigured()) return { sent: false };

  const rows = Object.entries(fields).filter(([, v]) => v);
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${escapeHtml(k)}</td><td>${escapeHtml(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table>`;

  try {
    const transporter = await getTransporter();
    await transporter.sendMail({ from: env.mail.from, to: env.mail.to, replyTo, subject, text, html });
    return { sent: true };
  } catch (error) {
    console.error('[mailer] Could not send notification:', error.message);
    return { sent: false };
  }
}
