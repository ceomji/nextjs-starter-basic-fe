# Context Audit — US-013

Release: release-0
Story: US-013 — Code Quality & shadcn/ui Compliance
Date: 2026-05-01

---

## Story Summary

As a frontend developer maintaining the boilerplate, I want code quality and shadcn/ui compliance issues resolved across the component library, so that the project serves as a reliable, idiomatic reference for downstream teams.

Linked Epic: EPIC-010  
Linked ADRs: ADR-001, ADR-002, ADR-003  
Linked Test Cases: TC-015, TC-016, TC-017

---

## Tasks

| Task | Description | Estimate | Dependency |
|---|---|---|---|
| SB-023 | Remove unnecessary `"use client"` from Radix primitive wrappers | 1 SP | SB-001 |
| SB-024 | Replace native `<a>` tags in header with Next.js `<Link>` | 1 SP | SB-003 |
| SB-025 | Refactor icons — remove hardcoded `size-4` classes | 1 SP | SB-018 |
| SB-026 | Relocate non-primitive components out of `components/ui` | 2 SP | SB-019, SB-020, SB-021 |

---

## Dependencies Status

| Dependency | Task | Status | Notes |
|---|---|---|---|
| SB-001 | Frontend foundation | ✅ Done | US-001 execution log complete |
| SB-003 | Header layout | ✅ Done | US-002 execution log complete |
| SB-018 | shadcn CLI installs | ✅ Done | US-012 execution log complete (step 1) |
| SB-019 | Showcase sections (Badge, Card, Input, Dialog) | ✅ Done | US-012 steps 2–4 complete |
| SB-020 | Showcase sections (Select, Tabs, Sonner, Skeleton) | ✅ Done | US-012 steps 5–6 complete |
| SB-021 | Showcase sections (Avatar, Tooltip, Separator) | ✅ Done | US-012 step 7 complete |

No blockers. All declared dependencies are resolved.

---

## Existing Assets

### Files requiring SB-023 (remove "use client")

| File | Issue |
|---|---|
| `components/ui/label.tsx` | Has `"use client"` — pure Radix `LabelPrimitive.Root` wrapper, no hooks or browser APIs |
| `components/ui/separator.tsx` | Has `"use client"` — pure Radix `SeparatorPrimitive.Root` wrapper |
| `components/ui/avatar.tsx` | Has `"use client"` — pure Radix `AvatarPrimitive` wrapper (Avatar, AvatarImage, AvatarFallback) |

### Files requiring SB-024 (native `<a>` → `<Link>`)

| File | Issue |
|---|---|
| `components/layouts/header.tsx` | Two `<a href>` elements for Home (`/`) and About (`/about`) — must use `next/link` |

### Files requiring SB-025 (icon size compliance)

| File | Location | Issue |
|---|---|---|
| `components/ui/select.tsx` | `SelectTrigger` | `<ChevronDownIcon className="pointer-events-none size-4 text-muted-foreground" />` — explicit `size-4`; parent selector `[&_svg:not([class*='size-'])]:size-4` will govern once removed |
| `components/ui/sonner.tsx` | `Toaster` icons block | All five icon slots have `className="size-4"` — remove; sonner's own icon container CSS governs sizing |

Note: `dialog.tsx` `XIcon` already has no explicit size class — compliant.

### Non-primitive components in `components/ui` requiring SB-026 relocation

| File | Used by | Target |
|---|---|---|
| `components/ui/hero.tsx` + `hero.test.tsx` | `app/(fullscreen)/fullscreen-demo/page.tsx` only | `app/(fullscreen)/fullscreen-demo/_components/` |
| `components/ui/feature-cards.tsx` + `feature-cards.test.tsx` | `app/(fullscreen)/fullscreen-demo/page.tsx` only | `app/(fullscreen)/fullscreen-demo/_components/` |
| `components/ui/stack-badge-strip.tsx` + `stack-badge-strip.test.tsx` | `app/(fullscreen)/fullscreen-demo/page.tsx` only | `app/(fullscreen)/fullscreen-demo/_components/` |
| `components/ui/dev-nav-pill.tsx` + `dev-nav-pill.test.tsx` | `app/layout.tsx` (root layout — reusable across routes) | `components/shared/` |
| `components/ui/showcase-dialog.tsx` | `app/(standard)/showcase/page.tsx` only | `app/(standard)/showcase/_components/` |
| `components/ui/showcase-select.tsx` | `app/(standard)/showcase/page.tsx` only | `app/(standard)/showcase/_components/` |
| `components/ui/showcase-sonner.tsx` | `app/(standard)/showcase/page.tsx` only | `app/(standard)/showcase/_components/` |
| `components/ui/showcase-tabs.tsx` | `app/(standard)/showcase/page.tsx` only | `app/(standard)/showcase/_components/` |
| `components/ui/showcase-tooltip.tsx` | `app/(standard)/showcase/page.tsx` only | `app/(standard)/showcase/_components/` |

---

## Identified Blockers

None. All dependencies resolved. Safe to proceed to Phase 2.
