# Architecture Decision Record Log

Release: REL-0
Date: 2026-04-30

| ADR ID | Title | Driver | Decision | Status | Date | Owner | Linked Epics/Stories |
|---|---|---|---|---|---|---|---|
| ADR-001 | Frontend Foundation Stack Standardization | Need a stable and scalable frontend baseline for all release work. | Use Next.js App Router as routing architecture, with Shadcn UI and Tailwind CSS as the default UI and styling foundation. | Proposed | 2026-04-30 | Eng Lead (TBD) | EPIC-001, US-001 |
| ADR-002 | Reusable Multi-Layout Strategy | Need consistent page composition patterns while supporting both standard and immersive views. | Implement two reusable layout modes: header-content-footer for standard pages and fullscreen for focused experiences; select per route/page. | Proposed | 2026-04-30 | Frontend Lead (TBD) | EPIC-002, US-002, US-003 |
| ADR-003 | Component Showcase as Living UI Reference | Need a shared, low-friction way for contributors to discover and validate core UI primitives. | Create and maintain a dedicated showcase route containing representative examples and usage labels for baseline components. | Proposed | 2026-04-30 | UI Architect (TBD) | EPIC-003, US-004 |
| ADR-004 | Testing Library Baseline for Component Quality | Need fast feedback and regression detection at component level. | Adopt Testing Library-based unit/integration setup as the default frontend testing approach, with sample render and interaction tests. | Proposed | 2026-04-30 | QA/Frontend (TBD) | EPIC-004, US-005 |
| ADR-005 | Release Definition of Done and Quality Gates | Need objective and repeatable release readiness criteria. | Define REL-0 Definition of Done with mandatory checks for lint, build, tests, and documentation evidence before release approval. | Proposed | 2026-04-30 | Engineering Manager (TBD) | EPIC-005, US-006 |
| ADR-006 | Starter Documentation-First Onboarding | Need reduced onboarding time and consistent implementation behavior for new contributors. | Publish concise starter guides for setup, layout usage, component showcase contribution, and testing workflow. | Proposed | 2026-04-30 | Documentation Owner (TBD) | EPIC-006, US-007 |
| ADR-007 | Fullscreen Landing Page as Boilerplate Entry Point Demo | Need a first-impression page that immediately communicates stack, purpose, and aesthetic without requiring users to read documentation. | Compose the `/fullscreen-demo` route as a structured landing page with a hero section, feature cards row, and stack badge strip — all built exclusively from existing shadcn/Tailwind primitives to avoid new dependencies. | Proposed | 2026-04-30 | Frontend Lead (TBD) | EPIC-007, US-008, US-009, US-010 |
| ADR-008 | NODE_ENV-Gated Developer Navigation Overlay | Need a low-friction way for local contributors to explore all sample routes without adding production UI chrome or modifying page code. | Implement a fixed-position floating nav pill component that renders only when `NODE_ENV === 'development'`, listing all demo routes as links; excluded from production builds entirely. | Proposed | 2026-04-30 | Frontend Lead (TBD) | EPIC-008, US-011 |

## ADR Notes
- Status is seeded as Proposed for initial review and sign-off.
- Owners are intentionally marked TBD and should be assigned during release planning.
- Linked stories align to release-0 user-story-and-acceptance-criteria mappings.
- ADR-007 and ADR-008 added on 2026-04-30 from planned enhancements (EPIC-007, EPIC-008).