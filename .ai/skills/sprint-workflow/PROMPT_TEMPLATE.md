# Sprint Workflow — Invocation Prompt Template

Use these prompts to manually invoke the sprint workflow skill in GitHub Copilot chat.

---

## Standard Invocation

```
Work on story [STORY_ID] from [RELEASE].
```

**Example:**
```
Work on story US-001 from release-0.
```

---

## With Explicit Phase Control

If you want to run only a specific phase:

### Phase 1 only (context audit)
```
Run context audit for story [STORY_ID] from [RELEASE]. Do not generate a plan yet.
```

### Phase 1 + 2 only (audit + plan, no execution)
```
Audit and plan story [STORY_ID] from [RELEASE]. Stop before executing any code changes.
```

### Phase 3 only (resume execution of an existing plan)
```
Resume execution of story [STORY_ID] from [RELEASE]. The plan already exists at docs/plans/ai-workflows/[RELEASE]/[STORY_ID]/implementation-plan.md.
```

### Continue from a specific step
```
Continue sprint workflow for story [STORY_ID] from [RELEASE], starting from step [N].
```

---

## Reference: Story IDs (REL-0 Sprint-0)

| Story ID | Story Summary | Tasks |
|---|---|---|
| US-001 | Next.js + Shadcn + Tailwind baseline | SB-001, SB-002 |
| US-002 | Header-content-footer layout | SB-003, SB-005 |
| US-003 | Fullscreen layout | SB-004, SB-006 |
| US-004 | Components showcase page | SB-007, SB-008 |
| US-005 | Testing Library setup (Vitest) | SB-009, SB-010 |
| US-006 | Definition of Done for REL-0 | SB-011 |
| US-007 | Starter docs | SB-012 |

---

## Tips

- The agent will halt and report blockers before writing any code. Resolve them before asking it to continue.
- The `[SHADCN]` gate runs `pnpm dlx shadcn@latest` commands — ensure `pnpm` is available in your terminal.
- The `[BROWSER]` gate requires the dev server to be running (`pnpm dev`). Start it before invoking the workflow if your story includes UI steps.
- After each step completes, the agent updates `implementation-plan.md` and `execution-log.md` automatically.
