import Link from "next/link";
import type { Metadata } from "next";
import RevealMount from "@/components/RevealMount";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from "@/components/Icons";
import { SERVICE_ICON_MAP } from "@/components/Icons";
import { BRAND, SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Refrigeration, air conditioning, industrial appliance repair, electrical diagnostics, installation & commissioning, and cooling system services — across Rift Valley and Central Kenya.",
};

export default function ServicesPage() {
  const message = encodeURIComponent("Hello Mwalimu Appliances, I'd like to book a service.");

  return (
    <>
      <RevealMount />

      <section className="relative overflow-hidden bg-navy-900 py-16 lg:py-20">
        <div className="grid-backdrop absolute inset-0 opacity-50" />
        <div className="container-page relative">
          <span className="reveal eyebrow text-xs text-gold-300">OUR SERVICES</span>
          <h1 className="reveal reveal-delay-1 mt-3 max-w-2xl font-display text-4xl font-bold text-white sm:text-5xl">
            Full-spectrum appliance solutions
          </h1>
          <p className="reveal reveal-delay-2 mt-5 max-w-xl text-lg text-navy-200">
            Six core service lines, one accountable team — from a single
            faulty thermostat to full plant-wide installation.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-page space-y-16">
          {SERVICES.map((s, i) => {
            const Icon = SERVICE_ICON_MAP[s.icon];
            const reversed = i % 2 === 1;
            return (
              <div
                key={s.slug}
                id={s.slug}
                className="scroll-mt-24 grid gap-10 border-b border-navy-100 pb-16 last:border-0 last:pb-0 dark:border-navy-800 lg:grid-cols-2 lg:items-center"
              >
                <div className={`reveal ${reversed ? "lg:order-2" : ""}`}>
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-800 text-gold dark:bg-navy-700">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h2 className="mt-6 font-display text-2xl font-bold text-navy-800 dark:text-white sm:text-3xl">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-navy-500 dark:text-navy-300">
                    {s.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`https://wa.me/${BRAND.whatsapp}?text=${message}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-95"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      WhatsApp us
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-md border border-navy-200 px-5 py-2.5 text-sm font-semibold text-navy-700 transition hover:border-gold hover:text-gold-600 dark:border-navy-700 dark:text-navy-100"
                    >
                      Request a quote
                      <ArrowRightIcon className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className={`reveal reveal-delay-1 ${reversed ? "lg:order-1" : ""}`}>
                  <div className="rounded-2xl border border-navy-100 bg-navy-50/60 p-8 dark:border-navy-800 dark:bg-navy-900">
                    <span className="eyebrow text-[11px] text-gold-600 dark:text-gold">
                      SERVICE INCLUDES
                    </span>
                    <ul className="mt-4 space-y-3">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-600 dark:text-gold">
                            <CheckIcon className="h-3 w-3" />
                          </span>
                          <span className="text-sm text-navy-600 dark:text-navy-200">{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-navy-50/60 py-16 dark:bg-navy-950">
        <div className="container-page">
          <SectionHeading
            eyebrow="NOT SURE WHAT YOU NEED?"
            title="Tell us the problem, we'll recommend the fix"
            align="center"
          />
          <div className="reveal reveal-delay-1 mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-md bg-navy-800 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gold hover:text-navy-900 dark:bg-gold dark:text-navy-900"
            >
              Request a Quote
            </Link>
            <a
              href={`tel:${BRAND.phoneIntl}`}
              className="rounded-md border border-navy-300 px-6 py-3.5 text-sm font-semibold text-navy-700 transition hover:border-gold hover:text-gold-600 dark:border-navy-700 dark:text-navy-100"
            >
              Call {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
