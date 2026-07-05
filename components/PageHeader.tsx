import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
};

/** Dark indigo hero header for interior pages. */
export function PageHeader({ eyebrow, title, intro }: Props) {
  return (
    <section className="relative overflow-hidden bg-indigo-radial text-white">
      <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
      <div
        className="absolute -right-24 -top-16 h-80 w-80 rounded-full bg-brand-green/15 blur-[120px]"
        aria-hidden
      />
      <div className="container-max relative flex flex-col items-start gap-5 pb-20 pt-40">
        {eyebrow && (
          <span className="eyebrow text-brand-green">
            <span className="rule-green !w-6" />
            {eyebrow}
          </span>
        )}
        <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {intro && (
          <p className="max-w-2xl text-lg leading-relaxed text-white/70">
            {intro}
          </p>
        )}
      </div>
    </section>
  );
}
