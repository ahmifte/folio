import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How this site handles the limited data it collects.",
};

export default function PrivacyPage() {
  return (
    <section className="container max-w-2xl py-20">
      <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted">Last updated: 2026</p>

      <div className="mt-8 space-y-6 leading-relaxed text-muted">
        <p>
          This site collects the minimum data needed to respond to inquiries. The
          contact form stores nothing in a database — your name, email, and
          message are delivered straight to my inbox via email and used only to
          reply to you.
        </p>
        <div>
          <h2 className="font-semibold text-[hsl(var(--foreground))]">
            What is collected
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Contact form: name, email, and message (delivered by email).</li>
            <li>
              Scheduling: if you book a call, the booking is handled by Calendly
              under their privacy policy.
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-semibold text-[hsl(var(--foreground))]">
            Your choices
          </h2>
          <p className="mt-2">
            You can request deletion of any message you have sent by emailing me.
            I do not sell personal data, and I do not send marketing email
            without your consent.
          </p>
        </div>
      </div>
    </section>
  );
}
