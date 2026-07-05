"use client";

import { useState } from "react";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Client-side contact form. Validation only — no backend wired up yet.
 * On submit it shows a success state; connect to an API/email service later.
 */
export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    org: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function validate(): boolean {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!emailRe.test(values.email))
      next.email = "Please enter a valid email address.";
    if (values.message.trim().length < 10)
      next.message = "Tell us a little more (10+ characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) setSent(true);
  }

  function field(name: keyof typeof values, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof Errors])
      setErrors((er) => ({ ...er, [name]: undefined }));
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-brand-green/30 bg-brand-green/10 p-8">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-green text-[#06210b]">
          ✓
        </span>
        <h3 className="font-display text-xl font-bold text-brand-ink">
          Thanks, {values.name.split(" ")[0] || "there"} — message received.
        </h3>
        <p className="text-brand-muted">
          This is a front-end demo, so nothing was actually sent. Wire this form
          to your email service or CRM to go live.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setValues({ name: "", email: "", org: "", message: "" });
          }}
          className="btn-outline"
        >
          Send another
        </button>
      </div>
    );
  }

  const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-brand-ink outline-none transition-colors placeholder:text-brand-muted/50 focus:border-brand-green focus:ring-2 focus:ring-brand-green/25";

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-brand-ink">
          Name
          <input
            type="text"
            value={values.name}
            onChange={(e) => field("name", e.target.value)}
            className={`${inputBase} ${
              errors.name ? "border-red-400" : "border-black/10"
            }`}
            placeholder="Your full name"
          />
          {errors.name && (
            <span className="text-xs font-normal text-red-500">
              {errors.name}
            </span>
          )}
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-brand-ink">
          Email
          <input
            type="email"
            value={values.email}
            onChange={(e) => field("email", e.target.value)}
            className={`${inputBase} ${
              errors.email ? "border-red-400" : "border-black/10"
            }`}
            placeholder="you@organisation.com"
          />
          {errors.email && (
            <span className="text-xs font-normal text-red-500">
              {errors.email}
            </span>
          )}
        </label>
      </div>

      <label className="flex flex-col gap-2 text-sm font-medium text-brand-ink">
        Organisation <span className="text-brand-muted">(optional)</span>
        <input
          type="text"
          value={values.org}
          onChange={(e) => field("org", e.target.value)}
          className={`${inputBase} border-black/10`}
          placeholder="Company / department"
        />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-brand-ink">
        How can we help?
        <textarea
          rows={5}
          value={values.message}
          onChange={(e) => field("message", e.target.value)}
          className={`${inputBase} resize-none ${
            errors.message ? "border-red-400" : "border-black/10"
          }`}
          placeholder="Tell us about your requirement…"
        />
        {errors.message && (
          <span className="text-xs font-normal text-red-500">
            {errors.message}
          </span>
        )}
      </label>

      <button type="submit" className="btn-primary self-start">
        Send message
        <span aria-hidden>→</span>
      </button>
    </form>
  );
}
