# CodeCanva — Agent Rules

---

# Responsive-First Rule

CodeCanva is not designed for a single screen.

Every page and component must work beautifully on:

- Mobile (320px–767px)
- Tablet (768px–1023px)
- Laptop (1024px–1439px)
- Desktop (1440px–1919px)
- Large Desktop / 4K (1920px+)

No desktop-first implementation is considered complete until it works on every breakpoint.

Never rely on fixed widths or heights.

Prefer:

- CSS Grid
- Flexbox
- clamp()
- minmax()
- max-width
- aspect-ratio
- container spacing
- fluid typography

Avoid:

- magic pixel values
- overflow-x hacks
- fixed viewport assumptions
- layouts that only work on MacBook screens

## Development Cycle (non-negotiable)

Every section must follow this cycle before moving to the next:

```
Build section component
  ↓
Desktop ✓
  ↓
Tablet ✓
  ↓
Mobile ✓
  ↓
Only then continue to the next section
```

## Supported Devices

### Phones
- iPhone SE (375px)
- iPhone 13/14/15/16 (390px–430px)
- Android phones
- Foldables

### Tablets
- iPad Mini (768px)
- iPad Air (820px)
- iPad Pro (1024px)
- Android tablets

### Laptops
- MacBook Air 13" (1280px)
- MacBook Pro 14" (1512px)
- MacBook Pro 16" (1728px)
- Windows laptops (1366px, 1920px)

### Desktops
- 1080p
- 1440p
- 4K

### Ultrawide
- 21:9 monitors — nothing should become awkward at very wide viewports

## Fluid Sizing

Never use magic pixel values for typography, spacing, or layout widths.

Always use fluid sizing:

```css
/* Typography */
font-size: clamp(2.5rem, 6vw, 6rem);

/* Spacing */
padding: clamp(1rem, 3vw, 5rem);

/* Layout */
max-width: 1400px;
width: min(100% - 2rem, 1400px);
```

## Images and Aspect Ratios

All project cards must use a consistent aspect ratio to prevent layout shift when placeholder images are replaced with real client work:

```css
aspect-ratio: 16 / 10;
```

Never set fixed image dimensions. Always use `object-fit: cover` with a defined aspect ratio.

## Testing

Optimize for the browser, not for macOS.

Test in Chrome's Device Toolbar across common viewport sizes during development.
Do not rely on how the page looks in a single local browser window.

---

# Data-Driven Portfolio Rule

The portfolio must be data-driven. Project cards read from a single data source (`src/data/projects.ts`).

Adding a new project requires only adding one object — never editing UI components:

```ts
{
  title: "ABC Boutique",
  category: "Fashion",
  image: "/projects/abc-boutique.webp",
  href: "/work/abc-boutique"
}
```

This file is the single source of truth for all project listings on the Home page and the Work page.

---

# Design Rules

- Typography, spacing, alignment, and rhythm over animation.
- At most one subtle interaction per page.
- No GSAP. No stacking scroll effects. No dark transitions. CSS transitions only.
- Navigation is boring — exactly how it should be.
- The website is a frame. The client work is the art.
- No planning documents, constitutions, blueprints, or architecture notes inside the site itself.
