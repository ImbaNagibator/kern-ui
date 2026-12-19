import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@kernui/ui';
import {
  AccordionMultipleDemo,
  AccordionSingleDemo,
  AlertInlineDemo,
  AlertTonesDemo,
  AvatarImageDemo,
  AvatarSizesDemo,
  BadgeChipsDemo,
  BadgeDotsDemo,
  BadgeTonesDemo,
  ButtonFullWidthDemo,
  ButtonSizesDemo,
  ButtonStatesDemo,
  ButtonVariantsDemo,
  CardLinkDemo,
  CardSurfacesDemo,
  CheckboxBasicDemo,
  CheckboxGroupBasicDemo,
  CheckboxGroupErrorDemo,
  CheckboxGroupHorizontalDemo,
  CheckboxSelectAllDemo,
  CheckboxSizesDemo,
  CheckboxStatesDemo,
  ComboboxAsyncDemo,
  ComboboxBasicDemo,
  ComboboxStatesDemo,
  DialogBasicDemo,
  DialogConfirmDemo,
  DropdownMenuBasicDemo,
  DropdownMenuSelectionDemo,
  FieldBasicDemo,
  FieldCustomControlDemo,
  FieldGroupCustomDemo,
  FieldGroupSwitchesDemo,
  FieldGroupValidationDemo,
  FieldValidationDemo,
  IconButtonsDemo,
  InputAffixDemo,
  InputSizesDemo,
  InputStatesDemo,
  LabelDemo,
  NumberInputAffixDemo,
  NumberInputBasicDemo,
  NumberInputLocaleDemo,
  NumberInputStatesDemo,
  PasswordInputBasicDemo,
  PasswordInputControlledDemo,
  PasswordInputStatesDemo,
  PopoverBasicDemo,
  PopoverControlledDemo,
  RadioGroupBasicDemo,
  RadioGroupHorizontalDemo,
  RadioGroupStatesDemo,
  SearchInputBasicDemo,
  SearchInputLoadingDemo,
  SearchInputStatesDemo,
  SelectBasicDemo,
  SeparatorHorizontalDemo,
  SeparatorVerticalDemo,
  SkeletonContentDemo,
  SkeletonProfileDemo,
  SelectStatesDemo,
  SpinnerSizesDemo,
  SwitchBasicDemo,
  SwitchLoadingDemo,
  SwitchSizesDemo,
  SwitchStatesDemo,
  TabsBasicDemo,
  TabsVerticalDemo,
  TextareaAutoResizeDemo,
  TextareaFieldDemo,
  ThemePlaygroundDemo,
  ToastActionDemo,
  ToastBasicDemo,
  ToggleGroupBasicDemo,
  ToggleGroupMultipleDemo,
  ToggleGroupSegmentedDemo,
  ToggleGroupStatesDemo,
  TooltipBasicDemo,
  TooltipDelayDemo,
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
        code: `import { useTheme } from '@kernui/ui';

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
        code: `import { Field, useFieldControl } from '@kernui/ui';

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

  'field-group': {
    intro:
      'FieldGroup groups related choice controls — checkboxes, radios, switches or your own inputs — under one legend, description and validation message. It renders a native fieldset with a legend, so screen readers announce the group before its options, and passes description, error, required and disabled state to every control inside through context.',
    apiComponent: 'FieldGroup',
    propsNote:
      'FieldGroup renders a <fieldset> and accepts standard fieldset attributes. Checkbox, RadioGroup, Switch and CheckboxGroup read its state automatically; custom controls can spread useFieldGroupControl() onto their own inputs. orientation is exposed as data-orientation for your layout CSS.',
    demos: [
      {
        title: 'Custom controls with useFieldGroupControl',
        description:
          'Spread the hook result onto any focusable element to join the legend, description, error and required wiring.',
        code: `import { FieldGroup, useFieldGroupControl } from '@kernui/ui';

function GroupInput({ label, placeholder }) {
  const group = useFieldGroupControl();
  return <input {...group} aria-label={label} className="demo-native-input" placeholder={placeholder} />;
}

<FieldGroup
  label="Billing window"
  description="Invoices are generated inside this window."
  required
>
  <div className="demo-grid">
    <GroupInput label="From" placeholder="1st of the month" />
    <GroupInput label="To" placeholder="Last day of the month" />
  </div>
</FieldGroup>`,
        preview: <FieldGroupCustomDemo />,
      },
      {
        title: 'Switches share the group description',
        description:
          'Switches inside a FieldGroup pick up its description and disabled state without repeating props.',
        code: `<FieldGroup label="Privacy" description="Applies to your public profile.">
  <div className="demo-stack demo-stack--tight">
    <Switch label="Public profile" description="Anyone can see your domains." />
    <Switch label="Show email" description="Displayed next to your name." />
    <Switch label="Search indexing" disabled />
  </div>
</FieldGroup>`,
        preview: <FieldGroupSwitchesDemo />,
      },
      {
        title: 'Validation and required',
        description:
          'An error turns the group invalid, renders with role="alert" and reaches every control through aria-invalid and aria-describedby.',
        code: `<FieldGroup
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
</FieldGroup>`,
        preview: <FieldGroupValidationDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The group is a native <code>&lt;fieldset&gt;</code> named by its{' '}
          <code>&lt;legend&gt;</code>, so assistive technology announces “Alert channels, group”
          before reading the options. Set <code>hideLabel</code> to keep the legend for screen
          readers only.
        </li>
        <li>
          Description and error ids are shared through context: every control inside references the
          active message with <code>aria-describedby</code>, and when an error is present it
          replaces the description and renders with <code>role=&quot;alert&quot;</code>.
        </li>
        <li>
          <code>required</code> adds a decorative asterisk to the legend and passes the requirement
          down to controls. <code>disabled</code> sets the native <code>fieldset</code> attribute
          and the context flag at once.
        </li>
        <li>
          Custom controls only need to spread <code>useFieldGroupControl()</code> — the same
          contract as <code>useFieldControl()</code> for single-control Field.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The fieldset carries <code>kern-field kern-field-group</code> plus{' '}
          <code>data-invalid</code>, <code>data-disabled</code> and <code>data-orientation</code>;
          the wrapper is reset to zero border, margin and padding.
        </li>
        <li>
          Legend, description and error reuse <code>--kern-text</code>,{' '}
          <code>--kern-text-muted</code> and <code>--kern-danger</code>, so a FieldGroup always
          matches the fields around it.
        </li>
        <li>
          <code>orientation</code> is a layout hint only — the built-in groups (CheckboxGroup,
          RadioGroup) style their own options from it, and custom children can read{' '}
          <code>[data-orientation]</code> in their own CSS.
        </li>
      </ul>
    ),
  },

  checkbox: {
    intro:
      'Checkbox is a native checkbox input behind a token-styled box. It supports uncontrolled and controlled modes, an indeterminate state for “select all” patterns, three sizes, a label with description and validation states. It reads the state of a surrounding Field or FieldGroup, and inside a CheckboxGroup its checked state comes from the group.',
    apiComponent: 'Checkbox',
    propsNote:
      'Checkbox accepts native <input type="checkbox"> attributes except type, size and onChange, which are replaced below. label and description render next to the box and link to the input; description is appended to aria-describedby. Inside a CheckboxGroup, pass value per option. className lands on the root span.',
    demos: [
      {
        title: 'Label and description',
        description:
          'The label is associated with the input through htmlFor, and the description becomes its accessible description rather than part of the name.',
        code: `<Checkbox label="Email updates" description="Weekly digest, no spam." defaultChecked />
<Checkbox label="Product news" />
<Checkbox label="Security alerts" description="Only for new sign-ins." required />`,
        preview: <CheckboxBasicDemo />,
      },
      {
        title: 'Sizes',
        description: 'Three box and text sizes for dense tables, forms and touch layouts.',
        code: `<Checkbox size="sm" label="Small" defaultChecked />
<Checkbox size="md" label="Medium" defaultChecked />
<Checkbox size="lg" label="Large" defaultChecked />`,
        preview: <CheckboxSizesDemo />,
      },
      {
        title: 'Select all with indeterminate',
        description:
          'indeterminate shows a dash and sets aria-checked="mixed" while only some options are checked. Clicking the parent selects or clears everything.',
        code: `const channels = [
  { value: 'email', label: 'Email' },
  { value: 'sms', label: 'SMS' },
  { value: 'push', label: 'Push' },
];
const [selected, setSelected] = useState(['email']);

<Checkbox
  label="Select all"
  checked={selected.length === channels.length}
  indeterminate={selected.length > 0 && selected.length < channels.length}
  onCheckedChange={(next) => setSelected(next ? channels.map((c) => c.value) : [])}
/>
{channels.map((channel) => (
  <Checkbox
    key={channel.value}
    label={channel.label}
    checked={selected.includes(channel.value)}
    onCheckedChange={(next) =>
      setSelected((prev) =>
        next ? [...prev, channel.value] : prev.filter((value) => value !== channel.value),
      )
    }
  />
))}`,
        preview: <CheckboxSelectAllDemo />,
      },
      {
        title: 'Field, invalid, disabled and read-only',
        description:
          'A single checkbox inside Field takes its label, description, error and required state from the field. Standalone checkboxes accept invalid, disabled and readOnly directly.',
        code: `<Field
  label="Accept terms"
  description="You can withdraw your consent at any time."
  error="You must accept the terms to continue."
  required
>
  <Checkbox />
</Field>

<Checkbox label="Disabled, checked" defaultChecked disabled />
<Checkbox label="Invalid" invalid defaultChecked />`,
        preview: <CheckboxStatesDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          Renders a native <code>&lt;input type=&quot;checkbox&quot;&gt;</code>. Clicking the box,
          pressing Space or activating the label toggles it, and it participates in forms with{' '}
          <code>name</code>, <code>value</code> and <code>required</code> natively.
        </li>
        <li>
          The label is a real <code>&lt;label htmlFor&gt;</code> pointing at the input. The
          description has its own id appended to <code>aria-describedby</code>, so the accessible
          name stays short and the description is announced separately.
        </li>
        <li>
          <code>indeterminate</code> sets the DOM <code>indeterminate</code> flag and{' '}
          <code>aria-checked=&quot;mixed&quot;</code>. It is a visual state only — the checked state
          still follows <code>checked</code> / <code>defaultChecked</code> or the group.
        </li>
        <li>
          Invalid state sets <code>aria-invalid=&quot;true&quot;</code> on the input; spelling out
          why in a description or Field error keeps colour from being the only signal.{' '}
          <code>readOnly</code> blocks toggling for both mouse and keyboard.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The root span carries <code>data-size</code>, <code>data-invalid</code>,{' '}
          <code>data-disabled</code> and <code>data-indeterminate</code>; the native input is
          overlaid transparently on the box so it stays clickable and focusable.
        </li>
        <li>
          The box uses <code>--kern-border-strong</code> and <code>--kern-surface</code>, the
          checked fill uses <code>--kern-accent</code> with <code>--kern-accent-fg</code> for the
          check mark, and invalid uses <code>--kern-danger</code> / <code>--kern-danger-fg</code>.
        </li>
        <li>
          Box sizing, radius and icon transition read from local <code>--_kern-choice-*</code>{' '}
          variables per size. Motion is removed under <code>prefers-reduced-motion: reduce</code>{' '}
          and focus swaps to a system outline in forced-colours mode.
        </li>
      </ul>
    ),
  },

  'checkbox-group': {
    intro:
      'CheckboxGroup manages a list of Checkbox options as one string[] value. It wraps FieldGroup for its legend, description and error, shares the selection state and form name with every option through context, and leaves each option a native checkbox.',
    apiComponent: 'CheckboxGroup',
    propsNote:
      'CheckboxGroup accepts <fieldset> attributes except defaultValue. Children are Checkbox options; give each option a value. value and onValueChange speak string[]; pass defaultValue for an uncontrolled group. name is applied to every option input so forms receive one entry per checked value.',
    demos: [
      {
        title: 'Controlled list of options',
        description:
          'Selection lives in your state as string[]; the group passes the next array to onValueChange on every toggle.',
        code: `const [selected, setSelected] = useState(['email']);

<CheckboxGroup
  label="Notifications"
  description="Pick the channels you read."
  value={selected}
  onValueChange={setSelected}
>
  <Checkbox value="email" label="Email" description="Release notes and receipts." />
  <Checkbox value="sms" label="SMS" description="Only for security alerts." />
  <Checkbox value="push" label="Push" />
</CheckboxGroup>`,
        preview: <CheckboxGroupBasicDemo />,
      },
      {
        title: 'Horizontal layout and disabled option',
        description:
          'orientation="horizontal" wraps options in a row; a disabled option stays visible but cannot be toggled.',
        code: `<CheckboxGroup
  label="Deploy targets"
  orientation="horizontal"
  defaultValue={['preview', 'production']}
>
  <Checkbox value="preview" label="Preview" />
  <Checkbox value="staging" label="Staging" disabled />
  <Checkbox value="production" label="Production" />
</CheckboxGroup>`,
        preview: <CheckboxGroupHorizontalDemo />,
      },
      {
        title: 'Validation with an error message',
        description:
          'Show an error while nothing is selected. The message replaces the description, renders with role="alert" and is referenced by every option.',
        code: `const [selected, setSelected] = useState([]);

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
</CheckboxGroup>`,
        preview: <CheckboxGroupErrorDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The group is a <code>FieldGroup</code>: a native <code>&lt;fieldset&gt;</code> named by
          its <code>&lt;legend&gt;</code>, with description and error shared by every option through{' '}
          <code>aria-describedby</code>.
        </li>
        <li>
          Each option is a native checkbox. When an error is present every option gets{' '}
          <code>aria-invalid=&quot;true&quot;</code> and the message renders with{' '}
          <code>role=&quot;alert&quot;</code>.
        </li>
        <li>
          With <code>name</code>, the browser treats required options as a group — at least one must
          be checked. Without a name the requirement is exposed through <code>aria-required</code>{' '}
          so a form does not demand every option; pair it with <code>error</code> for validation.
        </li>
        <li>
          Options keep the full checkbox keyboard and focus behaviour; <code>disabled</code> on the
          group disables every option, while a single option can opt out with its own{' '}
          <code>disabled</code>.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The fieldset carries <code>kern-checkbox-group</code> plus the FieldGroup state
          attributes; the options wrapper carries <code>data-orientation</code> and stacks options
          with <code>gap: 0.5rem</code>, switching to a wrapping row when horizontal.
        </li>
        <li>
          Options inherit all Checkbox tokens — <code>--kern-accent</code>,{' '}
          <code>--kern-danger</code> and <code>--kern-surface</code> — so restyling Checkbox once
          restyles every group.
        </li>
      </ul>
    ),
  },

  'radio-group': {
    intro:
      'RadioGroup presents a set of Radio options where exactly one value can be selected. It renders a FieldGroup — fieldset and legend — under a shared name, so native radio arrow keys, roving focus and form submission work without custom keyboard code. Selection is exposed as value, defaultValue and onValueChange.',
    apiComponent: 'RadioGroup',
    propsNote:
      'RadioGroup accepts <fieldset> attributes except defaultValue. Children are Radio options with a value prop. name is applied to every radio input — when omitted, a unique name is generated so arrow keys still move between options. Radio also works standalone with checked and onCheckedChange.',
    demos: [
      {
        title: 'Controlled selection with descriptions',
        description:
          'Each Radio renders a label and an optional description. Selecting an option calls onValueChange with its value.',
        code: `const [plan, setPlan] = useState('pro');

<RadioGroup
  label="Plan"
  description="Change or cancel any time."
  value={plan}
  onValueChange={setPlan}
>
  <Radio value="free" label="Free" description="One domain, weekly checks." />
  <Radio value="pro" label="Pro" description="Ten domains and client reports." />
  <Radio value="team" label="Team" description="Unlimited domains and SSO." />
</RadioGroup>`,
        preview: <RadioGroupBasicDemo />,
      },
      {
        title: 'Horizontal layout and disabled option',
        description:
          'Lay short options out in a row with orientation="horizontal"; a disabled radio is skipped by clicks and keyboard.',
        code: `<RadioGroup label="Report format" orientation="horizontal" defaultValue="pdf">
  <Radio value="csv" label="CSV" />
  <Radio value="pdf" label="PDF" />
  <Radio value="json" label="JSON" disabled />
</RadioGroup>`,
        preview: <RadioGroupHorizontalDemo />,
      },
      {
        title: 'Validation, required and disabled group',
        description:
          'An error replaces the description, renders with role="alert" and marks every radio invalid. A disabled group disables all its options at once.',
        code: `<RadioGroup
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
</RadioGroup>`,
        preview: <RadioGroupStatesDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The group is a native <code>&lt;fieldset&gt;</code> with a <code>&lt;legend&gt;</code>.
          Radio options share one <code>name</code> — generated when you omit it — so browsers give
          them a single Tab stop, move selection with arrow keys and handle form validation.
        </li>
        <li>
          Each option is a native radio input with its own <code>&lt;label htmlFor&gt;</code>; the
          option description has its own id appended to <code>aria-describedby</code>.
        </li>
        <li>
          <code>required</code> reaches every radio input, which in a named group means at least one
          option must be selected. <code>error</code> and <code>invalid</code> set{' '}
          <code>aria-invalid=&quot;true&quot;</code> on all options and the error renders with{' '}
          <code>role=&quot;alert&quot;</code>.
        </li>
        <li>
          <code>disabled</code> on the group or on a single Radio removes it from interaction and
          from the browser’s arrow-key cycle.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The fieldset carries <code>kern-radio-group</code> and the FieldGroup state attributes;
          the options wrapper carries <code>data-orientation</code> and switches from a column to a
          wrapping row when horizontal.
        </li>
        <li>
          Radio size, circle border, dot and checked styles come from local{' '}
          <code>--_kern-radio-*</code> variables and the <code>--kern-accent</code> /{' '}
          <code>--kern-danger</code> tokens. The dot uses a short scale transition, removed under{' '}
          <code>prefers-reduced-motion: reduce</code>.
        </li>
        <li>
          Each Radio root carries <code>data-size</code>, <code>data-invalid</code> and{' '}
          <code>data-disabled</code>, so states can be restyled per option.
        </li>
      </ul>
    ),
  },

  switch: {
    intro:
      'Switch flips a single setting on or off. Under the hood it is a native checkbox input with role="switch": Space toggles it, labels click through, forms submit its value natively and Field or FieldGroup wiring applies. Use Switch for settings that take effect immediately, and Checkbox when the choice is part of a form to submit.',
    apiComponent: 'Switch',
    propsNote:
      'Switch accepts native <input type="checkbox"> attributes except type, size, role and onChange. label and description render next to the track; labelPosition decides on which side. loading disables the input, sets aria-busy and shows a spinner in the thumb. className lands on the root span.',
    demos: [
      {
        title: 'Controlled settings',
        description:
          'With checked and onCheckedChange the switch is fully controlled; the description is linked through aria-describedby.',
        code: `const [digest, setDigest] = useState(true);
const [mentions, setMentions] = useState(false);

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
/>`,
        preview: <SwitchBasicDemo />,
      },
      {
        title: 'Sizes and label position',
        description:
          'Three track sizes and a labelPosition prop for settings rows where the text sits before the control.',
        code: `<Switch size="sm" label="Small" defaultChecked />
<Switch size="md" label="Medium" defaultChecked />
<Switch size="lg" label="Large" defaultChecked />
<Switch label="Label before the track" labelPosition="start" defaultChecked />`,
        preview: <SwitchSizesDemo />,
      },
      {
        title: 'Loading while saving',
        description:
          'Press the switch: loading disables it, sets aria-busy and shows a decorative spinner in the thumb until the save settles.',
        code: `const [saving, setSaving] = useState(false);
const [enabled, setEnabled] = useState(false);

<Switch
  label="Two-factor authentication"
  description="Require a one-time code at sign-in."
  checked={enabled}
  loading={saving}
  onCheckedChange={(next) => {
    setEnabled(next);
    setSaving(true);
    window.setTimeout(() => setSaving(false), 1400);
  }}
/>`,
        preview: <SwitchLoadingDemo />,
      },
      {
        title: 'Field integration and states',
        description:
          'Inside Field the switch takes its label, description, required and error state from the field; invalid and disabled work standalone as well.',
        code: `<Field label="Public profile" description="Anyone can see your domains." required>
  <Switch />
</Field>

<Field label="API access" description="Could not update the setting." error="Save failed. Try again.">
  <Switch defaultChecked />
</Field>

<Switch label="Disabled, on" defaultChecked disabled />
<Switch label="Invalid" invalid defaultChecked />`,
        preview: <SwitchStatesDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The input is a native checkbox with <code>role=&quot;switch&quot;</code>, so Space toggles
          it, screen readers announce “switch, on/off” and forms submit <code>name</code> /{' '}
          <code>value</code> without hidden inputs.
        </li>
        <li>
          <code>label</code> renders a <code>&lt;label htmlFor&gt;</code> and the description is
          linked via <code>aria-describedby</code>, keeping the accessible name separate from the
          explanation.
        </li>
        <li>
          While <code>loading</code>, the input is disabled, the root reports{' '}
          <code>aria-busy=&quot;true&quot;</code> and the thumb shows a decorative spinner. Repeat
          toggles are ignored.
        </li>
        <li>
          <code>invalid</code> sets <code>aria-invalid</code>; a Field error or FieldGroup error is
          inherited automatically and renders with <code>role=&quot;alert&quot;</code>. Use
          controlled state for changes that need a round trip — do not flip the switch and then roll
          it back silently.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The root span carries <code>data-size</code>, <code>data-label-position</code>,{' '}
          <code>data-invalid</code>, <code>data-disabled</code> and <code>data-loading</code>.
        </li>
        <li>
          Track size, thumb size and travel are local <code>--_kern-switch-*</code> variables per
          size. The checked track uses <code>--kern-accent</code>, the thumb{' '}
          <code>--kern-accent-fg</code>; disabled uses <code>--kern-surface-sunken</code> and{' '}
          <code>--kern-border-strong</code>.
        </li>
        <li>
          The thumb slide and track colour transitions are removed under{' '}
          <code>prefers-reduced-motion: reduce</code>, and forced-colours mode swaps the focus ring
          for a system outline.
        </li>
      </ul>
    ),
  },

  'number-input': {
    intro:
      'NumberInput is a locale-aware numeric field with stepper buttons. The text input exposes the ARIA spinbutton role, formats values with Intl.NumberFormat, steps with the keyboard, clamps out-of-range values on blur and rounds to a configurable precision.',
    apiComponent: 'NumberInput',
    propsNote:
      'NumberInput accepts native <input> attributes except type, size, prefix, min, max, step, value, defaultValue and onChange, which are replaced below. Give it an aria-label outside a Field. name renders a hidden input with the numeric value so forms submit an unformatted number; className lands on the wrapper.',
    demos: [
      {
        title: 'Controlled value with bounds',
        description:
          'Use the stepper buttons or ArrowUp/ArrowDown; Home and End jump to the bounds, which also disable the matching button.',
        code: `const [seats, setSeats] = useState(2);

<Field label="Seats" description="Up to 10 per workspace.">
  <NumberInput value={seats} min={1} max={10} onValueChange={setSeats} />
</Field>`,
        preview: <NumberInputBasicDemo />,
      },
      {
        title: 'Precision, affixes and sizes',
        description:
          'step and precision control the arithmetic and decimals, prefix and suffix slots are decorative, and hideStepper gives a compact field.',
        code: `<NumberInput
  min={0}
  step={0.01}
  precision={2}
  defaultValue={199.5}
  prefix="$"
  suffix="USD"
  locale="en-US"
  formatOptions={{ minimumFractionDigits: 2 }}
/>

<NumberInput defaultValue={15} suffix="%" readOnly />
<NumberInput size="sm" defaultValue={5} hideStepper />`,
        preview: <NumberInputAffixDemo />,
      },
      {
        title: 'Localized formatting and parsing',
        description:
          'Pass a locale to format and parse with its grouping and decimal separators. Typing 1234,5 in de-DE parses as 1234.5 and formats back as 1.234,5.',
        code: `<Field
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
</Field>`,
        preview: <NumberInputLocaleDemo />,
      },
      {
        title: 'Invalid, disabled and read-only',
        description:
          'A Field error marks the spinbutton invalid and shows the message. Disabled and readOnly block both typing and stepping.',
        code: `<Field label="Retries" description="How many attempts before failing." error="Retries must be between 0 and 5.">
  <NumberInput defaultValue={8} min={0} max={5} />
</Field>

<Field label="Disabled" description="Billing is paused." disabled>
  <NumberInput defaultValue={4} />
</Field>

<Field label="Read-only" description="Steppers and keyboard stepping off.">
  <NumberInput defaultValue={4} readOnly />
</Field>`,
        preview: <NumberInputStatesDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The text input carries <code>role=&quot;spinbutton&quot;</code> with{' '}
          <code>aria-valuenow</code>, <code>aria-valuemin</code>, <code>aria-valuemax</code> and{' '}
          <code>aria-valuetext</code> (the formatted value), so screen readers announce both the
          number and how it is displayed.
        </li>
        <li>
          Keyboard stepping follows the ARIA spinbutton pattern: <code>ArrowUp</code> /{' '}
          <code>ArrowDown</code> move by <code>step</code>, <code>PageUp</code> /{' '}
          <code>PageDown</code> by ten steps, and <code>Home</code> / <code>End</code> jump to{' '}
          <code>min</code> / <code>max</code> when defined.
        </li>
        <li>
          The stepper buttons are real <code>&lt;button type=&quot;button&quot;&gt;</code> elements
          named by <code>incrementLabel</code> and <code>decrementLabel</code>, and disable
          themselves at the bounds, while disabled or read-only.
        </li>
        <li>
          Unparseable text is reverted on blur without emitting a value; out-of-range numbers are
          clamped and rounded to <code>precision</code>. Inside a Field, the label, description,
          error and required state arrive through context.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The wrapper carries <code>data-size</code>, <code>data-invalid</code>,{' '}
          <code>data-disabled</code> and <code>data-readonly</code>; when the stepper is hidden the{' '}
          <code>kern-number-input--stepper</code> class is absent.
        </li>
        <li>
          Borders, surface, focus ring, danger and muted text all come from <code>--kern-*</code>{' '}
          tokens, and the field uses tabular numerals so digits do not shift while stepping.
        </li>
        <li>
          The stepper column is styled from the same tokens with inset focus rings; transitions are
          removed under <code>prefers-reduced-motion: reduce</code> and forced-colours mode uses
          system outlines.
        </li>
      </ul>
    ),
  },

  'password-input': {
    intro:
      'PasswordInput wraps Input with a show/hide toggle and an optional Caps Lock hint. The toggle exposes its state through aria-pressed and changes its accessible label between show and hide, while the input itself stays a native password field wired to Field like any other Input.',
    apiComponent: 'PasswordInput',
    propsNote:
      'PasswordInput accepts all Input props except type and suffix. className lands on the outer wrapper rather than the inner input box. visible / defaultVisible / onVisibilityChange control the toggle; the button is hidden while the input is disabled. showLabel and hideLabel name the toggle in each state.',
    demos: [
      {
        title: 'Inside a Field',
        description:
          'The label, required state and description come from Field; clicking the eye switches between password dots and plain text without losing the value.',
        code: `<Field
  label="Password"
  description="At least 12 characters. Use the eye button to check what you typed."
  required
>
  <PasswordInput defaultValue="correct-horse-battery" autoComplete="new-password" />
</Field>`,
        preview: <PasswordInputBasicDemo />,
      },
      {
        title: 'Controlled visibility',
        description:
          'Drive the toggle from your own state with visible and onVisibilityChange — both the eye button and an external action stay in sync.',
        code: `const [visible, setVisible] = useState(false);

<Field label="API secret" description="Stored encrypted; reveal only when needed.">
  <PasswordInput
    visible={visible}
    onVisibilityChange={setVisible}
    defaultValue="sk_live_51H8kernui"
    autoComplete="off"
  />
</Field>

<Button size="sm" variant="outline" onClick={() => setVisible((current) => !current)}>
  {visible ? 'Hide secret' : 'Reveal secret'}
</Button>`,
        preview: <PasswordInputControlledDemo />,
      },
      {
        title: 'Invalid, disabled and Caps Lock hint',
        description:
          'A Field error replaces the description and marks the input invalid; a disabled field hides the toggle entirely. The Caps Lock hint appears below the field while the key is on.',
        code: `<Field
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

<Field label="New passphrase" description="Clearable, with a Caps Lock hint while Caps Lock is on.">
  <PasswordInput clearable autoComplete="new-password" />
</Field>`,
        preview: <PasswordInputStatesDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The toggle is a native <code>&lt;button type=&quot;button&quot;&gt;</code> with{' '}
          <code>aria-pressed</code> reflecting whether the value is visible. Its accessible name
          changes between <code>showLabel</code> (default “Show password”) and{' '}
          <code>hideLabel</code> (default “Hide password”), so the action is always announced.
        </li>
        <li>
          The input keeps its native <code>type=&quot;password&quot;</code> until shown; the value
          is never modified by toggling, and the toggle is not rendered while the input is disabled.
        </li>
        <li>
          The Caps Lock hint renders with <code>role=&quot;status&quot;</code> and its id is
          appended to the input’s <code>aria-describedby</code> while visible. It is cleared on key
          up, blur or when <code>capsLockHint={'{false}'}</code> is set.
        </li>
        <li>
          Label, description, error, required and invalid wiring comes from the surrounding Field,
          exactly as with Input.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The outer wrapper carries <code>kern-password-input</code> plus your{' '}
          <code>className</code>; the inner box is the regular <code>.kern-input</code> with its{' '}
          <code>data-size</code>, <code>data-invalid</code> and <code>data-disabled</code> states.
        </li>
        <li>
          The toggle button uses <code>--kern-text-muted</code> with a{' '}
          <code>--kern-surface-sunken</code> hover and the shared focus ring; its icon uses{' '}
          <code>currentColor</code>.
        </li>
        <li>
          The Caps Lock hint uses <code>--kern-warning</code>; motion is removed under{' '}
          <code>prefers-reduced-motion: reduce</code> and forced-colours mode swaps focus and hint
          colours for system values.
        </li>
      </ul>
    ),
  },

  'search-input': {
    intro:
      'SearchInput is Input with a search icon, a loading spinner, a clear button and Enter-to-search. It works controlled or uncontrolled, stays wired to Field, and calling onSearch lets the parent run a query without reaching for key handlers.',
    apiComponent: 'SearchInput',
    propsNote:
      'SearchInput accepts Input props except type and prefix, which are replaced below. value / defaultValue / onChange / onClear behave as with Input. onSearch fires on Enter with the current text; when it is omitted, Enter keeps its native form-submit behaviour. Escape and the clear button empty the field and return focus while clearable is true.',
    demos: [
      {
        title: 'Search on Enter, reset with Escape',
        description:
          'Type and press Enter to call onSearch; the clear button or Escape empties the field and returns focus to the input.',
        code: `const [query, setQuery] = useState('spf');

<Field
  label="Search docs"
  description="Press Enter to search; Escape or the clear button resets the field."
>
  <SearchInput
    value={query}
    onChange={(event) => setQuery(event.target.value)}
    onClear={() => setQuery('')}
    onSearch={(value) => runSearch(value)}
    placeholder="Components, tokens, guides…"
  />
</Field>`,
        preview: <SearchInputBasicDemo />,
      },
      {
        title: 'Loading spinner',
        description:
          'While loading, the search icon is replaced by a decorative spinner and the input reports aria-busy.',
        code: `const [loading, setLoading] = useState(false);

<Field label="Search issues" description="A spinner replaces the icon while the search runs.">
  <SearchInput
    loading={loading}
    defaultValue="timezone bug"
    onSearch={(value) => {
      setLoading(true);
      fetchIssues(value).finally(() => setLoading(false));
    }}
    placeholder="Search issues…"
  />
</Field>`,
        preview: <SearchInputLoadingDemo />,
      },
      {
        title: 'Sizes, validation and disabled',
        description:
          'SearchInput forwards size and the full Field wiring, including error alerts and disabled state.',
        code: `<Field label="Search" description="Enter at least two characters." error="Type at least two characters.">
  <SearchInput defaultValue="a" />
</Field>

<Field label="Disabled" disabled>
  <SearchInput defaultValue="kern" />
</Field>

<SearchInput aria-label="Compact toolbar search" size="sm" placeholder="Filter domains…" />
<SearchInput aria-label="Large search" size="lg" placeholder="Search everything…" />`,
        preview: <SearchInputStatesDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          Renders <code>&lt;input type=&quot;search&quot;&gt;</code> — the browser exposes it as a
          searchbox — with <code>enterKeyHint=&quot;search&quot;</code> on touch keyboards. The
          search and spinner icons are decorative and hidden from assistive technology.
        </li>
        <li>
          The clear button is a real button named by <code>clearLabel</code> (default{' '}
          <code>Clear</code>) and returns focus to the input after clearing; Escape clears the field
          only when <code>clearable</code> is true.
        </li>
        <li>
          While <code>loading</code>, the input reports <code>aria-busy=&quot;true&quot;</code> and
          the spinner is decorative. Enter is prevented only when <code>onSearch</code> is provided
          and never during IME composition, so forms and CJK input keep working.
        </li>
        <li>
          Label, description, error, required and invalid state come from Field; the clear button
          hides while the input is disabled or read-only.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The Input wrapper carries <code>kern-input kern-search-input</code> plus your{' '}
          <code>className</code>, so every Input state attribute — <code>data-size</code>,{' '}
          <code>data-invalid</code>, <code>data-disabled</code> — applies unchanged.
        </li>
        <li>
          The loading spinner uses <code>--kern-accent</code>; the search icon and affix use{' '}
          <code>--kern-text-muted</code>.
        </li>
        <li>
          The stylesheet hides WebKit’s native search cancel button so the Kern clear button is the
          single clear affordance in every browser.
        </li>
      </ul>
    ),
  },

  'toggle-group': {
    intro:
      'ToggleGroup is a set of two-state buttons backed by native inputs: single selection uses radio inputs and multiple selection uses checkboxes. That gives arrow-key navigation, roving focus, Space toggling and form submission for free, while variant="segmented" renders the same API as a joined segmented control.',
    apiComponent: 'ToggleGroup',
    propsNote:
      'ToggleGroup renders a FieldGroup (fieldset and legend) and accepts its state props: label, description, error, invalid, required, disabled, hideLabel, orientation and id. With type="single" value is string | null; with type="multiple" it is string[]. ToggleGroupItem takes value, children, icon, aria-label, disabled and className. name is applied to every input; single groups generate one when omitted so arrow keys group the radios.',
    demos: [
      {
        title: 'Single selection with icons',
        description:
          'Single mode behaves like a radio group: clicking the active item keeps it selected, and every item shares one name so the browser handles arrow keys and roving focus.',
        code: `const [view, setView] = useState('list');

<ToggleGroup
  label="View"
  description="Choose how results are shown."
  value={view}
  onValueChange={setView}
>
  <ToggleGroupItem value="list" icon={<ListIcon />}>List</ToggleGroupItem>
  <ToggleGroupItem value="grid" icon={<GridIcon />}>Grid</ToggleGroupItem>
  <ToggleGroupItem value="table" icon={<TableIcon />}>Table</ToggleGroupItem>
</ToggleGroup>`,
        preview: <ToggleGroupBasicDemo />,
      },
      {
        title: 'Segmented control, sizes and orientation',
        description:
          'variant="segmented" joins the items into one track with a raised active segment. Sizes and orientation work on both variants, and disabled items are skipped by clicks and keyboard.',
        code: `<ToggleGroup label="Text alignment" variant="segmented" size="sm" defaultValue="left">
  <ToggleGroupItem value="left">Left</ToggleGroupItem>
  <ToggleGroupItem value="center">Center</ToggleGroupItem>
  <ToggleGroupItem value="right">Right</ToggleGroupItem>
  <ToggleGroupItem value="justify" disabled>Justify</ToggleGroupItem>
</ToggleGroup>

<ToggleGroup
  label="Density"
  variant="segmented"
  size="lg"
  orientation="vertical"
  defaultValue="comfortable"
>
  <ToggleGroupItem value="compact">Compact</ToggleGroupItem>
  <ToggleGroupItem value="comfortable">Comfortable</ToggleGroupItem>
</ToggleGroup>`,
        preview: <ToggleGroupSegmentedDemo />,
      },
      {
        title: 'Multiple selection',
        description:
          'type="multiple" turns items into checkboxes. Arrow keys move focus between enabled items, Space toggles, and value is a string[] in selection order.',
        code: `const [styles, setStyles] = useState(['bold']);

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
</ToggleGroup>`,
        preview: <ToggleGroupMultipleDemo />,
      },
      {
        title: 'Validation, required and disabled group',
        description:
          'An error replaces the description, renders with role="alert" and marks every item invalid. A disabled group dims and disables all of its items.',
        code: `<ToggleGroup
  label="Visibility"
  description="Who can see this workspace."
  error="Choose who can open this workspace."
  required
>
  <ToggleGroupItem value="private">Private</ToggleGroupItem>
  <ToggleGroupItem value="team">Team</ToggleGroupItem>
  <ToggleGroupItem value="public" disabled>Public</ToggleGroupItem>
</ToggleGroup>

<ToggleGroup label="Legacy mode" variant="segmented" defaultValue="off" disabled>
  <ToggleGroupItem value="off">Off</ToggleGroupItem>
  <ToggleGroupItem value="on">On</ToggleGroupItem>
</ToggleGroup>`,
        preview: <ToggleGroupStatesDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The group is a <code>FieldGroup</code>: a native <code>&lt;fieldset&gt;</code> named by a{' '}
          <code>&lt;legend&gt;</code>, with description and error shared through{' '}
          <code>aria-describedby</code> and rendered as <code>role=&quot;alert&quot;</code> when
          invalid.
        </li>
        <li>
          Single groups are native radio inputs sharing one name — generated when omitted — which
          gives one Tab stop, arrow-key selection and roving focus from the browser. Home and End
          are added by the component and also select the focused item.
        </li>
        <li>
          Multiple groups are native checkboxes: Space toggles, Tab visits each item, and Arrow
          keys, Home and End move focus between enabled items without changing the selection. Icons
          are wrapped in <code>aria-hidden</code>; icon-only items need <code>aria-label</code>.
        </li>
        <li>
          <code>required</code> uses native radio validation for single groups. A multiple group
          with a name uses native at-least-one validation; without a name the requirement is exposed
          through <code>aria-required</code> so browsers do not demand every item.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The root <code>.kern-toggle-group</code> carries <code>data-variant</code> (
          <code>default</code>, <code>segmented</code>), <code>data-size</code> and{' '}
          <code>data-orientation</code>; each item label carries <code>data-selected</code> and{' '}
          <code>data-disabled</code>.
        </li>
        <li>
          The native inputs are visually hidden with <code>kern-sr-only</code>, and all styling
          hangs off <code>:checked</code>, <code>:focus-visible</code> and <code>aria-invalid</code>{' '}
          sibling selectors on <code>.kern-toggle-group__content</code>.
        </li>
        <li>
          Default items use <code>--kern-surface</code>, <code>--kern-border</code> and{' '}
          <code>--kern-accent-soft</code> when selected; the segmented track sits on{' '}
          <code>--kern-surface-sunken</code> and lifts the active segment with{' '}
          <code>--kern-shadow-sm</code>. Transitions stop under{' '}
          <code>prefers-reduced-motion: reduce</code> and focus becomes a system outline in
          forced-colours mode.
        </li>
      </ul>
    ),
  },

  toast: {
    intro:
      'ToastProvider renders an imperative toast queue: call useToast().toast from any child to show a message in a viewport mounted in a portal, or use ToastTrigger for a declarative button. Toasts stack with a configurable limit, auto-dismiss after a duration (paused on hover and focus), support tones, an action and a close button, and announce themselves through ARIA live roles.',
    apiComponent: 'ToastProvider',
    propsNote:
      'ToastProvider wraps your app and accepts position, maxToasts and closeLabel. Its props table describes ToastProvider itself; see the demos for ToastOptions (title, description, tone, duration, action) passed to toast() or ToastTrigger.',
    demos: [
      {
        title: 'Imperative toasts with useToast',
        description:
          'Call toast() from event handlers to show success, info or danger messages. Each toast announces itself as a status (danger toasts use role="alert"), auto-dismisses and can be closed.',
        code: `function Actions() {
  const { toast } = useToast();
  return (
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
  );
}

<ToastProvider>
  <Actions />
</ToastProvider>`,
        preview: <ToastBasicDemo />,
      },
      {
        title: 'Declarative triggers, actions and persistence',
        description:
          'ToastTrigger shows a toast on click and supports asChild. Pass duration: 0 to keep a toast until it is dismissed, or add an action button.',
        code: `<ToastProvider position="top-right">
  <ToastTrigger
    toast={{
      title: 'Domain removed',
      description: 'acme.dev was detached from monitoring.',
      tone: 'warning',
      action: { label: 'Undo', onClick: undoRemoval },
    }}
  >
    Remove domain
  </ToastTrigger>

  <ToastTrigger
    asChild
    toast={{
      title: 'Release 0.254.0 drafted',
      description: 'Review the changelog before publishing.',
      duration: 0,
    }}
  >
    <Button variant="outline">Show persistent toast</Button>
  </ToastTrigger>
</ToastProvider>`,
        preview: <ToastActionDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          Every toast is a live region: neutral, success, warning and info toasts use{' '}
          <code>role=&quot;status&quot;</code>; <code>danger</code> toasts use{' '}
          <code>role=&quot;alert&quot;</code> so failures interrupt politely.
        </li>
        <li>
          The close button is named by <code>closeLabel</code> (default “Close notification”) and
          action buttons are real buttons, so both are reachable by keyboard.
        </li>
        <li>
          Timers pause while the pointer is over a toast or focus is inside it, giving people time
          to read or act. Passing <code>duration: 0</code> keeps a toast visible until dismissed.
        </li>
        <li>
          Toasts render in a portal at a fixed corner (<code>position</code>) and never move focus
          when they appear.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          Each toast carries <code>data-tone</code> and <code>data-paused</code>; the viewport
          carries <code>data-position</code>.
        </li>
        <li>
          Tones colour the leading accent border through <code>--kern-success</code>,{' '}
          <code>--kern-warning</code>, <code>--kern-danger</code>, <code>--kern-info</code> and{' '}
          <code>--kern-text-muted</code>. The surface uses <code>--kern-surface-raised</code> and{' '}
          <code>--kern-shadow-lg</code>.
        </li>
        <li>
          The slide-in animation is removed under <code>prefers-reduced-motion: reduce</code>;
          forced-colours mode uses system borders and highlights.
        </li>
      </ul>
    ),
  },

  select: {
    intro:
      'Select is a custom single-select listbox on a button trigger. It renders its menu in a portal, flips and shifts to stay in view, supports arrow keys, Home/End, Enter, Escape and Tab, exposes aria-activedescendant, integrates with Field for label/description/error wiring and submits its value through a hidden input when name is set.',
    apiComponent: 'Select',
    propsNote:
      'Select takes options as data: each option has value, label, optional description and disabled. value is string | null; use value / defaultValue / onValueChange for controlled or uncontrolled state. The trigger accepts native button attributes such as aria-label, id and disabled, and className lands on the trigger button.',
    demos: [
      {
        title: 'Controlled select inside a Field',
        description:
          'The trigger shows the selected option label or the placeholder. Choosing an option calls onValueChange, closes the listbox and returns focus to the trigger.',
        code: `const [plan, setPlan] = useState('pro');

<Field label="Plan" description="Change or cancel any time.">
  <Select
    options={[
      { value: 'free', label: 'Free', description: 'One domain, weekly checks' },
      { value: 'pro', label: 'Pro', description: 'Ten domains, client reports' },
      { value: 'team', label: 'Team', description: 'Unlimited domains and SSO' },
      { value: 'legacy', label: 'Legacy', description: 'No longer available', disabled: true },
    ]}
    value={plan}
    onValueChange={setPlan}
    name="plan"
  />
</Field>`,
        preview: <SelectBasicDemo />,
      },
      {
        title: 'Sizes, disabled and validation states',
        description:
          'A Field error marks the trigger invalid and shows the message; a disabled Field disables the trigger. The listbox matches the trigger width and scrolls when options overflow.',
        code: `<Field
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

<Field label="Legacy plan" description="Accounts created before 2024." disabled>
  <Select
    options={[{ value: 'starter', label: 'Starter' }, { value: 'growth', label: 'Growth' }]}
    defaultValue="starter"
  />
</Field>

<Select size="sm" options={[{ value: 'daily', label: 'Daily' }, { value: 'weekly', label: 'Weekly' }]} />`,
        preview: <SelectStatesDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The trigger is a <code>&lt;button&gt;</code> with <code>role=&quot;combobox&quot;</code>,{' '}
          <code>aria-haspopup=&quot;listbox&quot;</code>, <code>aria-expanded</code> and{' '}
          <code>aria-controls</code>; the open menu is a <code>role=&quot;listbox&quot;</code> of{' '}
          <code>role=&quot;option&quot;</code> elements with <code>aria-selected</code> and{' '}
          <code>aria-disabled</code>.
        </li>
        <li>
          Keyboard: ArrowDown/ArrowUp open the listbox and move the active option, Home/End jump to
          the first/last enabled option, Enter or Space select, Escape closes and Tab closes and
          moves on. Disabled options are skipped and the active option is exposed through{' '}
          <code>aria-activedescendant</code>.
        </li>
        <li>
          Inside a Field the trigger receives the label association, description, error and required
          state; <code>invalid</code> sets <code>aria-invalid</code>. With <code>name</code>, a
          hidden input submits the raw value.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The trigger carries <code>data-size</code> and <code>data-invalid</code>, plus{' '}
          <code>aria-expanded</code> for the chevron rotation. The selected label is truncated with
          an ellipsis when it does not fit.
        </li>
        <li>
          Trigger and listbox share <code>--kern-surface</code>, <code>--kern-border-strong</code>,{' '}
          <code>--kern-border</code> and <code>--kern-shadow-lg</code> tokens; the active option
          uses <code>--kern-surface-sunken</code> and the selected option uses{' '}
          <code>--kern-accent</code>.
        </li>
        <li>
          Motion is removed under <code>prefers-reduced-motion: reduce</code>; forced-colours mode
          outlines the active option.
        </li>
      </ul>
    ),
  },

  combobox: {
    intro:
      'Combobox is a searchable single-select. The trigger opens a portal popup with a focused search field and a filtered listbox. Filter on the client with the default filter behaviour, or pass filter={false} and drive results yourself with onSearchChange and loading — the same component covers searchable selects and autocompletes.',
    apiComponent: 'Combobox',
    propsNote:
      'Combobox takes options as data with string labels (used for client-side filtering). Use value / defaultValue / onValueChange for the selection and searchValue / defaultSearchValue / onSearchChange for the search text. loading shows a spinner and sets aria-busy on the search input; clearable adds a clear button to the trigger; name renders a hidden input for forms.',
    demos: [
      {
        title: 'Searchable select inside a Field',
        description:
          'Open the popup and type to filter options by label; arrow keys move the active option and Enter selects it. The clear button empties the selection without opening the popup.',
        code: `const [framework, setFramework] = useState('react');

<Field label="Framework" description="Type to filter; press Enter to select.">
  <Combobox
    options={[
      { value: 'react', label: 'React', description: 'The library for web and native UIs.' },
      { value: 'vue', label: 'Vue', description: 'Progressive JavaScript framework.' },
      { value: 'svelte', label: 'Svelte', description: 'Compiler-first UI framework.' },
      { value: 'solid', label: 'Solid', description: 'Fine-grained reactivity.', disabled: true },
    ]}
    value={framework}
    onValueChange={setFramework}
    clearable
    placeholder="Select a framework…"
    searchPlaceholder="Search frameworks…"
    name="framework"
  />
</Field>`,
        preview: <ComboboxBasicDemo />,
      },
      {
        title: 'Async search with loading',
        description:
          'With filter={false} the component keeps your options as-is while onSearchChange reports the typed text. Toggle loading to show a spinner and aria-busy on the search input.',
        code: `const [loading, setLoading] = useState(false);
const [options, setOptions] = useState(allCities);

<Field label="Office city" description="Simulates a server search with a 450 ms delay.">
  <Combobox
    options={options}
    value={city}
    onValueChange={setCity}
    onSearchChange={(query) => {
      setLoading(true);
      fetchCities(query).then((results) => {
        setOptions(results);
        setLoading(false);
      });
    }}
    filter={false}
    loading={loading}
    clearable
    placeholder="Select a city…"
    searchPlaceholder="Type a city name…"
    emptyText="No offices match that search."
  />
</Field>`,
        preview: <ComboboxAsyncDemo />,
      },
      {
        title: 'Validation, sizes and disabled state',
        description:
          'Field errors mark the trigger invalid, description and required state flow through context, and size="sm" makes a compact trigger.',
        code: `<Field
  label="City"
  description="Where should we ship the order?"
  error="Pick a city to continue."
  required
>
  <Combobox
    options={cities}
    invalid
    size="sm"
    placeholder="Choose city…"
    searchLabel="Find a city"
    searchPlaceholder="Type a city…"
  />
</Field>

<Field label="Disabled" description="Shipping is paused." disabled>
  <Combobox options={cities} defaultValue="berlin" placeholder="Choose city…" />
</Field>`,
        preview: <ComboboxStatesDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The trigger is a button with <code>aria-haspopup=&quot;listbox&quot;</code>,{' '}
          <code>aria-expanded</code> and <code>aria-controls</code>. The search field inside the
          popup has <code>role=&quot;combobox&quot;</code> with{' '}
          <code>aria-autocomplete=&quot;list&quot;</code>, <code>aria-controls</code> pointing at
          the listbox and <code>aria-activedescendant</code> tracking the active option while focus
          stays in the input.
        </li>
        <li>
          Keyboard: ArrowDown/ArrowUp open the popup and move the active option with wrapping (Home
          and End jump to the first/last enabled option), Enter selects, Escape closes and returns
          focus to the trigger, Tab closes and moves on. Disabled options are skipped.
        </li>
        <li>
          While loading, the search input reports <code>aria-busy=&quot;true&quot;</code> and the
          spinner is decorative. The clear button is a real button named by <code>clearLabel</code>{' '}
          and returns focus to the trigger.
        </li>
        <li>
          Inside a Field the trigger inherits label, description, error, required and disabled
          state; <code>name</code> renders a hidden input with the selected value.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The trigger reuses the Select trigger styles (<code>kern-select</code>) with{' '}
          <code>data-size</code> and <code>data-invalid</code>; the wrapper{' '}
          <code>.kern-combobox</code> positions the clear button and adds room for it through{' '}
          <code>data-clearable</code>.
        </li>
        <li>
          The popup (<code>.kern-combobox__content</code>) is a raised surface with the search row
          on top and a scrollable listbox below. Options reuse the Select option styles with an
          accent check mark for the selected value.
        </li>
        <li>
          The loading spinner uses <code>--kern-accent</code>; transitions and animation are removed
          under <code>prefers-reduced-motion: reduce</code>.
        </li>
      </ul>
    ),
  },

  popover: {
    intro:
      'Popover shows rich interactive content in a floating panel anchored to a trigger. It renders in a portal, supports twelve placements with automatic flip and cross-axis shifting, closes on outside pointer presses and Escape, and returns focus to the trigger when dismissed with Escape.',
    apiComponent: 'Popover',
    propsNote:
      'Popover controls open state (open, defaultOpen, onOpenChange), preferred placement, offset and viewport padding. PopoverTrigger renders a button by default or merges trigger props and ref into a child element with asChild. PopoverContent accepts closeOnEscape, closeOnOutsideClick, standard div attributes and forwards its ref.',
    demos: [
      {
        title: 'Anchored panel with form content',
        description:
          'Click the trigger to open the panel: focus moves to the first focusable control inside, clicking outside or pressing Escape closes it, and Escape returns focus to the trigger.',
        code: `<Popover placement="bottom-start">
  <PopoverTrigger asChild>
    <Button variant="outline">Share workspace</Button>
  </PopoverTrigger>
  <PopoverContent>
    <div className="demo-stack demo-stack--tight">
      <p className="demo__title">Share workspace</p>
      <p className="demo__desc">Anyone with the link can view the dashboard.</p>
      <Input aria-label="Share link" defaultValue="kern.dev/w/acme" readOnly />
      <Button size="sm">Copy link</Button>
    </div>
  </PopoverContent>
</Popover>`,
        preview: <PopoverBasicDemo />,
      },
      {
        title: 'Controlled open state',
        description:
          'Use open and onOpenChange to drive the popover from your own state — handy for tour steps or for closing the panel after an action.',
        code: `const [open, setOpen] = useState(false);

<Popover open={open} onOpenChange={setOpen} placement="bottom-start">
  <PopoverTrigger asChild>
    <Button variant="outline">Filters</Button>
  </PopoverTrigger>
  <PopoverContent>
    <Checkbox label="Only verified domains" defaultChecked />
    <Checkbox label="Include archived" />
  </PopoverContent>
</Popover>`,
        preview: <PopoverControlledDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The trigger exposes <code>aria-haspopup=&quot;dialog&quot;</code>,{' '}
          <code>aria-expanded</code> and <code>aria-controls</code>. The content has{' '}
          <code>role=&quot;dialog&quot;</code> and receives focus on open (first focusable element,
          or the panel itself).
        </li>
        <li>
          Escape closes the popover and returns focus to the trigger. A pointer press outside the
          trigger and content closes it without stealing focus; clicks inside are ignored.
        </li>
        <li>
          <code>closeOnEscape</code> and <code>closeOnOutsideClick</code> let you opt out of either
          dismissal for confirmations or multi-step panels.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The content panel carries <code>kern-popover</code> plus your className; it is positioned
          with fixed coordinates and <code>max-width</code>/<code>max-height</code> clamped to the
          viewport.
        </li>
        <li>
          Surfaces use <code>--kern-surface-raised</code>, <code>--kern-border</code>,{' '}
          <code>--kern-radius-lg</code> and <code>--kern-shadow-lg</code>; the layer sits above the
          page using <code>--kern-z-popover</code>.
        </li>
        <li>
          The entrance animation is disabled under <code>prefers-reduced-motion: reduce</code>, and
          forced-colours mode draws a CanvasText border.
        </li>
      </ul>
    ),
  },

  tooltip: {
    intro:
      'Tooltip shows a short, non-interactive hint on hover or keyboard focus. Hover waits for delayDuration before showing and closeDelay before hiding; focus opens it immediately. The hint is linked to the trigger with aria-describedby and closes on Escape, blur or pointer leave.',
    apiComponent: 'Tooltip',
    propsNote:
      'Tooltip controls open state (open, defaultOpen, onOpenChange), delayDuration, closeDelay, placement and offset. TooltipTrigger renders a button by default or uses asChild to merge props and ref into another element; TooltipContent accepts closeOnEscape and standard div attributes. The content is hoverable so the pointer can move onto it without hiding the tooltip.',
    demos: [
      {
        title: 'Hover and focus hints',
        description:
          'Triggers can be buttons, icon buttons or links via asChild. Each tooltip declares its own placement and content; moving the pointer onto the tooltip keeps it visible.',
        code: `<Tooltip>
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
</Tooltip>`,
        preview: <TooltipBasicDemo />,
      },
      {
        title: 'Open and close delays',
        description:
          'delayDuration controls the hover delay (focus is immediate), and closeDelay gives people time to move the pointer onto the tooltip before it hides.',
        code: `<Tooltip delayDuration={600} closeDelay={150}>
  <TooltipTrigger asChild>
    <Button variant="outline">Hover for 600 ms</Button>
  </TooltipTrigger>
  <TooltipContent>
    Shown after a 600 ms hover delay; focus opens it immediately.
  </TooltipContent>
</Tooltip>`,
        preview: <TooltipDelayDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          While open, the trigger references the tooltip through <code>aria-describedby</code> and
          the content has <code>role=&quot;tooltip&quot;</code>. The trigger keeps its own
          accessible name — the tooltip adds a description.
        </li>
        <li>
          Keyboard focus opens the tooltip immediately and blur hides it, so keyboard users see the
          hint without waiting. Focus the trigger in the demos with Tab and close with Escape.
        </li>
        <li>
          Touch pointers do not open the tooltip on hover, since there is no hover state on touch
          devices; provide visible text for information that is essential on mobile.
        </li>
        <li>
          Tooltips are for short, non-interactive hints. Put interactive content in Popover or
          Dialog instead.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The tooltip panel carries <code>kern-tooltip</code> and sits in a portal at{' '}
          <code>--kern-z-popover</code> with a maximum width of 18rem.
        </li>
        <li>
          It inverts the theme: background <code>--kern-text</code> and text <code>--kern-bg</code>,
          so it reads clearly on both light and dark surfaces, with <code>--kern-shadow-md</code>.
        </li>
        <li>
          The scale-in animation is disabled under <code>prefers-reduced-motion: reduce</code>;
          forced-colours mode adds a CanvasText border.
        </li>
      </ul>
    ),
  },

  'dropdown-menu': {
    intro:
      'DropdownMenu is an accessible action menu anchored to a trigger. Compose it from DropdownMenuTrigger, DropdownMenuContent and items, labels, groups, separators, checkbox items and radio groups. Navigation uses arrow keys, Home/End and typeahead; Escape closes the menu and returns focus to the trigger, and onSelect can call preventDefault to keep the menu open.',
    apiComponent: 'DropdownMenu',
    propsNote:
      'DropdownMenu controls open state (open, defaultOpen, onOpenChange), placement, offset and viewport padding. DropdownMenuContent accepts closeOnEscape and closeOnOutsideClick. Items support icon, shortcut, destructive, disabled and onSelect (with an event you can preventDefault); checkbox items take checked / defaultChecked / onCheckedChange; radio items live inside DropdownMenuRadioGroup with value / defaultValue / onValueChange.',
    demos: [
      {
        title: 'Action menu with groups, icons and shortcuts',
        description:
          'Open with click, Enter, Space or ArrowDown (ArrowUp focuses the last item). Arrow keys and typeahead move between enabled items, disabled items are skipped, and choosing an item closes the menu and returns focus to the trigger.',
        code: `<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Actions</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>Workspace</DropdownMenuLabel>
    <DropdownMenuGroup>
      <DropdownMenuItem icon={<PlusIcon />} shortcut="⌘E">New domain</DropdownMenuItem>
      <DropdownMenuItem icon={<DownloadIcon />} shortcut="⌘D">Export report</DropdownMenuItem>
      <DropdownMenuItem disabled>Archive</DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuItem destructive icon={<TrashIcon />}>Delete workspace</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
        preview: <DropdownMenuBasicDemo />,
      },
      {
        title: 'Checkbox and radio items',
        description:
          'Control checkbox and radio state from your component so selections persist across openings; the menu closes after each change and the summary updates.',
        code: `const [grid, setGrid] = useState(true);
const [theme, setTheme] = useState('system');

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">View options</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>Appearance</DropdownMenuLabel>
    <DropdownMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>
      Grid layout
    </DropdownMenuCheckboxItem>
    <DropdownMenuCheckboxItem checked={compact} onCheckedChange={setCompact} shortcut="⌘K">
      Compact rows
    </DropdownMenuCheckboxItem>
    <DropdownMenuSeparator />
    <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
      <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuContent>
</DropdownMenu>`,
        preview: <DropdownMenuSelectionDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The trigger has <code>aria-haspopup=&quot;menu&quot;</code> and <code>aria-expanded</code>
          ; the content is a <code>role=&quot;menu&quot;</code> labelled by the trigger. Items use{' '}
          <code>role=&quot;menuitem&quot;</code>, checkbox items{' '}
          <code>role=&quot;menuitemcheckbox&quot;</code> with <code>aria-checked</code>, and radio
          items <code>role=&quot;menuitemradio&quot;</code> with <code>aria-checked</code>.
        </li>
        <li>
          Keyboard: ArrowDown/ArrowUp open the menu focusing the first/last enabled item, move with
          wrapping inside the menu, Home/End jump to the edges, typing letters performs typeahead,
          Enter/Space activate the focused item and Escape closes and restores focus to the trigger.
          Tab closes the menu and moves on.
        </li>
        <li>
          Clicking an item runs <code>onSelect</code>; call <code>preventDefault()</code> on the
          select event to keep the menu open. Disabled items are skipped by clicks, focus and
          keyboard navigation.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The panel carries <code>kern-dropdown-menu</code> in a portal; groups, labels, separators,
          icons, indicators and shortcuts each have their own element class for targeted styling.
        </li>
        <li>
          Items use <code>--kern-surface-sunken</code> for hover and focus highlights,{' '}
          <code>--kern-accent</code> for checkbox/radio indicators, <code>--kern-danger</code> for
          destructive items and <code>--kern-text-muted</code> for labels and shortcuts.
        </li>
        <li>
          The panel has a short scale-in animation, removed under{' '}
          <code>prefers-reduced-motion: reduce</code>; forced-colours mode outlines the focused
          item.
        </li>
      </ul>
    ),
  },

  dialog: {
    intro:
      'Dialog is a modal window rendered in a portal above the page. It traps focus inside the content, locks page scrolling, closes on Escape or an overlay click, wires its title and description through ARIA, and restores focus to the previously focused element — usually the trigger — when it closes.',
    apiComponent: 'Dialog',
    propsNote:
      'Dialog controls open state (open, defaultOpen, onOpenChange). DialogTrigger renders a button or merges into a child with asChild. DialogContent accepts showCloseButton, closeLabel, closeOnEscape, closeOnOutsideClick and aria-label, and forwards its ref. DialogTitle and DialogDescription automatically provide the dialog’s accessible name and description.',
    demos: [
      {
        title: 'Form dialog with header, body and footer',
        description:
          'Opening the dialog focuses the first control, Tab and Shift+Tab cycle inside it, and Escape, the close button, Cancel or Save closes it and returns focus to the trigger.',
        code: `<Dialog>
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
</Dialog>`,
        preview: <DialogBasicDemo />,
      },
      {
        title: 'Confirmation without a corner close button',
        description:
          'Pass showCloseButton={false} for destructive confirmations where the footer actions make the choice explicit. DialogClose with asChild turns any button into a close action.',
        code: `<Dialog>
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
</Dialog>`,
        preview: <DialogConfirmDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The content is a <code>role=&quot;dialog&quot;</code> with{' '}
          <code>aria-modal=&quot;true&quot;</code>. <code>DialogTitle</code> and{' '}
          <code>DialogDescription</code> provide <code>aria-labelledby</code> and{' '}
          <code>aria-describedby</code> automatically; pass <code>aria-label</code> on{' '}
          <code>DialogContent</code> to name a dialog without a title.
        </li>
        <li>
          Focus is trapped inside the content: Tab and Shift+Tab cycle through focusable elements
          and initial focus moves to the first control. When the dialog closes, focus returns to the
          element that was focused before it opened.
        </li>
        <li>
          Escape, a pointer press outside the content (including the overlay) and the built-in close
          button dismiss the dialog; use <code>closeOnEscape</code> and{' '}
          <code>closeOnOutsideClick</code> to disable either for confirmations.
        </li>
        <li>
          Page scrolling is locked while open and restored afterwards; the close button is named by{' '}
          <code>closeLabel</code> (default “Close”).
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The overlay and panel are siblings in a portal above the page: the overlay uses{' '}
          <code>--kern-overlay</code> at <code>--kern-z-dialog</code>, the panel sits one layer
          above it, centred, with a maximum width of 32rem and a viewport-clamped height.
        </li>
        <li>
          Panel surfaces use <code>--kern-surface-raised</code>, <code>--kern-border</code>,{' '}
          <code>--kern-radius-xl</code> and <code>--kern-shadow-lg</code>. Titles, descriptions,
          headers, footers and the close button have dedicated classes.
        </li>
        <li>
          The overlay fade and panel entrance are removed under{' '}
          <code>prefers-reduced-motion: reduce</code>; forced-colours mode draws system borders and
          focus outlines.
        </li>
      </ul>
    ),
  },

  alert: {
    intro:
      'Alert shows a prominent message inline with the page. It comes in five semantic tones — neutral, info, success, warning and danger — supports an optional decorative icon and composes AlertTitle with AlertDescription. The root renders with role="alert" by default so assistive technology announces it when it appears.',
    apiComponent: 'Alert',
    propsNote:
      'Alert renders a <div> with role="alert" by default; pass role="status" for non-urgent messages. tone selects the colour family and icon renders a decorative icon before the body. AlertTitle and AlertDescription are plain divs with their own classes, so long messages can use paragraphs and actions freely.',
    demos: [
      {
        title: 'Tones, titles and descriptions',
        description:
          'Each tone resolves to a semantic token family for its soft background, border and title colour. Icons are optional and hidden from assistive technology.',
        code: `<Alert tone="info">
  <AlertTitle>New region available</AlertTitle>
  <AlertDescription>Asia Pacific (Tokyo) can now be selected for new workspaces.</AlertDescription>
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
</Alert>`,
        preview: <AlertTonesDemo />,
      },
      {
        title: 'Inline actions and status messages',
        description:
          'The body accepts buttons and links after the description. Override role="status" for a polite, non-urgent confirmation.',
        code: `<Alert tone="warning">
  <AlertTitle>Domain verification pending</AlertTitle>
  <AlertDescription>
    Add the TXT record we generated to finish verifying acme.dev.
  </AlertDescription>
  <Button size="sm" variant="outline">Re-run check</Button>
  <Button size="sm" variant="ghost">Copy record</Button>
</Alert>

<Alert tone="success" role="status">
  <AlertDescription>Changes saved and published.</AlertDescription>
</Alert>`,
        preview: <AlertInlineDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The root has <code>role=&quot;alert&quot;</code> by default, so screen readers announce it
          when it appears. Use a plain component for static notices that are always on the page, or
          pass <code>role=&quot;status&quot;</code> for polite, non-urgent confirmations.
        </li>
        <li>
          Titles should say what happened in words — colour and icons are never the only signal. The{' '}
          <code>icon</code> slot is wrapped in <code>aria-hidden</code> because it is decorative.
        </li>
        <li>
          Alerts do not move focus. When an alert appears after a form submission, keep the trigger
          in place and associate the error with the field using Field or{' '}
          <code>aria-describedby</code> as well.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The root carries <code>data-tone</code> (<code>neutral</code>, <code>info</code>,{' '}
          <code>success</code>, <code>warning</code>, <code>danger</code>); title, description, icon
          and body have dedicated element classes.
        </li>
        <li>
          Each tone maps to its token family (<code>--kern-info</code>,{' '}
          <code>--kern-info-soft</code>, and so on) for the border, accent edge, soft background and
          title colour. Override a token family once to restyle alerts, badges and toasts together.
        </li>
        <li>
          In forced-colours mode the alert swaps to CanvasText borders and a Highlight accent edge
          so it stays distinguishable.
        </li>
      </ul>
    ),
  },

  avatar: {
    intro:
      'Avatar is a circular identity badge that shows an image with an initials fallback. Compose it from AvatarImage and AvatarFallback: the fallback stays visible while the image loads and takes over again if the image fails, so there is never an empty circle.',
    apiComponent: 'Avatar',
    propsNote:
      'Avatar renders a <span> and accepts HTML attributes; size sets the diameter and the fallback text size. AvatarImage accepts native img attributes — always pass alt — and reacts to load and error events. AvatarFallback accepts span attributes and unmounts once the image has loaded successfully.',
    demos: [
      {
        title: 'Sizes and initials',
        description:
          'Three diameters are available. Fallback text is uppercased and centred, so initials or short counts like +3 work well.',
        code: `<Avatar size="sm">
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
</Avatar>`,
        preview: <AvatarSizesDemo />,
      },
      {
        title: 'Image with fallback and error recovery',
        description:
          'The fallback shows while the image loads and stays if it fails: the first avatar loaded, the second image is broken, and the third has no image at all.',
        code: `<Avatar size="lg">
  <AvatarImage src="/avatars/ada.png" alt="Ada Lovelace" />
  <AvatarFallback>AL</AvatarFallback>
</Avatar>

<Avatar size="lg">
  <AvatarImage src="/avatars/missing.png" alt="Broken avatar" />
  <AvatarFallback>BA</AvatarFallback>
</Avatar>

<Avatar size="lg">
  <AvatarFallback>NO</AvatarFallback>
</Avatar>`,
        preview: <AvatarImageDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          Always provide a meaningful <code>alt</code> on <code>AvatarImage</code> — the person’s
          name, not “avatar” or “profile picture”. When the avatar is purely decorative next to a
          visible name, pass <code>alt=&quot;&quot;</code>.
        </li>
        <li>
          The initials fallback is plain text; once the image loads it is removed from the DOM, so
          screen readers hear one description rather than a name repeated twice.
        </li>
        <li>
          If an avatar triggers a menu or link, put the interactive element around it and keep its
          accessible name separate from the image — do not make the avatar itself the only target.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The root carries <code>data-size</code> (<code>sm</code>, <code>md</code>, <code>lg</code>
          ) and sets the diameter through a local CSS variable; images fill the circle with{' '}
          <code>object-fit: cover</code>.
        </li>
        <li>
          The fallback uses <code>--kern-surface-sunken</code> and <code>--kern-text-muted</code>{' '}
          with the sans font at semibold weight; override those tokens to match your brand.
        </li>
        <li>
          Forced-colours mode adds a CanvasText border so the circle remains visible on any
          background.
        </li>
      </ul>
    ),
  },

  skeleton: {
    intro:
      'Skeleton is an animated placeholder shown while content loads. It is a simple div hidden from assistive technology; set its width and height through style or className and pick a corner radius to mirror the shape of the content that will replace it.',
    apiComponent: 'Skeleton',
    propsNote:
      'Skeleton renders a <div> with aria-hidden="true" and accepts standard HTML attributes. width and height come from style or className. rounded picks the corner radius: none, sm, md, lg or full (for circles and pills).',
    demos: [
      {
        title: 'Profile card placeholder',
        description:
          'A circular skeleton for an avatar sits beside two lines of text. Match the placeholder to the real layout so content does not jump when it loads.',
        code: `<div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', maxWidth: '22rem' }}>
  <Skeleton rounded="full" style={{ width: 48, height: 48, flex: 'none' }} />
  <div style={{ display: 'flex', flex: 1, flexDirection: 'column', gap: '0.5rem' }}>
    <Skeleton rounded="md" style={{ width: '45%', height: 14 }} />
    <Skeleton rounded="md" style={{ width: '70%', height: 12 }} />
  </div>
</div>`,
        preview: <SkeletonProfileDemo />,
      },
      {
        title: 'Text lines, buttons and badges',
        description:
          'Combine radii and heights for different elements: full-width lines for copy, a rounded-lg block for a button and a full pill for a badge.',
        code: `<div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxWidth: '24rem' }}>
  <Skeleton rounded="md" style={{ width: '100%', height: 12 }} />
  <Skeleton rounded="md" style={{ width: '92%', height: 12 }} />
  <Skeleton rounded="md" style={{ width: '76%', height: 12 }} />
  <Skeleton rounded="lg" style={{ width: '7rem', height: '2.25rem' }} />
  <Skeleton rounded="full" style={{ width: '3.5rem', height: '1.25rem' }} />
</div>`,
        preview: <SkeletonContentDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          Skeletons are visual only and carry <code>aria-hidden=&quot;true&quot;</code>. They do not
          announce loading by themselves: put <code>aria-busy=&quot;true&quot;</code> on the region
          that is loading and use a live region or status message for the outcome.
        </li>
        <li>
          When a skeleton replaces content that takes a long time, keep the loading state readable
          for screen readers — for example a visually hidden “Loading domains…” text next to the
          placeholders.
        </li>
        <li>
          Under <code>prefers-reduced-motion: reduce</code> the shimmer stops and the skeleton
          becomes a static block, so it stays informative without motion.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The root carries <code>data-rounded</code>; sizes come from your style or className. The
          default is a 0.75rem high block with the <code>md</code> radius.
        </li>
        <li>
          The base uses <code>--kern-surface-sunken</code> and the shimmer gradient mixes{' '}
          <code>--kern-border</code> into the background with <code>background-position</code>{' '}
          animation.
        </li>
        <li>
          Forced-colours mode adds a CanvasText border so placeholders remain visible when
          backgrounds are overridden.
        </li>
      </ul>
    ),
  },

  separator: {
    intro:
      'Separator draws a thin dividing line between groups of content. By default it is a semantic role="separator" with aria-orientation; pass decorative when the division is purely visual, and it is hidden from assistive technology while still rendering the line.',
    apiComponent: 'Separator',
    propsNote:
      'Separator renders a <div> and accepts HTML attributes. orientation picks horizontal or vertical. decorative turns the semantic separator into a purely visual divider (role="none" and aria-hidden="true").',
    demos: [
      {
        title: 'Horizontal divider',
        description: 'Separates groups of content in a column with a subtle 1px border token.',
        code: `<div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '24rem' }}>
  <div>
    <strong>Account settings</strong>
    <p>Manage your profile, email and password.</p>
  </div>
  <Separator />
  <div>
    <strong>Notifications</strong>
    <p>Choose which emails and alerts you receive.</p>
  </div>
</div>`,
        preview: <SeparatorHorizontalDemo />,
      },
      {
        title: 'Vertical divider in a toolbar',
        description:
          'In a flex row the vertical separator stretches to the row height; the second one is decorative and only contributes the visual line.',
        code: `<div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', height: '2.5rem' }}>
  <span>Account</span>
  <Separator orientation="vertical" />
  <span>Billing</span>
  <Separator orientation="vertical" decorative />
  <span>Team</span>
</div>`,
        preview: <SeparatorVerticalDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          By default the element has <code>role=&quot;separator&quot;</code> and{' '}
          <code>aria-orientation</code> set to match <code>orientation</code>, so assistive
          technology can perceive the division between groups.
        </li>
        <li>
          Use <code>decorative</code> when the spacing already communicates the grouping (for
          example between icon buttons in a toolbar). The element then gets{' '}
          <code>role=&quot;none&quot;</code> and <code>aria-hidden=&quot;true&quot;</code>.
        </li>
        <li>
          A vertical separator needs a sized cross axis; inside a flex row{' '}
          <code>align-self: stretch</code> lets it fill the row height. It never adds a tab stop.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The root carries <code>kern-separator</code> and <code>data-orientation</code>; horizontal
          dividers are 1px tall and full width, vertical ones are 1px wide with a minimum height of
          1em.
        </li>
        <li>
          The line colour is <code>--kern-border</code>; override that token or the element class to
          make separators stronger or softer.
        </li>
        <li>
          Forced-colours mode swaps the line to CanvasText so it remains visible in high-contrast
          themes.
        </li>
      </ul>
    ),
  },

  tabs: {
    intro:
      'Tabs switch between panels of content. Compose TabsList, TabsTrigger and TabsContent; triggers use roving tabindex so only the active tab is in the page tab order, Arrow keys and Home/End move between enabled triggers, and each panel is wired to its trigger with aria-controls and aria-labelledby.',
    apiComponent: 'Tabs',
    propsNote:
      'Tabs controls value / defaultValue / onValueChange, orientation (horizontal or vertical) and activationMode (automatic selects as focus moves; manual waits for Enter or Space). TabsList and TabsContent accept div attributes; TabsTrigger accepts button attributes and requires value, which links it to the TabsContent with the same value. Ids are generated automatically.',
    demos: [
      {
        title: 'Horizontal tabs with form panels',
        description:
          'The active trigger is selected and in the tab order; others have tabIndex -1. Panel content is hidden when inactive, so focus never lands in an invisible field.',
        code: `<Tabs defaultValue="account">
  <TabsList aria-label="Settings">
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
    <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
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
</Tabs>`,
        preview: <TabsBasicDemo />,
      },
      {
        title: 'Vertical tabs with manual activation',
        description:
          'orientation="vertical" lays the tablist beside the panels. With activationMode="manual", arrow keys move focus and Enter or Space selects the focused tab.',
        code: `<Tabs defaultValue="general" orientation="vertical" activationMode="manual">
  <TabsList aria-label="Workspace settings">
    <TabsTrigger value="general">General</TabsTrigger>
    <TabsTrigger value="security">Security</TabsTrigger>
    <TabsTrigger value="notifications">Notifications</TabsTrigger>
  </TabsList>
  <TabsContent value="general">Workspace name, region and default time zone.</TabsContent>
  <TabsContent value="security">Single sign-on, session length and API tokens.</TabsContent>
  <TabsContent value="notifications">Who receives outage alerts and weekly reports.</TabsContent>
</Tabs>`,
        preview: <TabsVerticalDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          The list is a <code>role=&quot;tablist&quot;</code> with <code>aria-orientation</code>;
          triggers are buttons with <code>role=&quot;tab&quot;</code>, <code>aria-selected</code>{' '}
          and <code>aria-controls</code>, and panels have <code>role=&quot;tabpanel&quot;</code>{' '}
          with <code>aria-labelledby</code> pointing back at the trigger. Give the tablist an{' '}
          <code>aria-label</code> or <code>aria-labelledby</code>.
        </li>
        <li>
          Roving tabindex keeps one tab stop per list: the selected trigger has{' '}
          <code>tabIndex=0</code>, the rest <code>-1</code>. ArrowRight/ArrowLeft (or ArrowDown/Up)
          wrap between enabled triggers, Home and End jump to the first and last, and disabled tabs
          are skipped.
        </li>
        <li>
          In the default <code>automatic</code> activation mode moving focus also selects the tab.
          Use <code>manual</code> when switching panels is expensive, so people can browse tabs and
          activate one with Enter or Space.
        </li>
        <li>
          Inactive panels are hidden with the native <code>hidden</code> attribute and panels are
          focusable (<code>tabIndex=0</code>) so keyboard users can scroll long content after the
          tablist.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The root carries <code>kern-tabs</code> and <code>data-orientation</code>; the list sits
          on <code>--kern-surface-sunken</code> with a border and rounded corners, and each trigger
          exposes its active state through <code>aria-selected</code>.
        </li>
        <li>
          The active trigger lifts onto <code>--kern-surface</code> with <code>--kern-border</code>{' '}
          and <code>--kern-shadow-sm</code>; inactive triggers use <code>--kern-text-muted</code>.
          Focus rings come from <code>--kern-focus-ring</code>.
        </li>
        <li>
          Orientation switches the root, list and layout automatically. Transitions are removed
          under <code>prefers-reduced-motion: reduce</code>, and forced-colours mode outlines
          focused and selected triggers.
        </li>
      </ul>
    ),
  },

  accordion: {
    intro:
      'Accordion stacks collapsible sections. In single mode at most one item is open — set collapsible to let people close it — while multiple mode toggles items independently. Triggers are native buttons wired to their regions with aria-expanded and aria-controls, so Enter and Space work without custom key handling.',
    apiComponent: 'Accordion',
    propsNote:
      'Accordion controls type (single or multiple), value / defaultValue / onValueChange, collapsible (single mode only), disabled and className. In single mode the value is string | null; in multiple mode it is string[]. AccordionItem requires value and accepts disabled; AccordionTrigger and AccordionContent are button and div elements wired with generated ids.',
    demos: [
      {
        title: 'Single collapsible accordion',
        description:
          'One item is open at a time. Because collapsible is set, clicking the open trigger closes it; the disabled item stays visible but cannot be opened.',
        code: `<Accordion defaultValue="what" collapsible>
  <AccordionItem value="what">
    <AccordionTrigger>What is Kern UI?</AccordionTrigger>
    <AccordionContent>
      A React component pack with a CSS-first core — accessible, typed and themed with plain custom properties.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="tokens">
    <AccordionTrigger>Can I customize the theme?</AccordionTrigger>
    <AccordionContent>
      Override any --kern-* token on :root or on a subtree, then switch light, dark and system modes
      with the data-kern-theme attribute.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="legacy" disabled>
    <AccordionTrigger>Legacy plans</AccordionTrigger>
    <AccordionContent>Legacy plan settings are no longer available.</AccordionContent>
  </AccordionItem>
</Accordion>`,
        preview: <AccordionSingleDemo />,
      },
      {
        title: 'Multiple open items',
        description:
          'With type="multiple" the value is a string[] and each item toggles independently — useful for FAQs where comparing sections helps.',
        code: `<Accordion type="multiple" defaultValue={['domains', 'reports']}>
  <AccordionItem value="domains">
    <AccordionTrigger>Domain checks</AccordionTrigger>
    <AccordionContent>DNS, TLS and email records are checked every five minutes from three regions.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="reports">
    <AccordionTrigger>Weekly reports</AccordionTrigger>
    <AccordionContent>Client-ready PDF summaries arrive every Monday at 09:00 in your workspace time zone.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="alerts">
    <AccordionTrigger>Alert channels</AccordionTrigger>
    <AccordionContent>Route outages to email, SMS or a webhook and escalate when an incident stays open.</AccordionContent>
  </AccordionItem>
</Accordion>`,
        preview: <AccordionMultipleDemo />,
      },
    ],
    accessibility: (
      <ul>
        <li>
          Triggers are native <code>&lt;button&gt;</code> elements with <code>aria-expanded</code>{' '}
          and <code>aria-controls</code> pointing at the content region; the region has{' '}
          <code>role=&quot;region&quot;</code> and <code>aria-labelledby</code> pointing back at the
          trigger. Enter and Space toggle natively.
        </li>
        <li>
          Closed content uses the native <code>hidden</code> attribute, so it is removed from the
          accessibility tree and from the tab order while inactive. Moving between open sections is
          not hijacked — Tab goes through triggers in document order.
        </li>
        <li>
          In single mode clicking the open item keeps it open unless <code>collapsible</code> is
          set. Use <code>collapsible</code> with no <code>defaultValue</code> to start with every
          section closed.
        </li>
        <li>
          <code>disabled</code> on the accordion disables every trigger, while <code>disabled</code>{' '}
          on an item disables only that trigger and marks the item with <code>data-disabled</code>.
        </li>
      </ul>
    ),
    theming: (
      <ul>
        <li>
          The root carries <code>kern-accordion</code> and <code>data-disabled</code>; each item
          wraps a border-bottom and exposes <code>data-state</code> (<code>open</code> or{' '}
          <code>closed</code>) plus <code>data-disabled</code>.
        </li>
        <li>
          The trigger shows a chevron that rotates via <code>[aria-expanded=&apos;true&apos;]</code>
          . Text uses <code>--kern-text</code>, hover uses <code>--kern-accent</code>, and content
          uses <code>--kern-text-muted</code>.
        </li>
        <li>
          Open content fades in with a short animation, removed under{' '}
          <code>prefers-reduced-motion: reduce</code>. Forced-colours mode outlines the focused
          trigger.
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
