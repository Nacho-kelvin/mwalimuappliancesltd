import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import RevealMount from "@/components/RevealMount";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRightIcon, CheckIcon, ShieldCheckIcon, ClockIcon, TagIcon } from "@/components/Icons";
import { BRAND, VALUE_PROPS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Mwalimu Appliances Limited — certified technicians delivering expert repair, installation and maintenance of industrial and commercial appliances across Rift Valley and Central Kenya.",
};

const TIMELINE = [
  {
    period: "Foundation",
    title: "Built on hands-on technical expertise",
    text: "Mwalimu Appliances Limited was founded to bring certified, reliable appliance servicing to businesses that can't afford downtime — from cold rooms to production-line equipment.",
  },
  {
    period: "Growth",
    title: "Expanding across Rift Valley & Central Kenya",
    text: "As word spread on the quality of our workmanship, our service area grew to cover commercial kitchens, factories, and residential clients across the region.",
  },
  {
    period: "Today",
    title: "A full-spectrum appliance care team",
    text: "Today we handle refrigeration, air conditioning, industrial appliance repair, electrical diagnostics, and full installation & commissioning — all backed by a satisfaction guarantee.",
  },
];

export default function AboutPage() {
  return (
    <>
      <RevealMount />

      {/* PAGE HERO */}
      <section className="relative overflow-hidden bg-navy-900 py-16 lg:py-20">
        <div className="grid-backdrop absolute inset-0 opacity-50" />
        <div className="container-page relative">
          <span className="reveal eyebrow text-xs text-gold-300">ABOUT US</span>
          <h1 className="reveal reveal-delay-1 mt-3 max-w-2xl font-display text-4xl font-bold text-white sm:text-5xl">
            Expert care. Lasting performance.
          </h1>
          <p className="reveal reveal-delay-2 mt-5 max-w-xl text-lg text-navy-200">
            We&rsquo;re a team of certified technicians who treat every appliance
            like it&rsquo;s keeping someone&rsquo;s business running — because it usually is.
          </p>
        </div>
      </section>

      {/* STORY + PROFILE PHOTO */}
      <section className="py-20 lg:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="reveal relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-3xl border border-navy-100 dark:border-navy-800">
              <Image
                src="/images/hero-technician.webp"
                alt="Mwalimu Appliances Limited certified technician profile"
                width={824}
                height={880}
                className="h-[420px] w-full object-cover sm:h-[500px]"
              />
            </div>
            <div className="glass absolute -bottom-6 -right-4 rounded-xl px-5 py-4 shadow-glass sm:-right-8">
              <p className="font-display text-2xl font-bold text-white">100%</p>
              <p className="font-mono text-[10px] tracking-wider text-navy-200">
                CERTIFIED TECHNICIANS
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="OUR STORY"
              title="Reliable appliance care, built on real technical skill"
              description="Mwalimu Appliances Limited was founded on a simple principle: appliance breakdowns should be diagnosed correctly the first time, repaired properly, and documented clearly. That approach has made us a trusted partner for businesses and households across Rift Valley and Central Kenya."
            />
            <p className="reveal reveal-delay-1 mt-5 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
              Our technicians work across industrial refrigeration, commercial
              air conditioning, production-line equipment, and the electrical
              systems that keep it all running — backed by genuine parts and
              a satisfaction guarantee on every job.
            </p>
            <Link
              href="/services"
              className="reveal reveal-delay-2 mt-8 inline-flex items-center gap-2 rounded-md bg-navy-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gold hover:text-navy-900 dark:bg-gold dark:text-navy-900"
            >
              See our services
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* MISSION / VALUES */}
      <section className="bg-navy-50/60 py-20 dark:bg-navy-950 lg:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="WHAT DRIVES US"
            title="Quality work. Affordable prices. Customer satisfaction."
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PROPS.map((v, i) => (
              <div
                key={v.title}
                className={`reveal reveal-delay-${(i % 4) + 1} rounded-2xl border border-navy-100 bg-white p-6 text-center dark:border-navy-800 dark:bg-navy-900`}
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold">
                  {i === 0 && <ShieldCheckIcon />}
                  {i === 1 && <CheckIcon className="h-6 w-6" />}
                  {i === 2 && <ClockIcon />}
                  {i === 3 && <TagIcon />}
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-navy-800 dark:text-white">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="OUR JOURNEY" title="How we got here" align="center" />
          <div className="relative mx-auto mt-14 max-w-3xl">
            <div className="absolute left-[15px] top-2 bottom-2 w-px bg-navy-100 dark:bg-navy-700 sm:left-1/2" />
            <div className="space-y-12">
              {TIMELINE.map((item, i) => (
                <div
                  key={item.period}
                  className={`reveal reveal-delay-${i + 1} relative flex flex-col gap-2 pl-10 sm:grid sm:grid-cols-2 sm:gap-10 sm:pl-0 ${
                    i % 2 === 1 ? "sm:text-right" : ""
                  }`}
                >
                  <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-gold text-navy-900 sm:left-1/2 sm:-translate-x-1/2">
                    <span className="h-2 w-2 rounded-full bg-navy-900" />
                  </span>
                  <div className={i % 2 === 1 ? "sm:col-start-1 sm:row-start-1" : "sm:col-start-2 sm:row-start-1"}>
                    <span className="eyebrow text-xs text-gold-600 dark:text-gold">{item.period}</span>
                    <h3 className="mt-1 font-display text-lg font-semibold text-navy-800 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-900 py-16">
        <div className="container-page reveal flex flex-col items-center gap-6 text-center">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Ready to work with a team you can trust?
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-md bg-gold px-6 py-3.5 text-sm font-semibold text-navy-900 transition hover:bg-gold-300"
            >
              Get in touch
            </Link>
            <a
              href={`tel:${BRAND.phoneIntl}`}
              className="rounded-md border border-navy-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-gold hover:text-gold"
            >
              Call {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
