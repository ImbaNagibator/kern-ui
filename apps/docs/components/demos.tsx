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
  Checkbox,
  CheckboxGroup,
  Field,
  FieldGroup,
  IconButton,
  Input,
  Label,
  NumberInput,
  PasswordInput,
  Radio,
  RadioGroup,
  SearchInput,
  Spinner,
  Switch,
  Textarea,
  ToggleGroup,
  ToggleGroupItem,
  Combobox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  ToastProvider,
  ToastTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Separator,
  Skeleton,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useToast,
  useFieldControl,
  useFieldGroupControl,
  useTheme,
  type BadgeTone,
  type BadgeVariant,
  type Theme,
} from '@kernui/ui';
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

/* FieldGroup */

function GroupInput({ label, placeholder }: { label: string; placeholder?: string }) {
  const group = useFieldGroupControl();
  return (
    <input {...group} aria-label={label} className="demo-native-input" placeholder={placeholder} />
  );
}

export function FieldGroupCustomDemo() {
  return (
    <FieldGroup
      label="Billing window"
      description="Invoices are generated inside this window."
      required
    >
      <div className="demo-grid">
        <GroupInput label="From" placeholder="1st of the month" />
        <GroupInput label="To" placeholder="Last day of the month" />
      </div>
    </FieldGroup>
  );
}

export function FieldGroupSwitchesDemo() {
  return (
    <FieldGroup label="Privacy" description="Applies to your public profile.">
      <div className="demo-stack demo-stack--tight">
        <Switch label="Public profile" description="Anyone can see your domains." />
        <Switch label="Show email" description="Displayed next to your name." />
        <Switch label="Search indexing" disabled />
      </div>
    </FieldGroup>
  );
}

export function FieldGroupValidationDemo() {
  return (
    <FieldGroup
      label="Alert channels"
      description="Where urgent alerts are sent."
      error="Choose at least one channel."
      required
    >
      <div className="demo-row">
        <Checkbox label="Email" />
        <Checkbox label="SMS" />
        <Checkbox label="Webhook" disabled />
      </div>
    </FieldGroup>
  );
}

/* Checkbox */

export function CheckboxBasicDemo() {
  return (
    <div className="demo-stack demo-stack--tight">
      <Checkbox label="Email updates" description="Weekly digest, no spam." defaultChecked />
      <Checkbox label="Product news" />
      <Checkbox label="Security alerts" description="Only for new sign-ins." required />
    </div>
  );
}

export function CheckboxSizesDemo() {
  return (
    <div className="demo-stack demo-stack--tight">
      <Checkbox size="sm" label="Small" defaultChecked />
      <Checkbox size="md" label="Medium" defaultChecked />
      <Checkbox size="lg" label="Large" defaultChecked />
    </div>
  );
}

const CHECKBOX_CHANNELS = [
  { value: 'email', label: 'Email' },
  { value: 'sms', label: 'SMS' },
  { value: 'push', label: 'Push' },
];

export function CheckboxSelectAllDemo() {
  const [selected, setSelected] = useState<string[]>(['email']);
  const all = CHECKBOX_CHANNELS.length;

  return (
    <FieldGroup label="Notifications" description="Pick the channels you read.">
      <div className="demo-check-stack">
        <Checkbox
          label="Select all"
          checked={selected.length === all}
          indeterminate={selected.length > 0 && selected.length < all}
          onCheckedChange={(next) =>
            setSelected(next ? CHECKBOX_CHANNELS.map((channel) => channel.value) : [])
          }
        />
        <div className="demo-check-stack demo-check-stack--nested">
          {CHECKBOX_CHANNELS.map((channel) => (
            <Checkbox
              key={channel.value}
              label={channel.label}
              checked={selected.includes(channel.value)}
              onCheckedChange={(next) =>
                setSelected((previous) =>
                  next
                    ? [...previous, channel.value]
                    : previous.filter((value) => value !== channel.value),
                )
              }
            />
          ))}
        </div>
      </div>
    </FieldGroup>
  );
}

export function CheckboxStatesDemo() {
  return (
    <div className="demo-stack">
      <Field
        label="Accept terms"
        description="You can withdraw your consent at any time."
        error="You must accept the terms to continue."
        required
      >
        <Checkbox />
      </Field>
      <div className="demo-row">
        <Checkbox label="Disabled, checked" defaultChecked disabled />
        <Checkbox label="Disabled" disabled />
        <Checkbox label="Invalid" invalid defaultChecked />
      </div>
    </div>
  );
}

/* CheckboxGroup */

const GROUP_CHANNELS = [
  { value: 'email', label: 'Email', description: 'Release notes and receipts.' },
  { value: 'sms', label: 'SMS', description: 'Only for security alerts.' },
  { value: 'push', label: 'Push' },
];

