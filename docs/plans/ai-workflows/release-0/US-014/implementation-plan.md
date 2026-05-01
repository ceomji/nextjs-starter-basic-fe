# Implementation Plan — US-014

Release: release-0
Story: US-014 — Component Colocation and Folder Structure Standard
Date: 2026-05-01

---

## Summary

5 steps · 3 tasks covered (SB-027, SB-028, SB-029)  
Gates: 1× [TEST], 2× [BROWSER][TEST], 2× [TEST]

Task-to-AC mapping:
- SB-027 -> Primitive boundary AC, reusable placement AC, feature-specific placement AC
- SB-028 -> Feature-specific placement AC, reusable placement AC, migration safety AC
- SB-029 -> Scalable alternative AC

Placement decision matrix (verified 2026-05-01):
- Primitive wrapper or shadcn primitive -> `components/ui`
- Reusable non-primitive (cross-route/cross-feature) -> `components/shared`
- Feature-only component (single route group/feature) -> `app/<feature>/_components`
- Scalable feature module (dedicated components/hooks/types/api and expected growth) -> `features/<feature>/`

Current mapping inventory:
- `components/ui`: `avatar`, `badge`, `button`, `card`, `dialog`, `input`, `label`, `select`, `separator`, `skeleton`, `sonner`, `tabs`, `tooltip` (all primitive-level)
- `components/shared`: `dev-nav-pill`
- `app/(fullscreen)/fullscreen-demo/_components`: `hero`, `feature-cards`, `stack-badge-strip`
- `app/(standard)/showcase/_components`: `showcase-dialog`, `showcase-select`, `showcase-sonner`, `showcase-tabs`, `showcase-tooltip`

---

## Steps

| # | Description | Gates | Files | AC Reference | Status |
|---|---|---|---|---|---|
| 1 | Build folder-placement decision matrix (primitive, shared, feature-specific, scalable feature module) and map target components | [TEST] | docs + impacted source file inventory | Primitive boundary AC | [x] Done |
| 2 | Verify `components/ui` contains only shadcn primitives and list any exceptions requiring relocation | [TEST] | components/ui/**/* | Primitive boundary AC | [x] Done |
| 3 | Enforce private-folder colocation for feature-only components under `app/<feature>/_components` and update imports | [BROWSER][TEST] | app/**/_components/**/* + importing routes | Feature-specific placement AC | [x] Done |
| 4 | Enforce shared placement for reusable non-primitives under `components/shared` and update imports | [BROWSER][TEST] | components/shared/**/* + importing routes | Reusable component placement AC | [x] Done |
| 5 | Define and document criteria for optional `features/<feature>/` pattern and produce one reference path for future adoption | [TEST] | docs + optional scaffold references | Scalable alternative AC | [x] Done |

---

## Step Detail

### Step 1 — Placement Decision Matrix [TEST]
- Define classification rules:
  - `components/ui` = shadcn primitives only
  - `components/shared` = reusable non-primitives
  - `app/<feature>/_components` = feature-only components
  - `features/<feature>/...` = scalable feature domains
- Produce a component mapping inventory before any move.

### Step 2 — Primitive Boundary Audit [TEST]
- Audit current `components/ui` inventory.
- Mark files that violate primitive-only boundary.
- Confirm each violating file has a destination class from Step 1.
- Result: no exceptions found; no relocation required in this step.

### Step 3 — Private Folder Colocation [BROWSER][TEST]
- Move feature-only files to `app/<feature>/_components`.
- Update imports from routes and tests.
- Validate route rendering and interactions in browser.
- Run test suite.
- Result: no new move required because feature-only components are already colocated in `app/(fullscreen)/fullscreen-demo/_components` and `app/(standard)/showcase/_components`.

### Step 4 — Shared Component Placement [BROWSER][TEST]
- Move reusable non-primitives to `components/shared`.
- Update imports and test paths.
- Validate affected pages and interactions in browser.
- Run test suite.
- Result: no new move required because reusable `dev-nav-pill` already resides in `components/shared` and is consumed by `app/layout.tsx`.

### Step 5 — Scalable Features Pattern Criteria [TEST]
- Document when to use `features/<feature>/` (size, ownership, layers, expected growth).
- Provide one reference layout for future feature extraction.
- Validate docs and tests remain green.
- Result: documented in `docs/guides/component-placement-standard.md`, including criteria and `features/analytics-dashboard/` reference path.
