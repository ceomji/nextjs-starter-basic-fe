# Context Audit — US-012

Release: release-0
Story: US-012 — Extended Components Showcase
Audited: 2026-05-01

---

## Story Summary

As a contributor, I want the components showcase page extended with all commonly-needed shadcn components, so that I have a complete living reference for form, feedback, layout, and navigation patterns.

**Linked Epic:** EPIC-009
**Linked ADRs:** ADR-003
**Linked Test Cases:** TC-014, TC-015

### Acceptance Criteria

- AC-1: Sections exist for all 11 new components: `Input`+`Label`, `Badge`, `Card`, `Dialog`, `Select`, `Tabs`, `Sonner`, `Skeleton`, `Avatar`, `Tooltip`, and `Separator`.
- AC-2: Each new showcase section contains at least one representative example with a usage label.
- AC-3: `Dialog` opens and closes correctly when trigger is activated.
- AC-4: `Tabs` switches panel content when a tab is selected.
- AC-5: `Sonner` (toast) appears and auto-dismisses when trigger is activated.
- AC-6: No TypeScript or lint errors are introduced.

---

## Tasks

| SB ID | Task | Estimate | Status | Dependency |
|---|---|---|---|---|
| SB-018 | Install new shadcn components via CLI (Input, Label, Badge, Card, Dialog, Select, Tabs, Sonner, Skeleton, Avatar, Tooltip, Separator) | 2 SP | Todo | SB-001 |
| SB-019 | Add showcase sections: Input+Label, Badge, Card, Dialog | 3 SP | Todo | SB-018 |
| SB-020 | Add showcase sections: Select, Tabs, Sonner, Skeleton | 3 SP | Todo | SB-018 |
| SB-021 | Add showcase sections: Avatar, Tooltip, Separator | 2 SP | Todo | SB-018 |
| SB-022 | Add render and interaction tests for new showcase sections | 2 SP | Todo | SB-019, SB-020, SB-021 |

---

## Dependencies Status

| Dependency | Task | Status | Blocking? |
|---|---|---|---|
| SB-001 | Finalize App Router, Shadcn, and Tailwind baseline configuration | ✅ Done (US-001 execution log: all steps passed 2026-04-30) | No |

---

## Existing Assets

### Already installed in `components/ui/`
- `badge.tsx` — Badge already present (skip CLI reinstall)
- `card.tsx` — Card already present (skip CLI reinstall)
- `button.tsx` — Button (unrelated but confirms CLI is functional)

### Needs CLI install
- `input`, `label`, `dialog`, `select`, `tabs`, `sonner`, `skeleton`, `avatar`, `tooltip`, `separator`

### Existing showcase page
- `app/(standard)/showcase/page.tsx` — Server Component, currently has only a `Button` section
- `app/(standard)/showcase/page.test.tsx` — Existing test file for showcase page

### Interactive requirements
The following components require `"use client"` for interaction:
- `Dialog` — open/close state
- `Select` — controlled value
- `Tabs` — tab switching state
- `Sonner` — toast trigger
- `Tooltip` — hover/focus state

Strategy: extract interactive showcase sections into dedicated client wrapper components under `components/ui/` (e.g., `showcase-dialog.tsx`, `showcase-tabs.tsx`) and import them into the server-rendered showcase page.

---

## Identified Blockers

None. SB-001 is done. Safe to proceed to Phase 2.