export function CheckboxGroupBasicDemo() {
  const [selected, setSelected] = useState(['email']);

  return (
    <div className="demo-stack">
      <CheckboxGroup
        label="Notifications"
        description="Pick the channels you read."
        value={selected}
        onValueChange={setSelected}
      >
        {GROUP_CHANNELS.map((channel) => (
          <Checkbox
            key={channel.value}
            value={channel.value}
            label={channel.label}
            description={channel.description}
          />
        ))}
      </CheckboxGroup>
      <p className="demo__desc">
        value: <code>{JSON.stringify(selected)}</code>
      </p>
    </div>
  );
}

export function CheckboxGroupHorizontalDemo() {
  return (
    <CheckboxGroup
      label="Deploy targets"
      orientation="horizontal"
      defaultValue={['preview', 'production']}
    >
      <Checkbox value="preview" label="Preview" />
      <Checkbox value="staging" label="Staging" disabled />
      <Checkbox value="production" label="Production" />
    </CheckboxGroup>
  );
}

export function CheckboxGroupErrorDemo() {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <CheckboxGroup
      label="Alert channels"
      description="We need at least one place to reach you."
      error={selected.length === 0 ? 'Choose at least one channel.' : undefined}
      required
      value={selected}
      onValueChange={setSelected}
    >
      <Checkbox value="email" label="Email" />
      <Checkbox value="sms" label="SMS" />
      <Checkbox value="webhook" label="Webhook" description="POST to your own endpoint." />
    </CheckboxGroup>
  );
}

/* RadioGroup */

export function RadioGroupBasicDemo() {
  const [plan, setPlan] = useState('pro');

  return (
    <div className="demo-stack">
      <RadioGroup
        label="Plan"
        description="Change or cancel any time."
        value={plan}
        onValueChange={setPlan}
      >
        <Radio value="free" label="Free" description="One domain, weekly checks." />
        <Radio value="pro" label="Pro" description="Ten domains and client reports." />
        <Radio value="team" label="Team" description="Unlimited domains and SSO." />
      </RadioGroup>
      <p className="demo__desc">
        selected: <code>{plan}</code>
      </p>
    </div>
  );
}

export function RadioGroupHorizontalDemo() {
  return (
    <RadioGroup label="Report format" orientation="horizontal" defaultValue="pdf">
      <Radio value="csv" label="CSV" />
      <Radio value="pdf" label="PDF" />
      <Radio value="json" label="JSON" disabled />
    </RadioGroup>
  );
}

export function RadioGroupStatesDemo() {
  return (
    <div className="demo-stack">
      <RadioGroup
        label="Workspace region"
        description="Data stays in the region you choose."
        error="Pick a region to create the workspace."
        required
      >
        <Radio value="us" label="United States" />
        <Radio value="eu" label="European Union" />
        <Radio value="ap" label="Asia Pacific" disabled />
      </RadioGroup>
      <RadioGroup label="Legacy mode" defaultValue="off" disabled>
        <Radio value="off" label="Off" />
        <Radio value="on" label="On" />
      </RadioGroup>
    </div>
  );
}

/* Switch */

export function SwitchBasicDemo() {
  const [digest, setDigest] = useState(true);
  const [mentions, setMentions] = useState(false);

  return (
    <div className="demo-stack">
      <Switch
        label="Weekly digest"
        description="A summary of activity every Friday."
        checked={digest}
        onCheckedChange={setDigest}
      />
      <Switch
        label="Mention notifications"
        description="Email me when someone mentions my team."
        checked={mentions}
        onCheckedChange={setMentions}
      />
      <p className="demo__desc">
        digest: <code>{String(digest)}</code> · mentions: <code>{String(mentions)}</code>
      </p>
    </div>
  );
}

export function SwitchSizesDemo() {
  return (
    <div className="demo-stack demo-stack--tight">
      <Switch size="sm" label="Small" defaultChecked />
      <Switch size="md" label="Medium" defaultChecked />
      <Switch size="lg" label="Large" defaultChecked />
      <Switch label="Label before the track" labelPosition="start" defaultChecked />
    </div>
  );
}

export function SwitchLoadingDemo() {
  const [saving, setSaving] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const handleChange = (next: boolean) => {
    setEnabled(next);
    setSaving(true);
    window.setTimeout(() => setSaving(false), 1400);
  };

  return (
    <div className="demo-stack">
      <Switch
        label="Two-factor authentication"
        description="Require a one-time code at sign-in."
        checked={enabled}
        loading={saving}
        onCheckedChange={handleChange}
      />
      <p className="demo__desc">{saving ? 'Saving…' : 'Preference saved.'}</p>
    </div>
  );
}

