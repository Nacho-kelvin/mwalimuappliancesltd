"use client";

import { useEffect, useState } from "react";

type Reading = {
  label: string;
  value: number;
  unit: string;
  target: number;
  status: "nominal" | "watch";
};

const READINGS: Reading[] = [
  { label: "COMPRESSOR TEMP", value: 4.2, unit: "°C", target: 4.5, status: "nominal" },
  { label: "SYSTEM PRESSURE", value: 118, unit: "PSI", target: 120, status: "nominal" },
  { label: "LOAD CURRENT", value: 12.6, unit: "A", target: 15, status: "nominal" },
];

/**
 * A glassmorphic control-panel readout, echoing the pressure gauges and
 * blue control boxes visible in the site's real machinery photography.
 * This is the hero's signature element.
 */
export default function DiagnosticPanel() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      className="glass reveal reveal-delay-2 w-full max-w-[300px] rounded-2xl p-5 shadow-glass sm:max-w-[320px]"
      role="group"
      aria-label="Live diagnostic readout"
    >
      <div className="flex items-center justify-between border-b border-gold/20 pb-3">
        <span className="eyebrow text-[10px] text-gold">SYSTEM DIAGNOSTICS</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-blink rounded-full bg-emerald-400" />
          <span className="font-mono text-[10px] text-emerald-300">LIVE</span>
        </span>
      </div>

      <div className="mt-4 space-y-4">
        {READINGS.map((r, i) => {
          const pct = Math.min(100, (r.value / r.target) * 100);
          return (
            <div key={r.label}>
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] tracking-wider text-navy-200">{r.label}</span>
                <span className="font-mono text-xs font-medium text-white">
                  {r.value}
                  <span className="text-navy-300">{r.unit}</span>
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-navy-700/70">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-600 to-gold transition-all duration-1000 ease-out"
                  style={{ width: mounted ? `${pct}%` : "0%", transitionDelay: `${i * 150}ms` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-lg bg-navy-700/50 px-3 py-2">
        <span className="font-mono text-[10px] text-navy-200">NEXT SERVICE</span>
        <span className="font-mono text-[11px] font-semibold text-gold">ON SCHEDULE</span>
      </div>
    </div>
  );
}
