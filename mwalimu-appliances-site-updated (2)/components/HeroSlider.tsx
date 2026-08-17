"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Slide = {
  src: string;
  alt: string;
};

const AUTOPLAY_MS = 4500;

export default function HeroSlider({
  slides,
  variant = "card",
}: {
  slides: Slide[];
  /** "card" = rounded floating card (default). "bleed" = full-bleed edge-to-edge panel. */
  variant?: "card" | "bleed";
}) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const startTimer = useCallback(() => {
    clearTimer();
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, AUTOPLAY_MS);
  }, [slides.length]);

  useEffect(() => {
    startTimer();
    return clearTimer;
  }, [startTimer]);

  const go = (next: number) => {
    setIndex(((next % slides.length) + slides.length) % slides.length);
    startTimer();
  };

  const isBleed = variant === "bleed";

  return (
    <div
      className={
        isBleed
          ? "group relative h-full min-h-[360px] w-full overflow-hidden bg-navy-800"
          : "group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-navy-800 sm:aspect-[3/2.5] lg:aspect-[4/3.4]"
      }
      role="region"
      aria-label="Featured work gallery"
    >
      {slides.map((slide, i) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={i === 0}
          loading={i === 0 ? undefined : "lazy"}
          sizes={isBleed ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 560px, 100vw"}
          className={`object-cover transition-opacity duration-700 ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />

      {isBleed ? (
        <>
          {/* Bottom-right control cluster, matching a bordered pill toolbar */}
          <div className="absolute bottom-5 right-5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous image"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-white/50 bg-navy-900/30 text-white backdrop-blur transition hover:bg-navy-900/60"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="flex items-center gap-1.5 rounded-md border border-white/50 bg-navy-900/30 px-3 py-2.5 backdrop-blur">
              {slides.map((slide, i) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === index}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-5 bg-gold" : "w-1.5 bg-white/60 hover:bg-white/90"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next image"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-white/50 bg-navy-900/30 text-white backdrop-blur transition hover:bg-navy-900/60"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </>
      ) : (
        <>
          {/* Arrows */}
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-navy-900/40 text-white opacity-0 backdrop-blur transition hover:bg-navy-900/70 focus-visible:opacity-100 group-hover:opacity-100"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next image"
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-navy-900/40 text-white opacity-0 backdrop-blur transition hover:bg-navy-900/70 focus-visible:opacity-100 group-hover:opacity-100"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? "w-5 bg-gold" : "w-1.5 bg-white/60 hover:bg-white/90"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
