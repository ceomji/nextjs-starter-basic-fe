# Release Document Generator - Workflow Process

This document defines the step-by-step process for generating release artifacts from feature context.

## Pre-Generation Checklist

- [ ] Release number (REL-n) is defined
- [ ] Feature context is provided (file path or inline descriptions)
- [ ] **Optional:** Additional context files are available (technical blueprint, solution design, API spec, security requirements, etc.)
- [ ] Target release folder exists or will be created at `docs/agile-sdlc-documents/releases/release-[n]/`
- [ ] Feature context is sufficiently detailed (avoid one-liners)
- [ ] Team context and date are specified
- [ ] **If multiple files:** All file paths are accessible and relative to project root

## Step-by-Step Generation Process

### Step 1: Analyze Feature Context and Optional Inputs
**Goal:** Extract themes, outcomes, and architectural drivers from features AND enrich with optional context files.

**Process:**
1. Read primary feature list or description
2. **If technical blueprint provided:** Extract architectural decisions, system components, constraints
3. **If solution design provided:** Extract user-facing design decisions, interaction patterns
4. **If API specification provided:** Extract endpoint complexity, integration patterns
5. **If data model provided:** Extract schema complexity, relationships, constraints
6. **If security requirements provided:** Extract compliance needs, auth patterns, encryption requirements
7. Synthesize all inputs to identify epic themes and architectural drivers
8. Cross-reference features to architecture (find misalignments or opportunities)

**Output:** Internal structure mapping features → epics → architecture decisions (not a file yet)

**Multi-File Example:**
```
Feature: "Payment processing"
+ API Spec says: "Stripe integration, webhook handling, retry logic"
+ Data Model says: "Payments table with 3 related tables, complex state machine"
+ Security Reqs say: "PCI compliance, data encryption at rest"

→ Generates Epic-003 "Payment Processing" with:
  - Outcome citing architecture (Stripe webhook handling)
  - Tasks including retry logic (from API spec complexity)
  - ADR on encryption strategy (from security reqs)
  - Quality gate for PCI compliance (from security reqs)
```

**Example:**
```
Features:
- User auth (signup, login, logout)
- Profile management (edit bio, avatar)
- Settings (theme, notifications)
- Data export (download as JSON)

→ Epics:
EPIC-001: User Authentication (outcome: enable secure user access)
EPIC-002: Profile Management (outcome: users can customize identity)
EPIC-003: User Preferences (outcome: personalized experience)
EPIC-004: Data Portability (outcome: user data ownership)
```

### Step 2: Generate Product Backlog
**Goal:** Create prioritized epics with outcomes, estimates, and dependencies.

**Template File:** Reference `docs/agile-sdlc-documents/templates/release-docs-template.md` → Section 4

**Required Fields:**
- EPIC-001, EPIC-002, ... (sequential IDs)
- Epic Name (descriptive, 5-10 words)
- Outcome (value/benefit statement, 1-2 sentences)
- Estimate (Story Points: 2-8 typical for epics)
- Dependencies (other epic IDs or "None")
- Priority (High/Medium/Low)
- Status (default: "Planned")

**Checklist:**
- [ ] Epics numbered sequentially starting from EPIC-001
- [ ] Each epic has a specific outcome statement (not just task description)
- [ ] Dependencies are explicitly listed
- [ ] Prioritization rationale is documented in notes
- [ ] File: `product-backlog.md` created

### Step 3: Generate User Stories
**Goal:** Expand epics into user-facing stories with acceptance criteria.

**Template File:** Reference `docs/agile-sdlc-documents/templates/release-docs-template.md` → Section 5

**Story Mapping Rule:**
- 1 epic = 1-3 user stories (depending on complexity)
- Each story maps to one epic via epic ID

**Required Fields per Story:**
- US-001, US-002, ... (sequential, 1 per epic minimum)
- Story text: "As a [role], I want [goal], so that [benefit]"
- Acceptance Criteria: 3-5 criteria in Given/When/Then format
- Linked ADRs: Reference which ADRs apply (e.g., ADR-001)
- Linked Test Cases: Placeholder IDs (e.g., TC-001, TC-002)

**Checklist:**
- [ ] Stories numbered sequentially starting from US-001
- [ ] Each story tied to exactly one epic
- [ ] Acceptance criteria use Given/When/Then format
- [ ] ADRs and test case IDs are placeholders for now (specific links in later steps)
- [ ] Include Story-to-Epic Traceability table
- [ ] File: `user-story-and-acceptance-criteria.md` created

