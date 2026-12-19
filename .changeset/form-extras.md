---
'@kernui/ui': minor
---

Add `ToggleGroup`, `NumberInput`, `PasswordInput` and `SearchInput`.

- `ToggleGroup` with `ToggleGroupItem` renders single-select groups as native radio inputs and
  multi-select groups as native checkboxes, wrapped in `FieldGroup` for legend, description and
  error wiring. It supports `variant="segmented"`, three sizes, horizontal or vertical layout,
  decorative icons, keyboard navigation (native radio arrow keys plus Home/End; arrow keys, Home
  and End focus movement in multiple mode), form submission and disabled options.
- `NumberInput` is a locale-aware numeric field with the ARIA spinbutton role, stepper buttons,
  ArrowUp/ArrowDown stepping, PageUp/PageDown (×10), Home/End to bounds, clamping and precision on
  blur, `Intl.NumberFormat` display via `locale` / `formatOptions`, prefix and suffix slots, a hidden
  input for forms, and Field integration.
- `PasswordInput` wraps `Input` with a show/hide toggle that exposes `aria-pressed` and changing
  labels, controlled or uncontrolled visibility, an optional Caps Lock hint linked through
  `aria-describedby`, and full `Input` / `Field` pass-through.
- `SearchInput` wraps `Input` with a search icon, loading spinner with `aria-busy`, a clear button
  that returns focus, Escape-to-clear and Enter-to-search (`onSearch`), controlled or uncontrolled.

Each component ships with token-based styles, JSDoc-annotated props, documentation pages with live
examples and a playground, and jsdom tests. The bundle budget moves from 5.5 kB to 8.5 kB (measured
7.72 kB minified + brotli).
