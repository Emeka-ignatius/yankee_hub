# Yankee Hub: Wireframes & Layout Specifications

## Overview

This document provides detailed wireframe specifications and layout guidelines for all key pages of the Yankee Hub website. Each section includes layout structure, component placement, spacing, and responsive behavior across mobile, tablet, and desktop viewports.

---

## 1. Homepage Layout

### Hero Section

**Desktop Layout (> 1024px)**
- Full-screen section (100vh minimum)
- Background image with parallax effect (wine pour or lounge ambiance)
- Overlay: Semi-transparent dark gradient (0–40% opacity)
- Content centered vertically and horizontally
- Hero content width: max 800px

**Content Structure:**
```
┌─────────────────────────────────────────┐
│                                         │
│         [Background Image]              │
│         [Dark Overlay]                  │
│                                         │
│           Yankee Hub                    │
│      Where Every Pour Tells a Story     │
│   Premium wines. Exclusive vibes.       │
│   Unforgettable moments.                │
│                                         │
│        [Explore Collection CTA]         │
│                                         │
│           [Scroll Indicator]            │
│                                         │
└─────────────────────────────────────────┘
```

**Spacing:**
- Top padding: 20% of viewport height
- Bottom padding: 20% of viewport height
- Headline to subheading: 16px
- Subheading to description: 24px
- Description to CTA: 32px

**Tablet Layout (768px–1024px)**
- Full-screen section (80vh minimum)
- Centered content with adjusted font sizes
- Hero content width: max 600px

**Mobile Layout (< 768px)**
- Full-screen section (70vh minimum)
- Centered content with mobile-optimized font sizes
- Hero content width: 90% with 16px padding
- Scroll indicator: Smaller, more subtle

---

### Collection Section

**Desktop Layout**
- Container: max-width 1280px, centered, padding 64px horizontal
- Grid: 2-column layout
- Card dimensions: 400px width × 500px height (image) + 150px (text)
- Gap between cards: 48px

**Content Structure:**
```
┌──────────────────────────────────────────────────┐
│                                                  │
│              The Collection                      │
│   Curated selections of premium wines...         │
│                                                  │
│  ┌──────────────────┐  ┌──────────────────┐    │
│  │                  │  │                  │    │
│  │   Wine Image 1   │  │   Wine Image 2   │    │
│  │                  │  │                  │    │
│  ├──────────────────┤  ├──────────────────┤    │
│  │ Wine Name        │  │ Wine Name        │    │
│  │ Description      │  │ Description      │    │
│  │ [Learn More]     │  │ [Learn More]     │    │
│  └──────────────────┘  └──────────────────┘    │
│                                                  │
└──────────────────────────────────────────────────┘
```

**Spacing:**
- Section padding: 64px top/bottom, 32px sides
- Section title to content: 48px
- Card padding: 24px
- Image height: 380px
- Text area height: 120px

**Tablet Layout (768px–1024px)**
- Grid: 2-column layout maintained
- Card dimensions: 300px width × 400px height (image)
- Gap between cards: 32px
- Container padding: 48px

**Mobile Layout (< 768px)**
- Grid: 1-column layout (stacked)
- Card dimensions: Full width (90% with 16px padding)
- Card image height: 300px
- Gap between cards: 24px
- Container padding: 24px

---

### VIP Lounge Section

**Desktop Layout**
- Container: max-width 1280px, centered
- Grid: 2-column image gallery
- Image dimensions: 560px × 420px each
- Gap between images: 32px

**Content Structure:**
```
┌──────────────────────────────────────────────────┐
│                                                  │
│              The VIP Lounge                      │
│   Experience the ambiance of Yankee Hub...       │
│                                                  │
│  ┌──────────────────┐  ┌──────────────────┐    │
│  │                  │  │                  │    │
│  │   Lounge Image   │  │   Lounge Image   │    │
│  │      1           │  │      2           │    │
│  │                  │  │                  │    │
│  └──────────────────┘  └──────────────────┘    │
│                                                  │
│  ┌──────────────────┐  ┌──────────────────┐    │
│  │  Premium         │  │  Exclusive       │    │
│  │  Selection       │  │  Atmosphere      │    │
│  └──────────────────┘  └──────────────────┘    │
│                                                  │
└──────────────────────────────────────────────────┘
```

