# User Stories and Acceptance Criteria

Release: REL-0
Date: 2026-04-30

## US-001 (Linked Epic: EPIC-001)
- Story: As a frontend developer, I want a standardized Next.js App Router foundation with Shadcn and Tailwind configured, so that I can build features quickly with a consistent technical baseline.
- Acceptance Criteria:
  - Given a fresh clone of the repository, when dependencies are installed and the app is started, then the app runs successfully without manual framework setup.
  - Given the baseline project, when a new route and a new UI component are added, then both follow the predefined App Router and styling conventions.
  - Given the baseline setup, when lint checks are executed, then no baseline configuration errors are reported.
- Linked ADRs: ADR-001
- Linked Test Cases: TC-001, TC-002

## US-002 (Linked Epic: EPIC-002)
- Story: As a frontend developer, I want a reusable header-content-footer layout, so that standard pages can be implemented with minimal boilerplate and consistent structure.
- Acceptance Criteria:
  - Given a content page uses the standard layout, when rendered, then header, main content, and footer are visible in the expected order.
  - Given multiple pages use the standard layout, when navigating across pages, then layout consistency is maintained.
  - Given mobile and desktop viewports, when the standard layout is rendered, then content remains usable and does not overlap structural regions.
- Linked ADRs: ADR-002
- Linked Test Cases: TC-003

## US-003 (Linked Epic: EPIC-002)
- Story: As a frontend developer, I want a reusable fullscreen layout, so that immersive or focused pages can be delivered without duplicating layout logic.
- Acceptance Criteria:
  - Given a page configured for fullscreen layout, when rendered, then no global header/footer chrome is displayed.
  - Given fullscreen pages in mobile and desktop viewports, when rendered, then content fills the viewport and remains accessible.
  - Given both layout types exist, when selecting a layout per page, then implementation requires only a small page-level configuration change.
- Linked ADRs: ADR-002
- Linked Test Cases: TC-004

## US-004 (Linked Epic: EPIC-003)
- Story: As a contributor, I want a basic components showcase page, so that I can discover available UI primitives and usage patterns quickly.
- Acceptance Criteria:
  - Given the app is running, when visiting the showcase route, then core components are listed with visible examples.
  - Given a showcased component, when reviewing the page, then each example includes a short usage label or context.
  - Given new components are added later, when following the showcase structure, then extending the page is straightforward and consistent.
- Linked ADRs: ADR-003
- Linked Test Cases: TC-005

## US-005 (Linked Epic: EPIC-004)
- Story: As a quality-focused developer, I want Testing Library configured for component tests, so that regressions are detected early during development.
- Acceptance Criteria:
  - Given the repository baseline, when running the test command, then the test runner executes successfully.
  - Given sample component tests, when executed, then assertions validate render and interaction behavior.
  - Given CI/local quality checks, when tests fail, then failures are clearly reported for investigation.
- Linked ADRs: ADR-004
- Linked Test Cases: TC-006, TC-007

## US-006 (Linked Epic: EPIC-005)
- Story: As an engineering lead, I want a documented Definition of Done for the boilerplate release, so that release readiness decisions are objective and repeatable.
- Acceptance Criteria:
  - Given REL-0 scope, when reviewing release criteria, then required checks (lint, build, tests, docs) are explicitly documented.
  - Given a feature completion decision, when evaluated against the checklist, then pass/fail status can be determined without ambiguity.
  - Given release approval, when evidence is requested, then each quality criterion maps to verifiable output.
- Linked ADRs: ADR-005
- Linked Test Cases: TC-008

## US-007 (Linked Epic: EPIC-006)
- Story: As a new team member, I want concise starter documentation for layouts, components, and testing workflow, so that I can contribute productively with minimal onboarding time.
- Acceptance Criteria:
  - Given a new contributor, when following setup documentation, then the app can be run and validated locally.
  - Given layout and component docs, when creating a sample page, then the contributor can apply recommended patterns correctly.
  - Given testing docs, when adding a test for a new component, then the contributor can execute and interpret results.
- Linked ADRs: ADR-006
- Linked Test Cases: TC-009

