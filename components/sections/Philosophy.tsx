"use client";

import { ScrollReveal } from "@/components/common/ScrollReveal";

export function Philosophy() {
  return (
    <section className="py-28 lg:py-40 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
          {/* Left — oversized pull-quote */}
          <div className="lg:w-1/2 lg:sticky lg:top-32">
            <ScrollReveal>
              <p className="font-overline text-gold mb-6">Our Philosophy</p>
              <blockquote
                className="font-h2 font-semibold text-foreground leading-[1.15]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                &ldquo;We don&apos;t follow trends.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-wine to-wine/60">
                  We curate timeless
                </span>
                <br />
                experiences.&rdquo;
              </blockquote>
              <div className="divider-gold w-16 mt-8" />
            </ScrollReveal>
          </div>

          {/* Right — editorial prose */}
          <div className="lg:w-1/2 lg:pt-4">
            <ScrollReveal delay={0.15}>
              <p className="font-body-lg text-muted-foreground leading-[1.9] mb-8">
                At Yankee Hub, we believe that wine is more than a beverage —
                it is an experience, a story waiting to be told. Every bottle in
                our collection has been meticulously selected for its character,
                quality, and ability to elevate a moment from ordinary to
                extraordinary.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.25}>
              <p className="font-body text-muted-foreground/70 leading-[1.9]">
                From the sun-drenched vineyards of Bordeaux to the rolling hills
                of Tuscany, each selection reflects our unwavering commitment to
                excellence and our deep respect for the artisans who craft these
                remarkable wines. This is not a business of volume — it is a
                pursuit of perfection.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
