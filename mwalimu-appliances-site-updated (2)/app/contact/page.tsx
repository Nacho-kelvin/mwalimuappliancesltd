import type { Metadata } from "next";
import RevealMount from "@/components/RevealMount";
import QuoteForm from "@/components/QuoteForm";
import { PhoneIcon, MailIcon, PinIcon, WhatsAppIcon, ClockIcon } from "@/components/Icons";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mwalimu Appliances Limited — call, WhatsApp, email, or send a quotation request for appliance repair, installation and maintenance.",
};

export default function ContactPage() {
  const waMessage = encodeURIComponent(
    "Hello Mwalimu Appliances, I'd like to request a service quote."
  );

  const contactCards = [
    {
      icon: PhoneIcon,
      label: "Call us",
      value: BRAND.phoneDisplay,
      href: `tel:${BRAND.phoneIntl}`,
    },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: BRAND.phoneDisplay,
      href: `https://wa.me/${BRAND.whatsapp}?text=${waMessage}`,
    },
    {
      icon: MailIcon,
      label: "Email",
      value: BRAND.email,
      href: `mailto:${BRAND.email}`,
    },
    {
      icon: PinIcon,
      label: "Service area",
      value: BRAND.serviceArea,
      href: undefined,
    },
  ];

  return (
    <>
      <RevealMount />

      <section className="relative overflow-hidden bg-navy-900 py-16 lg:py-20">
        <div className="grid-backdrop absolute inset-0 opacity-50" />
        <div className="container-page relative">
          <span className="reveal eyebrow text-xs text-gold-300">CONTACT</span>
          <h1 className="reveal reveal-delay-1 mt-3 max-w-2xl font-display text-4xl font-bold text-white sm:text-5xl">
            Let&rsquo;s talk about your equipment
          </h1>
          <p className="reveal reveal-delay-2 mt-5 max-w-xl text-lg text-navy-200">
            Fill in the form for a quote, or reach us directly — we usually
            respond within a couple of hours.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* Contact info column */}
          <div className="reveal space-y-4">
            {contactCards.map((c) => {
              const Icon = c.icon;
              const content = (
                <div className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-5 transition hover:border-gold/40 hover:shadow-md dark:border-navy-800 dark:bg-navy-900">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-800 text-gold dark:bg-navy-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-navy-400">
                      {c.label}
                    </p>
                    <p className="font-display text-base font-semibold text-navy-800 dark:text-white break-words">
                      {c.value}
                    </p>
                  </div>
                </div>
              );
              return c.href ? (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="block"
                >
                  {content}
                </a>
              ) : (
                <div key={c.label}>{content}</div>
              );
            })}

            <div className="flex items-center gap-4 rounded-2xl bg-gold/10 p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold text-navy-900">
                <ClockIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-navy-500 dark:text-navy-300">
                  Response Time
                </p>
                <p className="font-display text-base font-semibold text-navy-800 dark:text-white">
                  Fast — usually within 2 hours
                </p>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="reveal reveal-delay-1 rounded-3xl border border-navy-100 bg-white p-6 shadow-sm dark:border-navy-800 dark:bg-navy-900 sm:p-10">
            <h2 className="font-display text-2xl font-bold text-navy-800 dark:text-white">
              Request a Quotation
            </h2>
            <p className="mt-2 text-sm text-navy-500 dark:text-navy-300">
              Tell us what&rsquo;s wrong and where you&rsquo;re based — we&rsquo;ll get back to
              you with a clear quote.
            </p>
            <div className="mt-8">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
