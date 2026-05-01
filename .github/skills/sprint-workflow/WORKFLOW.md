# Sprint Workflow — Step-by-Step Execution Model

This document defines the exact sequence the agent follows when the `sprint-workflow` skill is invoked with a `release` and `story_id`.

---

## Phase 1 — Context Audit

**Goal:** Confirm all prerequisites are met and identify any blockers before writing a single line of code.

### Steps

1. **Load story definition**
   - Read `docs/agile-sdlc-documents/releases/[release]/user-story-and-acceptance-criteria.md`
   - Extract story text, acceptance criteria, linked ADRs, and linked test cases for `[story_id]`

2. **Load sprint backlog**
   - Read `docs/agile-sdlc-documents/releases/[release]/sprint-[n]-backlog.md`
   - Extract all tasks linked to `[story_id]`, their estimates, statuses, and declared dependencies

3. **Dependency check**
   - For every declared dependency on each task, verify its status is `Done` or confirm it is not blocking
   - If a dependency is unresolved, log it as a **blocker** and halt — report to the user before continuing

4. **Codebase audit**
   - Scan the source tree for existing files relevant to the story (layouts, components, routes, test files)
   - Note what already exists versus what needs to be created
   - Classify component placement during audit:
     - `components/ui` for shadcn primitives only
     - `components/shared` for reusable non-primitives
     - `app/<feature>/_components` for feature-specific components (default colocation pattern)
     - `features/<feature>/...` only when feature scope justifies a scalable domain module

5. **Write context audit file**
   - Create `docs/plans/ai-workflows/[release]/[story_id]/context-audit.md`
   - Sections: Story Summary, Tasks, Dependencies Status, Existing Assets, Identified Blockers
   - If blockers exist: stop here and report. Do not proceed to Phase 2 until user resolves them.

---

## Phase 2 — Implementation Plan Generation

**Goal:** Produce a numbered, incremental plan scoped to the story's tasks and acceptance criteria.

### Steps

6. **Map tasks to acceptance criteria**
   - Each sprint task must trace to at least one acceptance criterion
   - Flag any orphaned tasks (no AC linkage) for user review

7. **Generate incremental steps**
   - Break each task into discrete, independently-verifiable implementation steps
   - Each step must declare: what changes, which files, expected outcome, and which gate(s) apply
   - Steps are ordered to respect intra-story dependencies
   - Include a placement-decision checkpoint for any component move or new component creation

8. **Assign gates to steps**
   - `[SHADCN]` — step introduces or modifies a UI component
   - `[BROWSER]` — step produces or changes a rendered route or interactive behavior
   - `[TEST]` — step modifies logic, adds component behavior, or is the final step of a task
   - A single step may have multiple gates (e.g., `[SHADCN][BROWSER][TEST]`)

9. **Write implementation plan**
   - Create `docs/plans/ai-workflows/[release]/[story_id]/implementation-plan.md`
   - Format: numbered steps, gate tags, file targets, acceptance criterion reference per step
   - Mark all steps as `[ ] Not started` initially

10. **Create execution log**
    - Create `docs/plans/ai-workflows/[release]/[story_id]/execution-log.md`
    - Seed it with the step list and timestamps column; leave results blank

11. **Present plan to user**
    - Display plan summary: N steps, tasks covered, gates distribution
    - Ask user to confirm before execution begins

---

## Phase 3 — Incremental Execution

**Goal:** Execute the plan one step at a time, running the appropriate validation gate before marking any step complete.

### Per-Step Loop

For each step in the implementation plan:

```
EXECUTE STEP [n]
├── Implement the change (files, code)
├── If [SHADCN] gate:
│   ├── Check registry: `pnpm dlx shadcn@latest search <component-name>`
│   ├── Add component if missing: `pnpm dlx shadcn@latest add <component-name>`
│   └── Apply shadcn skill rules: variants, semantic tokens, composition, cn(), no raw colors
├── If [BROWSER] gate:
│   ├── Open the target route in the browser tool
│   ├── Capture screenshot and inspect rendered output
│   ├── Verify layout, component visibility, and responsive behavior
│   └── Interact with any dynamic elements (clicks, inputs, navigation)
├── If [TEST] gate:
│   ├── Write or update Vitest + Testing Library tests covering the step's behavior
│   ├── Run: `pnpm vitest run`
│   └── All tests must pass before the step is marked complete
├── Update implementation-plan.md: mark step `[x] Done`
├── Update execution-log.md: add timestamp, outcome, gate results
└── Report step completion to user before moving to next step
```

### Completion Criteria

A step is **only marked complete** when:
- Code change is implemented
- All declared gates pass
- Implementation plan and execution log are updated

A story is **only marked complete** when:
- All steps are `[x] Done`
- All acceptance criteria are verifiable in the browser or via tests
- No test failures exist (`pnpm vitest run` exits 0)
- Execution log is fully populated

---

## Blocker Handling

At any phase, if a blocker is discovered:
1. Stop immediately — do not proceed past the blocked step
2. Log the blocker in `context-audit.md` under `Identified Blockers`
3. Report to user with: blocker description, which step is blocked, and suggested resolution
4. Resume only after user confirms the blocker is resolved

---

## File Reference Map

```
docs/plans/ai-workflows/
└── [release]/
    └── [story_id]/
        ├── context-audit.md        ← Phase 1 output
        ├── implementation-plan.md  ← Phase 2 output (updated during Phase 3)
        └── execution-log.md        ← Phase 2 seed, updated each step in Phase 3
```

---

## Gate Quick Reference

| Gate | When triggered | Command / Action |
|---|---|---|
| `[SHADCN]` | Adding/modifying UI components | `pnpm dlx shadcn@latest search/add`, apply shadcn skill rules |
| `[BROWSER]` | New/modified route or interactive flow | Browser tool: open route, screenshot, inspect, interact |
| `[TEST]` | Logic changes or task completion | Write/update Vitest tests → `pnpm vitest run` → assert 0 failures |

## Folder-Structure Decision Rules

Use these rules whenever planning or executing component placement:

1. Keep `components/ui` limited to shadcn primitives and primitive wrappers.
2. Move non-primitive reusable components to `components/shared`.
3. Colocate feature-only components in `app/<feature>/_components` by default.
4. Use `features/<feature>/` when the feature has dedicated internal layers (`components`, `hooks`, `types`, `api`) and is expected to scale.
5. Record classification and rationale in the implementation plan for auditability.
