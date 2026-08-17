"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon, ArrowRightIcon } from "./Icons";
import { BRAND, SERVICES } from "@/lib/constants";

type Status = "idle" | "submitting" | "success" | "error";

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${BRAND.email}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-gold/30 bg-gold/5 p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-navy-900">
          <CheckIcon className="h-7 w-7" />
        </span>
        <h3 className="font-display text-xl font-bold text-navy-800 dark:text-white">
          Request sent
        </h3>
        <p className="max-w-sm text-sm text-navy-500 dark:text-navy-300">
          Thanks — we&rsquo;ve received your request and will get back to you
          shortly. For anything urgent, call or WhatsApp {BRAND.phoneDisplay}.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-semibold text-gold-600 underline underline-offset-4 dark:text-gold"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* FormSubmit configuration fields */}
      <input type="hidden" name="_subject" value="New quotation request — Mwalimu Appliances website" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_template" value="table" />
      {/* Honeypot */}
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-navy-100">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Jane Mwangi"
            className="w-full rounded-md border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-800 placeholder:text-navy-300 focus:border-gold dark:border-navy-700 dark:bg-navy-800 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-navy-100">
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="07XX XXX XXX"
            className="w-full rounded-md border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-800 placeholder:text-navy-300 focus:border-gold dark:border-navy-700 dark:bg-navy-800 dark:text-white"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-navy-100">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="w-full rounded-md border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-800 placeholder:text-navy-300 focus:border-gold dark:border-navy-700 dark:bg-navy-800 dark:text-white"
        />
      </div>

      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-navy-100">
          Service needed
        </label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          className="w-full rounded-md border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-800 focus:border-gold dark:border-navy-700 dark:bg-navy-800 dark:text-white"
        >
          <option value="" disabled>
            Select a service
          </option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other / Not sure">Other / Not sure</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy-700 dark:text-navy-100">
          Tell us about the problem
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="e.g. Cold room compressor not cooling below 10°C, needs urgent call-out."
          className="w-full resize-none rounded-md border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-800 placeholder:text-navy-300 focus:border-gold dark:border-navy-700 dark:bg-navy-800 dark:text-white"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy-800 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gold hover:text-navy-900 disabled:opacity-60 dark:bg-gold dark:text-navy-900 sm:w-auto"
      >
        {status === "submitting" ? "Sending..." : "Send Quote Request"}
        {status !== "submitting" && <ArrowRightIcon className="h-4 w-4" />}
      </button>

      {status === "error" && (
        <p className="text-sm text-red-500">
          Something went wrong sending your request — please try again, or
          reach us directly via WhatsApp or phone below.
        </p>
      )}
    </form>
  );
}
