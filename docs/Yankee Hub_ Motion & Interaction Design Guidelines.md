# Yankee Hub: Motion & Interaction Design Guidelines

## Overview

Motion and interaction design are central to Yankee Hub's brand experience. The philosophy is **"Liquid Motion"**—transitions that feel as smooth and refined as wine being poured. All animations serve a purpose: guiding attention, providing feedback, or enhancing the narrative flow. Motion should never feel jarring, excessive, or distracting.

---

## 1. Motion Principles

### Principle 1: Purpose-Driven Motion
Every animation has a clear purpose. Motion guides user attention, provides feedback, or communicates state changes. Decorative motion without function is avoided.

### Principle 2: Smooth & Natural
Animations feel natural and organic, mimicking real-world physics. Easing functions create smooth acceleration and deceleration rather than linear motion.

### Principle 3: Restrained Elegance
Motion is refined and subtle. Excessive animation or quick, jarring transitions undermine the luxury aesthetic. Animations are typically 300–800ms in duration.

### Principle 4: Consistency
All animations follow the same easing functions, timing patterns, and interaction models. This creates a cohesive, predictable experience.

### Principle 5: Accessibility
Motion respects user preferences. The `prefers-reduced-motion` media query is implemented to disable animations for users who prefer reduced motion.

---

## 2. Easing Functions

All animations use one of three easing functions to create smooth, natural motion:

### Ease-Out (Deceleration)
**Function:** `cubic-bezier(0.25, 0.46, 0.45, 0.94)`

**Use Case:** Elements entering the viewport or appearing on screen. The element starts fast and decelerates, creating a sense of arrival or emphasis.

**Example:** Fade-in text, slide-up cards, element reveals on scroll

### Ease-In-Out (Smooth)
**Function:** `cubic-bezier(0.42, 0, 0.58, 1)`

**Use Case:** Transitions between states or interactive feedback. The element accelerates smoothly and then decelerates, creating a natural, balanced motion.

**Example:** Button hover effects, state transitions, interactive feedback

### Ease-In (Acceleration)
**Function:** `cubic-bezier(0.42, 0, 1, 1)`

**Use Case:** Elements exiting or transitioning away. The element accelerates smoothly, creating a sense of departure.

**Example:** Fade-out, slide-away, dismissal animations

---

## 3. Timing Guidelines

Animation duration varies based on the type of motion and distance traveled:

| Animation Type | Duration | Easing | Use Case |
| :--- | :--- | :--- | :--- |
| **Micro-interactions** | 150–200ms | ease-in-out | Button hover, icon changes, small state transitions |
| **Standard transitions** | 300–400ms | ease-out | Element reveals, card appearances, fade-ins |
| **Page transitions** | 500–600ms | ease-in-out | Full-page transitions, major layout changes |
| **Scroll animations** | 800ms+ | ease-out | Parallax effects, staggered reveals, large movements |

### Stagger Timing

When multiple elements animate sequentially (staggered animation), each element is delayed by 100–150ms from the previous one. This creates a cascading effect that guides user attention through the content.

**Example:**
- Element 1: Delay 0ms, Duration 400ms
- Element 2: Delay 100ms, Duration 400ms
- Element 3: Delay 200ms, Duration 400ms

---

## 4. Core Animation Patterns

### Pattern 1: Fade-In (Entrance)

**Purpose:** Introduce elements smoothly as users scroll or on page load.

**Specification:**
- Start state: Opacity 0
- End state: Opacity 1
- Duration: 400ms
- Easing: ease-out
- Trigger: On viewport entry or page load

**CSS Implementation:**
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.element {
  animation: fadeIn 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
}
```

### Pattern 2: Slide-Up (Entrance)

**Purpose:** Introduce text or cards with a sense of emergence and energy.

**Specification:**
- Start state: Opacity 0, Transform translateY(30px)
- End state: Opacity 1, Transform translateY(0)
- Duration: 500ms
- Easing: ease-out
- Trigger: On viewport entry or scroll

**CSS Implementation:**
```css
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

.element {
  animation: slideUp 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
}
```

### Pattern 3: Parallax Scroll

**Purpose:** Create depth and visual interest as users scroll through the page.

**Specification:**
- Background image moves at 50% of scroll speed
- Foreground elements move at 100% of scroll speed
- Creates a sense of layered depth

**JavaScript Implementation (Framer Motion):**
```javascript
<motion.div
  style={{
    y: scrollY * 0.5, // Parallax effect
  }}
>
  {/* Content */}
