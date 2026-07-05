import Link from "next/link";
import { Reveal } from "./Reveal";

type Props = {
  title?: string;
  subtitle?: string;
};

/** Full-width indigo call-to-action band used at the foot of pages. */
export function CtaBand({
  title = "Building something that has to stay secure?",
  subtitle = "From a single Silent Room to nationwide critical infrastructure, our team scopes, designs and delivers end to end.",
}: Props) {
  return (
    <section className="container-max py-20">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-indigo-radial px-8 py-16 text-center text-white sm:px-16">
        <div className="bg-grid absolute inset-0 opacity-50" aria-hidden />
        <div
          className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-green/20 blur-[100px]"
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="text-lg text-white/70">{subtitle}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-primary">
              Start a conversation
              <span aria-hidden>→</span>
            </Link>
            <Link href="/solutions" className="btn-ghost">
              View all solutions
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