export function SwitchStatesDemo() {
  return (
    <div className="demo-stack">
      <Field label="Public profile" description="Anyone can see your domains." required>
        <Switch />
      </Field>
      <Field
        label="API access"
        description="Could not update the setting."
        error="Save failed. Try again."
      >
        <Switch defaultChecked />
      </Field>
      <div className="demo-row">
        <Switch label="Disabled" disabled />
        <Switch label="Disabled, on" defaultChecked disabled />
        <Switch label="Invalid" invalid defaultChecked />
      </div>
    </div>
  );
}

/* ToggleGroup */

function ListIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M5.5 4h8M5.5 8h8M5.5 12h8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="2.5" cy="4" r="1" fill="currentColor" />
      <circle cx="2.5" cy="8" r="1" fill="currentColor" />
      <circle cx="2.5" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect
        x="2.5"
        y="2.5"
        width="4.5"
        height="4.5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="9" y="9" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function TableIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="2" y="2.5" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 6h12M6.5 6v7.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function ToggleGroupBasicDemo() {
  const [view, setView] = useState<string | null>('list');

  return (
    <div className="demo-stack">
      <ToggleGroup
        label="View"
        description="Choose how results are shown."
        value={view}
        onValueChange={setView}
      >
        <ToggleGroupItem value="list" icon={<ListIcon />}>
          List
        </ToggleGroupItem>
        <ToggleGroupItem value="grid" icon={<GridIcon />}>
          Grid
        </ToggleGroupItem>
        <ToggleGroupItem value="table" icon={<TableIcon />}>
          Table
        </ToggleGroupItem>
      </ToggleGroup>
      <p className="demo__desc">
        selected: <code>{view ?? 'none'}</code>
      </p>
    </div>
  );
}

export function ToggleGroupSegmentedDemo() {
  const [align, setAlign] = useState<string | null>('left');

  return (
    <div className="demo-stack">
      <ToggleGroup
        label="Text alignment"
        variant="segmented"
        size="sm"
        value={align}
        onValueChange={setAlign}
      >
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
        <ToggleGroupItem value="justify" disabled>
          Justify
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        label="Density"
        variant="segmented"
        size="lg"
        defaultValue="comfortable"
        orientation="vertical"
      >
        <ToggleGroupItem value="compact">Compact</ToggleGroupItem>
        <ToggleGroupItem value="comfortable">Comfortable</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}

export function ToggleGroupMultipleDemo() {
  const [styles, setStyles] = useState<string[]>(['bold']);

  return (
    <div className="demo-stack">
      <ToggleGroup
        type="multiple"
        label="Formatting"
        description="Apply text styles to the selection."
        value={styles}
        onValueChange={setStyles}
      >
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroup>
      <p className="demo__desc">
        value: <code>{JSON.stringify(styles)}</code>
      </p>
    </div>
  );
}

export function ToggleGroupStatesDemo() {
  return (
    <div className="demo-stack">
      <ToggleGroup
        label="Visibility"
        description="Who can see this workspace."
        error="Choose who can open this workspace."
        required
      >
        <ToggleGroupItem value="private">Private</ToggleGroupItem>
        <ToggleGroupItem value="team">Team</ToggleGroupItem>
        <ToggleGroupItem value="public" disabled>
          Public
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup label="Legacy mode" variant="segmented" defaultValue="off" disabled>
        <ToggleGroupItem value="off">Off</ToggleGroupItem>
        <ToggleGroupItem value="on">On</ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}

/* NumberInput */

export function NumberInputBasicDemo() {
  const [seats, setSeats] = useState<number | null>(2);

  return (
    <div className="demo-stack demo-narrow">
      <Field label="Seats" description="Up to 10 per workspace.">
        <NumberInput value={seats} min={1} max={10} onValueChange={setSeats} />
      </Field>
      <p className="demo__desc">
        value: <code>{String(seats)}</code>
      </p>
    </div>
  );
}

export function NumberInputAffixDemo() {
  return (
    <div className="demo-grid">
      <Field label="Monthly price" description="Step 0.01, two decimals.">
        <NumberInput
          min={0}
          step={0.01}
          precision={2}
          defaultValue={199.5}
          prefix="$"
          suffix="USD"
          locale="en-US"
          formatOptions={{ minimumFractionDigits: 2 }}
        />
      </Field>
      <Field label="Discount" description="Read-only percentage.">
        <NumberInput defaultValue={15} suffix="%" readOnly />
      </Field>
      <Field label="Quantity" description="Compact, stepper hidden.">
        <NumberInput size="sm" defaultValue={5} hideStepper />
      </Field>
    </div>
  );
}

export function NumberInputLocaleDemo() {
  return (
    <Field
      label="Preis"
      description="German locale: dots group thousands and a comma separates decimals. Arrow keys step by 0.1."
    >
      <NumberInput
        locale="de-DE"
        min={0}
        step={0.1}
        precision={1}
        defaultValue={1234.5}
        suffix="€"
      />
    </Field>
  );
}

export function NumberInputStatesDemo() {
  return (
    <div className="demo-stack">
      <Field
        label="Retries"
        description="How many attempts before failing."
        error="Retries must be between 0 and 5."
      >
        <NumberInput defaultValue={8} min={0} max={5} />
      </Field>
      <div className="demo-grid">
        <Field label="Disabled" description="Billing is paused." disabled>
          <NumberInput defaultValue={4} />
        </Field>
        <Field label="Read-only" description="Steppers and keyboard stepping off.">
          <NumberInput defaultValue={4} readOnly />
        </Field>
      </div>
    </div>
  );
}

/* PasswordInput */

export function PasswordInputBasicDemo() {
  return (
    <Field
      label="Password"
      description="At least 12 characters. Use the eye button to check what you typed."
      required
    >
      <PasswordInput defaultValue="correct-horse-battery" autoComplete="new-password" />
    </Field>
  );
}

export function PasswordInputControlledDemo() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="demo-stack demo-narrow">
      <Field label="API secret" description="Stored encrypted; reveal only when needed.">
        <PasswordInput
          visible={visible}
          onVisibilityChange={setVisible}
          defaultValue="sk_live_51H8kernui"
          autoComplete="off"
        />
      </Field>
      <div className="demo-row">
        <Button size="sm" variant="outline" onClick={() => setVisible((current) => !current)}>
          {visible ? 'Hide secret' : 'Reveal secret'}
        </Button>
        <span className="demo__desc">
          visible: <code>{String(visible)}</code>
        </span>
      </div>
    </div>
  );
}

