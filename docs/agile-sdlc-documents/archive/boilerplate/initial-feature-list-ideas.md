# Boilerplate Feature List

## Completed Features

- [x] Next.js App Router foundation (shadcn/ui + Tailwind)
- [x] Multiple layout examples
  - Standard layout: header + content + footer
  - Fullscreen layout: no chrome, full viewport
- [x] Components showcase page
- [x] Testing Library setup (Vitest + React Testing Library)

---

## Planned Enhancements

### 1. Improved Fullscreen Landing Page

Upgrade the current bare `/fullscreen-demo` route into a polished landing page that doubles as a visual demo of the boilerplate.

- [ ] **Hero section** — large headline + subheadline + two CTA buttons (primary + outline)
- [ ] **Feature cards row** — 3–4 icon + title + description cards highlighting boilerplate capabilities (uses `Card` component; easy to swap per project)
- [ ] **Stack badge strip** — horizontal row of technology pills (Next.js, React, TypeScript, Tailwind, shadcn) signaling the tech stack at a glance

---

### 2. Navigation Links to Sample Pages

- [ ] **Floating "demo nav" pill** — small fixed-position overlay listing all sample routes, visible only in development (gated behind `NODE_ENV`)

---

### 3. Expanded Component Showcase

Extend the existing showcase page with the following components:

| Priority | Component | Why it's commonly needed |
|----------|-----------|--------------------------|
| High | `Input` + `Label` | Every form needs these |
| High | `Badge` | Status indicators, tags, counts |
| High | `Card` | Content containers everywhere |
| High | `Dialog` | Confirmations, forms, detail views |
| Medium | `Select` | Form selects, filter menus |
| Medium | `Tabs` | Sectioned content, settings pages |
| Medium | `Sonner` (Toast) | Feedback notifications |
| Medium | `Skeleton` | Loading state placeholders |
| Low | `Avatar` | User profile images with fallback |
| Low | `Tooltip` | Icon button labels, helper text |
| Low | `Separator` | Visual section dividers |

---

## Notes

- Keep the landing page self-contained — no external dependencies beyond shadcn/Tailwind.
- Next step: carry these items into [product-backlog.md](../../releases/release-1/product-backlog.md).
