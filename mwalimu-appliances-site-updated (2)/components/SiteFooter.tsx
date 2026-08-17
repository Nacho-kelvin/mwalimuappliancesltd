import Link from "next/link";
import { GearWrenchMark, PhoneIcon, MailIcon, PinIcon } from "./Icons";
import { BRAND, NAV_LINKS, SERVICES } from "@/lib/constants";

export default function SiteFooter() {
  return (
    <footer className="bg-navy-900 text-navy-100">
      <div className="container-page grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <GearWrenchMark className="h-8 w-8 text-gold" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-bold text-white">MWALIMU</span>
              <span className="font-display text-[10px] font-semibold tracking-[0.18em] text-gold">
                APPLIANCES LIMITED
              </span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-navy-300">{BRAND.tagline}</p>
          <p className="mt-4 text-xs font-mono uppercase tracking-widest text-navy-400">
            {BRAND.serviceArea}
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Navigate
          </h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-navy-300 transition hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Services
          </h3>
          <ul className="mt-4 space-y-2.5">
            {SERVICES.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="text-sm text-navy-300 transition hover:text-gold"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={`tel:${BRAND.phoneIntl}`} className="flex items-center gap-2.5 text-sm text-navy-300 transition hover:text-gold">
                <PhoneIcon className="h-4 w-4 shrink-0 text-gold" />
                {BRAND.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2.5 text-sm text-navy-300 transition hover:text-gold break-all">
                <MailIcon className="h-4 w-4 shrink-0 text-gold" />
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5 text-sm text-navy-300">
              <PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {BRAND.serviceArea}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-700">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-navy-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="font-mono tracking-wide">EXPERT CARE. LASTING PERFORMANCE.</p>
        </div>
      </div>
    </footer>
  );
}
