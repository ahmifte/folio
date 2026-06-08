# folio

[![CI](https://github.com/ahmifte/folio/actions/workflows/ci.yml/badge.svg)](https://github.com/ahmifte/folio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Built with Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org)

A modern, production-ready portfolio and freelance lead-gen site for AI/automation engineers. Built with Next.js App Router, TypeScript, Tailwind CSS, an MDX blog, a Resend-powered contact form, and a Calendly booking embed.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ahmifte/folio)

## Why this project?

A portfolio is the single highest-leverage asset for an independent engineer — it is how every prospective client decides whether to trust you. `folio` is opinionated about conversion: clear positioning, services with anchored prices, quantified case studies, and a frictionless path to a booked call.

## Features

- Conversion-focused landing page (hero → services → results → CTA)
- Services section with starting prices to qualify leads
- Case-study cards built around a single measurable metric
- MDX blog for content marketing and lead magnets
- Contact form with spam honeypot, delivered via [Resend](https://resend.com)
- Calendly booking embed
- Accessible (skip link, semantic landmarks, AA contrast) and responsive
- Centralized, validated environment config in [`lib/env.ts`](lib/env.ts)

## Getting started

```bash
pnpm install
cp .env.example .env.local   # then fill in real values
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuration

All personalization lives in [`lib/site.ts`](lib/site.ts) — name, tagline, services, and case studies. Environment variables are documented in [`.env.example`](.env.example) and validated at import time in [`lib/env.ts`](lib/env.ts).

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | for email | Resend API key for contact delivery |
| `CONTACT_TO_EMAIL` | for email | Where leads are delivered |
| `CONTACT_FROM_EMAIL` | for email | Verified Resend sender address |
| `NEXT_PUBLIC_CALENDLY_URL` | optional | Calendly link to embed |
| `NEXT_PUBLIC_SITE_URL` | optional | Canonical/OG base URL |

The site runs without email configured (the form returns a friendly message), so preview deploys work out of the box.

## Scripts

- `pnpm dev` — start the dev server
- `pnpm build` — production build
- `pnpm lint` — lint
- `pnpm typecheck` — TypeScript check

## Going independent

This repo ships with a client-acquisition playbook in [`docs/client-acquisition.md`](docs/client-acquisition.md) and reusable contract templates in [`templates/`](templates/).

## License

MIT — see [LICENSE](./LICENSE).
