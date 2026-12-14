import { NextResponse } from "next/server";
import { COMPANY_INFO } from "@/data/company";
import { sendContactEmail } from "@/lib/mailer";
import { validateContactPayload } from "@/lib/validators";

// Simple per-visitor limit: at most 5 enquiries every 10 minutes. Kept in
// memory, so it resets when the server restarts; enough to stop casual abuse.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear(); // keep memory bounded
  return hits.length > MAX_PER_WINDOW;
}

const fail = (status, message, errors) =>
  NextResponse.json({ ok: false, message, ...(errors && { errors }) }, { status });

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return fail(400, "Invalid request.");
  }

  const text = (value) => (typeof value === "string" ? value.trim() : "");
  const payload = {
    name: text(body.name),
    email: text(body.email),
    phone: text(body.phone),
    company: text(body.company),
    service: text(body.service),
    message: text(body.message),
  };

  // Honeypot: the "website" field is hidden from people, so only bots fill it.
  // Pretend it worked so they don't retry.
  if (text(body.website)) {
    return NextResponse.json({ ok: true, message: "Thank you." }, { status: 201 });
  }

  const validation = validateContactPayload(payload);
  if (!validation.valid) {
    return fail(400, "Please check the highlighted fields.", validation.errors);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) {
    return fail(429, "You have sent several messages in a short time. Please wait a few minutes and try again.");
  }

  try {
    await sendContactEmail(payload);
  } catch (error) {
    console.error("Contact form email failed:", error?.message ?? error);
    return fail(
      500,
      `Sorry, we could not send your message right now. Please email us at ${COMPANY_INFO.email} or call ${COMPANY_INFO.phone}.`
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message: `We have received your message and will reply to ${payload.email} as soon as possible.`,
    },
    { status: 201 }
  );
}
