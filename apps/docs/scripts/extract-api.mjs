import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { withCustomConfig } from 'react-docgen-typescript';

// Components that appear in the public API reference, in the order their
// pages expect them. Anything else the parser finds (icons, internal slots)
// is ignored.
const PUBLIC_COMPONENTS = [
  'ThemeProvider',
  'Button',
  'IconButton',
  'Spinner',
  'Field',
  'FieldGroup',
  'Label',
  'Checkbox',
  'CheckboxGroup',
  'Radio',
  'RadioGroup',
  'Switch',
  'Input',
  'Textarea',
  'Card',
  'CardHeader',
  'CardTitle',
  'CardDescription',
  'CardContent',
  'CardFooter',
  'Badge',
  'ToggleGroup',
  'ToggleGroupItem',
  'NumberInput',
  'PasswordInput',
  'SearchInput',
  'Popover',
  'Tooltip',
  'DropdownMenu',
  'Dialog',
  'Select',
  'Combobox',
  'ToastProvider',
  'Tabs',
  'Accordion',
  'Alert',
  'Avatar',
  'Skeleton',
  'Separator',
];

const docsRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = resolve(docsRoot, '../..');

const parser = withCustomConfig(resolve(docsRoot, 'tsconfig.json'), {
  savePropValueAsString: true,
  shouldExtractLiteralValuesFromEnum: true,
  shouldRemoveUndefinedFromOptional: true,
  // Only document props declared by Kern UI. Native attributes inherited from
  // React's HTML types are summarised in the page copy instead of listed row
  // by row.
  propFilter: (prop) => {
    if (prop.parent) return !/node_modules/.test(prop.parent.fileName);
    return true;
  },
});

function collectTsx(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return collectTsx(path);
    return entry.isFile() && entry.name.endsWith('.tsx') ? [path] : [];
  });
}

// Absolute globs are unreliable across docgen versions, so pass real files.
const sourceFiles = [
  ...collectTsx(resolve(repoRoot, 'packages/ui/src/components')),
  resolve(repoRoot, 'packages/ui/src/theme/ThemeProvider.tsx'),
];

const docs = parser.parse(sourceFiles);

// docgen reports string-literal unions as `{ name: 'enum', value: [...] }`;
// render them the way a developer would write the type by hand.
function formatType(type) {
  if (type.name === 'enum' && Array.isArray(type.value) && type.value.length > 0) {
    return type.value.map((member) => member.value).join(' | ');
  }
  return type.name;
}

const api = {};

for (const doc of docs) {
  const name = doc.displayName;
  if (!PUBLIC_COMPONENTS.includes(name) || api[name]) continue;

  api[name] = {
    description: doc.description,
    props: Object.values(doc.props).map((prop) => ({
      name: prop.name,
      description: prop.description,
      required: prop.required,
      type: formatType(prop.type),
      defaultValue: prop.defaultValue ? prop.defaultValue.value : null,
    })),
  };
}

const missing = PUBLIC_COMPONENTS.filter((name) => !api[name]);
if (missing.length > 0) {
  console.error(`No documentation found for: ${missing.join(', ')}`);
  process.exitCode = 1;
}

const outputDir = resolve(docsRoot, 'generated');
mkdirSync(outputDir, { recursive: true });
writeFileSync(resolve(outputDir, 'api.json'), `${JSON.stringify(api, null, 2)}\n`);

const propCount = Object.values(api).reduce((total, entry) => total + entry.props.length, 0);
console.log(`Extracted ${propCount} props for ${Object.keys(api).length} components.`);
