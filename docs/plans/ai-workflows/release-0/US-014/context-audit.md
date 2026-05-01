# Context Audit — US-014

Release: release-0
Story: US-014 — Component Colocation and Folder Structure Standard
Date: 2026-05-01

---

## Story Summary

As a frontend developer scaling feature delivery, I want a clear folder-structure standard for component colocation, so that shadcn primitives stay cleanly separated from app-specific components and feature code remains maintainable.

Linked Epic: EPIC-011  
Linked ADRs: ADR-003, ADR-006  
Linked Test Cases: TC-018

---

## Tasks

| Task | Description | Estimate | Dependency |
|---|---|---|---|
| SB-027 | Define and document folder-placement decision matrix: primitive vs shared vs feature-colocated | 1 SP | SB-026 |
| SB-028 | Apply private-folder colocation for feature-only components under app/<feature>/_components and update imports | 2 SP | SB-027 |
| SB-029 | Define optional features-directory pattern (features/<feature>) criteria and create one reference implementation path | 2 SP | SB-027 |

---

## Dependencies Status

| Dependency | Task | Status | Notes |
|---|---|---|---|
| SB-026 | US-013 relocation baseline | Done | Verified in US-013 execution log (all relocation steps completed on 2026-05-01) |

---

## Existing Assets

- Sprint workflow skill now includes placement classification rules.
- Current release docs include EPIC-011 and US-014 mappings.
- Existing component organization already reflects US-013 relocation outputs:
	- Feature-only showcase and fullscreen demo components are colocated under route-private `_components` folders.
	- Reusable non-primitive `dev-nav-pill` is placed under `components/shared`.
	- `components/ui` currently contains shadcn primitives and primitive wrappers only.

---

## Identified Blockers

- No active blockers.
- Note: `features/<feature>/` reference implementation can be satisfied as a documented reference path in this story without introducing runtime code changes.
