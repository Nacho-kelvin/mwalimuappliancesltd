import Image from "next/image";
import Link from "next/link";
import RevealMount from "@/components/RevealMount";
import HeroSlider from "@/components/HeroSlider";
import SectionHeading from "@/components/SectionHeading";
import AnimatedStat from "@/components/AnimatedStat";
import {
  ArrowRightIcon,
  CheckIcon,
  ShieldCheckIcon,
  ClockIcon,
  TagIcon,
  PhoneIcon,
} from "@/components/Icons";
import { SERVICE_ICON_MAP } from "@/components/Icons";
import { BRAND, SERVICES, STATS, VALUE_PROPS } from "@/lib/constants";

export default function HomePage() {
  return (
    <>
      <RevealMount />

      {/* HERO — full-bleed split: solid panel left, edge-to-edge image slider right */}
      <section className="relative overflow-hidden bg-navy-900">
        <div className="grid lg:grid-cols-2 lg:items-stretch">
          <div className="grid-backdrop relative order-2 flex flex-col justify-center overflow-hidden px-6 py-16 sm:px-10 lg:order-1 lg:px-16 lg:py-0">
            <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

            <span className="reveal eyebrow relative inline-flex w-fit items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3 py-1.5 text-[11px] font-medium text-gold-300">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              SERVING {BRAND.serviceArea.toUpperCase()}
            </span>

            <h1 className="reveal reveal-delay-1 relative mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Powering performance.
              <br />
              <span className="text-gold">Delivering comfort.</span>
            </h1>

            <p className="reveal reveal-delay-2 relative mt-6 max-w-lg text-lg leading-relaxed text-navy-200">
              Professional repair, installation and maintenance of industrial
              and commercial appliances — refrigeration, air conditioning and
              electrical systems kept running by technicians who know the
              equipment inside out.
            </p>

            <div className="reveal reveal-delay-3 relative mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3.5 text-sm font-semibold text-navy-900 shadow-glow-gold transition hover:bg-gold-300"
              >
                Request a Quote
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${BRAND.phoneIntl}`}
                className="inline-flex items-center gap-2 rounded-md border border-navy-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-gold hover:text-gold"
              >
                <PhoneIcon className="h-4 w-4" />
                {BRAND.phoneDisplay}
              </a>
            </div>

            <div className="reveal reveal-delay-4 relative mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {["Experienced Technicians", "Reliable Service", "Fast Response"].map((t) => (
                <span key={t} className="flex items-center gap-2 text-sm text-navy-200">
                  <CheckIcon className="h-4 w-4 text-gold" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="reveal reveal-delay-1 relative order-1 min-h-[360px] sm:min-h-[440px] lg:order-2 lg:min-h-[600px]">
            <HeroSlider
              variant="bleed"
              slides={[
                {
                  src: "/images/hero-technician.webp",
                  alt: "Mwalimu Appliances Limited technician on-site next to an installed air conditioning unit",
                },
                {
                  src: "/images/plant-01.webp",
                  alt: "Industrial refrigeration piping and pump installation serviced by Mwalimu Appliances",
                },
                {
                  src: "/images/plant-02.webp",
                  alt: "Close-up of industrial motor and stainless steel piping in a processing plant",
                },
                {
                  src: "/images/plant-03.webp",
                  alt: "Automated industrial production line with electrical control panels",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* VALUE PROPS STRIP */}
      <section className="border-b border-navy-100 bg-white dark:border-navy-800 dark:bg-navy-900">
        <div className="container-page grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:py-12">
          {VALUE_PROPS.map((v, i) => (
            <div key={v.title} className={`reveal reveal-delay-${(i % 4) + 1} flex gap-4`}>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold">
                {i === 0 && <ShieldCheckIcon />}
                {i === 1 && <CheckIcon className="h-6 w-6" />}
                {i === 2 && <ClockIcon />}
                {i === 3 && <TagIcon />}
              </span>
              <div>
                <h3 className="font-display text-sm font-semibold text-navy-800 dark:text-white">
                  {v.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                  {v.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-navy-50/60 py-20 dark:bg-navy-950 lg:py-28">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="WHAT WE DO"
              title="Full-spectrum appliance care"
              description="From industrial cold rooms to a single split-unit AC, our technicians diagnose the fault, fix it right, and document the work."
            />
            <Link
              href="/services"
              className="reveal hidden items-center gap-2 text-sm font-semibold text-navy-700 hover:text-gold dark:text-navy-100 sm:flex"
            >
              View all services
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => {
              const Icon = SERVICE_ICON_MAP[s.icon];
              return (
                <Link
                  href={`/services#${s.slug}`}
                  key={s.slug}
                  id={s.slug}
                  className={`reveal reveal-delay-${(i % 4) + 1} group rounded-2xl border border-navy-100 bg-white p-6 transition hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg dark:border-navy-800 dark:bg-navy-900`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-gold transition group-hover:bg-gold group-hover:text-navy-900 dark:bg-navy-700">
                    <Icon />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy-800 dark:text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                    {s.short}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600 dark:text-gold">
                    Learn more
                    <ArrowRightIcon className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>

          <Link
            href="/services"
            className="reveal mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-navy-700 hover:text-gold dark:text-navy-100 sm:hidden"
          >
            View all services
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* STATS */}
      <section className="relative overflow-hidden bg-navy-800 py-16 dark:bg-navy-950">
        <div className="grid-backdrop absolute inset-0 opacity-40" />
        <div className="container-page relative grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className={`reveal reveal-delay-${i + 1} text-center lg:text-left`}>
              <span className="eyebrow block text-[10px] text-gold-400/80">{s.mono}</span>
              <div className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
                <AnimatedStat value={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-1 text-sm text-navy-300">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT TEASER W/ GALLERY */}
      <section className="py-20 lg:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
          <div className="reveal grid grid-cols-2 gap-4">
            <Image
              src="/images/plant-02.webp"
              alt="Industrial cooling system piping and control units serviced by Mwalimu Appliances"
              width={800}
              height={950}
              loading="lazy"
              sizes="(min-width: 1024px) 480px, 90vw"
              className="col-span-2 h-56 w-full rounded-2xl object-cover sm:h-72"
            />
            <Image
              src="/images/plant-01.webp"
              alt="Close-up of stainless steel industrial appliance piping"
              width={800}
              height={950}
              loading="lazy"
              sizes="(min-width: 1024px) 240px, 45vw"
              className="h-40 w-full rounded-2xl object-cover sm:h-52"
            />
            <Image
              src="/images/plant-03.webp"
              alt="Automated industrial equipment line maintained by Mwalimu Appliances technicians"
              width={800}
              height={950}
              loading="lazy"
              sizes="(min-width: 1024px) 240px, 45vw"
              className="h-40 w-full rounded-2xl object-cover sm:h-52"
            />
          </div>

          <div>
            <SectionHeading
              eyebrow="WHY MWALIMU APPLIANCES"
              title="Your trusted partner in appliance care"
              description="We keep your equipment running smoothly so you can focus on what matters most — whether that's a production line, a commercial kitchen, or a single cold room."
            />
            <ul className="reveal reveal-delay-1 mt-8 space-y-4">
              {[
                "Certified technicians with industrial-grade experience",
                "Transparent quotes — no hidden charges",
                "Genuine parts and documented workmanship",
                "Rapid response across Rift Valley & Central Kenya",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  <span className="text-sm text-navy-600 dark:text-navy-200">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="reveal reveal-delay-2 mt-8 inline-flex items-center gap-2 rounded-md bg-navy-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gold hover:text-navy-900 dark:bg-gold dark:text-navy-900"
            >
              More about us
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-gold">
        <div className="container-page reveal flex flex-col items-center gap-6 py-14 text-center lg:flex-row lg:justify-between lg:text-left">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
              Equipment down? Let&rsquo;s get it running.
            </h2>
            <p className="mt-2 text-navy-800/80">
              Call, WhatsApp, or send a quotation request — we respond fast.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-md bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-navy-700"
            >
              Request a Quote
            </Link>
            <a
              href={`tel:${BRAND.phoneIntl}`}
              className="rounded-md border-2 border-navy-900 px-6 py-3.5 text-sm font-semibold text-navy-900 transition hover:bg-navy-900 hover:text-white"
            >
              Call {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
