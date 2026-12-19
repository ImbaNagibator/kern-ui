# @kernui/ui

[![npm version](https://img.shields.io/npm/v/@kernui/ui.svg?label=@kernui/ui)](https://www.npmjs.com/package/@kernui/ui)
[![CI](https://github.com/ImbaNagibator/kern-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/ImbaNagibator/kern-ui/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

Batteries-included React components with a CSS-first core — accessible, typed and free of runtime
dependencies.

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

**Components:** `Button`, `IconButton`, `Spinner`, `Field`, `FieldGroup`, `Label`, `Input`,
`NumberInput`, `PasswordInput`, `SearchInput`, `Textarea`, `Checkbox`, `CheckboxGroup`, `Radio`,
`RadioGroup`, `Switch`, `ToggleGroup`, `Select`, `Combobox`, `Card`, `Badge`, `ThemeProvider`,
`Popover`, `Tooltip`, `DropdownMenu`, `Dialog` and `Toast` (`ToastProvider`, `useToast`,
`ToastTrigger`), `Tabs`, `Accordion`, `Alert`, `Avatar`, `Skeleton` and `Separator`.

Everything is themed with `--kern-*` custom properties, so light, dark and system modes work out of
the box and a handful of overrides on `:root` make the pack yours.

- [Documentation and live examples](https://imbanagibator.github.io/kern-ui/)
- [Source, issues and roadmap](https://github.com/ImbaNagibator/kern-ui)
- [kern-datepicker](https://github.com/ImbaNagibator/kern-datepicker) — sibling date and time
  picker that shares the same tokens

MIT © Dmitriy Zhuk