---

## US-008 (Linked Epic: EPIC-007)
- Story: As a developer evaluating the boilerplate, I want a polished hero section on the fullscreen landing page, so that the stack and purpose of the project are immediately clear without reading documentation.
- Acceptance Criteria:
  - Given the fullscreen landing page, when rendered, then a prominent headline, subheadline, and two CTAs (primary and outline variant) are visible.
  - Given the CTA buttons, when interacted with, then they navigate to the expected routes (e.g., showcase, about).
  - Given mobile and desktop viewports, when the hero section is rendered, then layout and typography remain legible and well-proportioned.
- Linked ADRs: ADR-007
- Linked Test Cases: TC-010

## US-009 (Linked Epic: EPIC-007)
- Story: As a developer evaluating the boilerplate, I want a feature cards row on the fullscreen landing page, so that the boilerplate's core capabilities are scannable at a glance.
- Acceptance Criteria:
  - Given the fullscreen landing page, when rendered, then 3–4 cards are displayed each with an icon, title, and short description.
  - Given the feature cards, when viewed on mobile, then cards stack vertically and remain readable.
  - Given placeholder content in each card, when a project adopts the boilerplate, then the card content is easy to swap without restructuring the layout.
- Linked ADRs: ADR-007
- Linked Test Cases: TC-011

## US-010 (Linked Epic: EPIC-007)
- Story: As a developer evaluating the boilerplate, I want a stack badge strip on the fullscreen landing page, so that the technology choices are communicated at a glance without needing to inspect the codebase.
- Acceptance Criteria:
  - Given the fullscreen landing page, when rendered, then a horizontal strip of technology pills is visible (Next.js, React, TypeScript, Tailwind, shadcn/ui).
  - Given the badge strip, when rendered on narrow viewports, then the pills wrap or scroll gracefully without overflow.
  - Given the pills, when inspected, then each uses a consistent visual style (badge or chip) from the existing shadcn design system.
- Linked ADRs: ADR-007
- Linked Test Cases: TC-012

## US-011 (Linked Epic: EPIC-008)
- Story: As a developer using the boilerplate locally, I want a floating dev nav pill that lists all sample routes, so that I can explore every demo page without memorizing URLs or modifying code.
- Acceptance Criteria:
  - Given the app running in `NODE_ENV=development`, when any page is loaded, then a floating pill overlay is visible with links to all sample routes.
  - Given the app running in `NODE_ENV=production`, when any page is loaded, then the floating nav pill is not rendered and leaves no visible trace.
  - Given the floating pill, when a route link is clicked, then navigation occurs to the correct page.
  - Given the floating pill's position, when content behind it needs to be accessed, then the pill does not obstruct primary page content (fixed to a non-intrusive corner).
- Linked ADRs: ADR-008
- Linked Test Cases: TC-013

## US-012 (Linked Epic: EPIC-009)
- Story: As a contributor, I want the components showcase page extended with all commonly-needed shadcn components, so that I have a complete living reference for form, feedback, layout, and navigation patterns.
- Acceptance Criteria:
  - Given the showcase page, when rendered, then sections exist for all 11 new components: `Input`+`Label`, `Badge`, `Card`, `Dialog`, `Select`, `Tabs`, `Sonner`, `Skeleton`, `Avatar`, `Tooltip`, and `Separator`.
  - Given each new showcase section, when reviewing, then at least one representative example is shown with a usage label.
  - Given the `Dialog` component, when the trigger is activated, then the dialog opens and closes correctly.
  - Given the `Tabs` component, when a tab is selected, then the corresponding panel content is displayed.
  - Given the `Sonner` (toast) component, when the trigger is activated, then a toast notification appears and auto-dismisses.
  - Given all new components, when the showcase page is built, then no TypeScript or lint errors are introduced.
- Linked ADRs: ADR-003
- Linked Test Cases: TC-014, TC-015

