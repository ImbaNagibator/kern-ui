export const CATEGORIES = [
  'Theming',
  'Buttons',
  'Feedback',
  'Forms',
  'Overlays',
  'Navigation',
  'Display',
  'Layout',
] as const;

export type ComponentCategory = (typeof CATEGORIES)[number];

export interface CatalogEntry {
  slug: string;
  name: string;
  category: ComponentCategory;
  summary: string;
  /** Implementation file, relative to the repository root. */
  source: string;
}

export const CATALOG = [
  {
    slug: 'theme-provider',
    name: 'ThemeProvider',
    category: 'Theming',
    summary: 'Light, dark and system themes with persistence for the whole document.',
    source: 'packages/ui/src/theme/ThemeProvider.tsx',
  },
  {
    slug: 'button',
    name: 'Button',
    category: 'Buttons',
    summary: 'Six variants, three sizes, icons, loading state and asChild composition.',
    source: 'packages/ui/src/components/Button/Button.tsx',
  },
  {
    slug: 'icon-button',
    name: 'IconButton',
    category: 'Buttons',
    summary: 'Square icon-only action that requires an accessible label.',
    source: 'packages/ui/src/components/IconButton/IconButton.tsx',
  },
  {
    slug: 'spinner',
    name: 'Spinner',
    category: 'Feedback',
    summary: 'SVG loading indicator in four sizes, announced as a status by default.',
    source: 'packages/ui/src/components/Spinner/Spinner.tsx',
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'Feedback',
    summary: 'Status label in six tones, three variants, with dots and removable chips.',
    source: 'packages/ui/src/components/Badge/Badge.tsx',
  },
  {
    slug: 'toast',
    name: 'Toast',
    category: 'Feedback',
    summary:
      'ToastProvider and useToast for stacked, auto-dismissing notifications with actions and tones.',
    source: 'packages/ui/src/components/Toast/Toast.tsx',
  },
  {
    slug: 'alert',
    name: 'Alert',
    category: 'Feedback',
    summary:
      'Inline message with five semantic tones, optional icon, title and description and role="alert".',
    source: 'packages/ui/src/components/Alert/Alert.tsx',
  },
  {
    slug: 'field',
    name: 'Field',
    category: 'Forms',
    summary: 'Wires a label, description, error and required state to any control through context.',
    source: 'packages/ui/src/components/Field/Field.tsx',
  },
  {
    slug: 'field-group',
    name: 'FieldGroup',
    category: 'Forms',
    summary: 'Groups choice controls under one legend, description and error with shared state.',
    source: 'packages/ui/src/components/Field/FieldGroup.tsx',
  },
  {
    slug: 'label',
    name: 'Label',
    category: 'Forms',
    summary: 'Standalone form label with an optional required indicator.',
    source: 'packages/ui/src/components/Field/Label.tsx',
  },
  {
    slug: 'input',
    name: 'Input',
    category: 'Forms',
    summary: 'Single-line text input with sizes, affix slots, invalid state and a clear button.',
    source: 'packages/ui/src/components/Input/Input.tsx',
  },
  {
    slug: 'number-input',
    name: 'NumberInput',
    category: 'Forms',
    summary:
      'Locale-aware numeric field with stepper buttons, keyboard stepping, bounds and precision.',
    source: 'packages/ui/src/components/NumberInput/NumberInput.tsx',
  },
  {
    slug: 'password-input',
    name: 'PasswordInput',
    category: 'Forms',
    summary: 'Input with a show/hide toggle, aria-pressed state and an optional Caps Lock hint.',
    source: 'packages/ui/src/components/PasswordInput/PasswordInput.tsx',
  },
  {
    slug: 'search-input',
    name: 'SearchInput',
    category: 'Forms',
    summary: 'Search field with a search icon, loading spinner, clear button and Enter-to-search.',
    source: 'packages/ui/src/components/SearchInput/SearchInput.tsx',
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    category: 'Forms',
    summary: 'Multi-line text input with auto-resize and a character counter.',
    source: 'packages/ui/src/components/Textarea/Textarea.tsx',
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'Forms',
    summary:
      'Native checkbox with label, description, sizes, indeterminate state and group support.',
    source: 'packages/ui/src/components/Checkbox/Checkbox.tsx',
  },
  {
    slug: 'checkbox-group',
    name: 'CheckboxGroup',
    category: 'Forms',
    summary: 'Coordinates a list of checkboxes as a string[] with legend, description and errors.',
    source: 'packages/ui/src/components/Checkbox/CheckboxGroup.tsx',
  },
  {
    slug: 'radio-group',
    name: 'RadioGroup',
    category: 'Forms',
    summary:
      'Selects one value from Radio options with a legend, native arrow keys and form support.',
    source: 'packages/ui/src/components/Radio/RadioGroup.tsx',
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'Forms',
    summary: 'On/off toggle with role="switch", sizes, label positions, loading and Field support.',
    source: 'packages/ui/src/components/Switch/Switch.tsx',
  },
  {
    slug: 'toggle-group',
    name: 'ToggleGroup',
    category: 'Forms',
    summary:
      'Single or multiple two-state buttons backed by native radios or checkboxes, plus a segmented variant.',
    source: 'packages/ui/src/components/ToggleGroup/ToggleGroup.tsx',
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'Forms',
    summary:
      'Custom single-select listbox with a portal menu, keyboard navigation, descriptions and form support.',
    source: 'packages/ui/src/components/Select/Select.tsx',
  },
  {
    slug: 'combobox',
    name: 'Combobox',
    category: 'Forms',
    summary:
      'Searchable select with client or async filtering, loading state, clear button and keyboard navigation.',
    source: 'packages/ui/src/components/Combobox/Combobox.tsx',
  },
  {
    slug: 'popover',
    name: 'Popover',
    category: 'Overlays',
    summary:
      'Anchored floating panel with twelve placements, flip/shift, outside-click and Escape dismissal.',
    source: 'packages/ui/src/components/Popover/Popover.tsx',
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'Overlays',
    summary:
      'Short hover and focus hint with open/close delays, Escape dismissal and aria-describedby wiring.',
    source: 'packages/ui/src/components/Tooltip/Tooltip.tsx',
  },
  {
    slug: 'dropdown-menu',
    name: 'DropdownMenu',
    category: 'Overlays',
    summary:
      'Action menu with groups, labels, separators, checkbox and radio items, typeahead and full keyboard support.',
    source: 'packages/ui/src/components/DropdownMenu/DropdownMenu.tsx',
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    category: 'Overlays',
    summary:
      'Modal dialog with focus trap, scroll lock, Escape and overlay dismissal, ARIA title wiring and focus return.',
    source: 'packages/ui/src/components/Dialog/Dialog.tsx',
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    summary:
      'Tabbed panels with roving tabindex, arrow-key navigation, automatic or manual activation and ARIA wiring.',
    source: 'packages/ui/src/components/Tabs/Tabs.tsx',
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    category: 'Navigation',
    summary:
      'Collapsible sections in single (optionally collapsible) or multiple mode with aria-expanded and region wiring.',
    source: 'packages/ui/src/components/Accordion/Accordion.tsx',
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'Display',
    summary:
      'Circular identity badge with an image, sizes and an initials fallback for loading or errors.',
    source: 'packages/ui/src/components/Avatar/Avatar.tsx',
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    category: 'Display',
    summary: 'Animated loading placeholder with reduced-motion support and five corner radii.',
    source: 'packages/ui/src/components/Skeleton/Skeleton.tsx',
  },
  {
    slug: 'separator',
    name: 'Separator',
    category: 'Display',
    summary: 'Horizontal or vertical divider, semantic by default or hidden when decorative.',
    source: 'packages/ui/src/components/Separator/Separator.tsx',
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'Layout',
    summary:
      'Composable surface with three elevations, interactive and selected states, and asChild.',
    source: 'packages/ui/src/components/Card/Card.tsx',
  },
] as const satisfies readonly CatalogEntry[];

export type CatalogItem = (typeof CATALOG)[number];
export type ComponentSlug = CatalogItem['slug'];

const ITEMS: readonly CatalogItem[] = CATALOG;

export function getCatalogEntry(slug: string): CatalogItem | undefined {
  return ITEMS.find((entry) => entry.slug === slug);
}

export function getAdjacentComponents(slug: ComponentSlug): {
  previous?: CatalogItem;
  next?: CatalogItem;
} {
  const index = ITEMS.findIndex((entry) => entry.slug === slug);
  return {
    previous: index > 0 ? ITEMS[index - 1] : undefined,
    next: index >= 0 && index < ITEMS.length - 1 ? ITEMS[index + 1] : undefined,
  };
}

export function groupCatalogByCategory(): Array<{
  category: ComponentCategory;
  items: CatalogItem[];
}> {
  return CATEGORIES.map((category) => ({
    category,
    items: (CATALOG as readonly CatalogItem[]).filter((entry) => entry.category === category),
  })).filter((group) => group.items.length > 0);
}
