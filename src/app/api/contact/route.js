import { NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/validators";

export async function POST(request) {
  try {
    const body = await request.json();
    const payload = {
      name: body.name ?? "",
      email: body.email ?? "",
      company: body.company ?? "",
      service: body.service ?? "",
      budget: body.budget ?? "",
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

    return NextResponse.json(
      {
        ok: true,
        message: `Thank you, ${payload.name}. A principal engineer will follow up at ${payload.email} within one business day.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }
}
