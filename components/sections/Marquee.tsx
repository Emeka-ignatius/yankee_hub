"use client";

import { ScrollReveal } from "@/components/common/ScrollReveal";

const marqueeItems = [
  "Bordeaux",
  "Napa Valley",
  "Tuscany",
  "Champagne",
  "Stellenbosch",
  "Rioja",
  "Burgundy",
  "Marlborough",
];

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems]; // duplicate for seamless loop

  return (
    <section className="relative overflow-hidden bg-obsidian py-6 border-y border-cream/5">
      <ScrollReveal>
        <div
          className="flex items-center gap-12 whitespace-nowrap"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          <div className="flex items-center gap-12 animate-[marquee_30s_linear_infinite]">
            {items.map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="flex items-center gap-12"
              >
                <span
                  className="text-cream/20 font-semibold tracking-[0.15em] uppercase text-sm"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {item}
                </span>
                <span className="text-gold/40 text-xs">✦</span>
              </span>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
