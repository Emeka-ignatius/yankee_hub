"use client";

import { useState, useMemo } from "react";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { WineCard } from "@/components/common/WineCard";
import { wines, wineRegions, wineTypes } from "@/lib/data/wines";
import { cn } from "@/lib/utils";

export default function CollectionPage() {
  const [selectedType, setSelectedType] = useState("All Types");
  const [selectedRegion, setSelectedRegion] = useState("All Regions");

  const filtered = useMemo(() => {
    return wines.filter((wine) => {
      const typeMatch =
        selectedType === "All Types" || wine.type === selectedType;
      const regionMatch =
        selectedRegion === "All Regions" || wine.region === selectedRegion;
      return typeMatch && regionMatch;
    });
  }, [selectedType, selectedRegion]);

  return (
    <>
      {/* Page Header */}
      <section className="bg-charcoal py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="font-label text-xs text-gold tracking-[0.2em] mb-4">
              Our Selection
            </p>
            <h1
              className="font-display text-cream"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              The Collection
            </h1>
            <p className="mt-4 font-body-lg text-cream/70 max-w-lg mx-auto">
              Every bottle tells a story. Discover our meticulously curated
              selection of premium wines from the world&apos;s finest regions.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-taupe">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
            {/* Type Filter */}
            <div className="flex flex-wrap gap-2">
              {wineTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={cn(
                    "px-4 py-2 rounded-sm font-body-sm font-medium transition-all duration-200",
                    selectedType === type
                      ? "bg-wine text-cream"
                      : "bg-taupe/50 text-foreground hover:bg-wine/10"
                  )}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Region Filter */}
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="rounded-sm border border-taupe bg-background px-4 py-2 font-body-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold"
            >
              {wineRegions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Wine Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="font-h3 text-muted-foreground">
                No wines match your selection.
              </p>
              <button
                onClick={() => {
                  setSelectedType("All Types");
                  setSelectedRegion("All Regions");
                }}
                className="mt-4 font-body-sm text-gold hover:text-wine transition-colors"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((wine, i) => (
                <ScrollReveal key={wine.id} delay={i * 0.08}>
                  <WineCard
                    name={wine.name}
                    producer={wine.producer}
                    region={wine.region}
                    price={wine.price}
                    currency={wine.currency}
                    image={wine.image}
                    description={wine.description}
                  />
                </ScrollReveal>
              ))}
            </div>
          )}

          <div className="mt-8 text-center">
            <p className="font-caption text-muted-foreground">
              Showing {filtered.length} of {wines.length} wines
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
