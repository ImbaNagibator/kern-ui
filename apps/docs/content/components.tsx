import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@kern-ui/ui';
import {
  BadgeChipsDemo,
  BadgeDotsDemo,
  BadgeTonesDemo,
  ButtonFullWidthDemo,
  ButtonSizesDemo,
  ButtonStatesDemo,
  ButtonVariantsDemo,
  CardLinkDemo,
  CardSurfacesDemo,
  FieldBasicDemo,
  FieldCustomControlDemo,
  FieldValidationDemo,
  IconButtonsDemo,
  InputAffixDemo,
  InputSizesDemo,
  InputStatesDemo,
  LabelDemo,
  SpinnerSizesDemo,
  TextareaAutoResizeDemo,
  TextareaFieldDemo,
  ThemePlaygroundDemo,
} from '../components/demos';
import type { ComponentContentMap } from './types';

export const COMPONENT_CONTENT: ComponentContentMap = {
  'theme-provider': {
    intro:
      'ThemeProvider applies the Kern UI theme to the document and exposes it through useTheme. It writes data-kern-theme on <html>, which is all the bundled stylesheet needs to switch between light and dark tokens — no duplicated palettes and no media-query juggling in your components.',
    apiComponent: 'ThemeProvider',
    propsNote:
      'ThemeProvider only puts children into context; it does not wrap them in an extra element. Because tokens follow the color-scheme property, any data-kern-theme attribute in your markup works without the provider.',
    demos: [
      {
        title: 'Switch themes at runtime',
        description:
          'theme is the requested value; resolvedTheme is what is in effect once system has been evaluated.',
        code: `import { useTheme } from '@kern-ui/ui';

function ThemeSwitch() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <>
      <button onClick={() => setTheme('light')}>Light</button>
      <button onClick={() => setTheme('system')}>System</button>
      <button onClick={() => setTheme('dark')}>Dark</button>
      <span>{theme} / {resolvedTheme}</span>
    </>
  );
}`,
        preview: <ThemePlaygroundDemo />,
      },
      {
        title: 'Scope a theme to a subtree',
        description:
          'Set data-kern-theme on any element to give that part of the page its own palette — useful for previews and always-dark rails.',
        code: `<div data-kern-theme="dark">
  <Card>
    <CardHeader>
      <CardTitle>Always dark</CardTitle>
      <CardDescription>Even when the page is light.</CardDescription>
    </CardHeader>
    <CardContent>
      <Badge tone="success" dot>Operational</Badge>
      <Button size="sm">Save</Button>
    </CardContent>
  </Card>
</div>`,
        preview: (
          <div className="demo-grid">
            {(['light', 'dark'] as const).map((theme) => (
              <div key={theme} data-kern-theme={theme} className="demo-island">
                <p className="demo-label">Always {theme}</p>
                <div className="demo-row">
                  <Badge tone="accent">New</Badge>
                  <Button size="sm">Save</Button>
                  <Button size="sm" variant="outline">
                    Cancel
                  </Button>
                </div>
                <p className="demo-island__text">
                  Text, surface and border tokens resolve inside this island only.
                </p>
              </div>
            ))}
          </div>
        ),
      },
    ],
    accessibility: (
      <ul>
        <li>
          The theme switch is a regular button — keep it keyboard reachable and reflect the active
          choice with <code>aria-pressed</code>, as the example above does.
        </li>
        <li>
          Colour tokens meet WCAG 2.2 AA contrast in light and dark. Setting{' '}
          <code>color-scheme</code> also lets the browser style native controls, form widgets and
          scrollbars to match.
        </li>
        <li>
          Under <code>prefers-reduced-motion: reduce</code> every component disables or slows its
          animations.
        </li>
      </ul>
    ),
    theming: (
      <>
        <p>
          Override any token on <code>:root</code> for the whole app, or on a container to theme a
          subtree:
        </p>
        <pre className="docs-code__pre docs-inline-code">
          <code>{`:root {
  --kern-accent: #0ea5e9;
  --kern-radius-md: 0.625rem;
}`}</code>
        </pre>
        <ul>
          <li>
            The choice is persisted to <code>localStorage</code> under the key{' '}
            <code>kern-theme</code>; pass <code>storageKey={'{null}'}</code> to keep it in memory
            only.
          </li>
          <li>
            Control the value from your own state with <code>theme</code> and{' '}
            <code>onThemeChange</code>.
          </li>
        </ul>
      </>
    ),
  },

  button: {
    intro:
      'Buttons trigger actions. They come in six variants and three sizes, accept leading and trailing icons, can show a loading state and can render as another element — typically a link — with asChild.',
    apiComponent: 'Button',
    propsNote:
      'Button also accepts every native <button> attribute. It defaults to type="button" so it never submits a surrounding form by accident — pass type="submit" explicitly. With asChild the child element owns its content; disabled and loading states are exposed through aria-disabled and click blocking.',
    demos: [
      {
        title: 'Variants',
        description:
          'Each variant resolves to semantic tokens, so it adapts to custom themes without extra CSS.',
        code: `<Button>Solid</Button>
<Button variant="soft">Soft</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button variant="destructive" leftIcon={<TrashIcon />}>Delete</Button>`,
        preview: <ButtonVariantsDemo />,
      },
      {
        title: 'Sizes and icons',
        description:
          'Icons are decorative and hidden from assistive technology. They scale with the button size.',
        code: `<Button size="sm" leftIcon={<PlusIcon />}>Small</Button>
<Button size="md" rightIcon={<ArrowRightIcon />}>Medium</Button>
<Button size="lg" rightIcon={<CheckIcon />}>Large</Button>`,
        preview: <ButtonSizesDemo />,
      },
      {
        title: 'Loading, disabled and asChild',
        description:
          'Press Save changes: the button shows a spinner, sets aria-busy and blocks repeat clicks until the action settles.',
        code: `const [loading, setLoading] = useState(false);

<Button loading={loading} onClick={save}>Save changes</Button>
<Button disabled>Disabled</Button>
<Button asChild variant="outline">
  <a href="/docs">Read the docs</a>
</Button>`,
        preview: <ButtonStatesDemo />,
      },
      {
        title: 'Full width',
        description: 'Stretch a button to the width of its container for mobile forms and dialogs.',
        code: `<Button fullWidth leftIcon={<DownloadIcon />}>Download report</Button>`,
        preview: <ButtonFullWidthDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          Renders a native <code>&lt;button&gt;</code> whose accessible name comes from its text.
          Icon-only actions have no text — use <a href="/components/icon-button/">IconButton</a>{' '}
          with a required <code>label</code>.
        </li>
        <li>
          While <code>loading</code>, the button is disabled, sets{' '}
          <code>aria-busy=&quot;true&quot;</code> and shows a decorative spinner, so repeat clicks
          are ignored.
        </li>
        <li>
          Icons passed to <code>leftIcon</code> and <code>rightIcon</code> are wrapped in{' '}
          <code>aria-hidden=&quot;true&quot;</code>; give the button meaning through its text.
        </li>
        <li>
          Focus shows a visible ring built from <code>--kern-focus-ring</code>; forced-colours mode
          swaps it for a system outline.
        </li>
      </ul>
    ),
    theming: (
      <>
        <p>
          The root carries <code>data-variant</code> (<code>solid</code>, <code>soft</code>,{' '}
          <code>outline</code>, <code>ghost</code>, <code>link</code>, <code>destructive</code>),{' '}
          <code>data-size</code> (<code>sm</code>, <code>md</code>, <code>lg</code>),{' '}
          <code>data-loading</code> and <code>data-full-width</code> — style any state from your own
          CSS.
        </p>
        <pre className="docs-code__pre docs-inline-code">
          <code>{`<Button className="my-cta">Upgrade</Button>

.my-cta {
  --kern-radius-md: 9999px;
  letter-spacing: 0.01em;
}`}</code>
        </pre>
        <p>
          Colours resolve through <code>--kern-accent</code>, <code>--kern-danger</code> and the{' '}
          <code>--kern-surface*</code> tokens; override a token once and every variant follows.
          Transitions are disabled under <code>prefers-reduced-motion: reduce</code>.
        </p>
      </>
    ),
  },

  'icon-button': {
    intro:
      'IconButton is the square sibling of Button for actions represented by a single icon. It has no visible text, so the label prop is required and becomes the accessible name of the button.',
    apiComponent: 'IconButton',
    propsNote:
      'IconButton accepts all Button props except leftIcon, rightIcon, fullWidth and asChild. The icon is passed as children, treated as decorative and scales with the chosen size.',
    demos: [
      {
        title: 'Variants, sizes and loading',
        description:
          'Every visual state of Button is available. While loading, the icon is replaced by a spinner and the button reports aria-busy.',
        code: `<IconButton label="Add item" size="sm"><PlusIcon /></IconButton>
<IconButton label="Download report" variant="soft"><DownloadIcon /></IconButton>
<IconButton label="Delete draft" variant="ghost"><TrashIcon /></IconButton>
<IconButton label="Open details" variant="outline"><ArrowRightIcon /></IconButton>
<IconButton label="Confirm" variant="outline" loading><CheckIcon /></IconButton>`,
        preview: <IconButtonsDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          <code>label</code> is required and applied as <code>aria-label</code>. Describe the action
          — “Delete draft”, not the icon — “Trash can”.
        </li>
        <li>
          The icon itself is hidden from assistive technology; screen readers announce only the
          label.
        </li>
        <li>
          The hit area grows with <code>size</code>: <code>sm</code> is 32px, <code>md</code> 36px
          and <code>lg</code> 44px. Prefer <code>lg</code> for primary touch actions.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The root carries the same <code>data-variant</code>, <code>data-size</code> and{' '}
          <code>data-loading</code> attributes as Button and shares the <code>.kern-button</code>{' '}
          base styles; <code>.kern-icon-button</code> only zeroes horizontal padding and makes the
          button square.
        </li>
        <li>
          Custom classes passed through <code>className</code> land on the root after the built-in
          ones, so plain CSS overrides work without specificity tricks.
        </li>
      </ul>
    ),
  },

  spinner: {
    intro:
      'Spinner is an SVG arc that tells people something is happening. It comes in four sizes and is announced as a status by default, so it works on its own while a region loads.',
    apiComponent: 'Spinner',
    propsNote:
      'Spinner renders a <span> and accepts standard HTML attributes. label defaults to "Loading"; pass label={null} when the spinner is purely decorative.',
    demos: [
      {
        title: 'Sizes and labels',
        description:
          'The first row is announced as a status. The second row is decorative: it sits next to text that already says what is happening.',
        code: `<Spinner size="xs" />
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />

{/* Decorative: next to text that already explains what is happening */}
<Spinner size="sm" label={null} />
<span>Saving draft…</span>`,
        preview: <SpinnerSizesDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          By default the root has <code>role=&quot;status&quot;</code> and contains a visually
          hidden label, so screen readers announce it when it appears.
        </li>
        <li>
          Pass <code>label={'{null}'}</code> when the spinner is decorative — inside a loading
          button or next to text that already explains the wait. The root then gets{' '}
          <code>aria-hidden=&quot;true&quot;</code> and no role.
        </li>
        <li>
          Under <code>prefers-reduced-motion: reduce</code> the rotation slows to 2.4s per turn
          instead of stopping, keeping the cue visible.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          <code>data-size</code> (<code>xs</code>, <code>sm</code>, <code>md</code>, <code>lg</code>
          ) sets the diameter through a local CSS variable.
        </li>
        <li>
          The arc uses <code>currentColor</code>, so the spinner inherits <code>color</code> from
          its parent — including the text colour of a button or badge.
        </li>
      </ul>
    ),
  },

  badge: {
    intro:
      'Badge is a compact label for statuses, categories and counts. It supports six semantic tones, three fill styles, two sizes, an optional status dot and a removable chip mode for filter values.',
    apiComponent: 'Badge',
    propsNote:
      'Badge renders a <span> and accepts standard HTML attributes. Setting onRemove turns it into a chip with a nested button; the button is type="button" so chips are safe inside forms.',
    demos: [
      {
        title: 'Tones and variants',
        description:
          'Each row is one tone — neutral, accent, success, warning, danger and info — in soft, solid and outline.',
        code: `<Badge>Draft</Badge>
<Badge tone="accent" variant="solid">New</Badge>
<Badge tone="success" variant="soft" dot>Operational</Badge>
<Badge tone="warning" variant="outline">Degraded</Badge>
<Badge tone="danger" variant="solid">Outage</Badge>`,
        preview: <BadgeTonesDemo />,
      },
      {
        title: 'Status dots and sizes',
        description: 'A dot inherits the tone colour; size="sm" tightens height, padding and text.',
        code: `<Badge tone="success" dot>Operational</Badge>
<Badge tone="warning" dot>Degraded</Badge>
<Badge tone="danger" dot>Outage</Badge>
<Badge tone="neutral" variant="outline" size="sm">Draft</Badge>`,
        preview: <BadgeDotsDemo />,
      },
      {
        title: 'Removable chips',
        description:
          'Press a chip to remove it. Each remove button carries its own accessible label from removeLabel.',
        code: `const [chips, setChips] = useState(['DNS', 'TLS', 'Email']);

{chips.map((chip) => (
  <Badge
    key={chip}
    tone="accent"
    onRemove={() => setChips((list) => list.filter((item) => item !== chip))}
    removeLabel={'Remove ' + chip}
  >
    {chip}
  </Badge>
))}`,
        preview: <BadgeChipsDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          Text in every tone and variant meets WCAG 2.2 AA contrast in both themes. Colour never
          carries meaning alone — keep a word in the badge.
        </li>
        <li>
          The status dot is decorative (<code>aria-hidden</code>); the label communicates the state.
        </li>
        <li>
          When <code>onRemove</code> is set, the remove button reads its name from{' '}
          <code>removeLabel</code> (default <code>Remove</code>). Pass something specific such as{' '}
          <code>Remove filter: DNS</code> when several chips are shown.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          <code>data-tone</code>, <code>data-variant</code> and <code>data-size</code> drive all
          styling. Values come from the status token families (<code>--kern-success</code>,{' '}
          <code>--kern-success-soft</code>, <code>--kern-success-fg</code>, and so on).
        </li>
        <li>
          Override a token trio to restyle a tone everywhere — badges, alerts and buttons pick it up
          together.
        </li>
      </ul>
    ),
  },

  field: {
    intro:
      'Field connects a label, helper text, validation message and required or disabled state to whatever control you put inside it. Input, Textarea and any custom control calling useFieldControl pick the wiring up automatically, so ids, aria-describedby, aria-invalid and required cannot drift apart.',
    apiComponent: 'Field',
    propsNote:
      'Field renders a .kern-field wrapper <div> and accepts its native attributes. The id prop seeds the generated control id and className is merged onto the wrapper.',
    demos: [
      {
        title: 'Label, description and required',
        description:
          'The label is associated with the input automatically, and the description becomes its accessible description.',
        code: `<Field label="Email" description="We only use it for release notes." required>
  <Input type="email" placeholder="you@company.com" autoComplete="email" />
</Field>`,
        preview: <FieldBasicDemo />,
      },
      {
        title: 'Validation and disabled state',
        description:
          'An error replaces the description, marks the control invalid and renders with role="alert".',
        code: `<Field label="Email" error="Enter a valid email address.">
  <Input type="email" defaultValue="not-an-email" />
</Field>

<Field label="Workspace" description="Contact us to rename it." disabled>
  <Input defaultValue="acme-corp" />
</Field>`,
        preview: <FieldValidationDemo />,
      },
      {
        title: 'Custom controls with useFieldControl',
        description:
          'Spread the hook result onto any focusable element to join the same label, description, error and required wiring.',
        code: `import { Field, useFieldControl } from '@kern-ui/ui';

function TagInput() {
  const { id, 'aria-describedby': describedBy, 'aria-invalid': invalid } = useFieldControl();

  return (
    <input
      id={id}
      aria-describedby={describedBy}
      aria-invalid={invalid}
      className="my-tag-input"
    />
  );
}

<Field label="Tags" description="Comma separated values." required>
  <TagInput />
</Field>`,
        preview: <FieldCustomControlDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The label is a native <code>&lt;label htmlFor&gt;</code> pointing at the generated control
          id, so clicking the label focuses the control.
        </li>
        <li>
          When <code>error</code> is set, the control receives{' '}
          <code>aria-invalid=&quot;true&quot;</code>, the message renders with{' '}
          <code>role=&quot;alert&quot;</code> and the description is replaced by the error in{' '}
          <code>aria-describedby</code>.
        </li>
        <li>
          Without an error the description id is referenced instead. Caller-provided{' '}
          <code>aria-describedby</code> values on the control are merged, never replaced.
        </li>
        <li>
          The required asterisk is <code>aria-hidden</code>; required state reaches assistive
          technology through the native <code>required</code> attribute on the control.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The wrapper carries <code>data-invalid</code> and <code>data-disabled</code>, so you can
          style the whole field — label, description and error — at once.
        </li>
        <li>
          Descriptions use <code>--kern-text-muted</code>, errors and the required asterisk use{' '}
          <code>--kern-danger</code>. Override those tokens to restyle every form in the app.
        </li>
      </ul>
    ),
  },

  label: {
    intro:
      'Label is the standalone form label used with controls outside of Field. Inside a Field you rarely need it directly — Field renders it for you and adds the required indicator.',
    apiComponent: 'Label',
    propsNote:
      'Label renders a native <label> and accepts its attributes, including htmlFor. It adds one prop of its own: required.',
    demos: [
      {
        title: 'Associated with an input',
        description:
          'Pass the input id to htmlFor so clicking the label focuses the field. The second label shows the required indicator.',
        code: `<Label htmlFor="full-name">Full name</Label>
<Input id="full-name" placeholder="Ada Lovelace" />

<Label htmlFor="company" required>Company</Label>
<Input id="company" placeholder="Acme Inc." required />`,
        preview: <LabelDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          <code>required</code> renders a decorative asterisk (<code>aria-hidden</code>) in{' '}
          <code>--kern-danger</code>. The actual required state belongs on the control through its
          native <code>required</code> attribute.
        </li>
        <li>
          The asterisk is excluded from the accessible name, so the label reads as “Company”, not
          “Company star”.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          <code>.kern-label</code> inherits font and colour tokens; the indicator uses{' '}
          <code>--kern-danger</code>.
        </li>
        <li>A disabled Field mutes the label inside it automatically.</li>
      </ul>
    ),
  },

  input: {
    intro:
      'Input is a single-line text control. It has three sizes, prefix and suffix slots for icons or units, an invalid state and a clear button that works in controlled and uncontrolled modes. Inside a Field it receives its label, description and error wiring from context.',
    apiComponent: 'Input',
    propsNote:
      'Input accepts native <input> attributes except size and prefix, which are replaced by the props below. className lands on the visual wrapper, not the inner input. Explicit props such as invalid, disabled or required override what a surrounding Field provides.',
    demos: [
      {
        title: 'Inside a Field',
        description: 'Label, description and required state come from the surrounding Field.',
        code: `<Field label="Email" description="We only use it for release notes." required>
  <Input type="email" placeholder="you@company.com" autoComplete="email" />
</Field>`,
        preview: <FieldBasicDemo />,
      },
      {
        title: 'Sizes',
        description: 'Three heights for dense toolbars, standard forms and touch-first layouts.',
        code: `<Input aria-label="Small input" size="sm" placeholder="Small" />
<Input aria-label="Medium input" size="md" placeholder="Medium" />
<Input aria-label="Large input" size="lg" placeholder="Large" />`,
        preview: <InputSizesDemo />,
      },
      {
        title: 'Prefix, suffix and a clear button',
        description:
          'The clear button appears while there is a value and returns focus to the input after clearing.',
        code: `const [search, setSearch] = useState('spf record');

<Input
  aria-label="Search the docs"
  prefix={<SearchIcon />}
  placeholder="Search the docs"
  clearable
  value={search}
  onChange={(event) => setSearch(event.target.value)}
  onClear={() => setSearch('')}
/>

<Input aria-label="Price" prefix="$" suffix="USD" placeholder="0.00" inputMode="decimal" />`,
        preview: <InputAffixDemo />,
      },
      {
        title: 'Invalid and disabled',
        description:
          'Use invalid for validation failures; pair it with an error message (Field does this for you) so colour is not the only signal.',
        code: `<Input aria-label="Invalid email" type="email" invalid defaultValue="not-an-email" />
<Input aria-label="Workspace" disabled defaultValue="acme-corp" />`,
        preview: <InputStatesDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The label comes from a surrounding Field or Label. When the input stands alone, give it an{' '}
          <code>aria-label</code>.
        </li>
        <li>
          <code>invalid</code> sets <code>aria-invalid=&quot;true&quot;</code> on the input and a
          danger border on the wrapper; pair it with an error message so colour is not the only
          signal.
        </li>
        <li>
          The clear button is a real <code>&lt;button type=&quot;button&quot;&gt;</code> named by{' '}
          <code>clearLabel</code> (default <code>Clear</code>). After clearing, focus returns to the
          input.
        </li>
        <li>
          Prefix and suffix slots are decorative and pointer-transparent; clicking the padding area
          focuses the input.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The wrapper carries <code>data-size</code>, <code>data-invalid</code> and{' '}
          <code>data-disabled</code>. Focus is shown with <code>:focus-within</code> using{' '}
          <code>--kern-focus-ring</code>.
        </li>
        <li>
          Override <code>--kern-danger</code>, <code>--kern-surface-sunken</code> or{' '}
          <code>--kern-border-strong</code> to reshape the states; the invalid focus ring mixes the
          danger colour automatically.
        </li>
      </ul>
    ),
  },

  textarea: {
    intro:
      'Textarea is the multi-line sibling of Input. It shares the Field integration and adds an optional auto-resize mode and a character counter — handy for bios, notes and message boxes.',
    apiComponent: 'Textarea',
    propsNote:
      'Textarea accepts native <textarea> attributes except size. className lands on the wrapper; rows defaults to 3.',
    demos: [
      {
        title: 'Auto-resize and character counter',
        description:
          'Type or paste text: the textarea grows with its content and the counter tracks the length against maxLength.',
        code: `const [bio, setBio] = useState('Building a small email authentication tool.');

<Textarea
  aria-label="What are you building?"
  autoResize
  rows={2}
  maxLength={280}
  showCount
  placeholder="Tell us what you are building…"
  value={bio}
  onChange={(event) => setBio(event.target.value)}
/>`,
        preview: <TextareaAutoResizeDemo />,
      },
      {
        title: 'Inside a Field with validation',
        description:
          'As with Input, the error replaces the description, marks the control invalid and renders as an alert.',
        code: `<Field
  label="Message"
  description="Plain text, up to 500 characters."
  error="Message is required."
  required
>
  <Textarea rows={3} placeholder="How can we help?" />
</Field>`,
        preview: <TextareaFieldDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The counter is <code>aria-hidden</code>: <code>maxLength</code> already exposes the limit,
          and a live counter on every keystroke would be noisy. Mention the limit in the description
          when it matters.
        </li>
        <li>
          Auto-resize only changes the visual height; the element remains a regular{' '}
          <code>&lt;textarea&gt;</code> for forms, scripts and assistive technology.
        </li>
        <li>Error and description wiring comes from Field, exactly as with Input.</li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          <code>data-size</code>, <code>data-invalid</code>, <code>data-disabled</code> and{' '}
          <code>data-auto-resize</code> are set on the wrapper.
        </li>
        <li>
          The counter uses <code>--kern-text-muted</code> with tabular numerals so it does not jump
          while typing.
        </li>
      </ul>
    ),
  },

  card: {
    intro:
      'Card groups related content on a raised surface. Compose it from CardHeader, CardTitle, CardDescription, CardContent and CardFooter — or use it as a single container. Three surfaces, interactive and selected states and asChild cover settings tiles, pricing tables and link cards.',
    apiComponent: 'Card',
    propsNote:
      'Card renders a <div> by default and accepts standard HTML attributes. CardHeader, CardDescription, CardContent and CardFooter are plain div/p elements without extra props; CardTitle renders an <h3> and also accepts asChild to pick another heading level. With asChild, the child element owns its content and receives the card’s classes, handlers and ref.',
    demos: [
      {
        title: 'Surfaces and composition',
        description:
          'CardHeader, CardTitle, CardDescription, CardContent and CardFooter are ordinary elements with shared spacing. The middle card is interactive and selected.',
        code: `<Card interactive selected>
  <CardHeader>
    <CardTitle>Agency</CardTitle>
    <CardDescription>For teams with client domains</CardDescription>
  </CardHeader>
  <CardContent>25 domains, weekly client reports and white-label PDF.</CardContent>
  <CardFooter>
    <Button size="sm">Choose Agency</Button>
    <Button size="sm" variant="ghost">Compare</Button>
  </CardFooter>
</Card>`,
        preview: <CardSurfacesDemo />,
      },
      {
        title: 'Clickable cards with asChild',
        description:
          'With asChild the card renders your element instead of a div and merges its styles, handlers and ref — here a real link to the sister repository.',
        code: `<Card asChild interactive variant="outline">
  <a href="https://github.com/ImbaNagibator/kern-datepicker">
    <CardHeader>
      <CardTitle>Kern Datepicker</CardTitle>
      <CardDescription>A flagship date, time and range picker.</CardDescription>
    </CardHeader>
    <CardContent>
      Zero date dependencies, presets, time zones and en/ru locales — on GitHub.
    </CardContent>
    <CardFooter>github.com/ImbaNagibator/kern-datepicker →</CardFooter>
  </a>
</Card>`,
        preview: <CardLinkDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          Use <code>asChild</code> to render a real <code>&lt;a&gt;</code> or{' '}
          <code>&lt;button&gt;</code> for clickable cards — a click handler on a plain{' '}
          <code>&lt;div&gt;</code> is not keyboard accessible. <code>interactive</code> adds the
          hover and focus-visible styles for that element.
        </li>
        <li>
          <code>CardTitle</code> renders <code>&lt;h3&gt;</code> by default. Keep heading levels in
          order by choosing <code>asChild</code> with an <code>&lt;h2&gt;</code> or{' '}
          <code>&lt;h4&gt;</code> that fits the surrounding outline.
        </li>
        <li>
          The selected state is visual only (<code>data-selected</code>, accent border). If
          selection matters to assistive technology, expose it with <code>aria-pressed</code> or{' '}
          <code>aria-current</code> on the interactive element.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          <code>data-variant</code> (<code>elevated</code>, <code>outline</code>,{' '}
          <code>sunken</code>
          ), <code>data-interactive</code>, <code>data-selected</code> and <code>data-flush</code>{' '}
          are set on the root, so any state can be restyled from your own stylesheet.
        </li>
        <li>
          Surfaces use <code>--kern-surface-raised</code>, <code>--kern-border</code> and the{' '}
          <code>--kern-shadow-*</code> tokens; selection uses <code>--kern-accent</code>.
        </li>
        <li>
          The hover lift is disabled under <code>prefers-reduced-motion: reduce</code>, and
          forced-colours mode draws a system border and focus outline.
        </li>
      </ul>
    ),
  },
};