**Spacing:**
- Section padding: 64px top/bottom
- Title to gallery: 48px
- Gallery gap: 32px
- Features grid gap: 24px
- Feature card padding: 24px

**Tablet Layout**
- Grid: 2-column maintained
- Image dimensions: 400px × 320px
- Gap: 24px

**Mobile Layout**
- Grid: 1-column stacked
- Image dimensions: Full width (90%)
- Image height: 250px
- Gap: 16px

---

### Philosophy Section

**Desktop Layout**
- Container: max-width 800px, centered
- Text-only section with generous whitespace
- Padding: 96px top/bottom

**Content Structure:**
```
┌──────────────────────────────────────────────────┐
│                                                  │
│                                                  │
│              Something Different                │
│                                                  │
│  Yankee Hub is more than just a wine store...   │
│  [Paragraph 1]                                   │
│                                                  │
│  Every bottle in our collection tells a story...│
│  [Paragraph 2]                                  │
│                                                  │
│                                                  │
└──────────────────────────────────────────────────┘
```

**Spacing:**
- Section padding: 96px top/bottom, 32px sides
- Title to content: 48px
- Paragraph to paragraph: 32px
- Line height: 1.8 (generous for readability)

**Tablet Layout**
- Container: max-width 600px
- Padding: 64px top/bottom

**Mobile Layout**
- Container: 90% width with 16px padding
- Padding: 48px top/bottom

---

### Contact Section

**Desktop Layout**
- Container: max-width 800px, centered
- Contact information in vertical stack
- Buttons in horizontal row (side-by-side)

**Content Structure:**
```
┌──────────────────────────────────────────────────┐
│                                                  │
│                  Visit Us                        │
│                                                  │
│  📍 Location                                     │
│     31 3rd Ave, Festac Town...                  │
│                                                  │
│  📞 Phone                                        │
│     +234 812 536 4298                           │
│                                                  │
│  ⏰ Hours                                        │
│     Open from 9:00 AM                           │
│                                                  │
│  [WhatsApp Button]  [Instagram Button]          │
│                                                  │
└──────────────────────────────────────────────────┘
```

**Spacing:**
- Section padding: 64px top/bottom
- Title to content: 48px
- Contact item spacing: 32px
- Icon width: 24px
- Buttons to content: 48px
- Button gap: 16px

**Tablet Layout**
- Buttons in row (maintained)
- Padding: 48px

**Mobile Layout**
- Buttons stack vertically
- Button width: 100%
- Button gap: 12px
- Padding: 32px

---

### Footer

**Desktop Layout**
- Full width
- Background: Obsidian Black
- Content: Centered, max-width 1280px
- Padding: 32px

**Content Structure:**
```
┌──────────────────────────────────────────────────┐
│ © 2026 Yankee Hub. All rights reserved.          │
│ Crafted with excellence for the discerning...    │
└──────────────────────────────────────────────────┘
```

**Spacing:**
- Padding: 32px
- Text alignment: Center
- Font size: 14px

**Tablet & Mobile Layout**
- Padding: 24px
- Font size: 12px

---

## 2. Collection/Catalog Page

**Page Layout**
- Header section with title and filters
- Main content area with wine cards grid
- Sidebar (desktop only) with advanced filters

**Desktop Layout**
- Header: Full width, padding 64px
- Main content: 3-column grid (wine cards)
- Sidebar: Fixed width 280px, sticky positioning
- Container width: 1280px max

