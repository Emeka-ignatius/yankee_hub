# Yankee Hub: Technical Architecture & Implementation Guide

## Overview

This document outlines the technical architecture, technology stack, and implementation guidelines for the Yankee Hub website. The architecture prioritizes performance, maintainability, scalability, and user experience while supporting the luxury brand aesthetic and motion-rich interactions.

---

## 1. Technology Stack

### Frontend Framework

**React 19** with TypeScript for type safety and developer experience.

**Why React:**
- Component-based architecture aligns with design system
- Rich ecosystem for animations and interactions
- Strong performance optimization capabilities
- Large community and extensive documentation

### Styling & Design Tokens

**Tailwind CSS 4** for utility-first styling with custom design tokens.

**Why Tailwind:**
- Rapid development with utility classes
- Consistent design token application
- Built-in responsive design support
- Excellent performance (tree-shaking unused styles)

**CSS Variables** for design tokens (colors, typography, spacing, shadows):
```css
:root {
  --color-primary: #4A0E0E;
  --color-accent: #D4AF37;
  --spacing-md: 24px;
  --font-display: 'Playfair Display', serif;
}
```

### Animation Library

**Framer Motion** for React component animations.

**Why Framer Motion:**
- Declarative animation API
- Scroll trigger support
- Gesture handling (hover, tap)
- Performance optimized
- Excellent TypeScript support

### Routing

**Wouter** for lightweight client-side routing.

**Why Wouter:**
- Minimal bundle size
- Simple API
- Perfect for single-page applications
- No external dependencies

### UI Components

**shadcn/ui** for pre-built, customizable components.

**Why shadcn/ui:**
- Headless, fully customizable
- Built on Radix UI (accessibility-focused)
- Copy-paste component approach
- Integrates seamlessly with Tailwind

### Build Tools

**Vite** for fast development and optimized production builds.

**Why Vite:**
- Lightning-fast HMR (Hot Module Replacement)
- Optimized build output
- Native ES modules support
- Excellent developer experience

### Package Manager

**pnpm** for efficient dependency management.

**Why pnpm:**
- Faster installation than npm/yarn
- Efficient disk space usage
- Strict dependency resolution
- Monorepo support

---

## 2. Project Structure

```
yankee-hub-demo/
├── client/
│   ├── public/
│   │   ├── favicon.ico
│   │   ├── robots.txt
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/              # shadcn/ui components
│   │   │   ├── sections/        # Page sections (Hero, Collection, etc.)
│   │   │   ├── layout/          # Layout components (Header, Footer)
│   │   │   └── common/          # Reusable components (Button, Card)
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Collection.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Events.tsx
│   │   │   ├── Blog.tsx
│   │   │   └── NotFound.tsx
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx
│   │   ├── hooks/
│   │   │   ├── useScroll.ts
│   │   │   ├── useInView.ts
│   │   │   └── useAnimation.ts
│   │   ├── lib/
│   │   │   ├── utils.ts         # Utility functions
│   │   │   ├── constants.ts     # App constants
│   │   │   └── api.ts           # API calls
│   │   ├── types/
│   │   │   └── index.ts         # TypeScript types
│   │   ├── App.tsx              # Main app component
│   │   ├── main.tsx             # React entry point
│   │   └── index.css            # Global styles
│   ├── index.html               # HTML template
│   └── tsconfig.json
├── server/
│   └── index.ts                 # Express server (static serving)
├── shared/
│   └── const.ts                 # Shared constants
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

### Directory Purposes

**components/ui:** shadcn/ui components (Button, Card, Input, etc.)

**components/sections:** Page sections (Hero, Collection, VIP Lounge, etc.)

**components/layout:** Layout components (Header, Footer, Navigation)

**components/common:** Reusable components (ProductCard, WineCard, etc.)

**pages:** Page-level components (Home, About, Events, Blog)

**contexts:** React Context for global state (Theme, User, etc.)

**hooks:** Custom React hooks (useScroll, useInView, useAnimation)

**lib:** Utility functions, API helpers, constants

**types:** TypeScript type definitions

---

## 3. Component Architecture

### Component Hierarchy

```
App
├── Header
├── Router
│   ├── Home
│   │   ├── Hero
│   │   ├── Collection
│   │   ├── VIPLounge
│   │   ├── Philosophy
│   │   ├── Contact
│   │   └── Footer
│   ├── Collection
│   ├── About
│   ├── Events
│   ├── Blog
│   └── NotFound
└── Footer
```

### Component Patterns

**Functional Components:** All components are functional (no class components).

**Hooks:** Use React hooks for state management and side effects.

**TypeScript:** All components have proper TypeScript types.

**Props Interface:** Define props interface for each component:

```typescript
interface HeroProps {
  title: string;
  subtitle: string;
  backgroundImage: string;
  onCTAClick?: () => void;
}

