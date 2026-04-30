# Definition of Done - REL-0 Boilerplate

Release: REL-0
Date: 2026-04-30
Owner: Engineering Lead (TBD)
Linked Story: US-006
Linked ADR: ADR-005

## Purpose

This checklist defines objective and repeatable release completion criteria for REL-0.
All criteria must be marked Pass before release approval can proceed.

## Evaluation Scale

- Pass: Criterion is fully satisfied with linked evidence.
- Fail: Criterion is not satisfied, missing evidence, or has unresolved blocking defects.
- N/A: Not applicable to the current release scope; must include rationale and approver.

## Release Checklist

| ID | Criterion | Pass/Fail Rule (Unambiguous) | Required Evidence (Verifiable Output) | Status |
|---|---|---|---|---|
| DOD-01 | Lint quality gate | Pass only if `pnpm lint` exits with code 0 and no errors. | Command output snapshot and/or CI check result; US-001 execution log entry for lint gate. | Pending |
| DOD-02 | Production build gate | Pass only if `pnpm build` exits with code 0 and no compilation/type errors. | Command output snapshot and/or CI build result; US-001 execution log entry for build gate. | Pending |
| DOD-03 | Test gate | Pass only if `pnpm vitest run` exits with code 0 and zero failed tests. | Test run output and linked component test files; US-005 execution log entries for test coverage. | Pending |
| DOD-04 | Core documentation completeness | Pass only if release docs exist and contain non-empty sections for backlog, stories/AC, ADRs, traceability, and quality gates. | Files under `docs/agile-sdlc-documents/releases/release-0/` validated by reviewer. | Pending |
| DOD-05 | Definition of Done publication | Pass only if this document is present, reviewed, and referenced by release quality gates. | `definition-of-done.md` and link in `release-quality-gates.md`. | Pending |
| DOD-06 | Traceability coverage | Pass only if each REL-0 story maps to at least one task, ADR, and test case in traceability matrix. | `backlog-traceability.md` with complete EPIC/US/SB/ADR/TC mappings. | Pending |

## Evidence Map

| Criterion ID | Primary Evidence Location | Secondary Evidence |
|---|---|---|
| DOD-01 | `docs/plans/ai-workflows/release-0/US-001/execution-log.md` | CI lint check record (when available) |
| DOD-02 | `docs/plans/ai-workflows/release-0/US-001/execution-log.md` | CI build check record (when available) |
| DOD-03 | `docs/plans/ai-workflows/release-0/US-005/execution-log.md` | `components/ui/button.test.tsx`, `components/layouts/header.test.tsx` |
| DOD-04 | `docs/agile-sdlc-documents/releases/release-0/` | Reviewer sign-off note |
| DOD-05 | `docs/agile-sdlc-documents/releases/release-0/definition-of-done.md` | `docs/agile-sdlc-documents/releases/release-0/release-quality-gates.md` |
| DOD-06 | `docs/agile-sdlc-documents/releases/release-0/backlog-traceability.md` | `docs/agile-sdlc-documents/releases/release-0/user-story-and-acceptance-criteria.md` |

## Decision Record

| Decision Date | Reviewer | Result | Notes |
|---|---|---|---|
| YYYY-MM-DD | TBD | Pending | Initial draft created under US-006. |

## Approval

- Engineering Lead: Pending
- QA Lead: Pending
- Release Manager: Pending