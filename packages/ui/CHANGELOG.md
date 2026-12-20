# @kernui/ui

## 0.2.0

### Minor Changes

- ff7538d: Add the choice control family: `FieldGroup`, `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup` and
  `Switch`.

  - `FieldGroup` renders a native fieldset with a legend, description, error and shared
    required/disabled/invalid state. Controls inside read it through context, and custom controls can
    spread the new `useFieldGroupControl()` hook.
  - `Checkbox` supports controlled and uncontrolled modes, `indeterminate` with
    `aria-checked="mixed"`, three sizes, a label with description, `invalid`, `readOnly` and form
    submission. Inside `CheckboxGroup` its state comes from the group's `string[]` value.
  - `CheckboxGroup` manages a list of options with `value` / `defaultValue` / `onValueChange`,
    vertical or horizontal layout, shared `name` for forms and live validation wiring.
  - `RadioGroup` and `Radio` select one value under a shared, automatically generated name so native
    arrow-key navigation, roving focus, `required` validation and form submission work out of the box.
  - `Switch` is a native checkbox with `role="switch"`, controlled and uncontrolled modes, three
    sizes, label positions, a `loading` state with a spinner, and Field / FieldGroup integration.

  Each component ships with styles on the `--kern-*` tokens, JSDoc-annotated props, documentation
  pages with live examples and a playground, and jsdom tests covering keyboard, ARIA, controlled and
  uncontrolled modes and forms.

- d4f78e3: Add the navigation and display components that complete the minimal core: `Tabs`, `Accordion`,
  `Alert`, `Avatar`, `Skeleton` and `Separator`.

  - `Tabs` with `TabsList`, `TabsTrigger` and `TabsContent`: roving tabindex, Arrow keys and
    Home/End with wrapping over enabled tabs, automatically generated ARIA ids for tablist, tabs and
    tabpanels, automatic or manual activation, horizontal and vertical orientation, hidden inactive
    panels and controlled/uncontrolled value.
  - `Accordion` with `AccordionItem`, `AccordionTrigger` and `AccordionContent`: single mode with
    optional `collapsible` closing, multiple mode, disabled root/items, native button triggers with
    `aria-expanded`/`aria-controls`, region content with `aria-labelledby` and `hidden`, and
    controlled/uncontrolled values.
  - `Alert` with `AlertTitle` and `AlertDescription`: five semantic tones (neutral, info, success,
    warning, danger), optional decorative icon, `role="alert"` by default with role override for
    status messages and tone-based tokens.
  - `Avatar` with `AvatarImage` and `AvatarFallback`: three sizes, image load/error tracking so the
    initials fallback appears while loading and returns on failure, and ref forwarding.
  - `Skeleton`: decorative loading placeholder with `aria-hidden`, five corner radii, shimmer
    animation disabled under reduced motion.
  - `Separator`: horizontal or vertical divider, semantic `role="separator"` with
    `aria-orientation` by default and `decorative` mode that hides it from assistive technology.

  Each component ships with token-based styles, JSDoc-annotated props, documentation pages with live
  examples and a playground, and jsdom tests.

- cd80af1: Add `ToggleGroup`, `NumberInput`, `PasswordInput` and `SearchInput`.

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

- c536d92: Add the overlay and selection components built on new zero-dependency floating primitives.

  - `Popover` with `PopoverTrigger` / `PopoverContent`: portal-rendered panel, twelve placements with
    flip and cross-axis shift, viewport clamping, outside-click and Escape dismissal, initial focus,
    controlled/uncontrolled open state and `asChild` triggers.
  - `Tooltip` with `TooltipTrigger` / `TooltipContent`: hover delay and close delay, immediate focus
    opening, hoverable content, Escape dismissal, `aria-describedby` wiring and placement options.
  - `DropdownMenu` with trigger, content, items, labels, groups, separators, checkbox items and radio
    groups: arrow/Home/End navigation, typeahead, skipped disabled items, `preventDefault` on select,
    destructive styling, icons, shortcuts and `asChild` triggers.
  - `Dialog` with trigger, content, header, title, description, footer and close parts: focus trap,
    scroll lock, overlay/Escape dismissal, `aria-modal`, automatic title/description ids, focus
    restore and controlled/uncontrolled state.
  - `Select`: custom single-select listbox on a trigger button with portal menu, flip/shift and
    trigger-width matching, descriptions, disabled options, full keyboard navigation,
    `aria-activedescendant`, Field integration, hidden input for forms and controlled open state.
  - `Combobox`: searchable single-select with client-side filtering or async search
    (`onSearchChange` + `filter={false}`), loading spinner and `aria-busy`, clearable trigger,
    keyboard navigation, ARIA combobox wiring, Field integration and forms.
  - `ToastProvider`, `useToast`, `ToastTrigger` and toast options: stacked viewport in four corners,
    `maxToasts`, tones with status/alert roles, auto-dismiss with hover/focus pause, `duration: 0`
    persistence, actions and close button.
  - Internal primitives: DOM-free `computePosition` with unit tests, `useFloating`, `Portal`,
    `useDismiss`, `useFocusTrap`, `useScrollLock` and `useControllableState`.

  Each component ships with token-based styles, JSDoc-annotated props, documentation pages with live
  examples and a playground, and jsdom tests.
