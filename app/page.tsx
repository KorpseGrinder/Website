import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SolutionCard } from "@/components/SolutionCard";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { solutions, verticals } from "@/lib/solutions";
import { stats, site } from "@/lib/site";

const featured = solutions.slice(0, 6);

const whyPoints = [
  {
    title: "Research-backed",
    body: `Incubated at ${site.incubation} and allied with ${site.alliance}, our engineering is grounded in deep R&D.`,
    icon: "cpu" as const,
  },
  {
    title: "Turnkey delivery",
    body: "Structural, architectural, electrical, environmental and HVAC design — scoped, built and integrated as one.",
    icon: "shield" as const,
  },
  {
    title: "Every channel covered",
    body: "Thermal, acoustic, radio, optical and electronic threats contained in a single hardened envelope.",
    icon: "eye" as const,
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Trust / stats strip */}
      <section className="border-b border-black/5 bg-paper">
        <div className="container-max grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <p className="font-display text-2xl font-bold text-brand-ink sm:text-3xl">
                {s.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wide text-brand-muted">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Solutions grid */}
      <section id="solutions" className="container-max py-24">
        <SectionHeading
          eyebrow="What we build"
          title="Defence-grade systems, engineered end to end"
          intro="Two verticals, one standard of protection — from shielded enclosures to the AI that runs on top of them."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <SolutionCard solution={s} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Link href="/solutions" className="btn-outline">
            See all solutions →
          </Link>
        </div>
      </section>

      {/* Silent Room highlight — dark feature band */}
      <section className="relative overflow-hidden bg-indigo-radial text-white">
        <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
        <div className="container-max relative grid items-center gap-14 py-24 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow text-brand-green">
              <span className="rule-green !w-6" />
              Flagship capability
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              The Silent Room
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
              A sealed, six-sided enclosure of composite panels that behaves
              like a Faraday cage — blocking electromagnetic, RF and acoustic
              signals so sensitive work stays inside the room and nowhere else.
            </p>
            <ul className="mt-8 flex flex-col gap-3">
              {[
                "Active + passive acoustic masking obscures room-generated sound",
                "EMP/IEMI/TEMPEST shielding across 100 kHz–18 GHz",
                "Integrated air-quality management fortified by AI",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-green/20 text-brand-green">
                    <Icon name="shield" className="h-3 w-3" />
                  </span>
                  <span className="text-white/80">{line}</span>
                </li>
              ))}
            </ul>
            <Link href="/solutions#silent-rooms" className="btn-primary mt-9">
              Explore the Silent Room →
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <div className="glass mx-auto flex aspect-[4/5] w-full max-w-sm flex-col justify-between rounded-[2rem] p-8">
              <div className="flex items-center justify-between text-xs uppercase tracking-widest text-white/50">
                <span>Envirya · Silent Room</span>
                <span className="text-brand-green">● shielded</span>
              </div>
              <div className="grid place-items-center">
                <div className="relative grid h-40 w-40 place-items-center">
                  {[100, 72, 46].map((size) => (
                    <span
                      key={size}
                      className="absolute rounded-full border border-white/15"
                      style={{ width: `${size}%`, height: `${size}%` }}
                    />
                  ))}
                  <span className="grid h-16 w-16 place-items-center rounded-2xl border-2 border-brand-green font-display text-xl font-bold text-brand-green">
                    ΣN
                  </span>
                </div>
              </div>
              <dl className="grid grid-cols-3 gap-2 text-center">
                {[
                  ["RF", "blocked"],
                  ["Acoustic", "masked"],
                  ["EMP", "hardened"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="rounded-xl border border-white/10 bg-white/5 py-3"
                  >
                    <dt className="text-sm font-semibold text-white">{k}</dt>
                    <dd className="text-[10px] uppercase tracking-wide text-brand-green">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why Envirya */}
      <section className="container-max py-24">
        <SectionHeading
          eyebrow="Why Envirya"
          title="Where deep research meets turnkey execution"
          align="center"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {whyPoints.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.1}
              className="rounded-2xl border border-black/5 bg-paper p-8"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-green/15 text-brand-green-deep">
                <Icon name={p.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-brand-ink">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                {p.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Verticals summary */}
      <section className="bg-paper">
        <div className="container-max grid gap-6 py-20 md:grid-cols-2">
          {Object.values(verticals).map((v, i) => (
            <Reveal
              key={v.key}
              delay={i * 0.1}
              className="flex flex-col gap-4 rounded-2xl border border-black/5 bg-white p-9"
            >
              <span className="eyebrow text-brand-green-deep">
                <span className="rule-green !w-6" />
                Vertical {i + 1}
              </span>
              <h3 className="font-display text-2xl font-bold text-brand-ink">
                {v.name}
              </h3>
              <p className="text-brand-muted">{v.blurb}</p>
              <Link
                href="/solutions"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink hover:text-brand-green-deep"
              >
                Explore this vertical →
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
