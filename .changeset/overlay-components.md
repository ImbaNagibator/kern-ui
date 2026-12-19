---
'@kernui/ui': minor
---

Add the overlay and selection components built on new zero-dependency floating primitives.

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