export function Hero({ title, subtitle, backgroundImage, onCTAClick }: HeroProps) {
  // Component implementation
}
```

### Example Component Structure

```typescript
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface CollectionProps {
  wines: Wine[];
  onWineSelect?: (wine: Wine) => void;
}

export function Collection({ wines, onWineSelect }: CollectionProps) {
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.section
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Component content */}
    </motion.section>
  );
}
```

---

## 4. State Management

### Local State

Use React `useState` for component-level state (form inputs, UI toggles, etc.).

```typescript
const [isOpen, setIsOpen] = useState(false);
const [formData, setFormData] = useState({ name: '', email: '' });
```

### Global State

Use React Context for global state (theme, user preferences, etc.).

```typescript
// contexts/ThemeContext.tsx
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Usage in component
const { theme, setTheme } = useContext(ThemeContext)!;
```

### API State

For data fetching, use `useEffect` with `fetch` or axios:

```typescript
const [wines, setWines] = useState<Wine[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
  const fetchWines = async () => {
    try {
      const response = await fetch('/api/wines');
      const data = await response.json();
      setWines(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error fetching wines');
    } finally {
      setLoading(false);
    }
  };

  fetchWines();
}, []);
```

---

## 5. Styling Approach

### Tailwind CSS with Design Tokens

All styling uses Tailwind utilities combined with CSS variables for design tokens:

```typescript
// Component with Tailwind + design tokens
export function Button({ children, variant = 'primary' }: ButtonProps) {
  const baseStyles = 'px-8 py-3 rounded-sm font-accent font-medium transition-all duration-300';
  
  const variantStyles = {
    primary: 'bg-[#4A0E0E] text-[#F5F5DC] hover:bg-[#D4AF37] hover:text-[#1A1A1A]',
    outline: 'bg-transparent text-[#4A0E0E] border-2 border-[#4A0E0E] hover:bg-[#4A0E0E] hover:text-[#F5F5DC]',
  };

  return (
    <button className={`${baseStyles} ${variantStyles[variant]}`}>
      {children}
    </button>
  );
}
```

### Custom CSS for Complex Animations

For complex animations, use CSS-in-JS or custom CSS files:

```css
/* index.css */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-up {
  animation: slideUp 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
}
```

---

## 6. Performance Optimization

### Code Splitting

Use dynamic imports for route-based code splitting:

```typescript
import { lazy, Suspense } from 'react';

const Home = lazy(() => import('./pages/Home'));
const Collection = lazy(() => import('./pages/Collection'));

export function Router() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/collection" component={Collection} />
      </Switch>
    </Suspense>
  );
}
```

### Image Optimization

Use responsive images with srcset and lazy loading:

```typescript
<img
  src="image.webp"
  srcSet="image-small.webp 480w, image-medium.webp 1024w, image-large.webp 1920w"
  sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 100vw"
  loading="lazy"
  alt="Description"
/>
```

### Bundle Size Monitoring

Use tools like `bundlesize` or `size-limit` to monitor bundle size:

```json
{
  "size-limit": [
    {
      "path": "dist/index.js",
      "limit": "150 KB"
    }
  ]
}
```

### Lighthouse Metrics

Target these Core Web Vitals:
- **Largest Contentful Paint (LCP):** < 2.5s
- **First Input Delay (FID):** < 100ms
- **Cumulative Layout Shift (CLS):** < 0.1

---

## 7. Accessibility Implementation

### Semantic HTML

Use semantic HTML elements for proper structure:

```typescript
<header>
  <nav>
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/collection">Collection</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <h1>Article Title</h1>
    <p>Article content</p>
  </article>
</main>

<footer>
  <p>&copy; 2026 Yankee Hub</p>
</footer>
```

### ARIA Labels

Use ARIA labels for complex components:

```typescript
<button
  aria-label="Open navigation menu"
  aria-expanded={isOpen}
  onClick={() => setIsOpen(!isOpen)}
>
  <MenuIcon />
</button>
```

### Focus Management

Ensure all interactive elements are keyboard accessible:

```typescript
<button
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
>
  Click me
