# Implementation Plan — US-003

Release: release-0
Story: US-003 — Reusable Fullscreen Layout
Date: 2026-04-30

---

## Task-to-AC Traceability

| Task | Acceptance Criterion |
|---|---|
| SB-004: Implement fullscreen layout shell | AC-1 (no header/footer chrome), AC-2 (fills viewport) |
| SB-006: Integrate into reference page | AC-3 (small page-level config change), AC-1, AC-2 |

---

## Steps

### Step 1 — Create `FullscreenLayout` component `[SHADCN]`

- **Files:** `components/layouts/fullscreen-layout.tsx` (create)
- **Change:** Functional component accepting `children` and optional `className`. Renders a single `<div>` with `min-h-svh w-full` — no `<Header />` or `<Footer />`. Uses `cn()` for className merging. Semantic tokens only.
- **Expected outcome:** Component is importable and renders only its children filling the full viewport height.
- **AC coverage:** AC-1, AC-2
- **Status:** [x] Done

---

### Step 2 — Create `app/(fullscreen)/layout.tsx` route group `[BROWSER]`

- **Files:** `app/(fullscreen)/layout.tsx` (create)
- **Change:** Route group layout file that delegates to `FullscreenLayout` — mirrors the `app/(standard)/layout.tsx` pattern exactly. Selecting the fullscreen layout requires only placing a page in the `(fullscreen)` route group.
- **Expected outcome:** Any page under `(fullscreen)/` renders without header or footer.
- **AC coverage:** AC-1, AC-3
- **Status:** [x] Done

---

### Step 3 — Create fullscreen reference page `[BROWSER]`

- **Files:** `app/(fullscreen)/fullscreen-demo/page.tsx` (create)
- **Change:** Minimal RSC page that demonstrates the fullscreen layout. Content should fill the viewport (`min-h-svh`) and be accessible. No raw colors — semantic tokens only.
- **Expected outcome:** Visiting `/fullscreen-demo` shows no header/footer; content fills viewport on mobile and desktop. HTTP 200, DOM confirms absence of `<header>` and `<footer>` elements.
- **AC coverage:** AC-1, AC-2, AC-3
- **Status:** [x] Done

---

### Step 4 — TEST gate — TC-004 `[TEST]`

- **Files:** Deferred
- **Change:** Vitest + Testing Library tests for `FullscreenLayout` render behavior (no header/footer, children rendered, viewport fill class present).
- **Expected outcome:** All tests pass, `pnpm vitest run` exits 0.
- **AC coverage:** AC-1, AC-2
- **Status:** [ ] Deferred — blocked on US-005 (vitest setup, SB-009)

---

## Gates Summary

| Gate | Steps |
|---|---|
| `[SHADCN]` | Step 1 |
| `[BROWSER]` | Steps 2, 3 |
| `[TEST]` | Step 4 (deferred) |

Total active steps: 3 | Deferred: 1
