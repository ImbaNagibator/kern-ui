export const CATEGORIES = ['Theming', 'Buttons', 'Feedback', 'Forms', 'Layout'] as const;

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
    slug: 'field',
    name: 'Field',
    category: 'Forms',
    summary: 'Wires a label, description, error and required state to any control through context.',
    source: 'packages/ui/src/components/Field/Field.tsx',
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
    slug: 'textarea',
    name: 'Textarea',
    category: 'Forms',
    summary: 'Multi-line text input with auto-resize and a character counter.',
    source: 'packages/ui/src/components/Textarea/Textarea.tsx',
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
