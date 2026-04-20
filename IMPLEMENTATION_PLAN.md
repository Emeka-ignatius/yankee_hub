# Yankee Hub — Implementation Plan

## Project Overview

A luxury wine destination website built with **Next.js 16**, **React 19**, **Tailwind CSS 4**, **Framer Motion**, and **shadcn/ui**. The brand aesthetic is "Effortless Luxury" with a "Liquid Motion" animation philosophy.

## Decisions

| Decision | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS 4 + CSS variables (design tokens) |
| Animations | CSS for simple transitions, Framer Motion for scroll/stagger/parallax |
| Components | shadcn/ui (customized to match design system) |
| Data | Static (hardcoded arrays/constants) |
| Images | Unsplash placeholder URLs |
| Contact Form | UI only (no backend) |
| Blog Page | Not included (deferred) |

---

## Pages to Build

1. **Homepage** — Hero, Collection, VIP Lounge, Philosophy, Contact, Footer
2. **Collection/Catalog** — Filterable wine grid with sidebar
3. **About Us** — Brand story, team, values, commitment
4. **Events & Experiences** — Upcoming events, past events recap
5. **Contact & Location** — Map, contact info, form, socials

---

## Project Structure

```
app/
├── globals.css              # Design tokens + global styles
├── layout.tsx               # Root layout (fonts, metadata, Header/Footer)
├── page.tsx                 # Homepage
├── collection/
│   └── page.tsx             # Collection/Catalog page
├── about/
│   └── page.tsx             # About Us page
├── events/
│   └── page.tsx             # Events & Experiences page
├── contact/
│   └── page.tsx             # Contact & Location page
├── not-found.tsx            # 404 page
components/
├── ui/                      # shadcn/ui components (Button, Card, Input, Badge, etc.)
├── layout/
│   ├── Header.tsx           # Site navigation header
│   └── Footer.tsx           # Site footer
├── sections/
│   ├── Hero.tsx             # Homepage hero section
│   ├── CollectionPreview.tsx # Homepage collection preview
│   ├── VIPLounge.tsx        # Homepage VIP lounge section
│   ├── Philosophy.tsx       # Homepage philosophy section
│   ├── ContactSection.tsx   # Homepage contact section
│   ├── WineGrid.tsx         # Collection page wine grid
│   ├── WineFilters.tsx      # Collection page filters sidebar
│   ├── BrandStory.tsx       # About page brand story
│   ├── TeamSection.tsx      # About page team section
│   ├── ValuesSection.tsx    # About page values
│   ├── EventCard.tsx        # Events page event card
│   ├── PastEvents.tsx       # Events page past events gallery
│   └── ContactForm.tsx      # Contact page form
├── common/
│   ├── WineCard.tsx         # Reusable wine product card
│   ├── SectionHeading.tsx   # Reusable section title + subtitle
│   ├── ScrollReveal.tsx     # Scroll-triggered animation wrapper
│   └── ParallaxImage.tsx    # Parallax background image
lib/
├── constants.ts             # Site-wide constants (nav links, contact info)
├── data/
│   ├── wines.ts             # Wine catalog static data
│   ├── events.ts            # Events static data
│   └── team.ts              # Team members static data
├── utils.ts                 # Utility functions (cn helper, etc.)
├── fonts.ts                 # Font configuration
public/
├── images/                  # Any local images/icons
```

---

## Implementation Phases

### Phase 1: Foundation (Setup & Design System)

| # | Task | Details |
|---|---|---|
| 1.1 | Install dependencies | framer-motion, shadcn/ui (init), Google Fonts |
| 1.2 | Configure design tokens | CSS variables in globals.css (colors, typography, spacing, shadows, transitions) |
| 1.3 | Configure fonts | Playfair Display, Cormorant Garamond, Inter, Montserrat via next/font/google |
| 1.4 | Setup Tailwind theme | Extend Tailwind with design tokens (colors, fonts, spacing) |
| 1.5 | Install & customize shadcn/ui | Button, Card, Input, Badge components styled to design system |
| 1.6 | Build reusable components | SectionHeading, ScrollReveal, ParallaxImage |
| 1.7 | Build layout components | Header (with mobile nav), Footer |
| 1.8 | Create static data files | wines.ts, events.ts, team.ts, constants.ts |

