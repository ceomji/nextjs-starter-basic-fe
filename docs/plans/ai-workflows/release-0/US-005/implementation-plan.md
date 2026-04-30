# Implementation Plan — US-005

Release: release-0
Story ID: US-005
Date: 2026-04-30

---

## Plan Summary

| Property | Value |
|---|---|
| Total steps | 6 |
| Tasks covered | SB-009, SB-010 |
| Gates: SHADCN | 0 |
| Gates: BROWSER | 0 |
| Gates: TEST | 4 (Steps 3, 4, 5, 6) |
| Blockers | None |

---

## Task → Acceptance Criterion Traceability

| Task | Acceptance Criteria Covered | Test Cases |
|---|---|---|
| SB-009 | AC-1, AC-3 | TC-006 |
| SB-010 | AC-2, AC-3 | TC-007 |

---

## Steps

### Step 1 — Install testing stack packages `[SB-009]`
- **What changes:** Install `vitest`, `@vitejs/plugin-react`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`, and `jsdom` as dev dependencies via pnpm.
- **Files:** `package.json`, `pnpm-lock.yaml` (updated automatically)
- **Expected outcome:** All packages resolved and installed; `node_modules` updated.
- **AC:** AC-1 (enables test runner to exist)
- **Gates:** none

---

### Step 2 — Create `vitest.config.ts` `[SB-009]`
- **What changes:** New file `vitest.config.ts` at root — configures jsdom environment, React plugin, global test APIs, path alias `@/` mirroring tsconfig, and `vitest.setup.ts` as setup file.
- **Files:** `vitest.config.ts` (create)
- **Expected outcome:** Vitest can find and execute test files matching `**/*.test.{ts,tsx}`.
- **AC:** AC-1
- **Gates:** none

---

### Step 3 — Create `vitest.setup.ts` `[SB-009]`
- **What changes:** New setup file that imports `@testing-library/jest-dom` to extend Vitest's `expect` with DOM matchers (`toBeInTheDocument`, `toHaveTextContent`, etc.).
- **Files:** `vitest.setup.ts` (create)
- **Expected outcome:** All DOM matchers available in tests without per-file imports.
- **AC:** AC-1, AC-3
- **Gates:** none

---

### Step 4 — Add `test` and `test:watch` scripts to `package.json` `[SB-009]` `[TEST]`
- **What changes:** Add `"test": "vitest run"` and `"test:watch": "vitest"` to `scripts` in `package.json`.
- **Files:** `package.json`
- **Expected outcome:** `pnpm test` exits 0 with no test files yet (or with passing tests once added). The test runner is wired and functional.
- **AC:** AC-1, AC-3
- **Gate:** `[TEST]` — Run `pnpm test` and confirm zero failures (pass on empty suite or first test)

---

### Step 5 — Add render and variant tests for `Button` `[SB-010]` `[TEST]`
- **What changes:** Create `components/ui/button.test.tsx` with tests covering: default render, `variant` prop application, `disabled` state, and a `size` variant.
- **Files:** `components/ui/button.test.tsx` (create)
- **Expected outcome:** 4+ assertions pass covering render and prop-driven class application.
- **AC:** AC-2, AC-3
- **Gate:** `[TEST]` — Run `pnpm test` and confirm all tests pass

---

### Step 6 — Add render and interaction tests for `Header` `[SB-010]` `[TEST]`
- **What changes:** Create `components/layouts/header.test.tsx` with tests covering: renders site title, renders nav links, and accepts a custom `className`.
- **Files:** `components/layouts/header.test.tsx` (create)
- **Expected outcome:** 3+ assertions pass. Demonstrates interaction behavior (link presence and navigation targets).
- **AC:** AC-2, AC-3
- **Gate:** `[TEST]` — Run `pnpm test` and confirm all tests pass (cumulative: Button + Header)

---

## Status Tracking

| Step | Description | Status |
|---|---|---|
| 1 | Install testing stack packages | [x] Done |
| 2 | Create `vitest.config.ts` | [x] Done |
| 3 | Create `vitest.setup.ts` | [x] Done |
| 4 | Add `test` scripts + gate | [x] Done |
| 5 | Button render + variant tests + gate | [x] Done |
| 6 | Header render + interaction tests + gate | [x] Done |
