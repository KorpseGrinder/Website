import Link from "next/link";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";
import { solutions } from "@/lib/solutions";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-indigo-deep text-white">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="container-max relative py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="flex flex-col gap-4">
            <Logo variant="light" />
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              {site.tagline} systems engineered for the highest-stakes
              environments. Incubated at {site.incubation}, allied with{" "}
              {site.alliance}.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">
              Navigate
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-white/70">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">
              Solutions
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-white/70">
              {solutions.slice(0, 5).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/solutions#${s.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-green">
              Contact
            </h3>
            <ul className="flex flex-col gap-2.5 text-sm text-white/70">
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="transition-colors hover:text-white"
                >
                  {site.contact.email}
                </a>
              </li>
              <li>{site.contact.address}</li>
              {site.social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {site.founded}–present {site.legalName}. All rights reserved.
          </p>
          <p className="text-white/40">
            Placeholder content — final copy &amp; assets pending.
          </p>
        </div>
      </div>
    </footer>
  );
}
