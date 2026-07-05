import Link from "next/link";

type Props = {
  /** "light" for dark backgrounds (white wordmark), "dark" for light backgrounds. */
  variant?: "light" | "dark";
  className?: string;
};

/**
 * Placeholder recreation of the Envirya wordmark:
 * a green bracketed [ΣN] monogram + "ENVIRYA" wordmark.
 * Replace with the official logo asset when supplied.
 */
export function Logo({ variant = "dark", className = "" }: Props) {
  const word = variant === "light" ? "text-white" : "text-brand-ink";
  return (
    <Link
      href="/"
      aria-label="Envirya home"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span
        className="grid h-9 w-9 place-items-center rounded-[7px] border-2 border-brand-green text-brand-green transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105"
        aria-hidden
      >
        <span className="font-display text-[15px] font-bold leading-none tracking-tight">
          ΣN
        </span>
      </span>
      <span
        className={`font-display text-xl font-extrabold uppercase tracking-[0.18em] ${word}`}
      >
        Envirya
      </span>
    </Link>
  );
}
