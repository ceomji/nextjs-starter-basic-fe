---
name: Git Commit Standards
description: Conventional commit message guidelines
applyTo: "**"
---

## Commit Message Format

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>[optional scope]: <description>

[optional body]
```

### Types

| Type | When to use |
|---|---|
| `feat` | Introduces a new feature (MINOR in semver) |
| `fix` | Patches a bug (PATCH in semver) |
| `chore` | Maintenance tasks, dependency updates |
| `docs` | Documentation changes only |
| `style` | Formatting changes that do not affect logic |
| `refactor` | Code change that is neither a fix nor a feature |
| `perf` | Performance improvements |
| `test` | Adding or updating tests |

### Rules

- Use the imperative mood in the subject line (e.g., `add`, `fix`, `update` - not `added` or `fixes`).
- Do not end the subject line with a period.
- Use the body to explain what and why, not how.
- A scope may be added in parentheses for additional context (e.g., `feat(header): add mobile nav`).

### Examples

```
feat(auth): add OAuth login support

Allows users to sign in with Google. Replaces the previous
email-only flow to reduce friction during onboarding.
```

```
fix(button): correct focus ring visibility on dark backgrounds
```

```
chore: update pnpm lockfile after dependency upgrade
```
