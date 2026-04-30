# Implementation Plan — US-004

Release: release-0
Story: US-004 — Basic Components Showcase Page
Date: 2026-04-30

---

## Summary

3 steps | 2 tasks covered (SB-007, SB-008) | Gates: SHADCN × 2, BROWSER × 2, TEST × 1 (deferred)

---

## Steps

### Step 1 — Create showcase route with section scaffold
`[SHADCN][BROWSER]`

- **What:** Create `app/(standard)/showcase/page.tsx` with a page heading, description, and a reusable section pattern (heading + content area) for grouping component examples.
- **Files:** `app/(standard)/showcase/page.tsx` (create)
- **Expected outcome:** Route `/showcase` renders inside the standard layout with a titled page and a placeholder section structure. No raw colors; semantic tokens only.
- **AC ref:** AC1 (route is reachable), AC3 (extensible section structure)
- **Status:** [x] Done

---

### Step 2 — Add Button variant examples
`[SHADCN][BROWSER]`

- **What:** Populate the `Buttons` section with all `Button` variants (default, secondary, outline, ghost, destructive, link) and sizes (sm, default, lg), each with a visible usage label above the example.
- **Files:** `app/(standard)/showcase/page.tsx` (update)
- **Expected outcome:** `/showcase` shows labeled rows of Button examples covering all variants. Each row has a short label. Layout is clean and readable.
- **AC ref:** AC1 (core components listed with examples), AC2 (each example has a usage label)
- **Status:** [x] Done

---

### Step 3 — TEST gate (TC-005)
`[TEST]`

- **What:** Write Vitest + Testing Library tests for the showcase page: renders without crash, section headings present, Button examples present.
- **Files:** `app/(standard)/showcase/page.test.tsx` (create, pending US-005)
- **Expected outcome:** `pnpm vitest run` exits 0.
- **AC ref:** AC1, AC2
- **Status:** ⏸ Deferred — blocked on US-005 (vitest setup not yet complete)

---

## Task → AC Traceability

| Task | Step(s) | Acceptance Criteria |
|---|---|---|
| SB-007 | 1 | AC1, AC3 |
| SB-008 | 2 | AC1, AC2 |
| SB-008 (test) | 3 (deferred) | AC1, AC2 |
