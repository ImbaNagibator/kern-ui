# @kernui/ui

Batteries-included React components with a CSS-first core — accessible, typed and free of runtime
dependencies.

```bash
pnpm add @kernui/ui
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

**Components:** `Button`, `IconButton`, `Spinner`, `Field`, `Label`, `Input`, `Textarea`, `Card`,
`Badge` and `ThemeProvider`.

Everything is themed with `--kern-*` custom properties, so light, dark and system modes work out of
the box and a handful of overrides on `:root` make the pack yours.

- [Documentation and live examples](https://imbanagibator.github.io/kern-ui/)
- [Source, issues and roadmap](https://github.com/ImbaNagibator/kern-ui)
- [kern-datepicker](https://github.com/ImbaNagibator/kern-datepicker) — sibling date and time
  picker that shares the same tokens

MIT © Dmitriy Zhuk
