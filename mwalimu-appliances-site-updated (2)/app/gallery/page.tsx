import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import RevealMount from "@/components/RevealMount";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A look at the industrial and commercial appliance systems Mwalimu Appliances Limited installs, repairs and maintains across Rift Valley and Central Kenya.",
};

const GALLERY_ITEMS = [
  {
    src: "/images/hero-technician.webp",
    alt: "Mwalimu Appliances Limited technician on-site beside an installed split air conditioning unit",
    caption: "Field technician, on-site AC installation",
    tag: "Air Conditioning",
    span: "row-span-2",
  },
  {
    src: "/images/plant-02.webp",
    alt: "Stainless steel industrial tanks and control units in a processing facility",
    caption: "Industrial cooling & process piping",
    tag: "Industrial",
    span: "",
  },
  {
    src: "/images/plant-01.webp",
    alt: "Close-up of stainless steel pipework and sensors on industrial equipment",
    caption: "Precision pipework & sensor diagnostics",
    tag: "Industrial",
    span: "",
  },
  {
    src: "/images/plant-03.webp",
    alt: "Automated industrial production line with control panels",
    caption: "Production-line equipment servicing",
    tag: "Industrial Appliances",
    span: "sm:col-span-2",
  },
  {
    src: "/images/poster.webp",
    alt: "Mwalimu Appliances Limited service overview — refrigeration, air conditioning, industrial repair and electrical diagnostics",
    caption: "Our full service overview",
    tag: "Company",
    span: "sm:col-span-2",
  },
];

export default function GalleryPage() {
  return (
    <>
      <RevealMount />

      <section className="relative overflow-hidden bg-navy-900 py-16 lg:py-20">
        <div className="grid-backdrop absolute inset-0 opacity-50" />
        <div className="container-page relative">
          <span className="reveal eyebrow text-xs text-gold-300">GALLERY</span>
          <h1 className="reveal reveal-delay-1 mt-3 max-w-2xl font-display text-4xl font-bold text-white sm:text-5xl">
            The systems we work on
          </h1>
          <p className="reveal reveal-delay-2 mt-5 max-w-xl text-lg text-navy-200">
            A look at the field work, equipment, and installations behind
            every Mwalimu Appliances job.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-page">
          <div className="grid auto-rows-[220px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item, i) => (
              <div
                key={item.src + i}
                className={`reveal reveal-delay-${(i % 4) + 1} group relative overflow-hidden rounded-2xl ${item.span}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="eyebrow text-[10px] text-gold-300">{item.tag}</span>
                  <p className="mt-1 font-display text-sm font-semibold text-white sm:text-base">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-50/60 py-16 dark:bg-navy-950">
        <div className="container-page reveal flex flex-col items-center gap-6 text-center">
          <SectionHeading
            eyebrow="LIKE WHAT YOU SEE"
            title="Let's get your equipment looking — and running — this good"
            align="center"
          />
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-navy-800 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gold hover:text-navy-900 dark:bg-gold dark:text-navy-900"
          >
            Request a Quote
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
