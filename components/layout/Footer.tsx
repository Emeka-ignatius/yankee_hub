import Link from "next/link";
import { SITE_NAME, CONTACT, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-obsidian text-cream/80">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3
              className="text-xl font-bold text-cream mb-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {SITE_NAME}
            </h3>
            <p className="font-body-sm leading-relaxed text-cream/60 max-w-xs">
              Premium wines. Exclusive vibes. Unforgettable moments. Crafted
              with excellence for the discerning palate.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-label text-xs text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body-sm text-cream/60 hover:text-gold transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-label text-xs text-gold mb-4">Visit Us</h4>
            <address className="not-italic space-y-2 font-body-sm text-cream/60">
              <p>{CONTACT.address}</p>
              <p>{CONTACT.phone}</p>
              <p>{CONTACT.hours}</p>
            </address>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/10 pt-6 text-center">
          <p className="font-caption text-cream/40">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
