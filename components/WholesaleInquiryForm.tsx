"use client";

import { useState, type FormEvent } from "react";
import { volumeOptions } from "@/lib/content";

type Status = "idle" | "submitting" | "success" | "error";

const initial = {
  company: "",
  country: "",
  email: "",
  phone: "",
  volume: volumeOptions[0],
  message: "",
};

export function WholesaleInquiryForm() {
  const [values, setValues] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function update(field: keyof typeof initial, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!values.company.trim() || !values.country.trim() || !values.email.trim()) {
      setError("Please fill in company, country, and email.");
      setStatus("error");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      setError("Enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
      setValues(initial);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="px-2 py-8 text-center" role="status">
        <p className="font-display text-2xl text-green">Thank you</p>
        <p className="mt-3 font-body text-sm leading-relaxed text-ink-muted">
          Your inquiry has been received. Our team will be in touch shortly.
        </p>
        <button
          type="button"
          className="mt-6 font-body text-sm font-semibold text-green underline-offset-4 hover:underline"
          onClick={() => setStatus("idle")}
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  const fieldClass =
    "w-full rounded-2xl border border-line bg-cream px-4 py-3 font-body text-sm text-ink outline-none transition-colors placeholder:text-ink-muted/60 focus:border-green";

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        {(
          [
            ["company", "Company", "organization", "Your company name"],
            ["country", "Country", "country-name", "Where you operate"],
            ["email", "Email", "email", "you@company.com"],
            ["phone", "Phone", "tel", "+353…"],
          ] as const
        ).map(([key, label, autoComplete, placeholder]) => (
          <label key={key} className="block">
            <span className="mb-2 block font-body text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              {label}
            </span>
            <input
              required={key !== "phone"}
              type={key === "email" ? "email" : key === "phone" ? "tel" : "text"}
              name={key}
              autoComplete={autoComplete}
              value={values[key]}
              onChange={(e) => update(key, e.target.value)}
              className={fieldClass}
              placeholder={placeholder}
            />
          </label>
        ))}
      </div>

      <label className="block">
        <span className="mb-2 block font-body text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Volume interest
        </span>
        <select
          name="volume"
          value={values.volume}
          onChange={(e) => update("volume", e.target.value)}
          className={fieldClass}
        >
          {volumeOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-2 block font-body text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Message
        </span>
        <textarea
          name="message"
          rows={4}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          className={`${fieldClass} resize-y`}
          placeholder="Products of interest, regions, timelines…"
        />
      </label>

      {error ? (
        <p className="font-body text-sm text-coral" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center rounded-full bg-green px-6 py-3.5 font-body text-sm font-semibold text-white transition-colors hover:bg-green-deep disabled:opacity-70 md:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Become a Partner"}
      </button>
    </form>
  );
}
