import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-default">
      <div className="container flex flex-col gap-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href={site.socials.github} className="hover:text-[hsl(var(--foreground))]">
            GitHub
          </a>
          <a href={site.socials.linkedin} className="hover:text-[hsl(var(--foreground))]">
            LinkedIn
          </a>
          <a href={site.socials.x} className="hover:text-[hsl(var(--foreground))]">
            X
          </a>
          <Link href="/privacy" className="hover:text-[hsl(var(--foreground))]">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
