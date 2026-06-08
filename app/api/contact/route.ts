import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { serverEnv, isEmailConfigured } from "@/lib/env";

const schema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email(),
  message: z.string().min(1).max(5000),
  // Honeypot — must be empty. Bots tend to fill every field.
  company: z.string().max(0).optional().or(z.literal("")),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form fields and try again." },
      { status: 422 },
    );
  }

  // Silently accept honeypot hits so bots get no signal.
  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  if (!isEmailConfigured()) {
    // Misconfiguration should not leak details to the client.
    console.error("Contact form submitted but email env vars are not set.");
    return NextResponse.json(
      { error: "Contact is temporarily unavailable. Please email me directly." },
      { status: 503 },
    );
  }

  const { name, email, message } = parsed.data;
  const resend = new Resend(serverEnv.RESEND_API_KEY);

  try {
    await resend.emails.send({
      from: serverEnv.CONTACT_FROM_EMAIL!,
      to: serverEnv.CONTACT_TO_EMAIL!,
      reply_to: email,
      subject: `New lead from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Resend delivery failed:", err);
    return NextResponse.json(
      { error: "Could not send your message. Please try again later." },
      { status: 502 },
    );
  }
}
