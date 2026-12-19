'use client';

import { useState } from 'react';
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
  Label,
  Spinner,
  Textarea,
  useFieldControl,
  useTheme,
  type BadgeTone,
  type BadgeVariant,
  type Theme,
} from '@kern-ui/ui';
import {
  ArrowRightIcon,
  CheckIcon,
  DownloadIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from './demo-icons';
import { Swatches } from './Swatches';

/* Button */

export function ButtonVariantsDemo() {
  return (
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
  );
}

export function ButtonSizesDemo() {
  return (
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
  );
}

export function ButtonStatesDemo() {
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1600);
  };

  return (
    <div className="demo-stack">
      <div className="demo-row">
        <Button loading={loading} onClick={handleSave}>
          Save changes
        </Button>
        <Button disabled>Disabled</Button>
        <Button asChild variant="outline">
          <a href="#examples">Read the docs</a>
        </Button>
      </div>
      <p className="demo__desc">
        Press <strong>Save changes</strong> — the button shows a spinner, sets{' '}
        <code>aria-busy</code> and ignores repeat clicks until the action settles.
      </p>
    </div>
  );
}

export function ButtonFullWidthDemo() {
  return (
    <div className="demo-narrow">
      <Button fullWidth leftIcon={<DownloadIcon />}>
        Download report
      </Button>
    </div>
  );
}

/* IconButton */

export function IconButtonsDemo() {
  return (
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
      <IconButton label="Confirm" variant="outline" loading>
        <CheckIcon />
      </IconButton>
    </div>
  );
}

/* Spinner */

export function SpinnerSizesDemo() {
  return (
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
  );
}

/* Field & Label */

export function FieldBasicDemo() {
  return (
    <div className="demo-narrow">
      <Field label="Email" description="We only use it for release notes." required>
        <Input type="email" placeholder="you@company.com" autoComplete="email" />
      </Field>
    </div>
  );
}

export function FieldValidationDemo() {
  return (
    <div className="demo-grid">
      <Field label="Email" error="Enter a valid email address.">
        <Input type="email" defaultValue="not-an-email" />
      </Field>
      <Field label="Workspace" description="Contact us to rename it." disabled>
        <Input defaultValue="acme-corp" />
      </Field>
    </div>
  );
}

export function LabelDemo() {
  return (
    <div className="demo-narrow demo-stack">
      <Label htmlFor="label-demo-name">Full name</Label>
      <Input id="label-demo-name" placeholder="Ada Lovelace" />
      <Label htmlFor="label-demo-company" required>
        Company
      </Label>
      <Input id="label-demo-company" placeholder="Acme Inc." required />
    </div>
  );
}

export function FieldCustomControlDemo() {
  const control = useFieldControl();

  return (
    <div className="demo-narrow">
      <Field label="Tags" description="Comma separated values." required>
        <input {...control} className="demo-native-input" placeholder="dns, tls, email" />
      </Field>
    </div>
  );
}

/* Input & Textarea */

export function InputSizesDemo() {
  return (
    <div className="demo-stack">
      <Input aria-label="Small input" size="sm" placeholder="Small" />
      <Input aria-label="Medium input" size="md" placeholder="Medium" />
      <Input aria-label="Large input" size="lg" placeholder="Large" />
    </div>
  );
}

export function InputAffixDemo() {
  const [search, setSearch] = useState('spf record');

  return (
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
      <Input aria-label="Price" prefix="$" suffix="USD" placeholder="0.00" inputMode="decimal" />
    </div>
  );
}

export function InputStatesDemo() {
  return (
    <div className="demo-grid">
      <Input aria-label="Invalid email" type="email" invalid defaultValue="not-an-email" />
      <Input aria-label="Workspace" disabled defaultValue="acme-corp" />
    </div>
  );
}

export function TextareaAutoResizeDemo() {
  const [bio, setBio] = useState('Building a small email authentication tool.');

  return (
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
  );
}

export function TextareaFieldDemo() {
  return (
    <div className="demo-narrow">
      <Field
        label="Message"
        description="Plain text, up to 500 characters."
        error="Message is required."
        required
      >
        <Textarea rows={3} placeholder="How can we help?" />
      </Field>
    </div>
  );
}

/* Card */

export function CardSurfacesDemo() {
  return (
    <div className="demo-grid">
      <Card>
        <CardHeader>
          <CardTitle>Starter</CardTitle>
          <CardDescription>For side projects</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="demo-card-text">1 domain, daily checks and email alerts.</p>
        </CardContent>
        <CardFooter>
          <Button size="sm" variant="soft">
            Choose Starter
          </Button>
        </CardFooter>
      </Card>

      <Card variant="outline" interactive selected>
        <CardHeader>
          <div>
            <Badge tone="accent" size="sm">
              Most popular
            </Badge>
          </div>
          <CardTitle>Agency</CardTitle>
          <CardDescription>For teams with client domains</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="demo-card-text">25 domains, weekly client reports and white-label PDF.</p>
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
          <p className="demo-card-text">Bring your own database and object storage.</p>
        </CardContent>
        <CardFooter>
          <Button size="sm" variant="outline" leftIcon={<DownloadIcon />}>
            Read the guide
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export function CardLinkDemo() {
  return (
    <div className="demo-grid">
      <Card asChild interactive variant="outline">
        <a href="https://github.com/ImbaNagibator/kern-datepicker" target="_blank" rel="noreferrer">
          <CardHeader>
            <CardTitle>Kern Datepicker</CardTitle>
            <CardDescription>A flagship date, time and range picker.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="demo-card-text">
              Zero date dependencies, presets, time zones and en/ru locales — on GitHub.
            </p>
          </CardContent>
          <CardFooter>
            <span className="demo__desc">github.com/ImbaNagibator/kern-datepicker →</span>
          </CardFooter>
        </a>
      </Card>
    </div>
  );
}

/* Badge */

const TONES: BadgeTone[] = ['neutral', 'accent', 'success', 'warning', 'danger', 'info'];
const BADGE_VARIANTS: BadgeVariant[] = ['soft', 'solid', 'outline'];

export function BadgeTonesDemo() {
  return (
    <div className="demo-stack demo-stack--tight">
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
  );
}

export function BadgeDotsDemo() {
  return (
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
  );
}

export function BadgeChipsDemo() {
  const [chips, setChips] = useState(['DNS', 'TLS', 'Email']);

  return (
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
  );
}

/* ThemeProvider */

const THEME_OPTIONS: Theme[] = ['light', 'system', 'dark'];

export function ThemePlaygroundDemo() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <div className="demo-stack">
      <div className="demo-row">
        {THEME_OPTIONS.map((option) => (
          <Button
            key={option}
            size="sm"
            variant={theme === option ? 'solid' : 'outline'}
            aria-pressed={theme === option}
            onClick={() => setTheme(option)}
          >
            {option}
          </Button>
        ))}
      </div>
      <p className="demo__desc">
        theme: <code>{theme}</code> · resolved: <code>{resolvedTheme}</code>
      </p>
      <Swatches tokens={['accent', 'success', 'warning', 'danger', 'surface', 'bg']} />
    </div>
  );
}
