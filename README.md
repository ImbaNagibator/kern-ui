<div align="center">

# Kern UI

**Batteries-included React components with a CSS-first core.**

Accessible, typed and fully styled out of the box — themed with plain CSS custom properties.
No Tailwind lock-in, no runtime CSS-in-JS, no runtime dependencies.

[![npm version](https://img.shields.io/npm/v/@kernui/ui.svg?label=@kernui/ui)](https://www.npmjs.com/package/@kernui/ui)
[![CI](https://github.com/ImbaNagibator/kern-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/ImbaNagibator/kern-ui/actions/workflows/ci.yml)
[![Docs](https://github.com/ImbaNagibator/kern-ui/actions/workflows/docs.yml/badge.svg)](https://github.com/ImbaNagibator/kern-ui/actions/workflows/docs.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Status: early preview](https://img.shields.io/badge/status-early%20preview-orange.svg)](#status)

[Documentation](https://imbanagibator.github.io/kern-ui/) · [Components](https://imbanagibator.github.io/kern-ui/components/) · [kern-datepicker](https://github.com/ImbaNagibator/kern-datepicker)

<img src="./assets/docs-landing.png" alt="Kern UI documentation landing page" width="100%" />

</div>

## Status

**Early preview (v0.1.0).** Thirty-two components are implemented, tested and documented; APIs may still
change before `1.0`.

Published on npm as [`@kernui/ui`](https://www.npmjs.com/package/@kernui/ui).

## Why Kern UI

Most component kits make you choose between a heavy framework that owns your app and unstyled
primitives that leave every state to you. Kern UI sits in between:

- **Tokens, not Tailwind.** Every colour, radius and shadow is a `--kern-*` custom property. Override
  a handful on `:root` — or on a single subtree — and the whole pack follows.
- **Light, dark, system — without duplication.** Palettes are declared with `light-dark()` and follow
  `color-scheme`, so one `data-kern-theme` attribute switches the whole tree.
- **Every state, designed.** Hover, active, focus-visible, invalid, loading, disabled and read-only
  are styled and tested, not left as an exercise.
- **Composable, typed APIs.** Controlled and uncontrolled modes, `asChild` composition, forwarded
  refs, strict TypeScript and a tiny surface with zero runtime dependencies.
- **Accessibility in the definition of done.** Native elements first, ARIA wiring through context,
  WCAG 2.2 AA colour tokens, reduced-motion and forced-colours styles.

## Quick start

```bash
pnpm add @kernui/ui
# npm install @kernui/ui · yarn add @kernui/ui · bun add @kernui/ui
```

```tsx
// app/layout.tsx — wrap the app once
import { ThemeProvider } from '@kernui/ui';
import '@kernui/ui/styles.css';

export default function RootLayout({ children }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
```

Then compose. Components are client-side and tree-shakable, and every import comes from the same
entry:

```tsx
import { Button, Card, CardHeader, CardTitle, Field, Input } from '@kernui/ui';

export function AddDomainCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Add a domain</CardTitle>
      </CardHeader>
      <Field label="Domain" description="Without https://" required>
        <Input placeholder="example.com" />
      </Field>
      <Button type="submit">Start monitoring</Button>
    </Card>
  );
}
```

## Components

Every component has its own documentation page with live examples, a props table generated from its
TypeScript source, accessibility notes and theming hooks.

| Component                                                                           | What it does                                                                                  |
| ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [Button](https://imbanagibator.github.io/kern-ui/components/button/)                | Six variants, three sizes, icons, loading state and `asChild` for links.                      |
| [IconButton](https://imbanagibator.github.io/kern-ui/components/icon-button/)       | Square icon-only action with a required accessible `label`.                                   |
| [Spinner](https://imbanagibator.github.io/kern-ui/components/spinner/)              | SVG loading indicator in four sizes, announced as a status or decorative.                     |
| [Badge](https://imbanagibator.github.io/kern-ui/components/badge/)                  | Status label in six tones and three variants, with dots and removable chips.                  |
| [Field](https://imbanagibator.github.io/kern-ui/components/field/)                  | Wires label, description, error, required and disabled state to any control by context.       |
| [FieldGroup](https://imbanagibator.github.io/kern-ui/components/field-group/)       | Groups choice controls under one legend, description, error and shared state.                 |
| [Checkbox](https://imbanagibator.github.io/kern-ui/components/checkbox/)            | Native checkbox with label, description, sizes, indeterminate state and group support.        |
| [CheckboxGroup](https://imbanagibator.github.io/kern-ui/components/checkbox-group/) | Coordinates checkbox options as a `string[]` with legend, description and errors.             |
| [RadioGroup](https://imbanagibator.github.io/kern-ui/components/radio-group/)       | Picks one value from Radio options with a legend, native arrow keys and form support.         |
| [Switch](https://imbanagibator.github.io/kern-ui/components/switch/)                | On/off toggle with `role="switch"`, sizes, label positions, loading and Field support.        |
| [ToggleGroup](https://imbanagibator.github.io/kern-ui/components/toggle-group/)     | Single or multiple toggle buttons with native radio/checkbox semantics and a segmented style. |
| [Label](https://imbanagibator.github.io/kern-ui/components/label/)                  | Standalone label with a decorative required indicator.                                        |
| [Input](https://imbanagibator.github.io/kern-ui/components/input/)                  | Sizes, prefix/suffix slots, invalid state and a clear button.                                 |
| [NumberInput](https://imbanagibator.github.io/kern-ui/components/number-input/)     | Locale-aware numeric field with steppers, keyboard stepping, bounds and precision.            |
| [PasswordInput](https://imbanagibator.github.io/kern-ui/components/password-input/) | Input with a show/hide toggle and an optional Caps Lock hint.                                 |
| [SearchInput](https://imbanagibator.github.io/kern-ui/components/search-input/)     | Search field with a spinner, clear button, Escape-to-clear and Enter-to-search.               |
| [Select](https://imbanagibator.github.io/kern-ui/components/select/)                | Custom single-select listbox with keyboard navigation, descriptions and form support.         |
| [Combobox](https://imbanagibator.github.io/kern-ui/components/combobox/)            | Searchable select with client or async filtering, loading state and a clear button.           |
| [Toast](https://imbanagibator.github.io/kern-ui/components/toast/)                  | Stacked, auto-dismissing notifications with tones, actions and a hook API.                    |
| [Popover](https://imbanagibator.github.io/kern-ui/components/popover/)              | Anchored floating panel with twelve placements, flip/shift and dismissal handling.            |
| [Tooltip](https://imbanagibator.github.io/kern-ui/components/tooltip/)              | Hover and focus hint with delays, Escape dismissal and aria-describedby wiring.               |
| [DropdownMenu](https://imbanagibator.github.io/kern-ui/components/dropdown-menu/)   | Action menu with groups, checkbox/radio items, shortcuts, typeahead and keyboard support.     |
| [Dialog](https://imbanagibator.github.io/kern-ui/components/dialog/)                | Modal dialog with focus trap, scroll lock and automatic ARIA title/description wiring.        |
| [Textarea](https://imbanagibator.github.io/kern-ui/components/textarea/)            | Multi-line input with auto-resize and a character counter.                                    |
| [Card](https://imbanagibator.github.io/kern-ui/components/card/)                    | Composable surface with three elevations, interactive and selected states, and `asChild`.     |
| [Alert](https://imbanagibator.github.io/kern-ui/components/alert/)                  | Inline message with five semantic tones, optional icon, title and description.                |
| [Tabs](https://imbanagibator.github.io/kern-ui/components/tabs/)                    | Tabbed panels with roving tabindex, keyboard navigation and automatic or manual activation.   |
| [Accordion](https://imbanagibator.github.io/kern-ui/components/accordion/)          | Collapsible sections in single (optionally collapsible) or multiple mode.                     |
| [Avatar](https://imbanagibator.github.io/kern-ui/components/avatar/)                | Circular identity badge with sizes, image loading and an initials fallback.                   |
| [Skeleton](https://imbanagibator.github.io/kern-ui/components/skeleton/)            | Animated loading placeholder with reduced-motion support and five corner radii.               |
| [Separator](https://imbanagibator.github.io/kern-ui/components/separator/)          | Horizontal or vertical divider, semantic by default or hidden when decorative.                |
| [ThemeProvider](https://imbanagibator.github.io/kern-ui/components/theme-provider/) | Light, dark and system themes with persistence and `useTheme`.                                |

<img src="./assets/docs-component.png" alt="Kern UI Button component page" width="100%" />

### A few recipes

**A link that looks like a button**

```tsx
<Button asChild variant="outline">
  <a href="/docs">Read the docs</a>
</Button>
```

**A form field with validation**

```tsx
<Field label="Email" error={error} required>
  <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
</Field>
```

**A removable filter chip**

```tsx
<Badge tone="accent" onRemove={() => remove('DNS')} removeLabel="Remove filter: DNS">
  DNS
</Badge>
```

## Theming

Import `@kernui/ui/styles.css` once, then override any token — on `:root` for the whole app, or on
a container to theme a subtree:

```css
:root {
  --kern-accent: #0ea5e9;
  --kern-radius-md: 0.625rem;
}
```

`ThemeProvider` writes `data-kern-theme` (`light`, `dark` or `system`) on `<html>` and exposes
`theme`, `resolvedTheme` and `setTheme` through `useTheme()`. Because tokens follow `color-scheme`,
markup like `<section data-kern-theme="dark">` works on its own, without the provider.

## Accessibility

- Native `<button>`, `<input>`, `<textarea>` and `<label>` elements wherever possible.
- `Field` connects labels, descriptions, errors and `aria-invalid` through context, so ids and
  `aria-describedby` cannot drift apart; caller-provided values are merged, never replaced.
- Visible `:focus-visible` rings built from tokens, AA contrast in light and dark, and colour is
  never the only signal.
- `prefers-reduced-motion` disables or slows animations; forced-colours mode falls back to system
  outlines and borders.

## Sibling project: Kern Datepicker

Need dates, ranges and time zones? [Kern Datepicker](https://github.com/ImbaNagibator/kern-datepicker)
lives in its own repository: a dependency-free toolkit with `Calendar` and `DatePicker` components
on top of a pure TypeScript engine. It speaks the same `--kern-*` tokens, so it inherits your Kern
UI theme automatically.

## Repository layout

```
packages/
  ui/          @kernui/ui — components, tokens and stylesheets
apps/
  docs/        Documentation site (Next.js, static export) with per-component pages
```

## Development

Requires Node 22+ and pnpm 10 (Corepack picks the pinned version from `packageManager`).

```bash
pnpm install
pnpm dev         # docs site at http://localhost:3000
pnpm test        # unit and interaction tests (211)
pnpm typecheck
pnpm lint
pnpm build
```

Documentation is a first-class part of the codebase:

- Component pages live in `apps/docs/content/components.tsx`; their live previews are in
  `apps/docs/components/demos.tsx`.
- Props tables are generated from the TypeScript sources — run `pnpm --filter @kernui/docs api` (or
  any docs build) after changing a public prop or its JSDoc.

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](./CONTRIBUTING.md) first — it covers
branch naming, commit style, the accessibility checklist and what a component PR is expected to
include.

## Roadmap

- [x] Design tokens (`--kern-*`), `ThemeProvider` and `useTheme`
- [x] `Button`, `IconButton`, `Spinner`
- [x] `Field`, `Label`, `Input`, `Textarea`
- [x] `Card`, `Badge`
- [x] Per-component documentation with generated props tables
- [x] Publish `@kernui/ui` to npm
- [ ] Overlays: `Tooltip`, `Popover`, `Dialog`, `AlertDialog`, `Sheet`, `DropdownMenu`
- [ ] Feedback and navigation: `Toast`, `Alert`, `Tabs`, `Accordion`, `Breadcrumbs`, `Pagination`, `Stepper`
- [ ] Advanced: `Combobox`, `Command`, `DataTable`

## License

[MIT](./LICENSE) © Dmitriy Zhuk