export function PasswordInputStatesDemo() {
  return (
    <div className="demo-stack">
      <Field
        label="Current password"
        description="Enter the password you signed up with."
        error="That password does not match."
      >
        <PasswordInput
          defaultValue="old-password"
          showLabel="Show current password"
          hideLabel="Hide current password"
        />
      </Field>
      <Field label="Legacy password" description="Accounts created before 2024." disabled>
        <PasswordInput defaultValue="legacy-secret" />
      </Field>
      <Field
        label="New passphrase"
        description="Clearable, with a Caps Lock hint while Caps Lock is on."
      >
        <PasswordInput clearable autoComplete="new-password" />
      </Field>
    </div>
  );
}

/* SearchInput */

export function SearchInputBasicDemo() {
  const [query, setQuery] = useState('spf');
  const [submitted, setSubmitted] = useState<string | null>(null);

  return (
    <div className="demo-stack demo-narrow">
      <Field
        label="Search docs"
        description="Press Enter to search; Escape or the clear button resets the field."
      >
        <SearchInput
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onClear={() => setQuery('')}
          onSearch={setSubmitted}
          placeholder="Components, tokens, guides…"
        />
      </Field>
      <p className="demo__desc">
        {submitted === null ? (
          'No search yet — press Enter.'
        ) : (
          <>
            last search: <code>{submitted}</code>
          </>
        )}
      </p>
    </div>
  );
}

export function SearchInputLoadingDemo() {
  const [loading, setLoading] = useState(false);
  const [last, setLast] = useState('kern ui');

  const handleSearch = (value: string) => {
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setLast(value);
    }, 1200);
  };

  return (
    <div className="demo-stack demo-narrow">
      <Field label="Search issues" description="A spinner replaces the icon while the search runs.">
        <SearchInput
          loading={loading}
          defaultValue="timezone bug"
          onSearch={handleSearch}
          placeholder="Search issues…"
        />
      </Field>
      <p className="demo__desc">
        {loading ? (
          'Searching…'
        ) : (
          <>
            last search: <code>{last}</code>
          </>
        )}
      </p>
    </div>
  );
}

export function SearchInputStatesDemo() {
  return (
    <div className="demo-stack">
      <Field
        label="Search"
        description="Enter at least two characters."
        error="Type at least two characters."
      >
        <SearchInput defaultValue="a" />
      </Field>
      <Field label="Disabled" disabled>
        <SearchInput defaultValue="kern" />
      </Field>
      <div className="demo-grid">
        <Field label="Small" description="Compact toolbar search.">
          <SearchInput size="sm" placeholder="Filter domains…" />
        </Field>
        <Field label="Large" description="Touch-first layout.">
          <SearchInput size="lg" placeholder="Search everything…" />
        </Field>
      </div>
    </div>
  );
}

/* Overlays and selection */

