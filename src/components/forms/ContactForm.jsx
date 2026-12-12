"use client";

import { useState } from "react";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Button } from "@/components/ui/Button";
import { SERVICES } from "@/data/services";
import { cn } from "@/lib/cn";
import { validateContactPayload } from "@/lib/validators";

const BUDGET_RANGES = ["$15k – $30k", "$30k – $75k", "$75k – $150k", "$150k+"];

const INITIAL_FORM = {
  name: "",
  email: "",
  company: "",
  service: SERVICES[0]?.title ?? "",
  budget: BUDGET_RANGES[1],
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverNote, setServerNote] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const validation = validateContactPayload(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setServerNote(data.message ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setServerNote(data.message ?? "Inquiry received.");
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setServerNote("Network error while sending your inquiry.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-[#b8ceff] bg-[var(--accent-mist)]/70 p-6 text-center sm:p-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-forest)]">
          Inquiry Received
        </p>
        <h3 className="mt-3 font-serif text-2xl font-medium text-[var(--ink-primary)]">
          Thanks for reaching out.
        </h3>
        <p className="mt-2 text-sm text-[var(--ink-secondary)]">{serverNote}</p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-elevated)] p-5 shadow-[0_12px_36px_-18px_rgba(30,36,33,0.14)] sm:p-9"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Alex Rivera"
            className="mt-2 w-full rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-canvas)] px-4 py-3 text-base text-[var(--ink-primary)] outline-none sm:text-sm transition-colors focus:border-[var(--accent-forest)]"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-[var(--accent-clay)]">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]"
          >
            Work Email *
          </label>
          <input
            id="contact-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="alex@company.com"
            className="mt-2 w-full rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-canvas)] px-4 py-3 text-base text-[var(--ink-primary)] outline-none sm:text-sm transition-colors focus:border-[var(--accent-forest)]"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[var(--accent-clay)]">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-company"
            className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]"
          >
            Company
          </label>
          <input
            id="contact-company"
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Northwind Labs"
            className="mt-2 w-full rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-canvas)] px-4 py-3 text-base text-[var(--ink-primary)] outline-none sm:text-sm transition-colors focus:border-[var(--accent-forest)]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]"
          >
            Primary Focus *
          </label>
          <select
            id="contact-service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="mt-2 w-full rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-canvas)] px-4 py-3 text-base text-[var(--ink-primary)] outline-none sm:text-sm transition-colors focus:border-[var(--accent-forest)]"
          >
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]">
          Estimated Budget
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {BUDGET_RANGES.map((range) => {
            const active = form.budget === range;
            return (
              <button
                key={range}
                type="button"
                onClick={() => setForm({ ...form, budget: range })}
                className={cn(
                  "rounded-full px-4 py-2 font-mono text-xs transition-all duration-200",
                  active
                    ? "bg-[var(--accent-forest)] text-[#FAF8F4]"
                    : "border border-[var(--border-warm)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-forest)]"
                )}
              >
                {range}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-secondary)]"
        >
          Project Context *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your timeline, current stack, and what success looks like..."
          className="mt-2 w-full rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-canvas)] px-4 py-3 text-base text-[var(--ink-primary)] outline-none sm:text-sm transition-colors focus:border-[var(--accent-forest)]"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[var(--accent-clay)]">{errors.message}</p>
        )}
      </div>

      {status === "error" && (
        <p className="rounded-2xl bg-[#e8f1ff] px-4 py-3 text-xs text-[#1d3ae0]">
          {serverNote}
        </p>
      )}

      <MagneticButton strength={12} className="w-full sm:w-auto">
        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? "Sending..." : "Send Project Inquiry"}
        </Button>
      </MagneticButton>
    </form>
  );
}