## US-013 (Linked Epic: EPIC-010)
- Story: As a frontend developer maintaining the boilerplate, I want code quality and shadcn/ui compliance issues resolved across the component library, so that the project serves as a reliable, idiomatic reference for downstream teams.
- Acceptance Criteria:
  - **RSC Compliance — Remove unnecessary `"use client"` directives:**
    - Given `label.tsx`, `separator.tsx`, and `avatar.tsx`, when reviewed, then `"use client"` is removed from each file because they are pure Radix primitive wrappers with no browser APIs, hooks, or event handlers.
    - Given the components after the change, when rendered in an RSC context, then no hydration errors or client-boundary warnings appear.
  - **Next.js navigation — Replace native `<a>` tags with `<Link>`:**
    - Given the `Header` component, when rendered, then all internal navigation links use Next.js `<Link>` instead of native `<a href>` elements.
    - Given a page transition triggered from the header, when clicked, then client-side navigation occurs with prefetching (no full page reload).
  - **Icon pattern compliance — Remove hardcoded `size-*` from icons inside shadcn components:**
    - Given icons rendered inside `SelectTrigger`, `Toaster`, and `DialogContent`, when inspected, then no manual `size-4` or `className="size-4"` is applied directly on the icon element; the component's own CSS governs sizing.
    - Given a Button containing an icon, when rendered, then the icon uses `data-icon="inline-start"` or `data-icon="inline-end"` as appropriate.
  - **Component placement compliance — Move non-primitives out of `components/ui`:**
    - Given files in `components/ui`, when audited, then only shadcn primitives remain in that folder.
    - Given a non-primitive component that is reusable across pages/features, when relocated, then it is moved to `components/shared` and imports are updated.
    - Given a non-primitive component used only by one route or feature, when relocated, then it is moved to that feature's local components folder (for example `app/<feature>/_components`) and imports are updated.
    - Given relocation is complete, when `pnpm test`, lint, and build checks run, then no regressions are introduced.
- Linked ADRs: ADR-001, ADR-002, ADR-003
- Linked Test Cases: TC-015, TC-016, TC-017

## US-014 (Linked Epic: EPIC-011)
- Story: As a frontend developer scaling feature delivery, I want a clear folder-structure standard for component colocation, so that shadcn primitives stay cleanly separated from app-specific components and feature code remains maintainable.
- Acceptance Criteria:
  - **Primitive boundary — `components/ui` only contains shadcn primitives:**
    - Given any file in `components/ui`, when audited, then it is a shadcn primitive or primitive wrapper only.
    - Given a non-primitive component is discovered in `components/ui`, when classified, then it is relocated based on ownership and reuse scope.
  - **Reusable component placement — shared location:**
    - Given a component reused across routes or features, when relocated, then it is moved to `components/shared` and all imports are updated.
  - **Feature-specific placement — colocation first:**
    - Given a component used by one route or feature, when relocated, then it is colocated in that feature using Next.js private folders such as `app/<feature>/_components`.
    - Given the private folder pattern is used, when the app builds and routes are inspected, then private folders are ignored by the router and do not create route segments.
  - **Scalable alternative — features directory pattern:**
    - Given a larger feature with dedicated components, hooks, types, and api modules, when scoped for scaling, then it may be organized under `features/<feature>/...` and imported from route files in `app/`.
    - Given the features directory pattern is adopted for a feature, when reviewed, then route files remain thin and primarily compose from `features/<feature>` modules.
  - **Migration safety:**
    - Given relocation is complete, when test/lint/build checks run, then no regressions are introduced.
- Linked ADRs: ADR-003, ADR-006
- Linked Test Cases: TC-018

---

## Story-to-Epic Traceability
| Story ID | Epic ID |
|---|---|
| US-001 | EPIC-001 |
| US-002 | EPIC-002 |
| US-003 | EPIC-002 |
| US-004 | EPIC-003 |
| US-005 | EPIC-004 |
| US-006 | EPIC-005 |
| US-007 | EPIC-006 |
| US-008 | EPIC-007 |
| US-009 | EPIC-007 |
| US-010 | EPIC-007 |
| US-011 | EPIC-008 |
| US-012 | EPIC-009 |
| US-013 | EPIC-010 |
| US-014 | EPIC-011 |