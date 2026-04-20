"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { team, values } from "@/lib/data/team";
import { Gem, Award, Users, Crown, Heart } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  gem: Gem,
  award: Award,
  users: Users,
  crown: Crown,
  heart: Heart,
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="font-label text-xs text-gold tracking-[0.2em] mb-4">
              Our Story
            </p>
            <h1
              className="font-display text-cream"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              About Yankee Hub
            </h1>
            <p className="mt-4 font-body-lg text-cream/70 max-w-lg mx-auto">
              More than a wine shop — a destination for those who appreciate the
              finer things in life.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[800px] px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title="Where Passion Meets Purpose"
              subtitle="Founded in the heart of Lagos, Yankee Hub was born from a simple belief: that exceptional wine deserves an exceptional setting."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p className="mt-8 font-body-lg text-muted-foreground leading-[1.8] text-center">
              What began as a personal passion for collecting rare vintages has
              evolved into Lagos&apos;s premier wine destination. At Yankee Hub,
              we combine the warmth of Nigerian hospitality with the
              sophistication of the world&apos;s finest wine cultures. Every bottle
              on our shelves has been handpicked by our team of certified
              sommeliers, each one a testament to our unwavering commitment to
              quality.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="mt-6 font-body-lg text-muted-foreground leading-[1.8] text-center">
              Our VIP lounge isn&apos;t just a space — it&apos;s an experience. A
              place where business leaders unwind, friendships deepen, and
              celebrations find their perfect setting. We believe that the
              right wine, in the right atmosphere, can transform any moment
              into a lasting memory.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24 bg-wine/5">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title="Meet the Team"
              subtitle="The passionate people behind Yankee Hub, dedicated to crafting your perfect wine experience."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <ScrollReveal key={member.id} delay={i * 0.15}>
                <div className="group text-center">
                  <div className="relative mx-auto h-64 w-64 overflow-hidden rounded-sm">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="256px"
                    />
                  </div>
                  <h3
                    className="mt-6 font-h3 font-semibold text-foreground"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {member.name}
                  </h3>
                  <p className="font-body-sm text-gold font-medium mt-1">
                    {member.role}
                  </p>
                  <p className="font-caption text-muted-foreground mt-1">
                    {member.specialty}
                  </p>
                  <p className="mt-3 font-body-sm text-muted-foreground max-w-xs mx-auto">
                    {member.bio}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title="Our Values"
              subtitle="The principles that guide everything we do at Yankee Hub."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, i) => {
              const Icon = iconMap[value.icon] ?? Gem;
              return (
                <ScrollReveal key={value.title} delay={i * 0.1}>
                  <div className="rounded-sm border border-taupe p-8 transition-all duration-300 hover:shadow-[var(--shadow-medium)] hover:-translate-y-1">
                    <Icon className="h-7 w-7 text-gold mb-4" />
                    <h3
                      className="font-h3 font-semibold text-foreground"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {value.title}
                    </h3>
                    <p className="mt-2 font-body-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
