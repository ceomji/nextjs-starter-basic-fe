# Product Backlog

Release: REL-0
Date: 2026-04-30
Source: initial feature list ideas (boilerplate)

| Priority | Epic ID | Epic Name | Outcome | Estimate | Dependencies | Status |
|---|---|---|---|---|---|---|
| High | EPIC-001 | Frontend Foundation (Next.js App Router + Shadcn + Tailwind) | Establish a production-ready frontend baseline with standardized styling, component primitives, and routing conventions to accelerate all downstream feature delivery. | 8 SP | None | Planned |
| High | EPIC-002 | Multi-Layout Architecture | Provide reusable layout patterns (header-content-footer and fullscreen) so teams can ship pages with consistent structure and faster composition. | 5 SP | EPIC-001 | Planned |
| High | EPIC-003 | Basic Components Showcase Page | Deliver a living showcase page for core UI components to improve discoverability, usability validation, and onboarding efficiency for contributors. | 3 SP | EPIC-001 | Planned |
| Medium | EPIC-004 | Testing Library Setup | Enable Testing Library-based unit/integration test foundation for React components to improve confidence in refactoring and release quality gates. | 5 SP | EPIC-001 | Planned |
| Medium | EPIC-005 | Definition of Done for Boilerplate Release | Define and publish completion criteria (linting, build checks, smoke tests, documentation completeness) to make release readiness objective and repeatable. | 2 SP | EPIC-002, EPIC-003, EPIC-004 | Planned |
| Low | EPIC-006 | Starter Documentation and Usage Guide | Provide concise setup and usage documentation for layouts, components, and tests to reduce onboarding time and implementation ambiguity. | 3 SP | EPIC-002, EPIC-003, EPIC-004 | Planned |
| High | EPIC-007 | Polished Fullscreen Landing Page | Replace the bare fullscreen placeholder with a visually complete landing page (hero, feature cards, stack badge strip) that immediately communicates the boilerplate's value and aesthetic. | 5 SP | EPIC-001, EPIC-002 | Planned |
| Medium | EPIC-008 | Developer Navigation Overlay | Provide a dev-only floating nav pill listing all sample routes so contributors can navigate the boilerplate without modifying code or remembering URLs. | 2 SP | EPIC-002 | Planned |
| High | EPIC-009 | Expanded Component Showcase | Extend the showcase page with all 11 additional shadcn components most commonly needed in production projects, covering form, feedback, layout, and navigation patterns. | 8 SP | EPIC-003 | Planned |
| Medium | EPIC-010 | Code Quality & shadcn/ui Compliance | Resolve RSC compliance issues, replace native anchor tags with Next.js Link, remove hardcoded icon sizing in favor of the data-icon pattern, and move non-primitive components out of components/ui into shared or feature-scoped component folders. | 5 SP | EPIC-004, EPIC-009 | Planned |
| Medium | EPIC-011 | Component Colocation & Folder Structure Standard | Enforce a clear placement standard where `components/ui` contains only shadcn primitives, reusable non-primitives live in `components/shared`, and feature-only components are colocated under feature folders (defaulting to Next.js private `_components` with optional `features/` pattern for larger domains). | 5 SP | EPIC-010 | Planned |
## Notes
- SP = Story Points.
- Prioritization rationale: establish core platform first, then extensibility and quality, followed by adoption/documentation.
- Backlog is intentionally outcome-oriented and release-scoped for REL-0 planning.
- EPIC-007, EPIC-008, EPIC-009 added on 2026-04-30 from planned enhancements in initial-feature-list-ideas.md.
- EPIC-010 and EPIC-011 added on 2026-05-01 from architecture hardening and folder-structure governance updates.