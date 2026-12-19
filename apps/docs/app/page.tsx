import type { ReactNode } from 'react';
import Link from 'next/link';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@kern-ui/ui';
import { CodeBlock } from '../components/CodeBlock';

const installSnippet = `pnpm add @kern-ui/ui

// app/layout.tsx
import { ThemeProvider } from '@kern-ui/ui';
import '@kern-ui/ui/styles.css';

export default function RootLayout({ children }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}`;

const usageSnippet = `import { Button, Card, CardHeader, CardTitle, Field, Input } from '@kern-ui/ui';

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
}`;

interface Feature {
  title: string;
  description: string;
  icon: ReactNode;
}

const FEATURES: Feature[] = [
  {
    title: 'Tokens, not Tailwind',
    description:
      'Every colour, radius and shadow is a --kern-* custom property. Theme the whole pack from :root — or override one variable on a single subtree.',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M10 2.5l2.2 4.6 5 .7-3.6 3.6.9 5-4.5-2.4-4.5 2.4.9-5L2.8 7.8l5-.7L10 2.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Every state, designed',
    description:
      'Hover, active, focus-visible, invalid, loading, disabled and read-only are styled and tested — not left as an exercise for the consumer.',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M4 10.5l3.8 3.8L16 6.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Composable by default',
    description:
      'Controlled and uncontrolled modes, asChild rendering, forwarded refs and strict types. A button can become a link without losing behaviour.',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="11" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 6h3.5A1.5 1.5 0 0 1 14 7.5V11" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'Accessible first',
    description:
      'Keyboard behaviour follows the WAI-ARIA Authoring Practices. Labels, descriptions and errors are wired through context so they cannot drift.',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M7 10.25l2 2 4-4.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'No runtime dependencies',
    description:
      '@kern-ui/ui is React and plain CSS: no CSS-in-JS runtime, no class-name merge magic and no utility library pulled in behind your back.',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d="M11.5 2.5L4 11h4.5L8 17.5 16 9h-4.5l0-6.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Light, dark, system',
    description:
      'Palettes are declared with light-dark() and follow color-scheme. One data-kern-theme attribute switches the whole tree — no media-query duplication.',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 3a7 7 0 0 1 0 14V3Z" fill="currentColor" />
      </svg>
    ),
  },
];

const COMPONENTS = [
  {
    name: 'ThemeProvider',
    href: '/components/theme-provider/',
    description: 'Light, dark and system themes with persistence.',
  },
  {
    name: 'Button',
    href: '/components/button/',
    description: 'Six variants, three sizes, icons, loading and asChild.',
  },
  {
    name: 'IconButton',
    href: '/components/icon-button/',
    description: 'Square icon-only action with a required accessible label.',
  },
  {
    name: 'Spinner',
    href: '/components/spinner/',
    description: 'Four sizes with a status role that can be decorative.',
  },
  {
    name: 'Badge',
    href: '/components/badge/',
    description: 'Six tones, three variants, status dots and removable chips.',
  },
  {
    name: 'Field',
    href: '/components/field/',
    description: 'Label, description and error wiring for any control.',
  },
  {
    name: 'Label',
    href: '/components/label/',
    description: 'Standalone label with an optional required indicator.',
  },
  {
    name: 'Input',
    href: '/components/input/',
    description: 'Sizes, prefix and suffix slots, invalid state and clear button.',
  },
  {
    name: 'Textarea',
    href: '/components/textarea/',
    description: 'Auto-resize, character counter and Field integration.',
  },
  {
    name: 'Card',
    href: '/components/card/',
    description: 'Composition parts, three surfaces, interactive and selected states.',
  },
];

const NEXT_UP = [
  'Tooltip',
  'Popover',
  'Dialog',
  'AlertDialog',
  'Sheet',
  'DropdownMenu',
  'Toast',
  'Tabs',
  'Accordion',
  'Breadcrumbs',
  'Pagination',
  'Stepper',
  'Combobox',
  'Command',
  'DataTable',
];