</motion.div>
```

### Pattern 4: Hover Effects (Interactive Feedback)

**Purpose:** Provide visual feedback for interactive elements, indicating they are clickable.

**Button Hover:**
- Background color change: Deep Wine → Champagne Gold
- Text color change: Cream → Obsidian Black
- Transform: translateY(-2px) (slight lift)
- Box-shadow: Increase from subtle to medium
- Duration: 300ms
- Easing: ease-in-out

**Card Hover:**
- Box-shadow: Increase from subtle to deep
- Transform: translateY(-4px) (lift effect)
- Duration: 300ms
- Easing: ease-in-out

**CSS Implementation:**
```css
.button {
  transition: all 0.3s cubic-bezier(0.42, 0, 0.58, 1);
}

.button:hover {
  background-color: #D4AF37;
  color: #1A1A1A;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}
```

### Pattern 5: Scale-In (Emphasis)

**Purpose:** Draw attention to important elements or create a sense of emphasis.

**Specification:**
- Start state: Opacity 0, Transform scale(0.95)
- End state: Opacity 1, Transform scale(1)
- Duration: 400ms
- Easing: ease-out

**CSS Implementation:**
```css
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.element {
  animation: scaleIn 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
}
```

### Pattern 6: Staggered Reveals

**Purpose:** Guide user attention through multiple elements sequentially.

**Specification:**
- Each element fades in and slides up
- Stagger delay: 100–150ms between elements
- Total duration: Varies based on number of elements

**Framer Motion Implementation:**
```javascript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

<motion.div variants={containerVariants} initial="hidden" animate="visible">
  <motion.div variants={itemVariants}>Item 1</motion.div>
  <motion.div variants={itemVariants}>Item 2</motion.div>
  <motion.div variants={itemVariants}>Item 3</motion.div>
</motion.div>
```

### Pattern 7: Magnetic Hover (CTA Buttons)

**Purpose:** Create a tactile, engaging interaction for call-to-action buttons.

**Specification:**
- Cursor approaches button
- Button subtly "pulls" cursor toward it
- On click, button provides haptic-like feedback (scale down slightly)
- Duration: 200ms

**Framer Motion Implementation:**
```javascript
<motion.button
  whileHover={{ scale: 1.05, y: -2 }}
  whileTap={{ scale: 0.95 }}
  transition={{ type: "spring", stiffness: 400, damping: 10 }}
>
  Click Me
</motion.button>
```

---

## 5. Page-Level Animations

### Hero Section Animation

**On Page Load:**
1. Background image fades in (300ms)
2. Hero headline fades in and slides up (500ms, delay 200ms)
3. Subheading fades in and slides up (500ms, delay 400ms)
4. Description fades in and slides up (500ms, delay 600ms)
5. CTA button fades in and scales in (400ms, delay 800ms)
6. Scroll indicator animates up and down continuously (2s loop, infinite)

**On Scroll:**
- Background image parallax effect (50% of scroll speed)
- Hero content fades out as user scrolls (opacity decreases)

### Collection Section Animation

**On Viewport Entry:**
1. Section title fades in and slides up (500ms)
2. Wine cards stagger in: fade-in + slide-up (500ms each, 100ms stagger)
3. Cards have hover effect: lift + shadow increase

### VIP Lounge Section Animation

**On Viewport Entry:**
1. Section title fades in (400ms)
2. Gallery images scale in (600ms each, 200ms stagger)
3. Feature cards fade in and slide up (500ms, 100ms stagger)

**On Image Hover:**
- Image scales up slightly (1.08)
- Overlay opacity increases
- Duration: 400ms

### Contact Section Animation

**On Viewport Entry:**
1. Contact information items slide in from left (500ms each, 100ms stagger)
2. CTA buttons fade in and scale in (400ms, 400ms delay)

---

## 6. Scroll Behavior & Triggers

### Scroll-Triggered Animations

Elements animate as they enter the viewport. This is achieved using the Intersection Observer API:

**Trigger Points:**
- Animation starts when element is 20% visible in viewport
- Animation completes before element leaves viewport
- Animations only trigger once (on first scroll into view)

**Implementation:**
```javascript
useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    },
    { threshold: 0.2 }
  );

  observer.observe(element);
}, []);
```

### Parallax Scrolling

Background images and elements move at different speeds based on scroll position, creating depth:

**Parallax Speed Ratios:**
- Slow (background): 0.5× scroll speed
- Medium (mid-ground): 0.75× scroll speed
- Fast (foreground): 1× scroll speed

---

## 7. Interactive Feedback Patterns

### Button States

**Default State:**
- Background: Deep Wine (#4A0E0E)
- Text: Cream (#F5F5DC)
- Cursor: Pointer

**Hover State:**
- Background: Champagne Gold (#D4AF37)
- Text: Obsidian Black (#1A1A1A)
- Transform: translateY(-2px)
- Box-shadow: Medium elevation
- Duration: 300ms

**Active/Pressed State:**
- Transform: scale(0.98)
- Box-shadow: Subtle elevation
- Duration: 100ms

**Disabled State:**
- Opacity: 0.5
- Cursor: Not-allowed
- No hover effects

### Form Input Feedback

**Focus State:**
- Border color: Champagne Gold (#D4AF37)
- Box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.1)
- Duration: 150ms

**Error State:**
- Border color: Red (#DC2626)
- Error message fades in below input
- Duration: 300ms

**Success State:**
- Border color: Green (optional)
- Success checkmark appears
- Duration: 300ms

---

## 8. Loading & Transition States

### Loading Animation

**Spinner Animation:**
- Rotation: 360° continuous
- Duration: 1s per rotation
- Easing: linear
- Color: Champagne Gold (#D4AF37)

**Skeleton Loading:**
- Placeholder elements shimmer with a gradient animation
- Gradient moves left to right
- Duration: 1.5s, infinite loop
- Creates anticipation for content loading

### Page Transition

**Exit Animation:**
- Current page fades out (200ms)
- Slight scale down (0.98)

**Entry Animation:**
- New page fades in (300ms)
- Slight scale up from 0.98 to 1
- Content staggered in after page appears

---

## 9. Accessibility Considerations

### Reduced Motion Support

All animations respect the `prefers-reduced-motion` media query:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Users with motion sensitivity will see elements appear instantly without animation.

### Focus Indicators

All interactive elements have visible focus rings (minimum 2px, high contrast) for keyboard navigation:

```css
:focus-visible {
  outline: 2px solid #D4AF37;
  outline-offset: 2px;
}
```

### Semantic Animations

Animations should not convey critical information. All important content is available without animation.

---

## 10. Performance Optimization

### GPU Acceleration

Animations use `transform` and `opacity` properties (which can be GPU-accelerated) rather than layout-changing properties like `width` or `height`:

```css
/* ✓ Good - GPU accelerated */
transform: translateY(-10px);
opacity: 0.5;

