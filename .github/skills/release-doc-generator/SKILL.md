---
name: release-doc-generator
description: "AI-powered release documentation generator. Use when: generating or updating complete release artifacts (backlog, stories, ADRs, quality gates) from feature context. Accepts feature lists (markdown) or feature descriptions and automatically creates all REL-n documents following agile-sdlc-documents template structure. Outputs 6 artifacts: product-backlog, user-story-and-acceptance-criteria, sprint-n-backlog, backlog-traceability, architecture-decision-record, release-quality-gates."
user-invocable: true
---

# Release Documentation Generator

## Overview

This skill automates creation of complete release documentation from feature context. It takes a feature list (like `initial-feature-list-ideas.md`) or raw feature descriptions and generates all required release artifacts following the template in `docs/agile-sdlc-documents/templates/release-docs-template.md`.

## When to Use

✅ **Use this skill when:**
- Starting a new release and need all initial planning artifacts
- Updating an existing release with new features or clarifications
- You have a feature list and want to expand it into traceable epics, stories, and tasks
- You need architecture decisions, test cases, and quality gates documented consistently

❌ **Don't use when:**
- Modifying individual existing documents (edit directly instead)
- Writing one-off feature requests or ad-hoc notes

## Inputs

The skill requires:
1. **Release Number** (REL-0, REL-1, etc.)
2. **Feature Context** — at least one of:
   - File path to feature list (e.g., `initial-feature-list-ideas.md`)
   - Inline feature descriptions
3. **Optional Context Files** — provide any combination of:
   - **Solution Design** (`solution-design.md`) → Enriches user stories and acceptance criteria
   - **Technical Blueprint** (`technical-blueprint.md`) → Seeds ADRs and architecture decisions
   - **Architecture Diagram** (`architecture-diagram.md`) → Clarifies system boundaries and ADR links
   - **API Specification** (`api-spec.md`) → Drives task estimates and integration stories
   - **Data Model** (`data-model.md`) → Influences database-related ADRs and tasks
   - **Security Requirements** (`security-requirements.md`) → Feeds quality gates and testing tasks
4. **Optional**: Release name, sprint dates, team context, specific constraints

## Outputs

The skill generates 6 markdown artifacts in `docs/agile-sdlc-documents/releases/release-[n]/`:

1. **product-backlog.md** — Prioritized epics with outcomes and estimates
2. **user-story-and-acceptance-criteria.md** — User stories with Given/When/Then acceptance criteria
3. **sprint-[n]-backlog.md** — Sprint tasks (SB-xxx) linked to stories with dependencies
4. **backlog-traceability.md** — Epic→Story→Task→ADR→Test matrix for audit traceability
5. **architecture-decision-record.md** — ADRs seeded from architectural drivers in epics/stories
6. **release-quality-gates.md** — Quality gates with evidence links for release governance

## Architecture

The skill follows this process:

```
Feature Context + Optional Context Files
    ↓
Parse features and cluster into themes
Read optional files (technical blueprint, solution design, etc.)
    ↓
Generate Epics (EPIC-001...) with outcomes
Enrich from technical blueprint if provided
    ↓
Generate User Stories (US-001...) from epics
Enrich from solution design if provided
    ↓
Generate Sprint Backlog (SB-001...) tasks from stories
Refine estimates from API/data model specs if provided
    ↓
Generate Traceability Matrix (cross-link all IDs)
    ↓
Generate ADRs (ADR-001...) from architectural decisions
Seed from technical blueprint and security requirements
    ↓
Generate Quality Gates with links to evidence artifacts
Include compliance/security gates if security requirements provided
    ↓
Write all 6 files to release-n folder
```

**Multi-File Impact Matrix:**

| Context File | Enriches | Impact |
|---|---|---|
| Feature List | All artifacts (baseline) | Essential; provides epic and story seeds |
| Solution Design | User Stories, Acceptance Criteria | ↑ More specific acceptance criteria; better test cases |
| Technical Blueprint | ADRs, Architecture Gate | ↑ Concrete architectural decisions; links to system components |
| Architecture Diagram | ADRs, Epic Outcomes | ↑ Clarifies system boundaries; informs multi-service decisions |
| API Specification | Sprint Tasks, Estimates | ↑ More accurate task estimates; integration story detail |
| Data Model | ADRs, Testing Tasks | ↑ Database-related decisions; data validation tests |
| Security Requirements | Quality Gates, Testing | ↑ Security gate; compliance tasks; auth/encryption tests |

## Usage Patterns

### Pattern 1: Feature List Only (Baseline)
```
User: Generate release documents for REL-1 from docs/agile-sdlc-documents/archive/mvp/feature-list.md
Agent: [Reads feature file] → [Generates 6 artifacts] → [Places in release-1 folder]
Result: Epics and stories with reasonable defaults; ADRs generic
```

