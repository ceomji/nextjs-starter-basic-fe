# Implementation Plan — US-002

Release: release-0
Story: US-002 — Reusable Header-Content-Footer Layout

Generated: 2026-04-30

---

## Coverage Summary

| Task | Steps | AC Coverage |
|---|---|---|
| SB-003: Implement layout shell | Steps 1–3 | AC-1, AC-2, AC-3 |
| SB-005: Integrate into reference page | Steps 4–5 | AC-1, AC-2 |

Gates distribution: 3× [SHADCN], 2× [BROWSER], 1× [TEST] (deferred to US-005)

---

## Steps

### Step 1 — Create `Header` component
- **Task:** SB-003
- **Files:** `components/layouts/header.tsx` (create)
- **What changes:** Functional RSC header with site name and minimal navigation placeholder. Uses semantic HTML `<header>` and Tailwind utility classes. No new shadcn components required; existing `cn()` and token-based styling apply.
- **Expected outcome:** Importable `Header` component renders a sticky top bar with site title.
- **AC reference:** AC-1 (header visible), AC-3 (no overlap with content)
- **Gates:** `[SHADCN]`
- **Status:** [x] Done

---

### Step 2 — Create `Footer` component
- **Task:** SB-003
- **Files:** `components/layouts/footer.tsx` (create)
- **What changes:** Functional RSC footer with minimal copyright/attribution text. Uses semantic `<footer>` and Tailwind utilities with semantic color tokens.
- **Expected outcome:** Importable `Footer` component renders a bottom bar.
- **AC reference:** AC-1 (footer visible), AC-3 (no overlap)
- **Gates:** `[SHADCN]`
- **Status:** [x] Done

---

### Step 3 — Create `StandardLayout` shell component
- **Task:** SB-003
- **Files:** `components/layouts/standard-layout.tsx` (create)
- **What changes:** Composes `Header` + `<main>` content slot + `Footer` into a flex-column layout that fills the viewport. Accepts `children` prop typed as `React.ReactNode`. Ensures main area grows to fill space between header and footer.
- **Expected outcome:** `StandardLayout` is a self-contained, reusable shell requiring only `children` to render a complete page structure.
- **AC reference:** AC-1 (correct order), AC-2 (reusable across pages), AC-3 (responsive structure)
- **Gates:** `[SHADCN]`
- **Status:** [x] Done

---

### Step 4 — Wire `app/(standard)/layout.tsx` to use `StandardLayout`
- **Task:** SB-005
- **Files:** `app/(standard)/layout.tsx` (create)
- **What changes:** Next.js route group layout that wraps all `(standard)` routes in `StandardLayout`. Passes `children` through.
- **Expected outcome:** Any page under `app/(standard)/` automatically receives the header-content-footer chrome.
- **AC reference:** AC-2 (consistent across pages)
- **Gates:** `[BROWSER]`
- **Status:** [x] Done

---

### Step 5 — Create `About` reference page
- **Task:** SB-005
- **Files:** `app/(standard)/about/page.tsx` (create)
- **What changes:** Minimal About page with heading and descriptive paragraph. Demonstrates the standard layout in use with real page content.
- **Expected outcome:** Visiting `/about` renders header, main content (About heading + paragraph), and footer in correct DOM order.
- **AC reference:** AC-1 (all three regions visible), AC-2 (layout matches across pages)
- **Gates:** `[BROWSER]`
- **Status:** [x] Done

---

### Step 6 — TEST gate (deferred)
- **Task:** SB-003 / SB-005
- **Files:** TBD — test file for TC-003
- **What changes:** Render tests for `StandardLayout`, `Header`, `Footer`, and the About page once vitest + Testing Library is configured (US-005).
- **Expected outcome:** TC-003 test cases pass confirming structural rendering and region order.
- **AC reference:** AC-1, AC-2, AC-3
- **Gates:** `[TEST]`
- **Status:** [ ] Deferred — blocked on US-005 (vitest setup)

---

## Notes

- `app/page.tsx` (home page) is outside the `(standard)` group and intentionally unaffected.
- Header and Footer intentionally minimal for boilerplate baseline — content is extensible.
- `components/layouts/` will be the canonical location for all layout shell components per ADR-002.