/* ✗ Avoid - Causes layout recalculation */
top: -10px;
visibility: hidden;
```

### Will-Change Property

For complex animations, use `will-change` to hint to the browser:

```css
.parallax-element {
  will-change: transform;
}
```

### Throttling & Debouncing

Scroll event listeners are throttled to prevent excessive redraws:

```javascript
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateAnimations);
    ticking = true;
  }
});

function updateAnimations() {
  // Update animations
  ticking = false;
}
```

---

## 11. Animation Library & Tools

### Recommended Libraries

**Framer Motion:** Primary animation library for React components. Provides declarative API for complex animations, scroll triggers, and gesture handling.

**GSAP (GreenSock Animation Platform):** For advanced scroll animations and timeline-based sequences. Used for parallax effects and complex scroll triggers.

**Intersection Observer API:** Native browser API for scroll-triggered animations. Used for fade-in and entrance animations.

### Implementation Approach

- **Simple animations:** CSS animations or Framer Motion
- **Complex sequences:** GSAP with timeline
- **Scroll triggers:** Intersection Observer or GSAP ScrollTrigger
- **Gestures:** Framer Motion `whileHover`, `whileTap`

---

## 12. Animation Checklist

Before implementing any animation, verify:

- [ ] Animation has a clear purpose (guides attention, provides feedback, or enhances narrative)
- [ ] Duration is appropriate (150–800ms depending on type)
- [ ] Easing function is smooth and natural
- [ ] Animation respects `prefers-reduced-motion`
- [ ] Performance is optimized (uses transform/opacity, GPU acceleration)
- [ ] Animation doesn't distract from content
- [ ] Hover and focus states are clearly visible
- [ ] Animation works across all browsers and devices
- [ ] Loading and error states have appropriate feedback
- [ ] Accessibility is maintained (focus indicators, semantic HTML)

---

## Conclusion

Motion and interaction design are essential to Yankee Hub's luxury brand experience. By following these guidelines—purposeful animations, smooth easing, restrained elegance, and accessibility—all interactions will feel refined, responsive, and aligned with the brand's commitment to excellence.

The philosophy is simple: **motion should enhance the experience, never distract from it.**
