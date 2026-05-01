---
name: sprint-workflow
description: >
  AI-guided sprint task execution workflow. Use when: working on a user story from the sprint backlog end-to-end.
  Given a story ID (e.g. US-001) and release number (e.g. release-0), this skill orchestrates:
  context audit → blocker checks → incremental plan generation → step-by-step implementation
  with shadcn UI gates, browser validation, and Vitest test checks built in at each step.
  Invoke manually by providing a release number and story ID.
user-invocable: true
---

# Sprint Workflow

## Overview

This skill drives a complete story implementation lifecycle — from context audit through validated delivery — following a consistent, auditable process. It produces a plan document before writing any code, executes one step at a time, and triggers the appropriate validation gate (shadcn, browser, or test runner) at each step that requires it.

## When to Use

✅ **Use this skill when:**
- Starting work on a sprint backlog story
- You want an incremental, gate-checked implementation (not a one-shot code dump)
- You need a traceable implementation log alongside the code changes

❌ **Don't use when:**
- Quick one-liner fixes or hotpatches not tied to a sprint story
- Generating release planning documents (use `release-doc-generator` instead)
- You only need a shadcn component added without broader story context (use `shadcn` skill directly)

## Inputs

| Input | Required | Description |
|---|---|---|
| `release` | Yes | Release folder name, e.g. `release-0` |
| `story_id` | Yes | Story ID from the sprint backlog, e.g. `US-001` |

## How to Invoke

```
Work on story US-001 from release-0
```

```
Start sprint workflow for US-003 in release-0
```

## Outputs

| Output | Location |
|---|---|
| Context audit notes | `docs/plans/ai-workflows/release-[n]/[story-id]/context-audit.md` |
| Incremental implementation plan | `docs/plans/ai-workflows/release-[n]/[story-id]/implementation-plan.md` |
| Execution log (updated as steps complete) | `docs/plans/ai-workflows/release-[n]/[story-id]/execution-log.md` |
| Code changes | Source files per plan steps |

## Validation Gates

The workflow embeds three categories of validation gate. When a step triggers one, the agent **pauses and completes the gate before continuing**.

| Gate | Trigger condition | Mechanism |
|---|---|---|
| **shadcn gate** | Any step that adds or modifies UI components | Invoke `shadcn` skill: check registry, apply rules, use semantic tokens |
| **Browser gate** | Any step that produces or modifies a rendered page or interactive flow | Use browser tools to open the route, capture screenshot, verify visual output and interactions |
| **Test gate** | Any step that touches logic, data flow, or completes a full story task | Run `pnpm vitest run` and confirm zero failures before marking step done |

## Planning Considerations

- **Component placement boundary:** Treat `components/ui` as shadcn primitive territory only.
- **Colocation default:** When planning feature-specific UI, default to Next.js private folder colocation (`app/<feature>/_components`).
- **Reusable component placement:** If a component is used across multiple routes/features, plan it under `components/shared`.
- **Scalable feature option:** For larger domains, plan a `features/<feature>/` module (`components`, `hooks`, `types`, `api`) and keep route files thin.
- **Decision capture:** The implementation plan should explicitly state why each moved component is classified as primitive, shared, or feature-specific.

## Workflow Phases

See [WORKFLOW.md](./WORKFLOW.md) for the detailed step-by-step execution model.
