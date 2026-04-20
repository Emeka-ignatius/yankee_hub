# Yankee Hub: Design System & Component Library Documentation

## Overview

The Yankee Hub design system embodies the philosophy of **"Effortless Luxury"**—a seamless blend of premium aesthetics, sophisticated motion, and refined user experience. This system ensures visual and functional consistency across all digital touchpoints while maintaining the brand's commitment to exclusivity and elegance.

---

## 1. Design Principles

### Principle 1: Intentional Simplicity

Every element serves a purpose. Unnecessary decoration is removed, but essential details are refined. The design is clean without being cold, minimal without being sparse.

### Principle 2: Depth Through Subtlety

Luxury is conveyed through nuance—refined shadows, carefully chosen spacing, and sophisticated color relationships—rather than bold statements or heavy ornamentation.

### Principle 3: Motion as Communication

Animations and transitions are purposeful, guiding user attention and creating a sense of flow. Motion feels natural and refined, never jarring or excessive.

### Principle 4: Hierarchy Through Typography

Typography is the primary tool for establishing visual hierarchy and guiding user focus. Font choices, weights, and sizing create a clear information structure.

### Principle 5: Accessibility & Inclusivity

Premium design is accessible design. All elements meet WCAG standards, and the experience works seamlessly across devices and for users with varying abilities.

---

## 2. Color Palette

The color system is built on a foundation of luxury wine aesthetics, champagne elegance, and sophisticated neutrals.

### Primary Colors

| Color | Hex | OKLCH | Usage | Psychology |
| --- | --- | --- | --- | --- |
| **Deep Wine** | #4A0E0E | oklch(0.25 0.18 15) | Primary brand color, headings, CTAs, accents | Luxury, sophistication, richness, passion |
| **Champagne Gold** | #D4AF37 | oklch(0.72 0.15 70) | Highlights, premium signals, hover states | Elegance, exclusivity, celebration, warmth |
| **Obsidian Black** | #1A1A1A | oklch(0.08 0.01 0) | Text, deep backgrounds, high contrast | Authority, refinement, depth |
| **Soft Cream** | #F5F5DC | oklch(0.97 0.01 90) | Primary background, light text areas | Warmth, approachability, luxury neutral |

### Secondary Colors

| Color | Hex | Usage |
| --- | --- | --- |
| **Charcoal Gray** | #2D2D2D | Subtle backgrounds, secondary elements, text |
| **Light Taupe** | #E8E8E0 | Dividers, subtle backgrounds, borders |
| **Warm Gold** | #C9A961 | Muted accent, secondary highlights |

### Color Usage Guidelines

