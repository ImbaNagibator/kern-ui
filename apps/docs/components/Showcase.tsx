'use client';

import { useState, type ReactNode } from 'react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  IconButton,
  Input,
  Spinner,
  Textarea,
  type BadgeTone,
  type BadgeVariant,
} from '@kern-ui/ui';
import { CodeBlock } from './CodeBlock';

/* Inline demo icons — the pack ships no icon dependency on purpose. */

function PlusIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h10m0 0L9 4m4 4l-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8.5l3.2 3L13 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5M6.8 7v3.5M9.2 7v3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 2.5v7.5m0 0L5 7m3 3l3-3M3 12.5h10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10.25 10.25L13.5 13.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const TONES: BadgeTone[] = ['neutral', 'accent', 'success', 'warning', 'danger', 'info'];
const BADGE_VARIANTS: BadgeVariant[] = ['soft', 'solid', 'outline'];
const SWATCHES = ['accent', 'success', 'warning', 'danger', 'info', 'bg', 'surface', 'border'];
const paragraphStyle = { margin: 0, color: 'var(--kern-text-muted)' } as const;

const tokensCode = `/* 1. Import the stylesheet once */
import '@kern-ui/ui/styles.css';

/* 2. Override any token on :root or on a single subtree */
:root {
  --kern-accent: #0ea5e9;
  --kern-radius-md: 0.625rem;
}

/* 3. Set the theme in markup, or let ThemeProvider manage it */
<html data-kern-theme="dark">`;

const variantsCode = `<Button>Solid</Button>
<Button variant="soft">Soft</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button variant="destructive" leftIcon={<TrashIcon />}>Delete</Button>`;

const sizesCode = `<Button size="sm" leftIcon={<PlusIcon />}>Small</Button>
<Button size="md" rightIcon={<ArrowRightIcon />}>Medium</Button>
<Button size="lg" rightIcon={<CheckIcon />}>Large</Button>

<IconButton label="Download report" variant="soft"><DownloadIcon /></IconButton>
<IconButton label="Delete draft" variant="ghost"><TrashIcon /></IconButton>`;

const statesCode = `const [loading, setLoading] = useState(false);

<Button loading={loading} onClick={save}>Save changes</Button>
<Button disabled>Disabled</Button>
<Button asChild variant="outline">
  <a href="/docs">Read the docs</a>
</Button>
<Button fullWidth leftIcon={<DownloadIcon />}>Download report</Button>`;

const spinnerCode = `<Spinner size="xs" />
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />

{/* Decorative: sits next to text that already explains what is happening */}
<Spinner size="sm" label={null} /> <span>Saving draft…</span>`;

const fieldCode = `<Field
  label="Email"
  description="We only use it for release notes."
  required
>
  <Input type="email" placeholder="you@company.com" autoComplete="email" />
</Field>`;

const validationCode = `<Field label="Email" error="Enter a valid email address.">
  <Input type="email" defaultValue="not-an-email" />
</Field>

<Field label="Workspace" description="Contact us to rename it." disabled>
  <Input defaultValue="acme-corp" />
</Field>`;

const inputExtrasCode = `const [search, setSearch] = useState('spf record');

<Input
  aria-label="Search the docs"
  prefix={<SearchIcon />}
  placeholder="Search the docs"
  clearable
  value={search}
  onChange={(event) => setSearch(event.target.value)}
  onClear={() => setSearch('')}
/>

<Input aria-label="Price" prefix="$" suffix="USD" placeholder="0.00" inputMode="decimal" />`;

const textareaCode = `<Textarea
  autoResize
  rows={2}
  maxLength={280}
  showCount
  placeholder="Tell us what you are building…"
  value={bio}
  onChange={(event) => setBio(event.target.value)}
/>`;

const badgesCode = `<Badge>Draft</Badge>
<Badge tone="accent" variant="solid">New</Badge>
<Badge tone="success" variant="soft" dot>Operational</Badge>
<Badge tone="warning" variant="outline">Degraded</Badge>
<Badge tone="danger" variant="solid">Outage</Badge>`;