export function PopoverBasicDemo() {
  return (
    <Popover placement="bottom-start">
      <PopoverTrigger asChild>
        <Button variant="outline">Share workspace</Button>
      </PopoverTrigger>
      <PopoverContent className="demo-popover">
        <div className="demo-stack demo-stack--tight">
          <div>
            <p className="demo__title">Share workspace</p>
            <p className="demo__desc">Anyone with the link can view the dashboard.</p>
          </div>
          <Input aria-label="Share link" defaultValue="kern.dev/w/acme" readOnly />
          <div className="demo-row">
            <Button size="sm" rightIcon={<CheckIcon />}>
              Copy link
            </Button>
            <Button size="sm" variant="ghost">
              Manage access
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function PopoverControlledDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div className="demo-stack">
      <Popover open={open} onOpenChange={setOpen} placement="bottom-start">
        <PopoverTrigger asChild>
          <Button variant="outline">Filters</Button>
        </PopoverTrigger>
        <PopoverContent className="demo-popover">
          <div className="demo-stack demo-stack--tight">
            <p className="demo__title">Filter domains</p>
            <Checkbox
              label="Only verified domains"
              description="Hide domains that still need DNS checks."
              defaultChecked
            />
            <Checkbox
              label="Include archived"
              description="Show domains removed from monitoring."
            />
          </div>
        </PopoverContent>
      </Popover>
      <p className="demo__desc">
        open: <code>{String(open)}</code> — use the Filters button or press Escape.
      </p>
    </div>
  );
}

export function TooltipBasicDemo() {
  return (
    <div className="demo-row">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Save changes</Button>
        </TooltipTrigger>
        <TooltipContent>Save and publish this version (⌘S)</TooltipContent>
      </Tooltip>
      <Tooltip placement="right">
        <TooltipTrigger asChild>
          <IconButton label="Add item" variant="soft">
            <PlusIcon />
          </IconButton>
        </TooltipTrigger>
        <TooltipContent>Add a new item</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost">Delete draft</Button>
        </TooltipTrigger>
        <TooltipContent>This action cannot be undone.</TooltipContent>
      </Tooltip>
    </div>
  );
}

export function TooltipDelayDemo() {
  return (
    <div className="demo-stack demo-narrow">
      <Tooltip delayDuration={600} closeDelay={150}>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover for 600 ms</Button>
        </TooltipTrigger>
        <TooltipContent>
          Shown after a 600 ms hover delay; focus opens it immediately.
        </TooltipContent>
      </Tooltip>
      <p className="demo__desc">
        Hover waits for <code>delayDuration</code>; Tab focus opens the tooltip at once and Escape
        closes it.
      </p>
    </div>
  );
}

export function DropdownMenuBasicDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Actions</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Workspace</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuItem icon={<PlusIcon />} shortcut="⌘E">
            New domain
          </DropdownMenuItem>
          <DropdownMenuItem icon={<DownloadIcon />} shortcut="⌘D">
            Export report
          </DropdownMenuItem>
          <DropdownMenuItem disabled>Archive</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive icon={<TrashIcon />}>
          Delete workspace
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function DropdownMenuSelectionDemo() {
  const [grid, setGrid] = useState(true);
  const [theme, setTheme] = useState('system');
  const [compact, setCompact] = useState(false);

  return (
    <div className="demo-stack">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline">View options</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Appearance</DropdownMenuLabel>
          <DropdownMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>
            Grid layout
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem checked={compact} onCheckedChange={setCompact}>
            Compact rows
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
            <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <p className="demo__desc">
        grid: <code>{String(grid)}</code> · compact: <code>{String(compact)}</code> · theme:{' '}
        <code>{theme}</code>
      </p>
    </div>
  );
}

export function DialogBasicDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Rename workspace</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename workspace</DialogTitle>
          <DialogDescription>Everyone in the workspace will see the new name.</DialogDescription>
        </DialogHeader>
        <Field label="Workspace name" description="Visible in the sidebar and emails.">
          <Input defaultValue="Acme" />
        </Field>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>Save</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function DialogConfirmDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">Delete workspace</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Delete workspace?</DialogTitle>
          <DialogDescription>
            This removes acme.dev, its checks and history. This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Keep workspace</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive">Delete forever</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const SELECT_PLANS: { value: string; label: string; description: string; disabled?: boolean }[] = [
  { value: 'free', label: 'Free', description: 'One domain, weekly checks' },
  { value: 'pro', label: 'Pro', description: 'Ten domains, client reports' },
  { value: 'team', label: 'Team', description: 'Unlimited domains and SSO' },
  { value: 'legacy', label: 'Legacy', description: 'No longer available', disabled: true },
];

