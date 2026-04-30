# Implementation Plan — US-011

**Release:** release-0  
**Story ID:** US-011  
**Task:** SB-017  
**Created:** 2026-05-01

---

## Story Recap

Implement a floating dev nav pill that lists all sample routes, visible only when `NODE_ENV === 'development'`, fixed to a non-intrusive corner of every page.

---

## AC-to-Task Traceability

| AC | Covered By |
|---|---|
| AC-1: Pill visible with route links in development | Step 1, Step 2 |
| AC-2: Pill NOT rendered in production | Step 2 |
| AC-3: Route links navigate correctly | Step 1 |
| AC-4: Pill is fixed to non-intrusive corner | Step 1 |

---

## Steps

### Step 1 — Create `DevNavPill` component `[SHADCN]`

- **File:** `components/ui/dev-nav-pill.tsx`
- **What:** Server Component that renders a fixed-position floating nav pill listing all sample routes as Next.js `<Link>` elements. Styled with Tailwind: fixed bottom-right, pill-shaped container, backdrop blur, semi-transparent background using semantic tokens.
- **Routes listed:** `/` (Home), `/fullscreen-demo`, `/showcase`, `/about`
- **Expected outcome:** Component file exists and renders a navigable pill overlay
- **Gates:** `[SHADCN]` — applies shadcn styling guidelines (semantic tokens, `cn()`, no raw colors)
- **AC refs:** AC-1, AC-3, AC-4
- **Status:** [x] Done

---

### Step 2 — Integrate `DevNavPill` into root layout `[BROWSER]`

- **File:** `app/layout.tsx`
- **What:** Import `DevNavPill` and add `{process.env.NODE_ENV === 'development' && <DevNavPill />}` inside `<body>` after `<ThemeProvider>`. The NODE_ENV check is a compile-time constant — Next.js dead-code-eliminates the branch in production.
- **Expected outcome:** Pill is visible on every dev page; absent in production builds
- **Gates:** `[BROWSER]` — screenshot and verify pill renders on `/fullscreen-demo`, `/about`, and `/showcase`
- **AC refs:** AC-1, AC-2
- **Status:** [x] Done

---

### Step 3 — Add component tests for `DevNavPill` `[TEST]`

- **File:** `components/ui/dev-nav-pill.test.tsx`
- **What:** Tests using Vitest + Testing Library:
  1. Renders a nav landmark
  2. All four route links are present with correct `href` attributes
  3. Renders without errors when called directly (component-level test; NODE_ENV gate tested at integration level)
- **Expected outcome:** All tests pass, `pnpm vitest run` shows zero failures
- **Gates:** `[TEST]`
- **AC refs:** AC-1, AC-3
- **Status:** [x] Done

---

## Step Summary

| Step | Gates | Files | Status |
|---|---|---|---|
| 1 — Create DevNavPill | `[SHADCN]` | `components/ui/dev-nav-pill.tsx` | [x] Done |
| 2 — Integrate into layout | `[BROWSER]` | `app/layout.tsx` | [x] Done |
| 3 — Add tests | `[TEST]` | `components/ui/dev-nav-pill.test.tsx` | [x] Done |

**Total:** 3 steps · 3 gates (SHADCN × 1, BROWSER × 1, TEST × 1)