const chipsCode = `const [chips, setChips] = useState(['DNS', 'TLS', 'Email']);

{chips.map((chip) => (
  <Badge
    key={chip}
    tone="accent"
    onRemove={() => setChips((list) => list.filter((item) => item !== chip))}
    removeLabel={'Remove ' + chip}
  >
    {chip}
  </Badge>
))}`;

const cardsCode = `<Card interactive selected>
  <CardHeader>
    <CardTitle>Agency</CardTitle>
    <CardDescription>For teams with client domains</CardDescription>
  </CardHeader>
  <CardContent>25 domains, weekly client reports, white-label PDF.</CardContent>
  <CardFooter>
    <Button size="sm">Choose Agency</Button>
    <Button size="sm" variant="ghost">Compare</Button>
  </CardFooter>
</Card>`;

const asChildCardCode = `<Card asChild interactive variant="outline">
  <a href="https://github.com/ImbaNagibator/kern-datepicker">
    <CardHeader>
      <CardTitle>Kern Datepicker</CardTitle>
      <CardDescription>A flagship date, time and range picker.</CardDescription>
    </CardHeader>
    <CardContent>Zero date dependencies, presets, time zones, en/ru.</CardContent>
  </a>
</Card>`;

function Group({
  id,
  title,
  lead,
  children,
}: {
  id: string;
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <section className="showcase__group" id={id} aria-labelledby={`${id}-title`}>
      <div className="showcase__group-head">
        <h2 className="showcase__group-title" id={`${id}-title`}>
          {title}
        </h2>
        <p className="showcase__group-lead">{lead}</p>
      </div>
      {children}
    </section>
  );
}

function Demo({
  title,
  description,
  code,
  children,
}: {
  title: string;
  description?: string;
  code: string;
  children: ReactNode;
}) {
  return (
    <div className="demo">
      <div className="demo__head">
        <h3 className="demo__title">{title}</h3>
        {description ? <p className="demo__desc">{description}</p> : null}
      </div>
      <div className="demo__canvas">{children}</div>
      <CodeBlock code={code} />
    </div>
  );
}

