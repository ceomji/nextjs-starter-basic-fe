# Component Placement Standard

Release: release-0
Story: US-014
Date: 2026-05-01

## Purpose

Define a clear component placement model so shadcn primitives remain isolated from app-specific UI and feature code scales predictably.

## Placement Decision Matrix

| Component Type | Placement | Rationale |
|---|---|---|
| shadcn primitive or primitive wrapper | `components/ui` | Preserve a clean primitive layer that mirrors shadcn usage and is safe to compose from any route. |
| reusable non-primitive (used across multiple routes/features) | `components/shared` | Avoid duplication while keeping route files focused on composition. |
| feature-only component (single route/feature ownership) | `app/<feature>/_components` | Colocate UI near the route context and keep private implementation details out of global component namespaces. |
| scalable feature module (dedicated internal layers + expected growth) | `features/<feature>/` | Enable feature-level modularity with clear ownership boundaries and thin route files. |

## Verified Release-0 Baseline

- `components/ui` contains primitive-level components only.
- `components/shared` contains reusable non-primitive `dev-nav-pill`.
- `app/(fullscreen)/fullscreen-demo/_components` contains fullscreen-demo-only components.
- `app/(standard)/showcase/_components` contains showcase-only components.

## Optional Scalable Pattern Criteria

Adopt `features/<feature>/` only when most criteria apply:

1. The feature requires dedicated `components`, `hooks`, `types`, and `api` modules.
2. The feature has multiple contributors or ownership boundaries.
3. The route layer in `app/` is becoming orchestration-heavy.
4. The feature is expected to expand over multiple stories/sprints.

## Reference Implementation Path

The following path is a reference structure for future extraction:

```text
features/analytics-dashboard/
  components/
  hooks/
  types/
  api/
  index.ts
app/(standard)/analytics/page.tsx
```

Expected usage model:

- Route file stays thin and composes from `features/analytics-dashboard` exports.
- Feature internals stay encapsulated inside the feature folder.

## Thin Route Example (Reference)

```tsx
import { AnalyticsDashboardPage } from "@/features/analytics-dashboard"

export default function Page() {
  return <AnalyticsDashboardPage />
}
```

## Migration Safety Checklist

1. Move files by ownership and reuse scope, then update imports immediately.
2. Validate route rendering after each relocation.
3. Run tests after each relocation step to prevent regressions.
4. Keep `components/ui` primitive-only at all times.
