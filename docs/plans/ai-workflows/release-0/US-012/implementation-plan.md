# Implementation Plan — US-012

Release: release-0
Story: US-012 — Extended Components Showcase
Created: 2026-05-01

---

## Summary

**Total steps:** 8
**Tasks covered:** SB-018, SB-019, SB-020, SB-021, SB-022
**Gates distribution:** 1× [SHADCN], 5× [SHADCN][BROWSER], 1× [BROWSER], 1× [TEST]

---

## Steps

### SB-018 — Install missing shadcn components

**Step 1** `[x] Done` `[SHADCN]`
- **What:** Install all missing shadcn components via CLI
- **Components:** `input`, `label`, `dialog`, `select`, `tabs`, `sonner`, `skeleton`, `avatar`, `tooltip`, `separator`
- **Note:** `badge` and `card` already exist — skip those
- **Files created:** `components/ui/input.tsx`, `components/ui/label.tsx`, `components/ui/dialog.tsx`, `components/ui/select.tsx`, `components/ui/tabs.tsx`, `components/ui/sonner.tsx`, `components/ui/skeleton.tsx`, `components/ui/avatar.tsx`, `components/ui/tooltip.tsx`, `components/ui/separator.tsx`
- **Gate:** shadcn registry check then `pnpm dlx shadcn@latest add <component>`
- **AC:** AC-6 (no errors)

---

### SB-019 — High-priority showcase sections

**Step 2** `[x] Done` `[SHADCN][BROWSER]`
- **What:** Add Badge and Card showcase sections to `app/(standard)/showcase/page.tsx`
- **Files modified:** `app/(standard)/showcase/page.tsx`
- **Expected outcome:** Showcase renders Badge (variant examples) and Card (title + description + footer) sections
- **Gate:** Browser — open `/showcase`, screenshot, verify both sections visible with usage labels
- **AC:** AC-1, AC-2

**Step 3** `[x] Done` `[SHADCN][BROWSER]`
- **What:** Add Input + Label showcase section to `app/(standard)/showcase/page.tsx`
- **Detail:** Input is displayed with a Label — static demo (no controlled state needed for showcase)
- **Files modified:** `app/(standard)/showcase/page.tsx`
- **Gate:** Browser — verify Input+Label renders with usage label
- **AC:** AC-1, AC-2

**Step 4** `[x] Done` `[SHADCN][BROWSER]`
- **What:** Create `components/ui/showcase-dialog.tsx` (client wrapper) and add Dialog section to showcase page
- **Detail:** Client component handles open/close state; imported into showcase page (server)
- **Files created:** `components/ui/showcase-dialog.tsx`
- **Files modified:** `app/(standard)/showcase/page.tsx`
- **Gate:** Browser — open dialog trigger, verify dialog opens and closes
- **AC:** AC-1, AC-2, AC-3

---

### SB-020 — Medium-priority showcase sections

**Step 5** `[x] Done` `[SHADCN][BROWSER]`
- **What:** Create `components/ui/showcase-select.tsx` and `components/ui/showcase-tabs.tsx` (client wrappers); add their sections to showcase page
- **Files created:** `components/ui/showcase-select.tsx`, `components/ui/showcase-tabs.tsx`
- **Files modified:** `app/(standard)/showcase/page.tsx`
- **Gate:** Browser — verify Select dropdown works, Tabs switches panels
- **AC:** AC-1, AC-2, AC-4

**Step 6** `[x] Done` `[SHADCN][BROWSER]`
- **What:** Create `components/ui/showcase-sonner.tsx` (client wrapper); add Sonner and Skeleton sections to showcase page; add `<Toaster />` to the layout if not already present
- **Files created:** `components/ui/showcase-sonner.tsx`
- **Files modified:** `app/(standard)/showcase/page.tsx`, `app/layout.tsx` (Toaster if needed)
- **Gate:** Browser — trigger toast, verify it appears and dismisses; verify Skeleton renders
- **AC:** AC-1, AC-2, AC-5

---

### SB-021 — Low-priority showcase sections

**Step 7** `[x] Done` `[SHADCN][BROWSER]`
- **What:** Create `components/ui/showcase-tooltip.tsx` (client wrapper); add Avatar, Tooltip, and Separator sections to showcase page
- **Files created:** `components/ui/showcase-tooltip.tsx`
- **Files modified:** `app/(standard)/showcase/page.tsx`
- **Gate:** Browser — verify Avatar renders initials/fallback, Tooltip appears on hover, Separator is visible
- **AC:** AC-1, AC-2

---

### SB-022 — Tests

**Step 8** `[x] Done` `[TEST]`
- **What:** Add render and interaction tests for all new showcase sections in `app/(standard)/showcase/page.test.tsx`
- **Coverage:** Each new section renders, Dialog opens/closes, Tabs switches, Sonner fires
- **Files modified:** `app/(standard)/showcase/page.test.tsx`
- **Gate:** `pnpm vitest run` — zero failures
- **AC:** TC-014, TC-015
