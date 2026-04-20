"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full liquid-glass-dark">
      <nav className="mx-auto flex h-18 max-w-[1400px] items-center justify-between px-6 lg:px-12">
        {/* Logo */}
        <Link href="/" className="relative flex-shrink-0">
          <Image
            src="/logo-transparent.png"
            alt="Yankee Hub"
            width={60}
            height={60}
            className="h-12 w-auto brightness-0 invert"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "font-body-sm font-medium transition-colors duration-200 hover:text-gold",
                  pathname === link.href
                    ? "text-gold"
                    : "text-cream/70"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center justify-center bg-gold px-6 py-2.5 font-accent text-sm font-semibold text-obsidian transition-all duration-300 hover:bg-cream hover:-translate-y-0.5 hover:shadow-[0_8px_32px_oklch(0.72_0.15_70/0.25)]"
        >
          Reserve Your Visit
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-cream"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-cream/5 bg-obsidian/95 backdrop-blur-xl">
          <ul className="flex flex-col px-6 py-4 gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "block py-3 font-body font-medium transition-colors duration-200 hover:text-gold",
                  pathname === link.href
                      ? "text-gold"
                      : "text-cream/70"
                  )}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-3">
              <Link
                href="/contact"
                className="block w-full text-center bg-gold px-6 py-3 font-accent text-sm font-semibold text-obsidian transition-all duration-300 hover:bg-cream"
                onClick={() => setMobileOpen(false)}
              >
                Reserve Your Visit
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
