import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBand } from "@/components/CtaBand";
import { Icon } from "@/components/Icon";
import { site, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Envirya Projects Private Limited is a Strategic Defence & AI start-up incubated at IIT Kanpur and allied with NIT Rourkela, delivering turnkey defence and anti-espionage systems.",
};

const values = [
  {
    title: "Protection without compromise",
    body: "Every enclosure we deliver is engineered to contain threats across thermal, acoustic, radio, optical and electronic channels.",
    icon: "shield" as const,
  },
  {
    title: "Research at the core",
    body: `Incubated at ${site.incubation} and allied with ${site.alliance}, we translate deep R&D into deployable systems.`,
    icon: "cpu" as const,
  },
  {
    title: "Turnkey accountability",
    body: "We own the full lifecycle — structural, architectural, electrical, environmental and HVAC — so nothing falls between vendors.",
    icon: "bolt" as const,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Envirya"
        title="A Strategic Defence & AI start-up"
        intro={`${site.legalName} builds turnkey systems that keep the highest-stakes environments secure — founded in ${site.founded}, incubated at ${site.incubation}, allied with ${site.alliance}.`}
      />

      {/* Overview */}
      <section className="container-max py-24">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <span className="eyebrow text-brand-green-deep">
              <span className="rule-green !w-6" />
              Company overview
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-brand-ink sm:text-4xl">
              Turnkey solutions in Strategic Defence
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-brand-muted">
              <p>
                Envirya, along with its principal partners, offers turnkey
                solutions in Strategic Defence — encompassing CBRN defence,
                EMP/IEMI/TEMPEST, anti-espionage and both active and passive
                acoustic isolation.
              </p>
              <p>
                Our proprietary passive and active acoustic masking technology
                obscures room-generated sounds, shielding them from external
                interception. Air Quality Management integrates a software
                dashboard with hardware sensors, controllers and actuators, all
                fortified by advanced AI algorithms.
              </p>
              <p>
                We also bring vast experience establishing critical
                infrastructure — VIP bunkers, operational rooms, silos,
                communication shelters and data centres.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-4">
            <div className="rounded-2xl border border-black/5 bg-paper p-8">
              <p className="text-sm uppercase tracking-widest text-brand-green-deep">
                At a glance
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="font-display text-xl font-bold text-brand-ink">
                      {s.value}
                    </dt>
                    <dd className="mt-1 text-xs uppercase tracking-wide text-brand-muted">
                      {s.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-2xl border border-black/5 bg-white p-8">
              <p className="text-sm text-brand-muted">
                Founded{" "}
                <span className="font-semibold text-brand-ink">
                  {site.founded}
                </span>{" "}
                · Incubated at{" "}
                <span className="font-semibold text-brand-ink">
                  {site.incubation}
                </span>{" "}
                · Allied with{" "}
                <span className="font-semibold text-brand-ink">
                  {site.alliance}
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-paper">
        <div className="container-max py-24">
          <SectionHeading
            eyebrow="What we stand for"
            title="Principles behind every build"
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 0.1}
                className="rounded-2xl border border-black/5 bg-white p-8"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-green/15 text-brand-green-deep">
                  <Icon name={v.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-brand-ink">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {v.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership placeholder */}
      <section className="container-max py-24">
        <SectionHeading
          eyebrow="Leadership"
          title="Built by defence & AI specialists"
          intro="Team profiles will appear here — placeholder cards for now."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n, i) => (
            <Reveal
              key={n}
              delay={i * 0.08}
              className="rounded-2xl border border-black/5 bg-paper p-8"
            >
              <div className="grid h-16 w-16 place-items-center rounded-full bg-indigo/10 font-display text-lg font-bold text-indigo">
                ΣN
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-brand-ink">
                Team member
              </h3>
              <p className="text-sm text-brand-green-deep">Role / title</p>
              <p className="mt-3 text-sm text-brand-muted">
                Short bio placeholder — replace with real leadership details.
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title="Want to work with us?" />
    </>
  );
}
