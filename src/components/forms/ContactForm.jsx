"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SERVICES } from "@/data/services";
import { MAX_LENGTH, NOT_SURE, validateContactPayload } from "@/lib/validators";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: NOT_SURE,
  message: "",
  // Honeypot: hidden from people; bots that fill it in are ignored.
  website: "",
};

// 16px text on phones stops iOS Safari from zooming into focused fields.
const FIELD_CLASSES =
  "mt-2 block w-full rounded-lg border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 outline-none transition-[border-color,box-shadow] focus:border-brand focus:ring-3 focus:ring-brand/15 sm:text-sm";

const LABEL_CLASSES = "block text-sm font-medium text-ink";

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className={LABEL_CLASSES}>
        {label}
        {required && <span className="text-brand"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverNote, setServerNote] = useState("");

  const update = (key) => (event) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const describedBy = (key) => (errors[key] ? `contact-${key}-error` : undefined);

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
        setErrors(data.errors ?? {});
        setServerNote(data.message ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setServerNote(data.message ?? "Your message has been sent.");
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setServerNote(
        "We could not send your message. Please check your connection and try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl border border-line bg-surface p-8 text-center sm:p-10">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
          <Icon name="tick" className="h-6 w-6" />
        </span>
        <h2 className="mt-5 text-xl font-semibold text-ink">
          Thank you for getting in touch
        </h2>
        <p className="mt-2 text-body">{serverNote}</p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-xl border border-line bg-white p-5 shadow-[0_12px_36px_-24px_rgba(11,22,56,0.2)] sm:p-8"
    >
      <h2 className="text-xl font-semibold text-ink">Send us a message</h2>
      <p className="mt-1 text-sm text-muted">
        Fields marked <span className="text-brand">*</span> are required.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Full name" required error={errors.name}>
          <input
            maxLength={MAX_LENGTH.name}
            id="contact-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={update("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={FIELD_CLASSES}
          />
        </Field>

        <Field id="contact-email" label="Email" required error={errors.email}>
          <input
            maxLength={MAX_LENGTH.email}
            id="contact-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={update("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={FIELD_CLASSES}
          />
        </Field>

        <Field id="contact-phone" label="Phone" error={errors.phone}>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={form.phone}
            onChange={update("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
            className={FIELD_CLASSES}
          />
        </Field>

        <Field id="contact-company" label="Company" error={errors.company}>
          <input
            id="contact-company"
            maxLength={MAX_LENGTH.company}
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={update("company")}
            className={FIELD_CLASSES}
          />
        </Field>

        <div className="sm:col-span-2">
          <Field
            id="contact-service"
            label="Service you are interested in"
            error={errors.service}
          >
            <select
              id="contact-service"
              value={form.service}
              onChange={update("service")}
              className={FIELD_CLASSES}
            >
              {SERVICES.map((svc) => (
                <option key={svc.slug} value={svc.title}>
                  {svc.title}
                </option>
              ))}
              <option value={NOT_SURE}>{NOT_SURE}</option>
            </select>
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field
            id="contact-message"
            label="Project details"
            required
            error={errors.message}
          >
            <textarea
              id="contact-message"
              maxLength={MAX_LENGTH.message}
              rows={5}
              value={form.message}
              onChange={update("message")}
              placeholder="What would you like to build? Include any timeline or budget you have in mind."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={describedBy("message")}
              className={FIELD_CLASSES}
            />
          </Field>
        </div>
      </div>

      {/* Honeypot field, kept off-screen and out of the tab order */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={update("website")}
        />
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverNote}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={status === "submitting"}
        className="mt-6 w-full sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
