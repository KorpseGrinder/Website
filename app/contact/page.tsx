import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Envirya to scope a Silent Room, CBRN shelter, EMP/TEMPEST shielding or AI automation project.",
};

const details = [
  { label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}`, icon: "doc" as const },
  { label: "Phone", value: site.contact.phone, href: `tel:${site.contact.phone.replace(/\s/g, "")}`, icon: "wave" as const },
  { label: "Location", value: site.contact.address, icon: "eye" as const },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's scope your requirement"
        intro="Tell us what you're protecting and we'll bring the right specialists to the conversation."
      />

      <section className="container-max py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          {/* Details */}
          <Reveal className="flex flex-col gap-8">
            <div>
              <h2 className="font-display text-2xl font-bold text-brand-ink">
                Talk to the team
              </h2>
              <p className="mt-3 max-w-md text-brand-muted">
                Reach out directly, or send the form and we'll get back to you.
                Contact details below are placeholders — swap in the real ones.
              </p>
            </div>

            <ul className="flex flex-col gap-4">
              {details.map((d) => (
                <li
                  key={d.label}
                  className="flex items-start gap-4 rounded-2xl border border-black/5 bg-paper p-5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-green/15 text-brand-green-deep">
                    <Icon name={d.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-brand-muted">
                      {d.label}
                    </p>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="font-medium text-brand-ink hover:text-brand-green-deep"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <p className="font-medium text-brand-ink">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Map placeholder */}
            <div className="relative grid h-48 place-items-center overflow-hidden rounded-2xl bg-indigo-radial text-white">
              <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
              <div className="relative flex flex-col items-center gap-2">
                <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-brand-green text-brand-green">
                  <Icon name="eye" className="h-5 w-5" />
                </span>
                <p className="text-sm text-white/70">
                  {site.contact.address}
                </p>
                <p className="text-xs text-white/40">Map embed placeholder</p>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal
            delay={0.1}
            className="rounded-3xl border border-black/5 bg-white p-8 shadow-card sm:p-10"
          >
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
