# Boilerplate Feature List

## Completed Features

- [x] Next.js App Router foundation (shadcn/ui + Tailwind)
- [x] Multiple layout examples
  - Standard layout: header + content + footer
  - Fullscreen layout: no chrome, full viewport
- [x] Components showcase page
- [x] Testing Library setup (Vitest + React Testing Library)

---

## Implemented Enhancements (Release 1 Baseline)

### 1. Improved Fullscreen Landing Page

Upgraded the bare `/fullscreen-demo` route into a polished landing page that doubles as a visual demo of the boilerplate.

- [x] **Hero section** — large headline + subheadline + two CTA buttons (primary + outline)
- [x] **Feature cards row** — 3-4 icon + title + description cards highlighting boilerplate capabilities (uses `Card` component; easy to swap per project)
- [x] **Stack badge strip** — horizontal row of technology pills (Next.js, React, TypeScript, Tailwind, shadcn) signaling the tech stack at a glance

---

### 2. Navigation Links to Sample Pages

- [x] **Floating "demo nav" pill** — small fixed-position overlay listing all sample routes, visible only in development (gated behind `NODE_ENV`)

---

### 3. Expanded Component Showcase

Extended the existing showcase page with the following components:

| Priority | Component | Why it's commonly needed |
|----------|-----------|--------------------------|
| High | `Input` + `Label` | Every form needs these |
| High | `Badge` | Status indicators, tags, counts |
| High | `Card` | Content containers everywhere |
| High | `Dialog` | Confirmations, forms, detail views |
| Medium | `Select` | Form selects, filter menus |
| Medium | `Tabs` | Sectioned content, settings pages |
| Medium | `Sonner` (Toast) | Feedback notifications |
| Medium | `Skeleton` | Loading state placeholders |
| Low | `Avatar` | User profile images with fallback |
| Low | `Tooltip` | Icon button labels, helper text |
| Low | `Separator` | Visual section dividers |

All listed showcase components are now available as part of the starter baseline.

---

## To Add: Wishlist Feature Showcase (Next Candidate)

Add a practical "Wishlist" sample to demonstrate CRUD flows, API integration patterns, and common UI states in a single cohesive feature.

### Core Data Model

- `id`
- `category`
- `title`
- `description`
- `status` (e.g., `planned`, `in-progress`, `completed`)
- Optional: `priority`, `targetDate`, `createdAt`, `updatedAt`

### API Baseline

- Endpoint: https://69f35dbebd2396bf530fe451.mockapi.io/wishlist
- Operations: list, create, update, delete
- Extras to showcase: optimistic update strategy + rollback on failure

### Brainstormed Enhancement Ideas

1. **Quick-add + detailed modal edit**
  - Fast inline creation for title/category
  - Modal for richer edits (description, status, optional fields)
2. **Status-board view + list/table toggle**
  - Group by status to mimic lightweight Kanban
  - Toggle to compact table for power users
3. **Search, filter, and sort controls**
  - Filter by category/status
  - Sort by recency or priority
  - Text search across title + description
4. **Bulk actions for productivity**
  - Multi-select rows/cards
  - Bulk status change and delete
5. **Resilient UX states**
  - Skeleton loading, empty state, error state, retry action
  - Toast feedback for create/update/delete outcomes
6. **Undo delete (time-limited)**
  - Soft-delete in UI with brief undo window
  - Improves safety and demonstrates temporal interactions
7. **Validation + accessibility pass**
  - Schema-based validation rules for form inputs
  - Keyboard-friendly interactions and proper labels/ARIA
8. **Shareable filtered URL state**
  - Persist filter/sort/query in URL params
  - Makes demos reproducible and bookmarkable

### Suggested Delivery Phases

- **Phase 1 (MVP):** basic CRUD, list view, form validation, loading/empty/error states
- **Phase 2:** filters/search/sort, toast feedback, optimistic updates
- **Phase 3:** board view, bulk actions, undo delete, URL state sync

---

## Notes

- Keep the landing page self-contained — no external dependencies beyond shadcn/Tailwind.
- Next step: carry the Wishlist feature proposal into [product-backlog.md](../../releases/release-1/product-backlog.md).
