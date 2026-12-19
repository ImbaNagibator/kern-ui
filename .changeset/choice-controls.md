---
'@kernui/ui': minor
---

Add the choice control family: `FieldGroup`, `Checkbox`, `CheckboxGroup`, `Radio`, `RadioGroup` and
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
