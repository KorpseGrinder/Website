import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { solutionsByVertical, verticals } from "@/lib/solutions";
import type { Solution } from "@/lib/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Envirya's two verticals — Strategic Defence & Security and AI & Automation (Envirya·Xtract): Silent Rooms, CBRN, EMP/TEMPEST shielding, anti-espionage, RPA and document intelligence.",
};

function SolutionRow({ solution, index }: { solution: Solution; index: number }) {
  const flipped = index % 2 === 1;
  return (
    <Reveal
      as="article"
      id={solution.slug}
      className="scroll-mt-28 grid items-center gap-10 rounded-3xl border border-black/5 bg-white p-8 md:grid-cols-2 md:p-12"
    >
      <div className={flipped ? "md:order-2" : ""}>
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo/5 text-indigo">
          <Icon name={solution.icon} className="h-7 w-7" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold text-brand-ink">
          {solution.title}
        </h3>
        <p className="mt-1 font-medium text-brand-green-deep">
          {solution.tagline}
        </p>
        <p className="mt-4 leading-relaxed text-brand-muted">
          {solution.summary}
        </p>
        <ul className="mt-6 flex flex-col gap-3">
          {solution.points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sm text-brand-ink">
              <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-green/15 text-brand-green-deep">
                <Icon name="shield" className="h-3 w-3" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>

      {/* Visual panel */}
      <div className={flipped ? "md:order-1" : ""}>
        <div className="relative grid aspect-[5/4] place-items-center overflow-hidden rounded-2xl bg-indigo-radial">
          <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
          <div className="relative grid h-32 w-32 place-items-center">
            {[100, 66].map((size) => (
              <span
                key={size}
                className="absolute rounded-full border border-white/15"
                style={{ width: `${size}%`, height: `${size}%` }}
              />
            ))}
            <span className="grid h-20 w-20 place-items-center rounded-2xl border-2 border-brand-green text-brand-green">
              <Icon name={solution.icon} className="h-9 w-9" />
            </span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default function SolutionsPage() {
  let index = 0;
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Turnkey systems across two verticals"
        intro="Strategic Defence & Security hardware, and the AI that automates the enterprise around it — designed, built and integrated by one team."
      />

      {Object.values(verticals).map((v) => {
        const list = solutionsByVertical[v.key];
        return (
          <section key={v.key} className="container-max py-20">
            <Reveal className="mb-12 max-w-2xl">
              <h2 className="font-display text-3xl font-bold text-brand-ink">
                {v.name}
              </h2>
              <span className="mt-3 block h-[3px] w-24 rounded-full bg-brand-green" />
              <p className="mt-5 text-brand-muted">{v.blurb}</p>
            </Reveal>

            <div className="flex flex-col gap-8">
              {list.map((s) => (
                <SolutionRow key={s.slug} solution={s} index={index++} />
              ))}
            </div>
          </section>
        );
      })}

      <CtaBand title="Not sure which system you need?" />
    </>
  );
}
