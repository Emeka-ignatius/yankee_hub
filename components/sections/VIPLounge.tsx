"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { Wine, Sparkles, Users, Star } from "lucide-react";

const features = [
  {
    icon: Wine,
    title: "Premium Selection",
    description:
      "Rare and exclusive wines personally curated by our sommeliers.",
    number: "200+",
    numberLabel: "Labels",
  },
  {
    icon: Sparkles,
    title: "Exclusive Atmosphere",
    description:
      "An intimate setting designed for refined conversations.",
    number: "5★",
    numberLabel: "Experience",
  },
  {
    icon: Users,
    title: "Private Events",
    description:
      "Host celebrations in a space that exudes sophistication.",
    number: "50+",
    numberLabel: "Events Hosted",
  },
  {
    icon: Star,
    title: "VIP Treatment",
    description:
      "Personalized service tailored to your preferences.",
    number: "24/7",
    numberLabel: "Concierge",
  },
];

export function VIPLounge() {
  return (
    <section className="relative bg-obsidian text-cream overflow-hidden">
      {/* Full-bleed image with parallax feel */}
      <div className="relative h-[60vh] lg:h-[80vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=1920&h=1080&fit=crop&q=80"
          alt="Yankee Hub VIP Lounge — elegant ambiance with warm lighting"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/30 via-transparent to-obsidian" />

        {/* Centered overlay text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <ScrollReveal>
            <div className="text-center px-6">
              <p className="font-overline text-gold mb-4">The Experience</p>
              <h2
                className="font-h1 font-bold text-cream"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                The VIP Lounge
              </h2>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Content below image */}
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 py-20 lg:py-28">
        {/* Split: editorial text + feature grid */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left — editorial text block */}
          <div className="lg:w-2/5">
            <ScrollReveal>
              <p className="font-body-lg text-cream/60 leading-[1.8] mb-8">
                Step into a world where sophistication meets warmth. Yankee Hub
                is not just a destination — it is an experience designed for
                those who seek refinement, connection, and unforgettable moments.
              </p>
              <div className="divider-gold w-24 mb-8" />
              <p className="font-body text-cream/40 leading-relaxed">
                From intimate wine tastings to private celebrations, every detail
                of our lounge has been curated to create an atmosphere of
                understated luxury.
              </p>
            </ScrollReveal>
          </div>

          {/* Right — feature stats grid */}
          <div className="lg:w-3/5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-cream/5">
              {features.map((feature, i) => (
                <ScrollReveal key={feature.title} delay={i * 0.1}>
                  <div className="bg-obsidian p-8 lg:p-10 group transition-colors duration-500 hover:bg-charcoal">
                    <span
                      className="block text-4xl lg:text-5xl font-bold text-gold/80 mb-1"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {feature.number}
                    </span>
                    <span className="font-overline text-cream/30 mb-6 block">
                      {feature.numberLabel}
                    </span>
                    <h3
                      className="font-h3 font-semibold text-cream mb-2"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {feature.title}
                    </h3>
                    <p className="font-body-sm text-cream/40">
                      {feature.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Second image — smaller editorial accent */}
        <ScrollReveal delay={0.15}>
          <div className="mt-20 lg:mt-28 relative aspect-[21/9] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1560624052-449f5ddf0c31?w=1400&h=600&fit=crop&q=80"
              alt="Yankee Hub curated wine display and tasting bar"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-obsidian/30" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