</button>
```

### Color Contrast

All text meets WCAG AA standards (4.5:1 minimum):

```css
/* ✓ Good contrast */
color: #1A1A1A; /* Obsidian Black */
background-color: #F5F5DC; /* Soft Cream */
/* Contrast ratio: 14.1:1 */
```

---

## 8. SEO Implementation

### Meta Tags

Implement meta tags for each page:

```typescript
// pages/Home.tsx
useEffect(() => {
  document.title = 'Yankee Hub | Luxury Wine & Lounge Experience';
  document.querySelector('meta[name="description"]')?.setAttribute(
    'content',
    'Premium wines and exclusive VIP lounge in Lagos. Discover curated wine selections and unforgettable experiences.'
  );
}, []);
```

### Structured Data

Use JSON-LD for structured data:

```typescript
<script type="application/ld+json">
{JSON.stringify({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Yankee Hub",
  "image": "https://example.com/logo.png",
  "description": "Premium wine store and exclusive lounge",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "31 3rd Ave",
    "addressLocality": "Festac Town",
    "addressRegion": "Lagos"
  },
  "telephone": "+234 812 536 4298"
})}
</script>
```

### Sitemap & Robots

Generate sitemap.xml and robots.txt:

```xml
<!-- robots.txt -->
User-agent: *
Allow: /
Sitemap: https://yankeehub.com/sitemap.xml
```

---

## 9. Development Workflow

### Environment Setup

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Build for production
pnpm run build

# Preview production build
pnpm run preview
```

### Git Workflow

- Main branch: Production-ready code
- Develop branch: Integration branch for features
- Feature branches: `feature/feature-name`
- Bug branches: `bug/bug-name`

### Code Quality

**ESLint:** Enforce code style and catch errors

```bash
pnpm run lint
```

**Prettier:** Format code consistently

```bash
pnpm run format
```

**TypeScript:** Type checking

```bash
pnpm run check
```

---

## 10. Deployment

### Build Process

```bash
pnpm run build
```

Outputs optimized production build to `dist/` directory.

### Hosting Options

**Manus Hosting:** Built-in hosting with custom domain support (recommended)

**Vercel:** Optimized for Next.js and static sites

**Netlify:** Excellent for static sites with serverless functions

**AWS S3 + CloudFront:** High-performance, scalable option

### Environment Variables

Store sensitive data in `.env` files:

```
VITE_API_URL=https://api.example.com
VITE_ANALYTICS_ID=ua-xxxxx-x
```

---

## 11. Monitoring & Analytics

### Performance Monitoring

Use tools like:
- **Lighthouse:** Automated performance audits
- **WebPageTest:** Detailed performance analysis
- **GTmetrix:** Performance monitoring

### User Analytics

Implement analytics to track user behavior:

```typescript
// Track page views
useEffect(() => {
  window.gtag?.('config', 'GA_ID', {
    page_path: location.pathname,
  });
}, [location]);

// Track events
const trackEvent = (eventName: string, eventData?: Record<string, unknown>) => {
  window.gtag?.('event', eventName, eventData);
};
```

### Error Tracking

Use Sentry or similar for error tracking:

```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "https://key@sentry.io/project",
  environment: process.env.NODE_ENV,
});
```

---

## 12. Security Considerations

### Content Security Policy (CSP)

Implement CSP headers to prevent XSS attacks:

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';
```

### HTTPS

Always use HTTPS in production.

### Input Validation

Validate and sanitize all user inputs:

```typescript
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
```

### Dependencies

Regularly update dependencies and check for vulnerabilities:

```bash
pnpm audit
pnpm update
```

---

## 13. Testing Strategy

### Unit Tests

Test individual components and functions:

```typescript
import { render, screen } from '@testing-library/react';
import { Button } from './Button';

test('renders button with text', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});
```

### Integration Tests

Test component interactions:

```typescript
test('opens menu on button click', () => {
  render(<Navigation />);
  const button = screen.getByRole('button', { name: /menu/i });
  fireEvent.click(button);
  expect(screen.getByRole('navigation')).toBeVisible();
});
```

### E2E Tests

Test user flows end-to-end using Cypress or Playwright.

---

## Conclusion

This technical architecture provides a solid foundation for building the Yankee Hub website. By following these guidelines—using React with TypeScript, Tailwind CSS for styling, Framer Motion for animations, and adhering to performance and accessibility best practices—the website will be fast, accessible, maintainable, and aligned with the luxury brand aesthetic.

The key principles are: **performance first, accessibility always, and code quality consistently.**
