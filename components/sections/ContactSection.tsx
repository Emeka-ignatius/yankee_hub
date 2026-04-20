"use client";

import { ScrollReveal } from "@/components/common/ScrollReveal";
import { CONTACT } from "@/lib/constants";
import Link from "next/link";

export function ContactSection() {
  return (
    <section className="relative bg-obsidian text-cream py-28 lg:py-40 overflow-hidden">
      {/* Grain */}
      <div className="grain" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12">
          {/* Left — oversized CTA headline */}
          <div className="lg:w-3/5">
            <ScrollReveal>
              <p className="font-overline text-gold mb-6">Get In Touch</p>
              <h2
                className="font-h1 lg:font-display font-bold text-cream leading-[1.05]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Ready for an
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-warm to-gold">
                  Extraordinary
                </span>
                <br />
                Experience?
              </h2>
            </ScrollReveal>
          </div>

          {/* Right — contact info + CTAs */}
          <div className="lg:w-2/5">
            <ScrollReveal delay={0.15}>
              <p className="font-body text-cream/50 mb-8 leading-relaxed">
                Whether you&apos;re looking to explore our collection, plan a
                private event, or simply enjoy an evening of refinement — we&apos;d
                love to hear from you.
              </p>
              <div className="space-y-4 mb-10">
                <p className="font-body-sm text-cream/40">{CONTACT.address}</p>
                <p className="font-body-sm text-cream/40">{CONTACT.phone}</p>
                <p className="font-body-sm text-cream/40">{CONTACT.hours}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gold px-8 py-4 font-accent text-sm font-semibold text-obsidian transition-all duration-300 hover:bg-cream hover:-translate-y-0.5 hover:shadow-[0_16px_48px_oklch(0.72_0.15_70/0.3)]"
                >
                  WhatsApp Us
                  <span className="text-lg">→</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center border border-cream/20 px-8 py-4 font-accent text-sm font-semibold text-cream transition-all duration-300 hover:bg-cream/10 hover:border-cream/40"
                >
                  Contact Page
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