export function SelectBasicDemo() {
  const [plan, setPlan] = useState<string | null>('pro');

  return (
    <div className="demo-stack demo-narrow">
      <Field label="Plan" description="Change or cancel any time.">
        <Select options={SELECT_PLANS} value={plan} onValueChange={setPlan} name="plan" />
      </Field>
      <p className="demo__desc">
        selected: <code>{plan ?? 'none'}</code>
      </p>
    </div>
  );
}

export function SelectStatesDemo() {
  return (
    <div className="demo-stack">
      <Field
        label="Workspace region"
        description="Data stays in the region you choose."
        error="Pick a region to create the workspace."
        required
      >
        <Select
          options={[
            { value: 'us', label: 'United States', description: 'Virginia and Oregon' },
            { value: 'eu', label: 'European Union', description: 'Frankfurt' },
            { value: 'ap', label: 'Asia Pacific', description: 'Coming soon', disabled: true },
          ]}
          placeholder="Select a region…"
        />
      </Field>
      <div className="demo-grid">
        <Field label="Legacy plan" description="Accounts created before 2024." disabled>
          <Select
            options={[
              { value: 'starter', label: 'Starter' },
              { value: 'growth', label: 'Growth' },
            ]}
            defaultValue="starter"
          />
        </Field>
        <Field label="Compact size">
          <Select
            size="sm"
            options={[
              { value: 'daily', label: 'Daily' },
              { value: 'weekly', label: 'Weekly' },
            ]}
            defaultValue="weekly"
          />
        </Field>
      </div>
    </div>
  );
}

const COMBO_FRAMEWORKS = [
  { value: 'react', label: 'React', description: 'The library for web and native UIs.' },
  { value: 'vue', label: 'Vue', description: 'Progressive JavaScript framework.' },
  { value: 'svelte', label: 'Svelte', description: 'Compiler-first UI framework.' },
  { value: 'solid', label: 'Solid', description: 'Fine-grained reactivity.', disabled: true },
];

export function ComboboxBasicDemo() {
  const [framework, setFramework] = useState<string | null>('react');

  return (
    <div className="demo-stack demo-narrow">
      <Field label="Framework" description="Type to filter; press Enter to select.">
        <Combobox
          options={COMBO_FRAMEWORKS}
          value={framework}
          onValueChange={setFramework}
          clearable
          placeholder="Select a framework…"
          searchPlaceholder="Search frameworks…"
          name="framework"
        />
      </Field>
      <p className="demo__desc">
        selected: <code>{framework ?? 'none'}</code>
      </p>
    </div>
  );
}

const COMBO_CITIES = [
  { value: 'amsterdam', label: 'Amsterdam' },
  { value: 'berlin', label: 'Berlin' },
  { value: 'bern', label: 'Bern' },
  { value: 'lisbon', label: 'Lisbon' },
  { value: 'prague', label: 'Prague' },
  { value: 'vienna', label: 'Vienna' },
];

export function ComboboxAsyncDemo() {
  const [loading, setLoading] = useState(false);
  const [options, setOptions] = useState(COMBO_CITIES);
  const [city, setCity] = useState<string | null>(null);

  const handleSearch = (query: string) => {
    setLoading(true);
    window.setTimeout(() => {
      const normalized = query.trim().toLowerCase();
      setOptions(
        normalized
          ? COMBO_CITIES.filter((option) => option.label.toLowerCase().includes(normalized))
          : COMBO_CITIES,
      );
      setLoading(false);
    }, 450);
  };

  return (
    <div className="demo-stack demo-narrow">
      <Field label="Office city" description="Simulates a server search with a 450 ms delay.">
        <Combobox
          options={options}
          value={city}
          onValueChange={setCity}
          onSearchChange={handleSearch}
          filter={false}
          loading={loading}
          clearable
          placeholder="Select a city…"
          searchPlaceholder="Type a city name…"
          emptyText="No offices match that search."
        />
      </Field>
      <p className="demo__desc">
        selected: <code>{city ?? 'none'}</code>
      </p>
    </div>
  );
}

export function ComboboxStatesDemo() {
  return (
    <div className="demo-stack">
      <Field
        label="City"
        description="Where should we ship the order?"
        error="Pick a city to continue."
        required
      >
        <Combobox
          options={COMBO_CITIES.slice(0, 3)}
          invalid
          size="sm"
          placeholder="Choose city…"
          searchLabel="Find a city"
          searchPlaceholder="Type a city…"
        />
      </Field>
      <Field label="Disabled" description="Shipping is paused." disabled>
        <Combobox
          options={COMBO_CITIES.slice(0, 2)}
          defaultValue="berlin"
          placeholder="Choose city…"
        />
      </Field>
    </div>
  );
}