### Phase 2: Homepage

| # | Task | Details |
|---|---|---|
| 2.1 | Hero section | Full-screen parallax bg, staggered headline/subheading/CTA, scroll indicator |
| 2.2 | Collection preview | 2-column wine card grid, slide-up stagger animation |
| 2.3 | VIP Lounge section | 2-col image gallery with hover scale, feature cards below |
| 2.4 | Philosophy section | Centered text with generous whitespace |
| 2.5 | Contact section | Contact info stack + WhatsApp/Instagram CTAs |
| 2.6 | Homepage integration | Assemble all sections, test scroll animations & responsive |

### Phase 3: Collection Page

| # | Task | Details |
|---|---|---|
| 3.1 | Wine card component | Image, name, producer, region, price, CTA |
| 3.2 | Filters sidebar | Region, price, type, occasion filters |
| 3.3 | Wine grid | 3-col desktop, 2-col tablet, 1-col mobile |
| 3.4 | Filtering logic | Client-side filtering with state |
| 3.5 | Page assembly | Header + filters + grid + pagination/load more |

### Phase 4: About Us Page

| # | Task | Details |
|---|---|---|
| 4.1 | Page hero | Title with brand tagline |
| 4.2 | Brand story section | 2-3 paragraphs, generous typography |
| 4.3 | Team section | Team cards with photo, bio, specialty |
| 4.4 | Values section | Icon + title + description grid |
| 4.5 | Commitment section | Quality assurance narrative |

### Phase 5: Events Page

| # | Task | Details |
|---|---|---|
| 5.1 | Events hero | Page title + intro |
| 5.2 | Upcoming events grid | 3-col event cards with date, title, register CTA |
| 5.3 | Past events gallery | 2-col photo grid with hover overlays |

### Phase 6: Contact Page

| # | Task | Details |
|---|---|---|
| 6.1 | Contact info section | Address, phone, hours with icons |
| 6.2 | Contact form | Name, email, phone, inquiry type, message (UI only) |
| 6.3 | Social links | WhatsApp, Instagram, Facebook CTAs |
| 6.4 | Map embed | Embedded Google Maps or static map image |

### Phase 7: Polish & QA

| # | Task | Details |
|---|---|---|
| 7.1 | Responsive testing | All pages at mobile/tablet/desktop/large desktop |
| 7.2 | Accessibility audit | Focus states, ARIA labels, contrast, semantic HTML |
| 7.3 | Animation polish | prefers-reduced-motion, timing tweaks, scroll behavior |
| 7.4 | SEO metadata | Page titles, descriptions, structured data |
| 7.5 | 404 page | Styled not-found page |
| 7.6 | Performance check | Image optimization, code splitting, bundle review |

---

## Design System Reference (Quick)

### Colors
| Token | Hex | OKLCH |
|---|---|---|
| Deep Wine | #4A0E0E | oklch(0.25 0.18 15) |
| Champagne Gold | #D4AF37 | oklch(0.72 0.15 70) |
| Obsidian Black | #1A1A1A | oklch(0.08 0.01 0) |
| Soft Cream | #F5F5DC | oklch(0.97 0.01 90) |
| Charcoal Gray | #2D2D2D | — |
| Light Taupe | #E8E8E0 | — |
| Warm Gold | #C9A961 | — |

### Fonts
| Font | Usage |
|---|---|
| Playfair Display (700, 800) | Hero titles, primary headings |
| Cormorant Garamond (600, 700) | Section headings, subheadings |
| Inter (400, 500, 600, 700) | Body text, UI, navigation |
| Montserrat (500, 600) | Labels, CTAs, accent text |

### Spacing (8px base)
xs=8, sm=16, md=24, lg=48, xl=64, 2xl=96

### Easing
- Ease-out: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` — entrances
- Ease-in-out: `cubic-bezier(0.42, 0, 0.58, 1)` — transitions
- Ease-in: `cubic-bezier(0.42, 0, 1, 1)` — exits

### Shadows
- Subtle: `0 2px 8px rgba(0,0,0,0.08)`
- Medium: `0 8px 24px rgba(0,0,0,0.12)`
- Deep: `0 16px 48px rgba(0,0,0,0.15)`
- Extra Deep: `0 24px 64px rgba(0,0,0,0.2)`
