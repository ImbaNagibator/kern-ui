# Contributing to Kern UI

Thanks for taking the time to contribute. This document describes how the project is developed so
that changes are easy to review and quick to merge.

## Development setup

```bash
corepack enable
pnpm install
pnpm test
```

Useful commands:

| Command          | What it does                                 |
| ---------------- | -------------------------------------------- |
| `pnpm dev`       | Runs the documentation site with live reload |
| `pnpm test`      | Runs the Vitest suite                        |
| `pnpm typecheck` | Type-checks every package                    |
| `pnpm lint`      | Runs ESLint                                  |
| `pnpm build`     | Builds packages and the docs site            |
| `pnpm format`    | Formats the repository with Prettier         |

## Branching

`main` is always green. Every change lands through a short-lived branch and a pull request:

- `feat/<slug>` for new components and features (`feat/button`)
- `fix/<slug>` for bug fixes (`fix/focus-ring-contrast`)
- `docs/<slug>`, `chore/<slug>`, `ci/<slug>`, `test/<slug>`, `refactor/<slug>` for everything else

Keep branches focused on one thing and rebase on `main` instead of merging `main` into your branch.

## Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(button): add loading state
fix(calendar): keep focus on the first available day
docs(readme): add quick start
```

Use the imperative mood and a lowercase subject. The body should explain _why_ the change is needed
when that is not obvious from the diff. Keep commits atomic: each one should build and pass tests.

## Adding or changing a component

A component PR is expected to include:

1. The component and its stylesheet (`src/components/<Name>/`), exported from `src/index.ts`.
2. Tests covering the public behaviour: rendering, keyboard interaction, ARIA attributes and edge
   cases.
3. A documented example in `apps/docs` when the docs site is set up.
4. A changeset (`pnpm changeset`) if the published package is affected.

Every component should cover, where it makes sense: controlled and uncontrolled usage,
`ref` forwarding, `className` and slot class names, sizes, and the full set of visual states
(hover, active, focus-visible, invalid, loading, disabled, read-only).

## Accessibility

Accessibility is part of the definition of done, not a follow-up. Before opening a PR, check that:

- the component is fully operable with a keyboard and follows the relevant
  [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) pattern;
- focus is visible, never trapped and restored when an overlay closes;
- colour contrast meets WCAG 2.2 AA in both light and dark themes;
- `axe` reports no violations for the component's docs examples.

## Pull requests

- Fill in the pull request template: what changed, how to test it, and any screenshots or recordings
  for visual changes.
- Make sure `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build` pass locally.
- Keep unrelated refactors out of feature PRs.

## Code of Conduct

By participating in this project you agree to follow the [Code of Conduct](./CODE_OF_CONDUCT.md).
