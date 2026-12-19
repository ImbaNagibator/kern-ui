# Kern UI

Batteries-included React components with a CSS-first theming layer.

Kern UI is a component pack for React: accessible, typed and fully styled out of the box, but themed
with plain CSS custom properties (`--kern-*`). No Tailwind lock-in, no runtime CSS-in-JS, no config
file to babysit — import one stylesheet and start composing.

**Docs and live examples:** https://imbanagibator.github.io/kern-ui/

> **Status: early development.** The repository is being built in the open. APIs will move until
> `1.0`, so pin exact versions if you are reaching for it today.

## Why another component pack?

Most kits make you choose between two extremes: a heavy framework that owns your app, or unstyled
primitives that leave every state (focus, invalid, loading, RTL) to you. Kern UI sits in between:

- **Themed by tokens, not by build tools.** Every visual decision goes through a `--kern-*`
  variable. Override a handful on `:root` and the whole pack follows. Light, dark, system and
  forced-colors are handled.
- **Complete states by default.** Hover, active, focus-visible, invalid, loading, disabled and
  read-only are designed and tested, not left as an exercise.
- **Ergonomic, typed APIs.** Controlled and uncontrolled modes, `asChild` composition, `ref`
  forwarding, strict TypeScript.
- **Accessible first.** Keyboard behaviour follows the WAI-ARIA Authoring Practices, and
  accessibility checks are part of the test suite.
- **Small surface, no runtime dependencies.** Plain CSS and React — no CSS-in-JS runtime and no
  utility library pulled in behind your back.

## What is in the box

Kern UI is being assembled in waves. Items get checked off as they land on `main`:

- [x] Design tokens and `ThemeProvider`
- [x] `Button`, `IconButton`, `Spinner`
- [x] `Input`, `Textarea`, `Field`, `Label`
- [x] `Card`, `Badge`
- [ ] Overlays: `Tooltip`, `Popover`, `Dialog`, `Sheet`, `DropdownMenu`
- [ ] Feedback: `Toast`, `Alert`
- [ ] Navigation: `Tabs`, `Accordion`, `Breadcrumbs`, `Pagination`, `Stepper`
- [ ] Advanced: `Combobox`, `Command`, `DataTable`
- [x] Documentation site with live examples

Need a date and time picker? It lives in its own repository:
[kern-datepicker](https://github.com/ImbaNagibator/kern-datepicker). It speaks the same `--kern-*`
tokens, so it picks up your Kern UI theme automatically.

## Repository layout

```
packages/
  ui/          @kern-ui/ui — components, tokens and stylesheets
apps/
  docs/        Documentation site (Next.js, static export)
```

## Development

Requires Node 22+ and pnpm 10 (Corepack picks the pinned version from `packageManager`).

```bash
pnpm install
pnpm dev         # docs site with live examples
pnpm test        # unit and interaction tests
pnpm typecheck
pnpm lint
pnpm build
```

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before
opening a PR — it covers branch naming, commit style and what a component PR is expected to include.

## License

[MIT](./LICENSE) © Dmitriy Zhuk
