"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  LIMITS,
  QUOTE_BUDGETS,
  QUOTE_SERVICES,
  QUOTE_THEMES,
  validateQuote,
  type QuoteFieldErrors,
  type QuoteFields,
} from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "error";

const EMPTY: QuoteFields = {
  name: "",
  email: "",
  store: "",
  theme: QUOTE_THEMES[0],
  service: QUOTE_SERVICES[0],
  budget: QUOTE_BUDGETS[1],
  message: "",
};

export default function QuoteForm({ email }: { email: string }) {
  const [fields, setFields] = useState<QuoteFields>(EMPTY);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<QuoteFieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState("");
  const startedAt = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "sent" || status === "error") result.current?.focus();
  }, [status]);

  const set = (key: keyof QuoteFields) => (event: { target: { value: string } }) => {
    setFields((current) => ({ ...current, [key]: event.target.value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const found = validateQuote(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    setProblem("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "quote",
          ...fields,
          website,
          elapsed: Date.now() - startedAt.current,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        errors?: QuoteFieldErrors;
        message?: string;
      };
      if (response.ok && data.ok) {
        setFields(EMPTY);
        setStatus("sent");
        return;
      }
      if (data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        return;
      }
      setProblem(data.message ?? "Your quote request could not be sent right now.");
      setStatus("error");
    } catch {
      setProblem("Your quote request could not be sent. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div ref={result} tabIndex={-1} role="status" className="border-y border-foreground py-10 outline-none">
        <p className="eyebrow">Inquiry received</p>
        <p className="mt-3 font-heading text-[1.75rem] leading-snug">Thank you. We have your project brief.</p>
        <p className="mt-4 max-w-md text-muted">
          Our studio reviews every custom brief personally and responds within 1 to 2 business days with scope,
          timeline, and fixed-price or milestone options.
        </p>
        <button
          type="button"
          className="link mt-6 inline-flex min-h-11 cursor-pointer items-center text-[0.9375rem]"
          onClick={() => setStatus("idle")}
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  const describedBy = (key: keyof QuoteFields) => (errors[key] ? `quote-${key}-error` : undefined);
  const error = (key: keyof QuoteFields) =>
    errors[key] ? (
      <p id={`quote-${key}-error`} className="field-error">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      className="grid gap-6"
      aria-describedby={status === "error" ? "quote-problem" : undefined}
    >
      {/* Hidden honeypot field */}
      <div aria-hidden="true" inert className="absolute h-0 w-0 overflow-hidden opacity-0">
        <label htmlFor="quote-website">Website</label>
        <input
          id="quote-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className="field-label">
            Name
          </label>
          <input
            id="quote-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            value={fields.name}
            onChange={set("name")}
            className="field-input"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
          />
          {error("name")}
        </div>
        <div>
          <label htmlFor="quote-email" className="field-label">
            Email
          </label>
          <input
            id="quote-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            value={fields.email}
            onChange={set("email")}
            className="field-input"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
          />
          {error("email")}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-store" className="field-label">
            Store URL <span className="font-normal normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="quote-store"
            name="store"
            type="text"
            inputMode="url"
            autoComplete="off"
            maxLength={LIMITS.store}
            placeholder="your-store.myshopify.com"
            value={fields.store}
            onChange={set("store")}
            className="field-input"
            aria-invalid={Boolean(errors.store)}
            aria-describedby={describedBy("store")}
          />
          {error("store")}
        </div>

        <div>
          <label htmlFor="quote-theme" className="field-label">
            Current / Preferred Theme
          </label>
          <select
            id="quote-theme"
            name="theme"
            value={fields.theme}
            onChange={set("theme")}
            className="field-input field-select"
            aria-invalid={Boolean(errors.theme)}
            aria-describedby={describedBy("theme")}
          >
            {QUOTE_THEMES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {error("theme")}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-service" className="field-label">
            Service Type
          </label>
          <select
            id="quote-service"
            name="service"
            value={fields.service}
            onChange={set("service")}
            className="field-input field-select"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={describedBy("service")}
          >
            {QUOTE_SERVICES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {error("service")}
        </div>

        <div>
          <label htmlFor="quote-budget" className="field-label">
            Budget Range
          </label>
          <select
            id="quote-budget"
            name="budget"
            value={fields.budget}
            onChange={set("budget")}
            className="field-input field-select"
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={describedBy("budget")}
          >
            {QUOTE_BUDGETS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {error("budget")}
        </div>
      </div>

      <div>
        <label htmlFor="quote-message" className="field-label">
          Project Details
        </label>
        <textarea
          id="quote-message"
          name="message"
          required
          rows={6}
          maxLength={LIMITS.message}
          placeholder="Tell us about your brand, catalog size, target launch date, and whether you plan to build on Mirel, modify an existing Shopify theme, or build from scratch."
          value={fields.message}
          onChange={set("message")}
          className="field-input"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message")}
        />
        {error("message")}
      </div>

      {status === "error" ? (
        <div
          ref={result}
          tabIndex={-1}
          role="alert"
          id="quote-problem"
          className="rounded-[4px] border border-[#9B2C2C]/35 bg-[#9B2C2C]/5 p-4 outline-none"
        >
          <p className="text-[#9B2C2C]">{problem}</p>
          <p className="mt-1 text-muted">
            You can also send your project brief directly to{" "}
            <a className="link" href={`mailto:${email}?subject=${encodeURIComponent("Custom Shopify Project Quote")}`}>
              {email}
            </a>
            .
          </p>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <button
          type="submit"
          className="btn cursor-pointer"
          disabled={status === "sending"}
          aria-disabled={status === "sending"}
        >
          {status === "sending" ? "Sending inquiry..." : "Request Custom Quote"}
        </button>
        <p className="max-w-xs text-[0.8125rem] text-muted">
          Replies within 1–2 business days from{" "}
          <a className="link" href={`mailto:${email}`}>
            {email}
          </a>
          . See our{" "}
          <Link href="/privacy" className="link">
            Privacy &amp; Licensing
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
