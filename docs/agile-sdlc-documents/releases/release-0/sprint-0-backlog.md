# Sprint-0 Backlog

Release: REL-0
Sprint name: Foundation Sprint
Sprint dates: 2026-05-01 to 2026-05-14
Goal statement: Establish the frontend boilerplate baseline with reusable layouts, component showcase, testing setup, and release readiness artifacts.
Success criteria:
- Core platform and routing foundation is stable.
- Two layout patterns are available and demonstrated.
- Component showcase page is published.
- Testing Library is operational with representative tests.
- Definition of Done and starter docs are documented.

| Item ID | Story ID | Task | Owner | Estimate | Status | Dependency |
|---|---|---|---|---|---|---|
| SB-001 | US-001 | Finalize App Router, Shadcn, and Tailwind baseline configuration | TBD | 3 SP | Todo | None |
| SB-002 | US-001 | Validate coding conventions via lint/build sanity checks | TBD | 2 SP | Todo | SB-001 |
| SB-003 | US-002 | Implement reusable header-content-footer layout shell | TBD | 2 SP | Todo | SB-001 |
| SB-004 | US-003 | Implement reusable fullscreen layout shell | TBD | 2 SP | Todo | SB-001 |
| SB-005 | US-002 | Integrate standard layout into at least one reference page | TBD | 1 SP | Todo | SB-003 |
| SB-006 | US-003 | Integrate fullscreen layout into at least one reference page | TBD | 1 SP | Todo | SB-004 |
| SB-007 | US-004 | Create components showcase route and baseline page structure | TBD | 2 SP | Todo | SB-001 |
| SB-008 | US-004 | Add representative examples for core UI primitives | TBD | 1 SP | Todo | SB-007 |
| SB-009 | US-005 | Configure Testing Library and test command wiring | TBD | 2 SP | Todo | SB-001 |
| SB-010 | US-005 | Add sample render and interaction tests for core components | TBD | 2 SP | Todo | SB-009 |
| SB-011 | US-006 | Draft Definition of Done checklist for REL-0 | TBD | 1 SP | Todo | SB-002, SB-010 |
| SB-012 | US-007 | Write starter usage docs for layout, showcase, and testing flow | TBD | 2 SP | Todo | SB-006, SB-008, SB-010 |
| SB-013 | US-008 | Build hero section: headline, subheadline, and primary + outline CTA buttons | TBD | 2 SP | Todo | SB-001 |
| SB-014 | US-009 | Build feature cards row with icon, title, and description per card | TBD | 2 SP | Todo | SB-001 |
| SB-015 | US-010 | Build stack badge strip with technology pills (Next.js, React, TypeScript, Tailwind, shadcn/ui) | TBD | 1 SP | Todo | SB-001 |
| SB-016 | US-008, US-009, US-010 | Compose hero, cards, and badge strip into fullscreen-demo route | TBD | 1 SP | Todo | SB-013, SB-014, SB-015 |
| SB-017 | US-011 | Implement floating dev nav pill component gated by NODE_ENV | TBD | 2 SP | Todo | SB-001 |
| SB-018 | US-012 | Install new shadcn components via CLI (Input, Label, Badge, Card, Dialog, Select, Tabs, Sonner, Skeleton, Avatar, Tooltip, Separator) | TBD | 2 SP | Todo | SB-001 |
| SB-019 | US-012 | Add showcase sections for high-priority components: Input+Label, Badge, Card, Dialog | TBD | 3 SP | Todo | SB-018 |
| SB-020 | US-012 | Add showcase sections for medium-priority components: Select, Tabs, Sonner, Skeleton | TBD | 3 SP | Todo | SB-018 |
| SB-021 | US-012 | Add showcase sections for low-priority components: Avatar, Tooltip, Separator | TBD | 2 SP | Todo | SB-018 |
| SB-022 | US-012 | Add render and interaction tests for new showcase sections | TBD | 2 SP | Todo | SB-019, SB-020, SB-021 |
| SB-023 | US-013 | Remove unnecessary "use client" directives from Radix primitive wrappers and validate RSC boundaries | TBD | 1 SP | Todo | SB-001 |
| SB-024 | US-013 | Replace native anchor elements in header navigation with Next.js Link components | TBD | 1 SP | Todo | SB-003 |
| SB-025 | US-013 | Refactor icon usage to remove hardcoded size-4 classes and apply data-icon pattern | TBD | 1 SP | Todo | SB-018 |
| SB-026 | US-013 | Relocate non-primitive components out of components/ui into components/shared or feature-local _components folders and update imports | TBD | 2 SP | Todo | SB-019, SB-020, SB-021 |
| SB-027 | US-014 | Define and document folder-placement decision matrix: primitive vs shared vs feature-colocated | TBD | 1 SP | Todo | SB-026 |
| SB-028 | US-014 | Apply private-folder colocation for feature-only components under app/<feature>/_components and update imports | TBD | 2 SP | Todo | SB-027 |
| SB-029 | US-014 | Define optional features-directory pattern (`features/<feature>`) criteria and create one reference implementation path | TBD | 2 SP | Todo | SB-027 |

## Capacity and Sequencing Notes
- Sequence platform setup before layout, showcase, and test workstreams.
- Run layout and showcase tasks in parallel after baseline completion.
- Keep documentation and release criteria tasks near sprint end to reflect implemented reality.
- Landing page (SB-013–SB-016) can run in parallel with showcase expansion (SB-018–SB-021).
- Dev nav pill (SB-017) is a standalone low-risk task that can be picked up any time after SB-001.
- SB-022 (showcase tests) must follow all showcase section tasks.
- US-013 hardening tasks (SB-023–SB-026) should run after baseline and showcase tasks to minimize refactor churn.
- US-014 structure-governance tasks (SB-027-SB-029) should execute after US-013 relocation to avoid duplicate moves.