### Pattern 2: Feature List + Technical Blueprint
```
User: Generate REL-2 from features + docs/agile-sdlc-documents/technical-specs/technical-blueprint.md
Agent: [Reads both files] → [Enriches architecture decisions] → [Outputs 6 artifacts with detailed ADRs]
Result: Stronger architecture foundation; ADRs cite specific system components
```

### Pattern 3: Feature List + Solution Design
```
User: Generate REL-3 from features + docs/agile-sdlc-documents/solutions/solution-design.md
Agent: [Merges feature outcomes with design details] → [Generates richer acceptance criteria] → [Better test cases]
Result: User stories s

### Example 1: Feature List Only
**Input:**
```markdown
Features: Next.js setup, layouts, component showcase, Testing Library, Definition of Done
Release: REL-0
```

**Output:** 6 artifacts with baseline epics/stories/tasks

---

### Example 2: Feature List + Technical Blueprint
**Input:**
```
Features: User authentication, profiles, settings, data export
Release: REL-2
Context files:
  - docs/agile-sdlc-documents/technical-specs/technical-blueprint.md
  - docs/agile-sdlc-documents/archive/mvp/features.md
```

**Agent synthesizes:**
- 4-5 epics aligned to blueprint architecture
- 8-10 user stories with acceptance criteria
- 15-20 sprint tasks with accurate estimates (from blueprint)
- Complete traceability matrix
- 6-8 ADRs grounded in blueprint decisions
- Quality gates including security/architecture gates

**Output:** Files created in `docs/agile-sdlc-documents/releases/release-2/`

---

### Example 3: Multiple Context Files (Comprehensive)
**Input:**
```
Features: payment processing, invoicing, analytics
Release: REL-5
Context files:
  - docs/agile-sdlc-documents/archive/payment-v2/features.md
  - docs/agile-sdlc-documents/technical-specs/technical-blueprint.md
  - docs/solutions/payment-solution-design.md
  - docs/specs/payment-api.md
  - docs/compliance/pci-security-requirements.md
```

**Agent integrates all inputs:**
- Epics with outcomes grounded in solution design
- Stories with acceptance criteria from design + blueprint
- Tasks with realistic estimates (from API spec + blueprint)
- ADRs citing architecture and security decisions
- Quality gates including PCI compliance gate (from security reqs)
- Full traceability across all 5 input sources

**Output:** Release-5 artifacts with rich cross-reference
- Reusable layouts (header-footer, fullscreen)
- Component showcase page
- Testing Library setup
- Definition of Done checklist
- Starter documentation
```

**Agent generates:**
- 6 epics (EPIC-001 to EPIC-006)
- 7 user stories (US-001 to US-007)
- 12 sprint tasks (SB-001 to SB-012)
- Complete traceability matrix
- 6 ADRs (ADR-001 to ADR-006)
- Quality gates with evidence links

**Output:**
Files created in `docs/agile-sdlc-documents/releases/release-0/`

## Conventions Applied

- **Epic IDs**: EPIC-001, EPIC-002, ... (sequential per release)
- **Story IDs**: US-001, US-002, ... (tied to epic hierarchy)
- **Task IDs**: SB-001, SB-002, ... (N = sprint number)
- **ADR IDs**: ADR-001, ADR-002, ... (derive from architectural themes)
- **Test IDs**: TC-001, TC-002, ... (linked to stories/acceptance criteria)
- **Date**: Defaults to current date (can be overridden)
- **Status**: All items default to "Planned"

## Integration Notes

This skill works with:
- Existing template: `docs/agile-sdlc-documents/templates/release-docs-template.md`
- Git workflow: Generated files should be committed and tracked
- CI/CD: Quality gates can drive release automation
- Issue trackers: ADR and story IDs can link to external tools (Jira, GitHub Issues, etc.)

## Troubleshooting

**Q: Documents not created where expected?**
A: Verify release-n folder exists under `docs/agile-sdlc-documents/releases/`. Skill auto-creates it.

**Q: Need to regenerate with different priorities/estimates?**
A: Provide updated feature context or manually adjust and re-run. Skill will preserve existing owner assignments and evidence links.

**Q: Want to extend to other releases without repeating?**
A: Yes—provide feature context, specify release number (REL-1, REL-2, etc.), and skill generates complete artifact set.

## Future Enhancements

- **JSON input** for programmatic feature definition
- **Template customization** to support different release types (hotfix, minor, major)
- **Automated test case scaffolding** from acceptance criteria
- **Dependency graph visualization** from traceability matrix
