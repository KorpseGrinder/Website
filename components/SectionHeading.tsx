import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

/**
 * Consistent section header: green eyebrow rule + display title + intro.
 * Echoes the current site's green underline treatment, modernised.
 */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
}: Props) {
  const titleColor = tone === "dark" ? "text-brand-ink" : "text-white";
  const introColor = tone === "dark" ? "text-brand-muted" : "text-white/70";
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start";

  return (
    <Reveal
      className={`flex max-w-2xl flex-col gap-4 ${alignment} ${
        align === "center" ? "mx-auto" : ""
      }`}
    >
      {eyebrow && (
        <span className="eyebrow text-brand-green">
          <span className="rule-green !w-6" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl md:text-[2.75rem] ${titleColor}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`text-base leading-relaxed sm:text-lg ${introColor}`}>
          {intro}
        </p>
      )}
    </Reveal>
  );
}