**Deep Wine (#4A0E0E):**

- Primary headings and section titles

- Call-to-action buttons (default state)

- Navigation elements

- Important text emphasis

- Borders and dividers (when prominent)

**Champagne Gold (#D4AF37):**

- Button hover states

- Icon accents

- Premium badges or labels

- Decorative elements

- Secondary CTAs

- Links and interactive elements

**Obsidian Black (#1A1A1A):**

- Body text (primary)

- Navigation text

- High-contrast backgrounds

- Deep shadows

- Serious, formal content

**Soft Cream (#F5F5DC):**

- Primary page background

- Card backgrounds

- Light text areas

- Hero section backgrounds (with overlay)

- Neutral spacing areas

### Accessibility Compliance

All color combinations meet WCAG AA standards for contrast:

- Deep Wine on Soft Cream: 10.2:1 contrast ratio ✓

- Champagne Gold on Deep Wine: 5.8:1 contrast ratio ✓

- Obsidian Black on Soft Cream: 14.1:1 contrast ratio ✓

---

## 3. Typography System

### Font Families

| Font | Type | Weight | Usage | Rationale |
| --- | --- | --- | --- | --- |
| **Playfair Display** | Serif | 700, 800 | Hero titles, primary headings | High-end, editorial, timeless elegance |
| **Cormorant Garamond** | Serif | 600, 700 | Section headings, subheadings | Sophisticated, refined, classic luxury |
| **Inter** | Sans-Serif | 400, 500, 600, 700 | Body text, UI elements, navigation | Modern, readable, professional |
| **Montserrat** | Sans-Serif | 500, 600 | Accent text, labels, CTAs | Contemporary, distinctive, geometric |

### Type Scale

The typography scale follows a modular approach, ensuring harmony across all text sizes:

| Level | Font | Size | Weight | Line Height | Usage |
| --- | --- | --- | --- | --- | --- |
| **Display** | Playfair Display | 3.5rem (56px) | 700 | 1.1 | Hero titles, major section headers |
| **Heading 1** | Playfair Display | 2.5rem (40px) | 700 | 1.2 | Page titles, primary sections |
| **Heading 2** | Cormorant Garamond | 2rem (32px) | 600 | 1.3 | Section headers, subsections |
| **Heading 3** | Cormorant Garamond | 1.5rem (24px) | 600 | 1.4 | Subheadings, card titles |
| **Body Large** | Inter | 1.125rem (18px) | 400 | 1.6 | Introductory text, feature copy |
| **Body Regular** | Inter | 1rem (16px) | 400 | 1.6 | Standard body text, descriptions |
| **Body Small** | Inter | 0.875rem (14px) | 400 | 1.5 | Secondary text, captions |
| **Label** | Montserrat | 0.875rem (14px) | 600 | 1.4 | Button text, labels, accents |
| **Caption** | Inter | 0.75rem (12px) | 500 | 1.5 | Metadata, timestamps, fine print |

### Typography Hierarchy

The hierarchy creates visual structure and guides user attention:

1. **Display Level** – Captures attention, establishes context

1. **Heading Levels** – Organize content into logical sections

1. **Body Text** – Delivers primary content

1. **Supporting Text** – Provides additional context or metadata

---

## 4. Spacing System

All spacing follows an 8px base unit, ensuring consistency and visual harmony:

| Scale | Value | Usage |
| --- | --- | --- |
| **xs** | 8px | Tight spacing, micro-interactions, component padding |
| **sm** | 16px | Small gaps, component internal spacing |
| **md** | 24px | Standard spacing between elements |
| **lg** | 48px | Section separation, major spacing |
| **xl** | 64px | Full-screen spacing, major breaks |
| **2xl** | 96px | Hero sections, page-level spacing |

### Application Examples

- **Button padding:** 12px (vertical) × 32px (horizontal) = 1.5 × 4 units

- **Card padding:** 24px = 3 units

- **Section margin:** 64px = 8 units

- **Text line-height:** 1.6 multiplier (ensures breathing room)

---

## 5. Component Library

### Button Component

**Primary Button (CTA)**

- Background: Deep Wine (#4A0E0E)

- Text: Soft Cream (#F5F5DC)

- Border: 2px Deep Wine

- Padding: 12px 32px

- Border-radius: 4px

- Font: Montserrat, 600, 14px

- Hover: Background → Champagne Gold, Text → Obsidian Black, Lift effect (translateY -2px)

- Active: Slight scale reduction (0.98)

**Secondary Button (Outline)**

- Background: Transparent

- Text: Deep Wine (#4A0E0E)

- Border: 2px Deep Wine

- Padding: 12px 32px

- Border-radius: 4px

- Hover: Background → Deep Wine, Text → Soft Cream

**Tertiary Button (Text-only)**

- Background: Transparent

- Text: Deep Wine (#4A0E0E)

- Border: None

- Underline: On hover

- Font: Inter, 500

### Card Component

- Background: White (#FFFFFF)

- Border: 1px Light Taupe (#E8E8E0)

- Border-radius: 4px

- Padding: 24px

- Box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08)

- Hover: Shadow → 0 16px 48px rgba(0, 0, 0, 0.12), Transform → translateY(-4px)

- Transition: All 0.3s ease

### Input Component

- Background: #F5F5F5

- Border: 1px #E5E5E5

- Border-radius: 4px

- Padding: 12px 16px

- Font: Inter, 400, 16px

- Focus: Border → Champagne Gold, Box-shadow → 0 0 0 3px rgba(212, 175, 55, 0.1)

### Navigation Component

- Background: Soft Cream (#F5F5DC)

- Text: Obsidian Black (#1A1A1A)

- Active link: Champagne Gold (#D4AF37)

- Hover: Text → Deep Wine, Underline → Champagne Gold

- Font: Inter, 500, 14px

### Badge/Label Component

- Background: Champagne Gold (#D4AF37)

- Text: Obsidian Black (#1A1A1A)

- Padding: 4px 12px

- Border-radius: 12px

- Font: Montserrat, 600, 12px

---

## 6. Elevation & Shadows

Shadows create depth and hierarchy through subtle layering:

| Level | Shadow | Usage |
| --- | --- | --- |
| **Subtle** | 0 2px 8px rgba(0, 0, 0, 0.08) | Cards, subtle elevation |
| **Medium** | 0 8px 24px rgba(0, 0, 0, 0.12) | Hover states, modals |
| **Deep** | 0 16px 48px rgba(0, 0, 0, 0.15) | Prominent elements, overlays |
| **Extra Deep** | 0 24px 64px rgba(0, 0, 0, 0.2) | Hero sections, full-screen overlays |

---

## 7. Border & Radius System

### Border Radius

| Size | Value | Usage |
| --- | --- | --- |
| **None** | 0px | Buttons, cards (sharp luxury aesthetic) |
| **Minimal** | 4px | Subtle softness, buttons |
| **Small** | 8px | Cards, inputs, containers |
| **Medium** | 12px | Larger containers, image frames |
| **Large** | 16px | Hero sections, major containers |
| **Full** | 9999px | Badges, circular elements |

### Border Styles

- **Primary borders:** 1px solid #E5E5E5 (subtle, neutral)

- **Accent borders:** 2px solid #D4AF37 (premium, attention-drawing)

- **Dark borders:** 1px solid #2D2D2D (high contrast, formal)

---

## 8. Responsive Design

The design system is built mobile-first, with careful attention to touch interactions and readability:

### Breakpoints

| Breakpoint | Width | Device | Adjustments |
| --- | --- | --- | --- |
| **Mobile** | < 768px | Phones | Single column, stacked layout, larger touch targets |
| **Tablet** | 768px–1024px | Tablets | Two-column grid, optimized spacing |
| **Desktop** | > 1024px | Desktops | Full multi-column layouts, horizontal scrolling, parallax effects |
| **Large Desktop** | > 1440px | Large screens | Maximum content width (1280px), centered layout |

### Responsive Typography

Font sizes scale fluidly using CSS `clamp()` to maintain readability across all screen sizes:

```css
.font-display {
  font-size: clamp(2rem, 5vw, 3.5rem);
}

.font-heading {
  font-size: clamp(1.5rem, 4vw, 2.5rem);
}
```

### Touch Targets

All interactive elements maintain a minimum 48px height for comfortable touch interaction on mobile devices.

---

## 9. Accessibility Standards

### Color Contrast

All text meets WCAG AA standards (4.5:1 minimum for normal text, 3:1 for large text).

### Focus States

All interactive elements have visible focus rings (minimum 2px, high contrast) for keyboard navigation:

```css
:focus-visible {
  outline: 2px solid #D4AF37;
  outline-offset: 2px;
}
```

### Motion Preferences

Respect user preferences for reduced motion:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Semantic HTML

All components use semantic HTML elements (`<button>`, `<nav>`, `<article>`, etc.) for proper screen reader interpretation.

### Alt Text & ARIA

All images include descriptive alt text. Complex components use ARIA labels and roles for clarity.

---

## 10. Design Tokens (CSS Variables)

All design decisions are encoded as CSS variables for consistency and maintainability:

```css
:root {
  /* Colors */
  --color-primary: #4A0E0E;
  --color-accent: #D4AF37;
  --color-background: #F5F5DC;
  --color-foreground: #1A1A1A;
  
  /* Typography */
  --font-display: 'Playfair Display', serif;
  --font-heading: 'Cormorant Garamond', serif;
  --font-body: 'Inter', sans-serif;
  --font-accent: 'Montserrat', sans-serif;
  
  /* Spacing */
  --spacing-xs: 8px;
  --spacing-sm: 16px;
  --spacing-md: 24px;
  --spacing-lg: 48px;
  --spacing-xl: 64px;
  
  /* Shadows */
  --shadow-subtle: 0 2px 8px rgba(0, 0, 0, 0.08);
  --shadow-medium: 0 8px 24px rgba(0, 0, 0, 0.12);
  --shadow-deep: 0 16px 48px rgba(0, 0, 0, 0.15);
  
  /* Transitions */
  --transition-fast: 0.15s ease;
  --transition-standard: 0.3s ease;
  --transition-slow: 0.5s ease;
}
```

---

## 11. Implementation Guidelines

### Do's

- Use the defined color palette consistently

- Apply the typography scale for all text

- Maintain spacing using the 8px grid

- Use components from the library

- Test for accessibility compliance

- Respect motion preferences

### Don'ts

- Mix fonts outside the defined system

- Create custom colors not in the palette

- Use arbitrary spacing values

- Ignore focus states or accessibility

- Animate excessively or without purpose

- Compromise on contrast for aesthetic reasons

---

## Conclusion

The Yankee Hub design system provides a comprehensive framework for creating a cohesive, luxurious digital experience. By adhering to these principles, colors, typography, and components, all digital touchpoints will reinforce the brand's positioning as a premium, sophisticated wine destination.

