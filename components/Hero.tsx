"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/site";

/**
 * Home hero: dark royal-indigo field with animated grid, floating shield
 * motif and a glowing green pulse — the modern reinterpretation of the
 * current flat indigo banner.
 */
export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: 0.1 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="relative isolate overflow-hidden bg-indigo-radial text-white">
      {/* textured grid + glows */}
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden />
      <div
        className="absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-brand-green/20 blur-[120px]"
        aria-hidden
      />
      <div
        className="absolute -right-32 bottom-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-indigo-hi/40 blur-[130px]"
        aria-hidden
      />

      <div className="container-max grid min-h-[92vh] items-center gap-12 py-32 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start gap-7"
        >
          <motion.span
            variants={item}
            className="eyebrow rounded-full border border-white/15 bg-white/5 px-4 py-2 text-white/80 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
            {site.tagline} · Incubated at {site.incubation}
          </motion.span>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Silence the signal.
            <br />
            <span className="bg-gradient-to-r from-brand-green to-emerald-300 bg-clip-text text-transparent">
              Secure the mission.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="max-w-xl text-lg leading-relaxed text-white/70"
          >
            Envirya designs turnkey Strategic Defence &amp; AI systems — Silent
            Rooms, CBRN and EMP/TEMPEST shielding, anti-espionage and
            AI-driven automation — protecting people, systems and data from
            every channel of interception.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-3">
            <Link href="/solutions" className="btn-primary">
              Explore solutions
              <span aria-hidden>→</span>
            </Link>
            <Link href="/contact" className="btn-ghost">
              Talk to our team
            </Link>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-4 grid grid-cols-3 gap-6 border-t border-white/10 pt-6"
          >
            {[
              ["18 GHz", "Shielding ceiling"],
              ["6-sided", "Faraday enclosure"],
              ["Turnkey", "Design to build"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-2xl font-bold text-white">
                  {v}
                </dt>
                <dd className="text-xs uppercase tracking-wide text-white/50">
                  {l}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Floating shield / faraday motif */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto hidden aspect-square w-full max-w-md lg:block"
        >
          <div className="glass absolute inset-0 rounded-[2rem]" />
          <div
            className={`absolute inset-6 rounded-3xl border border-brand-green/30 ${
              reduce ? "" : "animate-float"
            }`}
          >
            {/* concentric faraday rings */}
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="absolute inset-0 m-auto rounded-full border border-white/10"
                style={{
                  width: `${70 - i * 20}%`,
                  height: `${70 - i * 20}%`,
                }}
              />
            ))}
            <div className="absolute inset-0 grid place-items-center">
              <div className="relative grid h-24 w-24 place-items-center rounded-2xl border-2 border-brand-green text-brand-green">
                <span className="font-display text-3xl font-bold">ΣN</span>
                {!reduce && (
                  <span className="absolute inset-0 rounded-2xl border-2 border-brand-green animate-pulse-ring" />
                )}
              </div>
            </div>
          </div>
          {/* floating signal chips */}
          {["EMP", "RF", "TEMPEST", "CBRN"].map((chip, i) => (
            <span
              key={chip}
              className={`glass absolute rounded-full px-3 py-1.5 text-xs font-semibold text-white/80 ${
                reduce ? "" : "animate-float"
              }`}
              style={{
                top: `${[8, 20, 68, 80][i]}%`,
                left: `${[70, -4, 82, 6][i]}%`,
                animationDelay: `${i * 0.8}s`,
              }}
            >
              {chip}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