function ToastBasicActions() {
  const { toast } = useToast();

  return (
    <div className="demo-row">
      <Button
        onClick={() =>
          toast({
            title: 'Deployment finished',
            description: 'kern-ui is live on staging.',
            tone: 'success',
          })
        }
      >
        Deploy
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: 'Invite sent',
            description: 'ana@acme.com will get an email shortly.',
            tone: 'info',
          })
        }
      >
        Send invite
      </Button>
      <Button
        variant="destructive"
        onClick={() =>
          toast({
            title: 'Deletion failed',
            description: 'The workspace still has active domains.',
            tone: 'danger',
          })
        }
      >
        Delete workspace
      </Button>
    </div>
  );
}

export function ToastBasicDemo() {
  return (
    <ToastProvider>
      <ToastBasicActions />
    </ToastProvider>
  );
}

export function ToastActionDemo() {
  return (
    <ToastProvider position="top-right">
      <div className="demo-row">
        <ToastTrigger
          toast={{
            title: 'Domain removed',
            description: 'acme.dev was detached from monitoring.',
            tone: 'warning',
            action: { label: 'Undo', onClick: () => undefined },
          }}
        >
          Remove domain
        </ToastTrigger>
        <ToastTrigger
          asChild
          toast={{
            title: 'Release 0.2.0 drafted',
            description: 'Review the changelog before publishing.',
            tone: 'neutral',
            duration: 0,
          }}
        >
          <Button variant="outline">Show persistent toast</Button>
        </ToastTrigger>
      </div>
    </ToastProvider>
  );
}

/* Navigation and display */

export function AlertTonesDemo() {
  return (
    <div className="demo-stack">
      <Alert tone="neutral">
        <AlertTitle>Maintenance window</AlertTitle>
        <AlertDescription>Monitoring pauses on Sunday 02:00–03:00 UTC.</AlertDescription>
      </Alert>
      <Alert tone="info">
        <AlertTitle>New region available</AlertTitle>
        <AlertDescription>
          Asia Pacific (Tokyo) can now be selected for new workspaces.
        </AlertDescription>
      </Alert>
      <Alert tone="success" icon={<CheckIcon />}>
        <AlertTitle>Domain verified</AlertTitle>
        <AlertDescription>acme.dev is now being monitored from three regions.</AlertDescription>
      </Alert>
      <Alert tone="warning">
        <AlertTitle>Trial ends in three days</AlertTitle>
        <AlertDescription>Add a payment method to keep checks running.</AlertDescription>
      </Alert>
      <Alert tone="danger">
        <AlertTitle>Workspace suspended</AlertTitle>
        <AlertDescription>Checks are paused until the overdue invoice is paid.</AlertDescription>
      </Alert>
    </div>
  );
}

export function AlertInlineDemo() {
  return (
    <div className="demo-stack">
      <Alert tone="warning">
        <AlertTitle>Domain verification pending</AlertTitle>
        <AlertDescription>
          Add the TXT record we generated to finish verifying acme.dev.
        </AlertDescription>
        <div className="demo-row" style={{ marginTop: '0.625rem' }}>
          <Button size="sm" variant="outline">
            Re-run check
          </Button>
          <Button size="sm" variant="ghost">
            Copy record
          </Button>
        </div>
      </Alert>
      <Alert tone="success" role="status">
        <AlertDescription>Changes saved and published.</AlertDescription>
      </Alert>
    </div>
  );
}

