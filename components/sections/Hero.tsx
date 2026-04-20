"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]; // expo out

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-end overflow-hidden bg-obsidian">
      {/* Background Video — cinematic, auto-playing, muted */}
      <div className="absolute inset-0 scale-105">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          poster="https://images.unsplash.com/photo-1543007631-283050bb3e8c?w=1920&h=1080&fit=crop&q=80"
        >
          <source src="/videos/yankee_hub_video.mp4" type="video/mp4" />
        </video>
        {/* Layered cinematic gradients */}
        <div className="absolute inset-0 bg-obsidian/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 via-transparent to-obsidian/40" />
      </div>

      {/* Grain overlay */}
      <div className="grain" />

      {/* Hero Content — bottom-aligned editorial layout */}
      <div className="relative z-10 w-full px-6 lg:px-12 pb-16 lg:pb-24 pt-48">
        <div className="mx-auto max-w-[1400px]">
          {/* Overline */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mb-6 flex items-center gap-4 overflow-hidden"
          >
            <span className="block h-px w-12 bg-gold" />
            <span className="font-overline text-gold">
              Lagos&apos;s Premier Wine Destination
            </span>
          </motion.div>

          {/* Oversized Display Title — the statement */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease }}
              className="font-display text-cream font-extrabold"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Where Every
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.65, ease }}
              className="font-display font-extrabold"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-warm to-gold">
                Pour
              </span>{" "}
              <span className="text-cream">Tells a Story</span>
            </motion.h1>
          </div>

          {/* Subheading + CTAs — horizontal layout on desktop */}
          <div className="mt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1, ease }}
              className="font-hero-sub text-cream/60 max-w-md"
            >
              Premium wines. Exclusive vibes. Unforgettable moments.
              <br className="hidden sm:block" />
              Curated for the discerning palate since 2020.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2, ease }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/collection"
                className="group inline-flex items-center justify-center gap-2 bg-gold px-8 py-4 font-accent text-sm font-semibold text-obsidian transition-all duration-300 hover:bg-cream hover:-translate-y-0.5 hover:shadow-[0_16px_48px_oklch(0.72_0.15_70/0.3)]"
              >
                Explore Collection
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border border-cream/20 px-8 py-4 font-accent text-sm font-semibold text-cream transition-all duration-300 hover:bg-cream/10 hover:border-cream/40"
              >
                Reserve Your Experience
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator — minimal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-cream/30"
      >
        <ChevronDown
          size={18}
          className="animate-[scroll-bounce_2s_ease-in-out_infinite]"
        />
      </motion.div>
    </section>
  );
}