**Content Structure:**
```
┌────────────────────────────────────────────────────┐
│                  Our Collection                    │
│         Carefully curated wines from...            │
│                                                    │
│  [Search] [Filter Dropdown]                       │
│                                                    │
├─────────────────────┬────────────────────────────┤
│                     │                            │
│  Filters            │  Wine Card 1  Wine Card 2  │
│  ├─ Region          │  Wine Card 3  Wine Card 4  │
│  ├─ Price           │  Wine Card 5  Wine Card 6  │
│  ├─ Type            │                            │
│  └─ Occasion        │  [Load More]               │
│                     │                            │
└─────────────────────┴────────────────────────────┘
```

**Spacing:**
- Header padding: 64px
- Sidebar width: 280px
- Main content padding: 32px
- Card gap: 24px
- Sidebar to content gap: 32px

**Tablet Layout (768px–1024px)**
- Sidebar moves above cards (full width)
- Grid: 2-column layout for cards
- Container padding: 32px

**Mobile Layout (< 768px)**
- Sidebar hidden (filter button in header)
- Grid: 1-column layout
- Container padding: 16px

---

## 3. About Us Page

**Page Layout**
- Hero section with title
- Brand story section
- Team section with bios
- Values section
- Commitment section

**Desktop Layout**
- Full-width sections
- Max content width: 1000px, centered
- Alternating left/right layout for visual interest

**Content Structure:**
```
┌────────────────────────────────────────────────────┐
│            About Yankee Hub                        │
│                                                    │
│  ┌────────────────────────────────────────────┐  │
│  │  Brand Story                               │  │
│  │  [2-3 paragraphs]                         │  │
│  └────────────────────────────────────────────┘  │
│                                                    │
│  ┌────────────────────────────────────────────┐  │
│  │  Our Team                                  │  │
│  │  [Team Member 1] [Team Member 2]          │  │
│  │  [Team Member 3]                          │  │
│  └────────────────────────────────────────────┘  │
│                                                    │
│  ┌────────────────────────────────────────────┐  │
│  │  Our Values                                │  │
│  │  [Value 1] [Value 2] [Value 3]            │  │
│  └────────────────────────────────────────────┘  │
│                                                    │
└────────────────────────────────────────────────────┘
```

**Spacing:**
- Section padding: 64px top/bottom
- Section gap: 48px
- Content padding: 32px sides
- Team member card spacing: 32px

**Tablet & Mobile Layout**
- Sections stack vertically
- Padding: 48px (tablet), 32px (mobile)

---

## 4. Events Page

**Page Layout**
- Hero section with title
- Upcoming events section (calendar or cards)
- Past events recap section

**Desktop Layout**
- Upcoming events: 3-column grid
- Event cards: 350px width × 400px height
- Past events: 2-column grid for images

**Content Structure:**
```
┌────────────────────────────────────────────────────┐
│            Events & Experiences                    │
│                                                    │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│  │ Event Card  │  │ Event Card  │  │ Event Card  │
│  │ [Date]      │  │ [Date]      │  │ [Date]      │
│  │ [Title]     │  │ [Title]     │  │ [Title]     │
│  │ [Register]  │  │ [Register]  │  │ [Register]  │
│  └─────────────┘  └─────────────┘  └─────────────┘
│                                                    │
│            Past Events                            │
│  ┌──────────────────┐  ┌──────────────────┐      │
│  │  Event Photo 1   │  │  Event Photo 2   │      │
│  └──────────────────┘  └──────────────────┘      │
│                                                    │
└────────────────────────────────────────────────────┘
```

**Spacing:**
- Section padding: 64px
- Event card gap: 24px
- Past events gap: 32px

**Tablet Layout**
- Upcoming events: 2-column grid
- Past events: 1-column

**Mobile Layout**
- Upcoming events: 1-column
- Past events: 1-column

---

## 5. Blog/Resources Page

**Page Layout**
- Hero section with title
- Featured article (large card)
- Article grid (3-column on desktop)
- Sidebar with categories and search (desktop only)

**Desktop Layout**
- Featured article: Full width, 400px height
- Article grid: 3-column, 300px × 350px cards
- Sidebar: 280px fixed width