const AVATAR_IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="#4f46e5"/><circle cx="48" cy="36" r="16" fill="#ffffff"/><path d="M16 96c4-20 18-30 32-30s28 10 32 30" fill="#ffffff"/></svg>',
)}`;

const AVATAR_BROKEN = 'data:image/svg+xml,%3Csvg%20broken';

export function AvatarSizesDemo() {
  return (
    <div className="demo-row">
      <Avatar size="sm">
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar size="md">
        <AvatarFallback>KZ</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>MZ</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>+3</AvatarFallback>
      </Avatar>
    </div>
  );
}

export function AvatarImageDemo() {
  return (
    <div className="demo-row">
      <Avatar size="lg">
        <AvatarImage src={AVATAR_IMAGE} alt="Ada Lovelace" />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src={AVATAR_BROKEN} alt="Broken avatar" />
        <AvatarFallback>BA</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>NO</AvatarFallback>
      </Avatar>
    </div>
  );
}

export function SkeletonProfileDemo() {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.875rem',
        maxWidth: '22rem',
        padding: '1rem',
        border: '1px solid var(--kern-border)',
        borderRadius: 'var(--kern-radius-lg)',
        backgroundColor: 'var(--kern-surface)',
      }}
    >
      <Skeleton rounded="full" style={{ width: 48, height: 48, flex: 'none' }} />
      <div className="demo-stack demo-stack--tight" style={{ flex: 1 }}>
        <Skeleton rounded="md" style={{ width: '45%', height: 14 }} />
        <Skeleton rounded="md" style={{ width: '70%', height: 12 }} />
      </div>
    </div>
  );
}

export function SkeletonContentDemo() {
  return (
    <div className="demo-stack demo-stack--tight" style={{ maxWidth: '24rem' }}>
      <Skeleton rounded="md" style={{ width: '100%', height: 12 }} />
      <Skeleton rounded="md" style={{ width: '92%', height: 12 }} />
      <Skeleton rounded="md" style={{ width: '76%', height: 12 }} />
      <div className="demo-row" style={{ marginTop: '0.5rem' }}>
        <Skeleton rounded="lg" style={{ width: '7rem', height: '2.25rem' }} />
        <Skeleton rounded="full" style={{ width: '3.5rem', height: '1.25rem' }} />
      </div>
    </div>
  );
}

export function SeparatorHorizontalDemo() {
  return (
    <div className="demo-stack demo-stack--tight" style={{ maxWidth: '24rem' }}>
      <div className="demo-stack demo-stack--tight">
        <strong>Account settings</strong>
        <span className="demo__desc">Manage your profile, email and password.</span>
      </div>
      <Separator />
      <div className="demo-stack demo-stack--tight">
        <strong>Notifications</strong>
        <span className="demo__desc">Choose which emails and alerts you receive.</span>
      </div>
    </div>
  );
}

export function SeparatorVerticalDemo() {
  return (
    <div className="demo-row" style={{ height: '2.5rem' }}>
      <span>Account</span>
      <Separator orientation="vertical" />
      <span>Billing</span>
      <Separator orientation="vertical" decorative />
      <span>Team</span>
    </div>
  );
}

export function TabsBasicDemo() {
  return (
    <Tabs defaultValue="account">
      <TabsList aria-label="Settings">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <Field label="Workspace name" description="Visible in the sidebar and emails.">
          <Input defaultValue="Acme" />
        </Field>
      </TabsContent>
      <TabsContent value="password">
        <Field label="New password" description="At least 12 characters.">
          <Input type="password" placeholder="Enter a new password" />
        </Field>
      </TabsContent>
      <TabsContent value="billing">Billing is managed by the workspace owner.</TabsContent>
    </Tabs>
  );
}

export function TabsVerticalDemo() {
  return (
    <Tabs defaultValue="general" orientation="vertical" activationMode="manual">
      <TabsList aria-label="Workspace settings">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="general">
        <div className="demo-stack demo-stack--tight">
          <strong>General</strong>
          <span className="demo__desc">Workspace name, region and default time zone.</span>
        </div>
      </TabsContent>
      <TabsContent value="security">
        <div className="demo-stack demo-stack--tight">
          <strong>Security</strong>
          <span className="demo__desc">Single sign-on, session length and API tokens.</span>
        </div>
      </TabsContent>
      <TabsContent value="notifications">
        <div className="demo-stack demo-stack--tight">
          <strong>Notifications</strong>
          <span className="demo__desc">Choose who receives outage alerts and weekly reports.</span>
        </div>
      </TabsContent>
    </Tabs>
  );
}

export function AccordionSingleDemo() {
  return (
    <Accordion defaultValue="what" collapsible>
      <AccordionItem value="what">
        <AccordionTrigger>What is Kern UI?</AccordionTrigger>
        <AccordionContent>
          A React component pack with a CSS-first core — accessible, typed and themed with plain
          custom properties.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="tokens">
        <AccordionTrigger>Can I customize the theme?</AccordionTrigger>
        <AccordionContent>
          Override any --kern-* token on :root or on a subtree, then switch light, dark and system
          modes with the data-kern-theme attribute.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="legacy" disabled>
        <AccordionTrigger>Legacy plans</AccordionTrigger>
        <AccordionContent>Legacy plan settings are no longer available.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export function AccordionMultipleDemo() {
  return (
    <Accordion type="multiple" defaultValue={['domains', 'reports']}>
      <AccordionItem value="domains">
        <AccordionTrigger>Domain checks</AccordionTrigger>
        <AccordionContent>
          DNS, TLS and email records are checked every five minutes from three regions.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="reports">
        <AccordionTrigger>Weekly reports</AccordionTrigger>
        <AccordionContent>
          Client-ready PDF summaries arrive every Monday at 09:00 in your workspace time zone.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="alerts">
        <AccordionTrigger>Alert channels</AccordionTrigger>
        <AccordionContent>
          Route outages to email, SMS or a webhook and escalate when an incident stays open.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
