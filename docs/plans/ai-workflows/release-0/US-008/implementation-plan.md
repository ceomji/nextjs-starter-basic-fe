# Implementation Plan — US-008

**Release:** release-0  
**Story ID:** US-008  
**Task:** SB-013  
**Plan Date:** 2026-04-30  
**Status:** In Progress

---

## Story Objective

Build a polished hero section component for the fullscreen landing page with:
- Prominent headline and subheadline
- Two CTA buttons (primary and outline variant)
- Responsive layout (mobile, tablet, desktop)
- Navigation to showcase and about routes

---

## Acceptance Criteria Mapping

| AC # | Criterion | Step(s) | Verification |
|---|---|---|---|
| **AC-1** | Headline, subheadline, two CTAs visible | 1, 2, 3, 4 | [BROWSER] Screenshot confirms layout and text |
| **AC-2** | CTAs navigate to showcase and about routes | 5, 7 | [TEST] + [BROWSER] Click navigation confirmed |
| **AC-3** | Responsive layout legible on mobile/desktop | 4, 6, 7 | [BROWSER] Verify mobile and desktop viewports |

---

## Implementation Steps

### Step 1: Create Hero Component Shell
**Goal:** Establish TypeScript component structure with Tailwind base layout  
**Files:** Create `components/ui/hero.tsx`  
**Gate:** `[SHADCN]`  
**Expected Outcome:** Component file with initial structure, no errors  
**AC Reference:** AC-1  

### Step 2: Add Headline and Subheadline Text
**Goal:** Populate hero with headline and subheadline using semantic HTML and Tailwind typography  
**Files:** Update `components/ui/hero.tsx`  
**Gate:** `[SHADCN][BROWSER]`  
**Expected Outcome:** Text renders centered, hierarchy clear; font sizes and spacing scale appropriately  
**AC Reference:** AC-1, AC-3  

### Step 3: Add Two CTA Buttons
**Goal:** Import and compose primary and outline button variants from existing button component  
**Files:** Update `components/ui/hero.tsx`  
**Gate:** `[SHADCN]`  
**Expected Outcome:** Two buttons visible, distinct visual styles, no TypeScript errors  
**AC Reference:** AC-1  

### Step 4: Implement Responsive Layout
**Goal:** Use Tailwind responsive utilities to ensure hero adapts from mobile to desktop viewports  
**Files:** Update `components/ui/hero.tsx`  
**Gate:** `[BROWSER]`  
**Expected Outcome:** Hero section fills viewport, spacing and font sizes scale, no overflow on small screens  
**AC Reference:** AC-3  

### Step 5: Add Navigation Handlers to CTAs
**Goal:** Wire CTA buttons with navigation to `/showcase` and `/about` routes  
**Files:** Update `components/ui/hero.tsx` (add Link imports and routing logic)  
**Gate:** `[TEST]`  
**Expected Outcome:** Navigation handler functions defined, no runtime errors  
**AC Reference:** AC-2  

### Step 6: Write Component Render and Interaction Tests
**Goal:** Create Vitest + Testing Library tests for hero component render, button visibility, and navigation  
**Files:** Create `components/ui/hero.test.tsx`  
**Gate:** `[TEST]`  
**Expected Outcome:** Tests pass; render output verified, button click handlers tested  
**AC Reference:** AC-1, AC-2  

### Step 7: Integrate Hero into Fullscreen-Demo Page
**Goal:** Import and render hero component on `/fullscreen-demo` route  
**Files:** Update `app/(fullscreen)/fullscreen-demo/page.tsx`  
**Gate:** `[BROWSER]`  
**Expected Outcome:** Hero displays as page content, no layout shift, navigation ready to verify  
**AC Reference:** AC-1, AC-2, AC-3  

### Step 8: Browser Validation — Route Visit, Screenshot, Interaction
**Goal:** Verify end-to-end: hero renders correctly on both mobile and desktop, CTAs navigate correctly  
**Files:** N/A (browser validation only)  
**Gate:** `[BROWSER]`  
**Expected Outcome:** Screenshot captured; headline, subheadline, buttons visible and responsive; navigation works  
**AC Reference:** AC-1, AC-2, AC-3  

---

## Step Execution Status

- [x] Step 1: Create Hero Component Shell
- [x] Step 2: Add Headline and Subheadline Text
- [x] Step 3: Add Two CTA Buttons
- [x] Step 4: Implement Responsive Layout
- [x] Step 5: Add Navigation Handlers to CTAs
- [x] Step 6: Write Component Render and Interaction Tests
- [x] Step 7: Integrate Hero into Fullscreen-Demo Page
- [x] Step 8: Browser Validation — Route Visit, Screenshot, Interaction

---

## Gate Summary

| Gate Type | Count | Steps |
|---|---|---|
| `[SHADCN]` | 2 | Steps 1, 3 |
| `[BROWSER]` | 4 | Steps 2, 4, 7, 8 |
| `[TEST]` | 2 | Steps 5, 6 |

---

## File Targets

| File | Operation | Status |
|---|---|---|
| `components/ui/hero.tsx` | Create | Pending |
| `components/ui/hero.test.tsx` | Create | Pending |
| `app/(fullscreen)/fullscreen-demo/page.tsx` | Update | Pending |

---

## Ready for Execution?

✅ **Plan approved.** Awaiting confirmation to begin Step 1.

---

## Notes

- Hero component will reuse existing button component (no new shadcn adds needed).
- Navigation will use Next.js `Link` component for client-side routing.
- Responsive design targets: mobile (< 640px), tablet (640px–1024px), desktop (> 1024px).
- Tests will validate render tree, button presence, and navigation behavior.