export function Showcase() {
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('spf record');
  const [bio, setBio] = useState('Building a small email authentication tool.');
  const [chips, setChips] = useState(['DNS', 'TLS', 'Email']);

  const handleSave = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1600);
  };

  return (
    <div className="docs-showcase">
      <Group
        id="tokens"
        title="Design tokens & theming"
        lead="Colours are declared with light-dark() and follow color-scheme, so one attribute on the root element switches the whole palette."
      >
        <Demo
          title="One attribute switches the palette"
          description="Flip the theme switch in the header — the swatches below follow data-kern-theme on the root element."
          code={tokensCode}
        >
          <div className="demo-swatches">
            {SWATCHES.map((name) => (
              <div className="demo-swatch" key={name}>
                <span className="demo-swatch__chip" style={{ background: `var(--kern-${name})` }} />
                <span>--kern-{name}</span>
              </div>
            ))}
          </div>
        </Demo>
      </Group>

      <Group
        id="buttons"
        title="Buttons"
        lead="Six variants, three sizes, icon slots, a loading state and asChild composition — one component covers every call to action."
      >
        <Demo
          title="Variants"
          description="Each variant resolves to semantic tokens, so it adapts to custom themes without extra CSS."
          code={variantsCode}
        >
          <div className="demo-row">
            <Button>Solid</Button>
            <Button variant="soft">Soft</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
            <Button variant="destructive" leftIcon={<TrashIcon />}>
              Delete
            </Button>
          </div>
        </Demo>

        <Demo
          title="Sizes, icons and icon buttons"
          description="Icons are decorative and hidden from assistive technology. Icon-only buttons require a label, which becomes aria-label."
          code={sizesCode}
        >
          <div className="demo-stack">
            <div className="demo-row">
              <Button size="sm" leftIcon={<PlusIcon />}>
                Small
              </Button>
              <Button size="md" rightIcon={<ArrowRightIcon />}>
                Medium
              </Button>
              <Button size="lg" rightIcon={<CheckIcon />}>
                Large
              </Button>
            </div>
            <div className="demo-row">
              <IconButton label="Add item" size="sm">
                <PlusIcon />
              </IconButton>
              <IconButton label="Download report" variant="soft">
                <DownloadIcon />
              </IconButton>
              <IconButton label="Delete draft" variant="ghost">
                <TrashIcon />
              </IconButton>
              <IconButton label="Open details" variant="outline">
                <ArrowRightIcon />
              </IconButton>
            </div>
          </div>
        </Demo>

        <Demo
          title="Loading, disabled and asChild"
          description="Press Save changes: the button shows a spinner, sets aria-busy and blocks repeat clicks until the action settles."
          code={statesCode}
        >
          <div className="demo-stack">
            <div className="demo-row">
              <Button loading={loading} onClick={handleSave}>
                Save changes
              </Button>
              <Button disabled>Disabled</Button>
              <Button asChild variant="outline">
                <a href="#buttons">Read the docs</a>
              </Button>
            </div>
            <div className="demo-narrow">
              <Button fullWidth leftIcon={<DownloadIcon />}>
                Download report
              </Button>
            </div>
          </div>
        </Demo>
      </Group>

      <Group
        id="spinners"
        title="Spinners"
        lead="A single SVG arc in four sizes. Announced as a status by default, or hidden from assistive technology when it is purely decorative."
      >
        <Demo
          title="Sizes and labels"
          description="Use label={null} next to text that already says what is happening."
          code={spinnerCode}
        >
          <div className="demo-stack">
            <div className="demo-row">
              <Spinner size="xs" />
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
            </div>
            <div className="demo-row">
              <Spinner size="sm" label={null} />
              <span className="demo__desc">Saving draft…</span>
            </div>
          </div>
        </Demo>
      </Group>

      <Group
        id="forms"
        title="Form controls"
        lead="Field generates ids, connects labels and descriptions and exposes invalid, required and disabled state to any control that calls useFieldControl."
      >
        <Demo
          title="Field wires everything together"
          description="Label, helper text and required state are associated with the input automatically."
          code={fieldCode}
        >
          <div className="demo-narrow">
            <Field label="Email" description="We only use it for release notes." required>
              <Input type="email" placeholder="you@company.com" autoComplete="email" />
            </Field>
          </div>
        </Demo>

        <Demo
          title="Validation and disabled state"
          description="An error replaces the description, turns the control invalid and renders with role=alert."
          code={validationCode}
        >
          <div className="demo-grid">
            <Field label="Email" error="Enter a valid email address.">
              <Input type="email" defaultValue="not-an-email" />
            </Field>
            <Field label="Workspace" description="Contact us to rename it." disabled>
              <Input defaultValue="acme-corp" />
            </Field>
          </div>
        </Demo>

        <Demo
          title="Prefix, suffix and clear button"
          description="The clear button appears while there is a value and returns focus to the input after clearing."
          code={inputExtrasCode}
        >
          <div className="demo-grid">
            <Input
              aria-label="Search the docs"
              prefix={<SearchIcon />}
              placeholder="Search the docs"
              clearable
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onClear={() => setSearch('')}
            />
            <Input
              aria-label="Price"
              prefix="$"
              suffix="USD"
              placeholder="0.00"
              inputMode="decimal"
            />
          </div>
        </Demo>

        <Demo
          title="Textarea with auto-resize and a counter"
          description="The textarea grows with its content and the counter updates as you type."
          code={textareaCode}
        >
          <Textarea
            aria-label="What are you building?"
            autoResize
            rows={2}
            maxLength={280}
            showCount
            placeholder="Tell us what you are building…"
            value={bio}
            onChange={(event) => setBio(event.target.value)}
          />
        </Demo>
      </Group>

      <Group
        id="badges"
        title="Badges"
        lead="Compact status labels in six semantic tones. Soft, solid and outline variants cover labels, counters and filter chips."
      >
        <Demo
          title="Tones and variants"
          description="Each row is one tone — neutral, accent, success, warning, danger and info — in soft, solid and outline."
          code={badgesCode}
        >
          <div className="demo-stack" style={{ gap: '0.5rem' }}>
            {TONES.map((tone) => (
              <div className="demo-row" key={tone}>
                {BADGE_VARIANTS.map((variant) => (
                  <Badge key={variant} tone={tone} variant={variant}>
                    {tone}
                  </Badge>
                ))}
              </div>
            ))}
          </div>
        </Demo>

        <Demo
          title="Status dots and removable chips"
          description="Press a chip to remove it — the remove button is a real button with its own accessible label."
          code={chipsCode}
        >
          <div className="demo-stack">
            <div className="demo-row">
              <Badge tone="success" dot>
                Operational
              </Badge>
              <Badge tone="warning" dot>
                Degraded
              </Badge>
              <Badge tone="danger" dot>
                Outage
              </Badge>
              <Badge tone="neutral" variant="outline" size="sm">
                Draft
              </Badge>
            </div>
            <div className="demo-row">
              {chips.map((chip) => (
                <Badge
                  key={chip}
                  tone="accent"
                  onRemove={() => setChips((list) => list.filter((item) => item !== chip))}
                  removeLabel={'Remove ' + chip}
                >
                  {chip}
                </Badge>
              ))}
              {chips.length === 0 ? <span className="demo__desc">All filters cleared.</span> : null}
            </div>
          </div>
        </Demo>
      </Group>

      <Group
        id="cards"
        title="Cards"
        lead="A small composition API with three surfaces, interactive and selected states, and asChild for rendering links or articles."
      >
        <Demo
          title="Surfaces and composition"
          description="CardHeader, CardTitle, CardDescription, CardContent and CardFooter are ordinary elements with shared spacing."
          code={cardsCode}
        >
          <div className="demo-grid">
            <Card>
              <CardHeader>
                <CardTitle>Starter</CardTitle>
                <CardDescription>For side projects</CardDescription>
              </CardHeader>
              <CardContent>
                <p style={paragraphStyle}>1 domain, daily checks and email alerts.</p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="soft">
                  Choose Starter
                </Button>
              </CardFooter>
            </Card>

            <Card variant="outline" interactive selected>
              <CardHeader>
                <Badge tone="accent" size="sm" style={{ marginBottom: '0.25rem' }}>
                  Most popular
                </Badge>
                <CardTitle>Agency</CardTitle>
                <CardDescription>For teams with client domains</CardDescription>
              </CardHeader>
              <CardContent>
                <p style={paragraphStyle}>25 domains, weekly client reports and white-label PDF.</p>
              </CardContent>
              <CardFooter>
                <Button size="sm">Choose Agency</Button>
                <Button size="sm" variant="ghost">
                  Compare
                </Button>
              </CardFooter>
            </Card>

            <Card variant="sunken" interactive>
              <CardHeader>
                <CardTitle>Self-hosted</CardTitle>
                <CardDescription>Run it on your own infrastructure</CardDescription>
              </CardHeader>
              <CardContent>
                <p style={paragraphStyle}>Bring your own database and object storage.</p>
              </CardContent>
              <CardFooter>
                <Button size="sm" variant="outline" leftIcon={<DownloadIcon />}>
                  Read the guide
                </Button>
              </CardFooter>
            </Card>
          </div>
        </Demo>

        <Demo
          title="Clickable cards with asChild"
          description="With asChild the card renders your element instead of a div and merges its styles, handlers and ref."
          code={asChildCardCode}
        >
          <div className="demo-grid">
            <Card asChild interactive variant="outline">
              <a
                href="https://github.com/ImbaNagibator/kern-datepicker"
                target="_blank"
                rel="noreferrer"
              >
                <CardHeader>
                  <CardTitle>Kern Datepicker</CardTitle>
                  <CardDescription>A flagship date, time and range picker.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p style={paragraphStyle}>
                    Zero date dependencies, presets, time zones and en/ru locales — on GitHub.
                  </p>
                </CardContent>
                <CardFooter>
                  <span className="demo__desc">github.com/ImbaNagibator/kern-datepicker →</span>
                </CardFooter>
              </a>
            </Card>
          </div>
        </Demo>
      </Group>
    </div>
  );
}
