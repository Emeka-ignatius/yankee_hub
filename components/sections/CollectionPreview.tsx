"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { wines } from "@/lib/data/wines";
import Link from "next/link";

export function CollectionPreview() {
  const featured = wines.filter((w) => w.featured).slice(0, 2);

  return (
    <section className="py-24 lg:py-36 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        {/* Section header — editorial style */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 lg:mb-24">
          <ScrollReveal>
            <div>
              <p className="font-overline text-gold mb-4">The Collection</p>
              <h2
                className="font-h2 font-semibold text-foreground"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Curated for the
                <br />
                Discerning Palate
              </h2>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <p className="font-body text-muted-foreground max-w-md lg:text-right">
              Every bottle in our collection has been meticulously selected for
              its character, quality, and ability to elevate a moment from
              ordinary to extraordinary.
            </p>
          </ScrollReveal>
        </div>

        {/* Editorial wine cards — large asymmetric layout */}
        <div className="space-y-20 lg:space-y-32">
          {featured.map((wine, i) => (
            <ScrollReveal key={wine.id} delay={0.1}>
              <div
                className={`flex flex-col gap-8 lg:gap-16 ${
                  i % 2 === 0
                    ? "lg:flex-row"
                    : "lg:flex-row-reverse"
                } items-center`}
              >
                {/* Image — dramatic scale */}
                <div className="relative w-full lg:w-3/5 aspect-[3/4] lg:aspect-[4/5] overflow-hidden group">
                  <Image
                    src={wine.image}
                    alt={`${wine.name} by ${wine.producer}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent" />
                  {/* Oversized number overlay */}
                  <span
                    className="absolute bottom-4 right-6 text-[8rem] lg:text-[12rem] font-extrabold leading-none text-cream/[0.06] select-none"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    0{i + 1}
                  </span>
                </div>

                {/* Info — editorial typography */}
                <div className="w-full lg:w-2/5 flex flex-col justify-center">
                  <span className="font-overline text-gold mb-3">
                    {wine.region} · {wine.country}
                  </span>
                  <h3
                    className="font-h1 font-semibold text-foreground mb-4"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {wine.name}
                  </h3>
                  <p className="font-body text-muted-foreground leading-relaxed mb-6 max-w-sm">
                    {wine.description}
                  </p>
                  <div className="flex items-center gap-6 mb-8">
                    <span
                      className="text-2xl font-semibold text-wine"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {wine.currency}{wine.price.toLocaleString()}
                    </span>
                    <span className="h-px flex-1 bg-taupe max-w-[80px]" />
                    <span className="font-caption text-muted-foreground">
                      {wine.year}
                    </span>
                  </div>
                  <p className="font-caption text-muted-foreground italic">
                    {wine.tastingNotes}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* View All CTA */}
        <ScrollReveal delay={0.2}>
          <div className="mt-20 lg:mt-28 text-center">
            <Link
              href="/collection"
              className="group inline-flex items-center gap-3 font-overline text-foreground hover:text-gold transition-colors duration-300"
            >
              <span className="h-px w-8 bg-gold transition-all duration-300 group-hover:w-12" />
              View Full Collection
              <span className="h-px w-8 bg-gold transition-all duration-300 group-hover:w-12" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
