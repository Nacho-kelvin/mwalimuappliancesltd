"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GearWrenchMark, MenuIcon, CloseIcon, PhoneIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";
import { BRAND, NAV_LINKS } from "@/lib/constants";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_1px_0_rgba(11,29,51,0.08)] dark:bg-navy-900/90"
          : "bg-white dark:bg-navy-900"
      }`}
    >
      <div className="container-page flex h-[76px] items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label={`${BRAND.name} home`}>
          <GearWrenchMark className="h-9 w-9 text-gold" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[15px] font-bold tracking-tight text-navy-800 dark:text-white sm:text-lg">
              MWALIMU
            </span>
            <span className="font-display text-[10px] font-semibold tracking-[0.18em] text-gold sm:text-xs">
              APPLIANCES LIMITED
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-colors ${
                  active
                    ? "text-navy-800 dark:text-white"
                    : "text-navy-500 hover:text-navy-800 dark:text-navy-200 dark:hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${BRAND.phoneIntl}`}
            className="flex items-center gap-2 text-sm font-semibold text-navy-700 dark:text-navy-100"
          >
            <PhoneIcon className="h-4 w-4 text-gold" />
            {BRAND.phoneDisplay}
          </a>
          <ThemeToggle />
          <Link
            href="/contact"
            className="rounded-md bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gold hover:text-navy-900 dark:bg-gold dark:text-navy-900 dark:hover:bg-gold-300"
          >
            Get a Quote
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-navy-800 dark:text-white"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-navy-100 bg-white px-5 pb-6 pt-2 lg:hidden dark:border-navy-700 dark:bg-navy-900">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-3 text-base font-medium ${
                  pathname === link.href
                    ? "bg-navy-50 text-navy-900 dark:bg-navy-800 dark:text-white"
                    : "text-navy-600 dark:text-navy-200"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${BRAND.phoneIntl}`}
              className="mt-2 flex items-center gap-2 px-3 py-2 text-base font-semibold text-navy-700 dark:text-navy-100"
            >
              <PhoneIcon className="h-4 w-4 text-gold" />
              {BRAND.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="mt-2 rounded-md bg-navy-800 px-5 py-3 text-center text-base font-semibold text-white dark:bg-gold dark:text-navy-900"
            >
              Get a Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