### Step 4: Generate Sprint Backlog
**Goal:** Break stories into implementable sprint tasks with dependencies.

**Template File:** Reference `docs/agile-sdlc-documents/templates/release-docs-template.md` → Section 6

**Task Mapping Rule:**
- 1 story = 1-3 sprint backlog items (SB-xxx)
- Each task explicitly linked to a story (US-xxx)
- Tasks represent 1-3 story points of work

**Required Fields per Task:**
- SB-001, SB-002, ... (sequential)
- Story ID (which US this task implements)
- Task name (specific, actionable: "Implement...", "Configure...", "Write...")
- Owner (TBD initially, assigned during planning)
- Estimate (1-3 SP typical for tasks)
- Status (default: "Todo")
- Dependency (other SB-xxx IDs or "None")

**Checklist:**
- [ ] Tasks numbered sequentially starting from SB-001
- [ ] Each task linked to a story
- [ ] Each task has a concrete, testable name
- [ ] Dependencies form a logical sequence (no circular deps)
- [ ] Sprint goal statement included
- [ ] Sprint dates included (or "TBD" if not scheduled)
- [ ] Capacity notes documented (parallelizable tasks, critical path)
- [ ] File: `sprint-[n]-backlog.md` created

### Step 5: Generate Backlog Traceability Matrix
**Goal:** Create audit-ready cross-reference of all IDs (Epic→Story→Task→ADR→Test).

**Template File:** Reference `docs/agile-sdlc-documents/templates/release-docs-template.md` → Section 3

**Mapping Process:**
1. For each task (SB-xxx):
   - Find parent story (US-xxx)
   - Find parent epic (EPIC-xxx)
   - Map to corresponding ADR (ADR-xxx)
   - Map to corresponding test case (TC-xxx)
2. Create matrix row for each task

**Required Fields:**
- Epic ID
- Story ID
- Task ID
- ADR ID
- Test Case ID
- Status

**Checklist:**
- [ ] All tasks (SB-001 through SB-012, etc.) have rows
- [ ] All epics covered
- [ ] All stories mapped
- [ ] All ADRs referenced (created in Step 6)
- [ ] All test cases referenced (from story acceptance criteria)
- [ ] No orphaned IDs (every ID appears in matrix)
- [ ] Coverage Summary section documenting completeness
- [ ] File: `backlog-traceability.md` created

### Step 6: Generate Architecture Decision Records (ADRs)
**Goal:** Document architectural decisions driving the release.

**Template File:** Reference `docs/agile-sdlc-documents/templates/release-docs-template.md` → Section 2

**ADR Derivation Rule:**
- 1 ADR per major architectural theme
- Typically 1 ADR per 1-2 epics
- ADRs capture the "why" behind epic design

**Required Fields per ADR:**
- ADR-001, ADR-002, ... (sequential)
- Title (decision topic: e.g., "Frontend Stack Standardization")
- Driver (architectural problem/constraint)
- Decision (what we decided and why)
- Status (default: "Proposed" for new releases)
- Date (current date)
- Owner (TBD initially)
- Linked Epics/Stories (which epics depend on this decision)

**ADR Derivation Examples:**
```
Epic: Next.js App Router foundation
→ ADR-001: Frontend Stack Standardization (why Next.js+Shadcn+Tailwind?)

Epic: Multi-Layout Architecture
→ ADR-002: Layout Pattern Strategy (why reusable layout components?)

Epic: Testing Library Setup
→ ADR-004: Component Testing Framework (why Testing Library over other options?)
```

**Checklist:**
- [ ] ADRs numbered sequentially starting from ADR-001
- [ ] Each ADR has a clear decision statement (not vague)
- [ ] Each ADR explains the architectural driver
- [ ] Status is consistent (typically all "Proposed" for new releases)
- [ ] Owners are marked TBD (to be assigned during planning)
- [ ] Linked stories/epics are specific
- [ ] ADR notes section explains acceptance criteria
- [ ] File: `architecture-decision-record.md` created

### Step 7: Generate Quality Gates
**Goal:** Define release readiness criteria with evidence links.

**Template File:** Reference `docs/agile-sdlc-documents/templates/release-docs-template.md` → Section 7

**Quality Gate Derivation:**
- **Architecture gate** → Evidence: ADR log (backlog-traceability.md)
- **Testing gate** → Evidence: Testing Library tasks (sprint-backlog.md), test acceptance criteria (user-story.md)
- **Code Quality gate** → Evidence: Lint/build validation tasks
- **Documentation gate** → Evidence: Starter docs and Definition of Done tasks
- **Delivery Readiness gate** → Evidence: Traceability matrix (all tasks complete)
- **Stakeholder Sign-Off gate** → Evidence: All above gates approved

