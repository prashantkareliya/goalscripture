import nodemailer from "nodemailer";

// Server-only: sends contact-form enquiries through Gmail SMTP.
//
// Required environment variables (set in .env.local locally, and in the
// hosting provider's settings in production):
//   GMAIL_USER          Gmail address that sends the email
//   GMAIL_APP_PASSWORD  16-character Google app password for that account
//   CONTACT_TO_EMAIL    Optional. Inbox that receives enquiries (defaults to GMAIL_USER)

let transporter;

function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !pass) {
    throw new Error("Email is not configured: set GMAIL_USER and GMAIL_APP_PASSWORD.");
  }
  transporter ??= nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });
  return transporter;
}

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// Collapse line breaks so user input can never add lines to a header.
const oneLine = (value) => String(value).replace(/[\r\n]+/g, " ").trim();

/** Sends one enquiry to the company inbox. Reply-To is set to the visitor. */
export async function sendContactEmail(enquiry) {
  const user = process.env.GMAIL_USER;
  const to = process.env.CONTACT_TO_EMAIL || user;

  const rows = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone || "Not given"],
    ["Company", enquiry.company || "Not given"],
    ["Service", enquiry.service],
  ];

  const text = [
    "New enquiry from the website contact form",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    "Message:",
    enquiry.message,
    "",
    "Reply to this email to answer the enquiry directly.",
  ].join("\n");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#0f1b3d;max-width:600px">
      <h2 style="margin:0 0 16px;font-size:18px">New enquiry from the website</h2>
      <table cellpadding="6" style="border-collapse:collapse;margin-bottom:16px">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="color:#6b7591;padding-right:16px;vertical-align:top">${label}</td><td><strong>${escapeHtml(value)}</strong></td></tr>`
          )
          .join("")}
      </table>
      <p style="color:#6b7591;margin:0 0 6px">Message</p>
      <div style="white-space:pre-wrap;background:#f6f8fc;border:1px solid #e3e7f0;border-radius:8px;padding:12px">${escapeHtml(enquiry.message)}</div>
      <p style="color:#6b7591;margin-top:16px">Reply to this email to answer ${escapeHtml(enquiry.name)} directly.</p>
    </div>`;

  await getTransporter().sendMail({
    from: { name: "GoalScripture Website", address: user },
    to,
    replyTo: { name: oneLine(enquiry.name), address: oneLine(enquiry.email) },
    subject: `New enquiry: ${oneLine(enquiry.service)} – ${oneLine(enquiry.name)}`,
    text,
    html,
  });
}
