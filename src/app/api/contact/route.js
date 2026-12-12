import { NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/validators";

export async function POST(request) {
  try {
    const body = await request.json();
    const payload = {
      name: body.name ?? "",
      email: body.email ?? "",
      phone: body.phone ?? "",
      company: body.company ?? "",
      service: body.service ?? "",
      message: body.message ?? "",
    };

    const validation = validateContactPayload(payload);
    if (!validation.valid) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted fields.",
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    // TODO: deliver the enquiry (e.g. send an email or save it). Until this is
    // connected, submissions are validated but not stored anywhere.

    return NextResponse.json(
      {
        ok: true,
        message: `We have received your message and will reply to ${payload.email.trim()} as soon as possible.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request." },
      { status: 400 }
    );
  }
}
