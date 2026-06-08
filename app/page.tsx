import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { site, services, caseStudies } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="container py-24 sm:py-32">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
          {site.role}
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          {site.tagline}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          I help teams ship AI features that actually move a metric — fewer
          support tickets, hours saved, faster workflows — not demos that gather
          dust.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-medium text-accent-fg transition-opacity hover:opacity-90"
          >
            Book a discovery call <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-md border border-default px-5 py-3 font-medium transition-colors hover:bg-[hsl(var(--border))]/30"
          >
            See results
          </Link>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-default py-20">
        <div className="container">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            How I can help
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Clear scopes, fixed starting prices, and a bias toward measurable
            outcomes.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex flex-col rounded-xl border border-default p-6"
              >
                <h3 className="text-lg font-semibold">{service.title}</h3>
                <p className="mt-1 text-sm font-medium text-accent">
                  {service.startingPrice}
                </p>
                <p className="mt-3 text-sm text-muted">{service.description}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section id="work" className="border-t border-default py-20">
        <div className="container">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Selected results
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Every engagement is measured. Here is the kind of outcome you can
            expect.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {caseStudies.map((study) => (
              <article
                key={study.client}
                className="rounded-xl border border-default p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">{study.industry}</span>
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">
                    {study.metric}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold">{study.client}</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="font-medium">Problem</dt>
                    <dd className="text-muted">{study.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-medium">Approach</dt>
                    <dd className="text-muted">{study.approach}</dd>
                  </div>
                  <div>
                    <dt className="font-medium">Result</dt>
                    <dd className="text-muted">{study.result}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-default py-20">
        <div className="container text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Have a workflow worth automating?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted">
            Book a 20-minute discovery call. If I can help, you will leave with a
            concrete plan and a fixed-scope proposal.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-medium text-accent-fg transition-opacity hover:opacity-90"
          >
            Book a discovery call <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
