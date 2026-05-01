# Implementation Plan — US-013

Release: release-0
Story: US-013 — Code Quality & shadcn/ui Compliance
Date: 2026-05-01

---

## Summary

6 steps · 4 tasks covered (SB-023, SB-024, SB-025, SB-026)  
Gates: 2× `[TEST]`, 2× `[BROWSER][TEST]`, 2× `[TEST]`

---

## Steps

| # | Description | Gates | Files | AC Reference | Status |
|---|---|---|---|---|---|
| 1 | Remove `"use client"` from `label.tsx`, `separator.tsx`, `avatar.tsx` | `[TEST]` | `components/ui/label.tsx`, `components/ui/separator.tsx`, `components/ui/avatar.tsx` | RSC Compliance AC | [x] Done |
| 2 | Replace native `<a>` tags in header with `<Link>` | `[BROWSER][TEST]` | `components/layouts/header.tsx` | Next.js navigation AC | [x] Done |
| 3 | Remove hardcoded `size-4` classes from icons in `SelectTrigger` and `Toaster` | `[TEST]` | `components/ui/select.tsx`, `components/ui/sonner.tsx` | Icon pattern compliance AC | [x] Done |
| 4 | Move `showcase-*` components to `app/(standard)/showcase/_components/` and update imports | `[TEST]` | `components/ui/showcase-{dialog,select,sonner,tabs,tooltip}.tsx` → `app/(standard)/showcase/_components/`, `app/(standard)/showcase/page.tsx` | Component placement AC | [x] Done |
| 5 | Move `hero.tsx`, `feature-cards.tsx`, `stack-badge-strip.tsx` (+ tests) to `app/(fullscreen)/fullscreen-demo/_components/` and update imports | `[BROWSER][TEST]` | `components/ui/{hero,feature-cards,stack-badge-strip}.tsx` + tests → `app/(fullscreen)/fullscreen-demo/_components/`, `app/(fullscreen)/fullscreen-demo/page.tsx` | Component placement AC | [x] Done |
| 6 | Move `dev-nav-pill.tsx` (+ test) to `components/shared/` and update imports | `[TEST]` | `components/ui/{dev-nav-pill.tsx,dev-nav-pill.test.tsx}` → `components/shared/`, `app/layout.tsx` | Component placement AC | [x] Done |

---

## Step Detail

### Step 1 — Remove `"use client"` from Radix primitive wrappers `[TEST]`
- **What changes:** Delete the `"use client"` directive on line 1 of each file
- **Files:** `components/ui/label.tsx`, `components/ui/separator.tsx`, `components/ui/avatar.tsx`
- **Expected outcome:** Files are valid RSC — no browser APIs, no hooks, no event handlers. Existing tests still pass.
- **Gate:** Run `pnpm vitest run` — all tests pass (no hydration changes affect test output)

### Step 2 — Replace native `<a>` tags in header with `<Link>` `[BROWSER][TEST]`
- **What changes:** Import `Link` from `next/link`; replace `<a href="/">` and `<a href="/about">` with `<Link href="/">` and `<Link href="/about">`; retain all className props
- **Files:** `components/layouts/header.tsx`
- **Expected outcome:** Header renders identically; navigation is client-side with prefetching
- **Gates:**
  - Browser: Open `/`, screenshot header, verify links render and navigate to `/about`
  - Test: Run `pnpm vitest run` — all header tests pass

### Step 3 — Remove hardcoded `size-4` from icons in `SelectTrigger` and `Toaster` `[TEST]`
- **What changes:**
  - `select.tsx` `SelectTrigger`: Change `<ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />` → remove `size-4` (keep `pointer-events-none text-muted-foreground`); parent rule `[&_svg:not([class*='size-'])]:size-4` governs
  - `sonner.tsx` `Toaster` icons: Remove `className="size-4"` from all 5 icon renders (CircleCheck, Info, TriangleAlert, OctagonX, Loader2); retain `animate-spin` on Loader2
- **Files:** `components/ui/select.tsx`, `components/ui/sonner.tsx`
- **Expected outcome:** Icons render at correct size; no `size-4` hardcoded directly on icon elements
- **Gate:** Run `pnpm vitest run` — all showcase tests pass

### Step 4 — Move `showcase-*` to `app/(standard)/showcase/_components/` `[TEST]`
- **What changes:**
  - Create directory `app/(standard)/showcase/_components/`
  - Move 5 files: `showcase-dialog.tsx`, `showcase-select.tsx`, `showcase-sonner.tsx`, `showcase-tabs.tsx`, `showcase-tooltip.tsx`
  - Update imports in `app/(standard)/showcase/page.tsx` from `@/components/ui/showcase-*` → `@/app/(standard)/showcase/_components/showcase-*`
  - Delete source files from `components/ui/`
- **Files:** See above
- **Expected outcome:** Showcase page compiles and renders; no imports from `components/ui` for non-primitives
- **Gate:** Run `pnpm vitest run` — all showcase tests pass

### Step 5 — Move landing components to `app/(fullscreen)/fullscreen-demo/_components/` `[BROWSER][TEST]`
- **What changes:**
  - Create directory `app/(fullscreen)/fullscreen-demo/_components/`
  - Move 6 files: `hero.tsx`, `hero.test.tsx`, `feature-cards.tsx`, `feature-cards.test.tsx`, `stack-badge-strip.tsx`, `stack-badge-strip.test.tsx`
  - Update imports in `app/(fullscreen)/fullscreen-demo/page.tsx`
  - Delete source files from `components/ui/`
- **Files:** See above
- **Expected outcome:** Fullscreen demo page compiles and renders; all three sections visible
- **Gates:**
  - Browser: Open `/fullscreen-demo`, screenshot, verify Hero + StackBadgeStrip + FeatureCards all render
  - Test: Run `pnpm vitest run` — all tests pass (test files move with source files)

### Step 6 — Move `dev-nav-pill` to `components/shared/` `[TEST]`
- **What changes:**
  - Create directory `components/shared/`
  - Move `dev-nav-pill.tsx` and `dev-nav-pill.test.tsx` to `components/shared/`
  - Update import in `app/layout.tsx` from `@/components/ui/dev-nav-pill` → `@/components/shared/dev-nav-pill`
  - Delete source files from `components/ui/`
- **Files:** See above
- **Expected outcome:** Dev nav pill still renders in the root layout; all tests pass
- **Gate:** Run `pnpm vitest run` — all tests pass
