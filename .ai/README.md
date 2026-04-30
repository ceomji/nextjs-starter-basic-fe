# AI customizations (canonical source)

This repository treats `.ai/` as the canonical source for AI customizations.

## Authoring locations

- Shared instructions for Cursor and VS Code Copilot:
  - `.ai/agents/AGENTS.md`
- VS Code Copilot always-on instructions:
  - `.ai/instructions/copilot-instructions.md`
- VS Code Copilot scoped instructions:
  - `.ai/instructions/files/*.instructions.md`
- Cursor project rules:
  - `.ai/cursor/rules/*.md` or `.ai/cursor/rules/*.mdc`
- VS Code custom agents:
  - `.ai/agents/*` (for `.github/agents/*`)
- VS Code prompts:
  - `.ai/prompts/*` (for `.github/prompts/*`)
- VS Code hooks:
  - `.ai/hooks/*` (for `.github/hooks/*`)
- AI skills:
  - `.ai/skills/*` (for `.github/skills/*`)
- AI workflow scripts:
  - `.ai/scripts/*` (for `.github/scripts/*`)

## Generated targets (do not edit directly)

- `AGENTS.md`
- `.github/copilot-instructions.md`
- `.github/instructions/*.instructions.md`
- `.github/agents/*`
- `.github/prompts/*`
- `.github/hooks/*`
- `.github/skills/*`
- `.github/scripts/*`
- `.cursor/rules/*.md` and `.cursor/rules/*.mdc`

## Sync command

Run:

```bash
pnpm ai:sync
```

Optional cleanup mode (removes stale generated files):

```bash
AI_SYNC_DELETE=1 pnpm ai:sync
```
