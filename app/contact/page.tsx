"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CONTACT } from "@/lib/constants";
import { MapPin, Phone, Clock, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message
    const text = `Hi Yankee Hub! My name is ${formData.name}. ${formData.message}`;
    const waUrl = `${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-charcoal py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="font-label text-xs text-gold tracking-[0.2em] mb-4">
              Get in Touch
            </p>
            <h1
              className="font-display text-cream"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Contact Us
            </h1>
            <p className="mt-4 font-body-lg text-cream/70 max-w-lg mx-auto">
              We&apos;d love to hear from you. Reach out to plan your visit,
              book an event, or simply say hello.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <ScrollReveal>
              <div>
                <h2
                  className="font-h2 font-semibold text-wine mb-6"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-body-sm font-medium text-foreground mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full rounded-sm border border-taupe bg-background px-4 py-3 font-body-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold transition-shadow"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-body-sm font-medium text-foreground mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-sm border border-taupe bg-background px-4 py-3 font-body-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold transition-shadow"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-body-sm font-medium text-foreground mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full rounded-sm border border-taupe bg-background px-4 py-3 font-body-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold transition-shadow"
                      placeholder="+234 800 000 0000"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block font-body-sm font-medium text-foreground mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full rounded-sm border border-taupe bg-background px-4 py-3 font-body-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gold transition-shadow resize-none"
                      placeholder="Tell us how we can help..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-sm bg-wine px-8 py-3 font-accent text-sm font-semibold text-cream transition-all duration-300 hover:bg-gold hover:text-obsidian hover:-translate-y-0.5 hover:shadow-[var(--shadow-medium)]"
                  >
                    Send via WhatsApp
                  </button>
                </form>
              </div>
            </ScrollReveal>

            {/* Contact Info & Map */}
            <ScrollReveal delay={0.2}>
              <div className="space-y-8">
                <div>
                  <h2
                    className="font-h2 font-semibold text-wine mb-6"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    Visit Us
                  </h2>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <MapPin className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                      <div>
                        <p className="font-body-sm font-medium text-foreground">
                          Address
                        </p>
                        <p className="font-body-sm text-muted-foreground">
                          {CONTACT.address}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Phone className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                      <div>
                        <p className="font-body-sm font-medium text-foreground">
                          Phone
                        </p>
                        <p className="font-body-sm text-muted-foreground">
                          {CONTACT.phone}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Clock className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                      <div>
                        <p className="font-body-sm font-medium text-foreground">
                          Hours
                        </p>
                        <p className="font-body-sm text-muted-foreground">
                          {CONTACT.hours}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Mail className="h-5 w-5 text-gold mt-0.5 shrink-0" />
                      <div>
                        <p className="font-body-sm font-medium text-foreground">
                          Email
                        </p>
                        <p className="font-body-sm text-muted-foreground">
                          {CONTACT.email}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social CTAs */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href={CONTACT.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-wine px-6 py-3 font-accent text-sm font-semibold text-cream transition-all duration-300 hover:bg-gold hover:text-obsidian"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </Link>
                  <Link
                    href={CONTACT.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-sm border-2 border-wine px-6 py-3 font-accent text-sm font-semibold text-wine transition-all duration-300 hover:bg-wine hover:text-cream"
                  >
                    Follow on Instagram
                  </Link>
                </div>

                {/* Map Embed */}
                <div className="overflow-hidden rounded-sm border border-taupe">
                  <iframe
                    title="Yankee Hub Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.8!2d3.28!3d6.46!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjcnMzYuMCJOIDPCsDE2JzQ4LjAiRQ!5e0!3m2!1sen!2sng!4v1"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
