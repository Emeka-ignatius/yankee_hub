"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { upcomingEvents, pastEvents } from "@/lib/data/events";
import { Calendar, Clock, Users, MapPin } from "lucide-react";

export default function EventsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="font-label text-xs text-gold tracking-[0.2em] mb-4">
              Experiences
            </p>
            <h1
              className="font-display text-cream"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Events & Tastings
            </h1>
            <p className="mt-4 font-body-lg text-cream/70 max-w-lg mx-auto">
              Join us for exclusive wine tastings, themed evenings, and private
              gatherings crafted for the discerning palate.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title="Upcoming Events"
              subtitle="Reserve your spot at our next exclusive gathering."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, i) => (
              <ScrollReveal key={event.id} delay={i * 0.1}>
                <div className="group overflow-hidden rounded-sm border border-taupe bg-card transition-all duration-300 shadow-[var(--shadow-subtle)] hover:shadow-[var(--shadow-deep)] hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                    />
                    <div className="absolute top-4 left-4 bg-wine/90 backdrop-blur-sm px-3 py-1.5 rounded-sm">
                      <span className="font-caption font-semibold text-cream">
                        {event.type}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3
                      className="font-h3 font-semibold text-foreground"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {event.title}
                    </h3>
                    <p className="mt-2 font-body-sm text-muted-foreground line-clamp-2">
                      {event.description}
                    </p>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center gap-2 font-caption text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5 text-gold" />
                        {new Date(event.date).toLocaleDateString("en-NG", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                      <div className="flex items-center gap-2 font-caption text-muted-foreground">
                        <Clock className="h-3.5 w-3.5 text-gold" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-2 font-caption text-muted-foreground">
                        <Users className="h-3.5 w-3.5 text-gold" />
                        {event.capacity} guests max
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-accent font-semibold text-wine">
                        {event.price}
                      </span>
                      <button className="font-label text-xs text-gold hover:text-wine transition-colors duration-200">
                        Reserve Spot →
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Past Events Gallery */}
      <section className="py-16 lg:py-24 bg-wine/5">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              title="Past Events"
              subtitle="A glimpse into the unforgettable evenings we've hosted."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {pastEvents.map((event, i) => (
              <ScrollReveal key={event.id} delay={i * 0.1}>
                <div className="group relative aspect-square overflow-hidden rounded-sm">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/60 transition-all duration-300 flex items-end p-4">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="font-body-sm font-semibold text-cream">
                        {event.title}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