export default function HomePage() {
  return (
    <>
      <section className="docs-hero">
        <div className="docs-container docs-hero__inner">
          <span className="docs-eyebrow">
            <span className="docs-eyebrow__dot" aria-hidden="true" />
            Early preview · v0.1.0 · MIT
          </span>
          <h1 className="docs-hero__title">
            React components with a <span className="docs-hero__accent">CSS-first core</span>
          </h1>
          <p className="docs-hero__lead">
            Kern UI is a component pack for React: accessible, typed and fully styled out of the
            box, but themed with plain <code>--kern-*</code> custom properties. No Tailwind lock-in,
            no runtime CSS-in-JS and no config file to babysit — import one stylesheet and start
            composing.
          </p>
          <div className="docs-actions">
            <Button asChild size="lg">
              <Link href="/components/">Browse components</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="https://github.com/ImbaNagibator/kern-ui" target="_blank" rel="noreferrer">
                View on GitHub
              </a>
            </Button>
          </div>
          <CodeBlock
            className="docs-hero__code"
            label="terminal + app/layout.tsx"
            code={installSnippet}
          />
        </div>
      </section>

      <section className="docs-section">
        <div className="docs-container">
          <div className="docs-section__head">
            <p className="docs-kicker">Why another pack</p>
            <h2 className="docs-section__title">Batteries included, opinions optional</h2>
            <p className="docs-section__lead">
              Most kits make you choose between a heavy framework that owns your app and unstyled
              primitives that leave every state to you. Kern UI sits in between.
            </p>
          </div>
          <div className="docs-grid">
            {FEATURES.map((feature) => (
              <Card key={feature.title} variant="outline">
                <span className="docs-feature__icon">{feature.icon}</span>
                <CardHeader>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p style={{ margin: 0, color: 'var(--kern-text-muted)' }}>
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="docs-section">
        <div className="docs-container">
          <div className="docs-section__head">
            <p className="docs-kicker">In the box</p>
            <h2 className="docs-section__title">Ten building blocks, each finished properly</h2>
            <p className="docs-section__lead">
              Every component ships with its stylesheet, types, tests and docs. Click any card to
              see it in action.
            </p>
          </div>
          <ul className="docs-component-list">
            {COMPONENTS.map((component) => (
              <li key={component.name}>
                <Card asChild interactive variant="outline" className="docs-component-link">
                  <Link href={component.href}>
                    <span className="docs-component-link__name">{component.name}</span>
                    <span className="docs-component-link__desc">{component.description}</span>
                  </Link>
                </Card>
              </li>
            ))}
          </ul>

          <div
            style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}
          >
            <p className="demo-label" style={{ margin: 0 }}>
              Next up
            </p>
            <ul className="docs-next-list">
              {NEXT_UP.map((name) => (
                <li key={name}>
                  <Badge tone="neutral" variant="outline">
                    {name}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="docs-section">
        <div className="docs-container">
          <Card variant="sunken">
            <div className="docs-callout">
              <div className="docs-callout__text">
                <h2 className="docs-section__title" style={{ fontSize: '1.375rem' }}>
                  Need a date and time picker?
                </h2>
                <p>
                  Kern Datepicker is developed in its own repository: zero date dependencies,
                  presets, time zones, DST-aware and localised. It speaks the same{' '}
                  <code>--kern-*</code> tokens, so it inherits your Kern UI theme automatically.
                </p>
              </div>
              <Button asChild variant="outline">
                <a
                  href="https://github.com/ImbaNagibator/kern-datepicker"
                  target="_blank"
                  rel="noreferrer"
                >
                  Open kern-datepicker
                </a>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <section className="docs-section">
        <div className="docs-container">
          <div className="docs-section__head">
            <p className="docs-kicker">Usage</p>
            <h2 className="docs-section__title">A card in twenty seconds</h2>
            <p className="docs-section__lead">
              Components are client-side, tree-shakable and import nothing but React. Wrap your app
              once in <code>ThemeProvider</code>, then compose.
            </p>
          </div>
          <CodeBlock code={usageSnippet} label="app/add-domain-card.tsx" />
        </div>
      </section>
    </>
  );
}