**Content Structure:**
```
┌────────────────────────────────────────────────────┐
│            Blog & Resources                        │
│                                                    │
│  ┌──────────────────────────────────────────────┐ │
│  │  Featured Article                            │ │
│  │  [Large Image]                               │ │
│  │  [Title] [Excerpt] [Read More]              │ │
│  └──────────────────────────────────────────────┘ │
│                                                    │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐  │
│  │ Article 1  │  │ Article 2  │  │ Article 3  │  │
│  │ [Thumb]    │  │ [Thumb]    │  │ [Thumb]    │  │
│  │ [Title]    │  │ [Title]    │  │ [Title]    │  │
│  │ [Read]     │  │ [Read]     │  │ [Read]     │  │
│  └────────────┘  └────────────┘  └────────────┘  │
│                                                    │
└────────────────────────────────────────────────────┘
```

**Spacing:**
- Section padding: 64px
- Featured article to grid: 48px
- Article card gap: 24px

**Tablet & Mobile Layout**
- Featured article: Full width
- Article grid: 2-column (tablet), 1-column (mobile)
- Sidebar: Hidden (filter button in header)

---

## 6. Responsive Breakpoints & Behavior

### Breakpoint Specifications

| Breakpoint | Width | Device | Key Changes |
| :--- | :--- | :--- | :--- |
| **Mobile** | < 768px | Phones | Single column, stacked layout, larger touch targets |
| **Tablet** | 768px–1024px | Tablets | 2-column grids, optimized spacing |
| **Desktop** | > 1024px | Desktops | Full multi-column layouts, sidebars, parallax |
| **Large Desktop** | > 1440px | Large screens | Max-width container, centered layout |

### Responsive Typography

Font sizes scale using CSS `clamp()` for fluid scaling:

```css
h1 { font-size: clamp(2rem, 5vw, 3.5rem); }
h2 { font-size: clamp(1.5rem, 4vw, 2.5rem); }
p { font-size: clamp(0.875rem, 2vw, 1rem); }
```

### Touch-Friendly Spacing

On mobile devices, all interactive elements maintain minimum 48px height for comfortable touch interaction. Button padding is increased on mobile to accommodate touch targets.

---

## 7. Component Specifications

### Card Component

**Desktop Dimensions:**
- Width: 350px–400px (varies by context)
- Height: Auto (content-driven)
- Padding: 24px
- Border radius: 4px
- Box shadow: 0 2px 8px rgba(0, 0, 0, 0.08)

**Image Area:**
- Height: 300px–400px (varies by context)
- Object-fit: cover
- Border radius: 0px (sharp top corners)

**Text Area:**
- Padding: 24px
- Heading: 20px, Cormorant Garamond, 600
- Description: 14px, Inter, 400
- CTA: 14px, Montserrat, 600

### Button Component

**Primary Button:**
- Padding: 12px 32px
- Height: 48px (minimum)
- Font size: 14px
- Border radius: 4px
- Transition: 0.3s ease

**Mobile Button:**
- Padding: 16px 32px
- Height: 56px (larger for touch)
- Font size: 16px

### Form Input

**Desktop:**
- Height: 44px
- Padding: 12px 16px
- Font size: 16px
- Border radius: 4px

**Mobile:**
- Height: 48px
- Padding: 12px 16px
- Font size: 16px (prevents zoom on iOS)

---

## 8. Spacing & Alignment Grid

All layouts follow an 8px base unit grid:

- **xs:** 8px
- **sm:** 16px
- **md:** 24px
- **lg:** 48px
- **xl:** 64px
- **2xl:** 96px

All spacing, padding, and margins are multiples of 8px to maintain visual harmony.

---

## Conclusion

These wireframe specifications provide a comprehensive framework for building the Yankee Hub website. By adhering to these layouts, spacing, and responsive behaviors, all pages will maintain visual consistency, optimal user experience, and professional presentation across all devices.
