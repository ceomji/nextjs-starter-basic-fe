# Starter Usage Guide

This guide helps new contributors run the app, work with the layout system, extend the component showcase, and add component tests.

## 1. Local setup

Prerequisites:
- Node.js 20+
- pnpm 10+

Install and run:

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

Quick validation commands:

```bash
pnpm lint
pnpm build
pnpm test
```

Expected result: all commands exit with code 0 for a healthy baseline.

## 2. Layout system

The app uses route groups to apply layout shells:
- Standard pages (`header -> main -> footer`): `app/(standard)/layout.tsx`
- Fullscreen pages (no global chrome): `app/(fullscreen)/layout.tsx`

Layout components:
- `components/layouts/standard-layout.tsx`
- `components/layouts/fullscreen-layout.tsx`

Reference routes:
- Standard example: `/about` from `app/(standard)/about/page.tsx`
- Fullscreen example: `/fullscreen-demo` from `app/(fullscreen)/fullscreen-demo/page.tsx`

Create a new standard page:

1. Add `app/(standard)/your-page/page.tsx`
2. Export a default page component
3. Start with a simple heading/paragraph structure used in `about/page.tsx`

Create a new fullscreen page:

1. Add `app/(fullscreen)/your-flow/page.tsx`
2. Keep the page self-contained (no assumptions about global header/footer)

## 3. Components showcase workflow

Showcase route: `/showcase` in `app/(standard)/showcase/page.tsx`.

When adding a new UI primitive:

1. Create a new `ShowcaseSection` entry with the component name.
2. Add one or more `ExampleRow` blocks with a short label (for example: Variants, Sizes, States).
3. Keep examples visible and concrete so contributors can copy usage patterns quickly.

This structure is designed to be append-only and easy to maintain.

## 4. Testing workflow (Vitest + Testing Library)

Test commands:

```bash
pnpm test
pnpm test:watch
```

Configuration:
- `vitest.config.ts` configures `happy-dom`, globals, and setup file loading.
- `vitest.setup.ts` imports `@testing-library/jest-dom` matchers.

Existing examples:
- `components/ui/button.test.tsx`
- `components/layouts/header.test.tsx`
- `components/layouts/fullscreen-layout.test.tsx`
- `app/(standard)/showcase/page.test.tsx`

Add a new component test:

1. Create `component-name.test.tsx` beside the component.
2. Use `render()` from Testing Library and assert visible behavior first.
3. Add at least one interaction/state assertion when relevant.
4. Run `pnpm test` and verify zero failures before opening a PR.

Interpreting results:
- `x passed`: behavior is validated.
- `x failed`: inspect the failing assertion stack trace and update either the test or implementation.

## 5. Suggested contributor flow

1. Pull latest changes and run `pnpm install`.
2. Build or update a page under the correct route group.
3. Add or extend showcase examples if a reusable component is introduced.
4. Add or update tests.
5. Run `pnpm lint && pnpm build && pnpm test` before requesting review.