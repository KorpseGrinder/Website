import Link from "next/link";
import type { Solution } from "@/lib/solutions";
import { Icon } from "./Icon";

type Props = {
  solution: Solution;
  href?: string;
};

/** Reusable solution card — used on Home and Solutions overview. */
export function SolutionCard({ solution, href }: Props) {
  const target = href ?? `/solutions#${solution.slug}`;
  return (
    <Link
      href={target}
      className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-black/5 bg-white p-7 shadow-[0_1px_0_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-green/40 hover:shadow-card"
    >
      {/* corner glow on hover */}
      <span className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-brand-green/0 blur-2xl transition-all duration-500 group-hover:bg-brand-green/20" />

      <span className="grid h-12 w-12 place-items-center rounded-xl bg-indigo/5 text-indigo transition-colors duration-300 group-hover:bg-brand-green/15 group-hover:text-brand-green-deep">
        <Icon name={solution.icon} className="h-6 w-6" />
      </span>

      <div>
        <h3 className="font-display text-lg font-bold text-brand-ink">
          {solution.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-brand-green-deep">
          {solution.tagline}
        </p>
      </div>

      <p className="text-sm leading-relaxed text-brand-muted">
        {solution.summary}
      </p>

      <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-brand-ink transition-colors group-hover:text-brand-green-deep">
        Learn more
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </span>
    </Link>
  );
}
