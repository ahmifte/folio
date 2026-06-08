import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { publicEnv } from "@/lib/env";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a discovery call or send a message about your project.",
};

export default function ContactPage() {
  const calendlyUrl = publicEnv.NEXT_PUBLIC_CALENDLY_URL;

  return (
    <section className="container py-20">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Let&apos;s talk
      </h1>
      <p className="mt-2 max-w-2xl text-muted">
        Tell me about the workflow or feature you want to ship. I reply within
        one business day.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-lg font-semibold">Send a message</h2>
          <ContactForm />
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold">Or book directly</h2>
          {calendlyUrl ? (
            <iframe
              title="Book a call"
              src={calendlyUrl}
              className="h-[630px] w-full rounded-xl border border-default"
            />
          ) : (
            <div className="rounded-xl border border-default p-6 text-sm text-muted">
              Set <code>NEXT_PUBLIC_CALENDLY_URL</code> in your environment to
              embed your scheduling link here.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