**Required Fields per Gate:**
- Gate name
- Entry Criteria (what must be true to START this gate)
- Exit Criteria (what must be true to PASS this gate)
- Owner (TBD initially)
- Status (default: "Planned" until gate opens)
- Evidence Link (file path or markdown link to artifact proving completion)

**Checklist:**
- [ ] All 6 gates included (Architecture, Testing, Code Quality, Documentation, Delivery Readiness, Sign-Off)
- [ ] Entry/exit criteria are objective and testable
- [ ] Evidence links point to actual release artifacts
- [ ] Gate flow and dependencies documented
- [ ] Audit trail notes added
- [ ] File: `release-quality-gates.md` created

## Post-Generation Checklist

- [ ] All 6 files created in `docs/agile-sdlc-documents/releases/release-[n]/`:
  1. product-backlog.md
  2. user-story-and-acceptance-criteria.md
  3. sprint-[n]-backlog.md
  4. backlog-traceability.md
  5. architecture-decision-record.md
  6. release-quality-gates.md
- [ ] Files are readable (proper markdown formatting)
- [ ] All IDs are sequential and consistent across files
- [ ] All cross-references (Epic→Story→Task→ADR→Test) are complete
- [ ] No broken links in evidence references
- [ ] Dates are current and consistent
- [ ] Owner fields are marked TBD (ready for assignment)
- [ ] Status fields are consistent (Planned, In Review, Approved, etc.)
- [ ] Files are ready for git commit

## Failure Modes & Recovery

**Issue: Missing story mappings**
→ Return to Step 3, ensure every epic has at least 1 story

**Issue: Orphaned tasks (task not linked to story)**
→ Return to Step 4, ensure every SB-xxx has a US-xxx parent

**Issue: Incomplete traceability matrix**
→ Return to Step 5, cross-check all artifacts have rows

**Issue: ADRs don't align with epics**
→ Return to Step 6, ensure each ADR explains a decision that influences an epic

**Issue: Quality gates lack evidence links**
→ Return to Step 7, ensure each gate links to specific sprint backlog items or user stories

## Multi-File Request Examples

### Example 1: Feature List + Technical Blueprint
```
Input:
  Features: User auth, profiles, settings
  Blueprint: docs/technical-specs/technical-blueprint.md
  
Processing:
  1. Feature list → Generates 3 epics
  2. Blueprint → Enriches ADR-001..003 with architecture context
  3. Blueprint → Refines sprint tasks with technical approach
  
Output:
  - Epics with architecture-informed outcomes
  - Stories with technical constraints in AC
  - Tasks with blueprint-based estimates
  - ADRs citing specific system components
  - Quality gates including architecture gate
```

### Example 2: Multiple Files (Comprehensive)
```
Input:
  Features: Payment processing, invoicing, analytics
  Blueprint: docs/technical-specs/technical-blueprint.md
  Design: docs/solutions/payment-design.md
  API Spec: docs/specs/payment-api.md
  Data Model: docs/specs/database.md
  Security: docs/compliance/pci-requirements.md
  
Processing:
  1. Features → 5 epics (payment, invoice, analytics core themes)
  2. Blueprint → Adds system architecture context to all epics
  3. Design → Enriches user story acceptance criteria
  4. API Spec → Refines task estimates from endpoint complexity
  5. Data Model → Adds database/validation tasks
  6. Security → Adds PCI compliance gate and auth tasks
  
Output:
  - 5 epics with architecture and design context
  - 12+ stories with rich acceptance criteria
  - 30+ sprint tasks with realistic estimates
  - 8 ADRs grounded in architecture, design, security
  - 6 quality gates including PCI compliance
  - Full traceability matrix linking all 6+ inputs
```

---

## Success Criteria

✅ **Generation is successful when:**
- All 6 artifact files exist and are readable
- Every epic has 1+ stories
- Every story has 1+ tasks
- Every task is in the traceability matrix
- Every ADR is referenced in at least one story
- Every test case ID is grounded in a story's acceptance criteria
- Every quality gate has an evidence link that exists
- No circular dependencies in sprint backlog
- No ID collisions (all IDs are unique per type)

---

**Next:** Commit the release artifacts to git and proceed with release planning and stakeholder review.
