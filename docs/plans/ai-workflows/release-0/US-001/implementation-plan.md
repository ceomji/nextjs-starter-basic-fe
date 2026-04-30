# Implementation Plan — US-001

Release: release-0
Story: US-001 — Next.js App Router + Shadcn + Tailwind Baseline
Plan Date: 2026-04-30
Status: In Progress

---

## Task-to-AC Traceability

| Task | Acceptance Criteria | Test Cases |
|---|---|---|
| SB-001 | AC-1, AC-2 | TC-001 |
| SB-002 | AC-3, AC-1 | TC-002 |

---

## Steps

### Step 1 — Fix `app/layout.tsx` gaps `[TEST]`
- **Task:** SB-001
- **AC:** AC-2, AC-3
- **Files:** `app/layout.tsx`
- **Changes:**
  - Remove unused `Geist` import
  - Add standard `metadata` export (`title`, `description`)
- **Expected outcome:** Layout file is clean — no dead imports, metadata convention established per App Router spec
- **Gate:** `[TEST]` — run `pnpm typecheck` to confirm no type errors after change
- **Status:** [x] Done

---

### Step 2 — Run typecheck `[TEST]`
- **Task:** SB-002
- **AC:** AC-3
- **Files:** n/a (validation only)
- **Changes:** None
- **Expected outcome:** `pnpm typecheck` exits 0 with no errors
- **Gate:** `[TEST]` — `pnpm typecheck`
- **Status:** [x] Done

---

### Step 3 — Run lint `[TEST]`
- **Task:** SB-002
- **AC:** AC-3
- **Files:** n/a (validation only)
- **Changes:** None — fix any reported issues if found
- **Expected outcome:** `pnpm lint` exits 0 with no errors or warnings
- **Gate:** `[TEST]` — `pnpm lint`
- **Status:** [x] Done

---

### Step 4 — Run production build `[TEST]`
- **Task:** SB-002
- **AC:** AC-1
- **Files:** n/a (validation only)
- **Changes:** None — fix any build errors if found
- **Expected outcome:** `pnpm build` completes successfully, no compilation or bundle errors
- **Gate:** `[TEST]` — `pnpm build`
- **Status:** [x] Done

---

### Step 5 — Browser smoke test `[BROWSER]`
- **Task:** SB-001 + SB-002
- **AC:** AC-1, AC-2
- **Files:** n/a (validation only)
- **Changes:** None
- **Expected outcome:**
  - App renders at `http://localhost:3000` without errors
  - Button component visible and styled correctly (primary variant, semantic colors)
  - Dark mode toggle works (ThemeProvider active)
  - No console errors or hydration warnings
- **Gate:** `[BROWSER]` — open route, screenshot, inspect rendered output
- **Status:** [x] Done

---

## Summary

| Metric | Value |
|---|---|
| Total steps | 5 |
| Tasks covered | SB-001, SB-002 |
| AC coverage | AC-1 ✓, AC-2 ✓, AC-3 ✓ |
| Gates | 4× `[TEST]`, 1× `[BROWSER]` |
| Shadcn gates | None (no new UI components in this story) |
| Story status | ✅ Complete |
