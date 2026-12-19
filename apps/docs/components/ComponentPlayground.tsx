'use client';

import { useEffect, useMemo, useState } from 'react';
import { LiveEditor, LiveError, LivePreview, LiveProvider } from 'react-live';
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
  ThemeProvider,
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
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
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
  Skeleton,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@kernui/ui';
import api from '../generated/api.json';
import type { ComponentSlug } from '../lib/catalog';
import { copyText } from '../lib/clipboard';
import {
  ArrowRightIcon,
  CheckIcon,
  DownloadIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
} from './demo-icons';

type Value = string | boolean | number;

interface Control {
  /** Prop name; also used as the URL parameter suffix (pg_<prop>). */
  prop: string;
  label?: string;
  /** Select options; omit for text or toggle controls. */
  options?: string[];
  /** 'text' for free-form strings, otherwise inferred (options → select, boolean → toggle). */
  kind?: 'text';
  default: Value;
}

const ICONS: Record<string, string> = {
  plus: 'PlusIcon',
  trash: 'TrashIcon',
  download: 'DownloadIcon',
  check: 'CheckIcon',
  arrow: 'ArrowRightIcon',
  search: 'SearchIcon',
};
const ICON_OPTIONS = ['none', 'plus', 'trash', 'download', 'check', 'arrow', 'search'];
const BUTTON_VARIANTS = ['solid', 'soft', 'outline', 'ghost', 'link', 'destructive'];
const SIZES = ['sm', 'md', 'lg'];

const CONTROLS: Record<ComponentSlug, Control[]> = {
  'theme-provider': [
    { prop: 'theme', options: ['light', 'system', 'dark'], default: 'dark' },
    { prop: 'children', label: 'label text', kind: 'text', default: 'Scoped preview' },
  ],
  button: [
    { prop: 'children', label: 'label', kind: 'text', default: 'Save changes' },
    { prop: 'variant', options: BUTTON_VARIANTS, default: 'solid' },
    { prop: 'size', options: SIZES, default: 'md' },
    { prop: 'loading', default: false },
    { prop: 'disabled', default: false },
    { prop: 'fullWidth', default: false },
    { prop: 'leftIcon', options: ICON_OPTIONS, default: 'none' },
    { prop: 'rightIcon', options: ICON_OPTIONS, default: 'none' },
  ],
  'icon-button': [
    { prop: 'label', label: 'aria-label', kind: 'text', default: 'Add item' },
    { prop: 'icon', options: ICON_OPTIONS.filter((name) => name !== 'none'), default: 'plus' },
    { prop: 'variant', options: BUTTON_VARIANTS, default: 'soft' },
    { prop: 'size', options: SIZES, default: 'md' },
    { prop: 'loading', default: false },
    { prop: 'disabled', default: false },
  ],
  spinner: [
    { prop: 'size', options: ['xs', 'sm', 'md', 'lg'], default: 'md' },
    { prop: 'decorative', label: 'label={null}', default: false },
    { prop: 'label', label: 'label text', kind: 'text', default: 'Loading' },
  ],
  badge: [
    { prop: 'children', label: 'label', kind: 'text', default: 'Operational' },
    {
      prop: 'tone',
      options: ['neutral', 'accent', 'success', 'warning', 'danger', 'info'],
      default: 'accent',
    },
    { prop: 'variant', options: ['soft', 'solid', 'outline'], default: 'soft' },
    { prop: 'size', options: ['sm', 'md'], default: 'md' },
    { prop: 'dot', default: true },
    { prop: 'removable', label: 'onRemove', default: false },
  ],
  field: [
    { prop: 'label', label: 'label', kind: 'text', default: 'Email' },
    {
      prop: 'description',
      label: 'description',
      kind: 'text',
      default: 'We only use it for release notes.',
    },
    { prop: 'error', label: 'error (empty = none)', kind: 'text', default: '' },
    { prop: 'required', default: true },
    { prop: 'disabled', default: false },
    { prop: 'hideLabel', default: false },
  ],
  label: [
    { prop: 'children', label: 'label', kind: 'text', default: 'Full name' },
    { prop: 'required', default: true },
  ],
  input: [
    { prop: 'size', options: SIZES, default: 'md' },
    { prop: 'invalid', default: false },
    { prop: 'disabled', default: false },
    { prop: 'readOnly', default: false },
    { prop: 'clearable', default: true },
    { prop: 'prefix', options: ['none', 'search'], default: 'search' },
    { prop: 'suffix', label: 'suffix (text)', kind: 'text', default: '' },
    { prop: 'placeholder', label: 'placeholder', kind: 'text', default: 'you@company.com' },
    { prop: 'defaultValue', label: 'defaultValue', kind: 'text', default: 'kern@example.com' },
  ],
  textarea: [
    { prop: 'size', options: SIZES, default: 'md' },
    { prop: 'rows', options: ['2', '3', '5'], default: '3' },
    { prop: 'invalid', default: false },
    { prop: 'disabled', default: false },
    { prop: 'autoResize', default: true },
    { prop: 'showCount', default: true },
    { prop: 'maxLength', options: ['120', '280', '500'], default: '280' },
    {
      prop: 'placeholder',
      label: 'placeholder',
      kind: 'text',
      default: 'Tell us what you are building…',
    },
    {
      prop: 'defaultValue',
      label: 'defaultValue',
      kind: 'text',
      default: 'Building a small email authentication tool.',
    },
  ],
  card: [
    { prop: 'variant', options: ['elevated', 'outline', 'sunken'], default: 'elevated' },
    { prop: 'interactive', default: false },
    { prop: 'selected', default: false },
    { prop: 'flush', default: false },
  ],
  'field-group': [
    { prop: 'label', label: 'label', kind: 'text', default: 'Privacy' },
    {
      prop: 'description',
      label: 'description',
      kind: 'text',
      default: 'Applies to your public profile.',
    },
    { prop: 'error', label: 'error (empty = none)', kind: 'text', default: '' },
    { prop: 'required', default: false },
    { prop: 'disabled', default: false },
    { prop: 'hideLabel', default: false },
    { prop: 'orientation', options: ['vertical', 'horizontal'], default: 'vertical' },
  ],
  checkbox: [
    { prop: 'label', label: 'label', kind: 'text', default: 'Email updates' },
    {
      prop: 'description',
      label: 'description',
      kind: 'text',
      default: 'Weekly digest, no spam.',
    },
    { prop: 'size', options: SIZES, default: 'md' },
    { prop: 'checked', label: 'defaultChecked', default: true },
    { prop: 'indeterminate', default: false },
    { prop: 'disabled', default: false },
    { prop: 'invalid', default: false },
  ],
  'checkbox-group': [
    { prop: 'label', label: 'label', kind: 'text', default: 'Notifications' },
    {
      prop: 'description',
      label: 'description',
      kind: 'text',
      default: 'Pick the channels you read.',
    },
    {
      prop: 'defaultValue',
      label: 'defaultValue',
      options: ['email', 'email,sms', 'none'],
      default: 'email',
    },
    { prop: 'orientation', options: ['vertical', 'horizontal'], default: 'vertical' },
    { prop: 'error', label: 'error message', default: false },
    { prop: 'required', default: false },
    { prop: 'disabled', default: false },
  ],
  'radio-group': [
    { prop: 'label', label: 'label', kind: 'text', default: 'Plan' },
    {
      prop: 'description',
      label: 'description',
      kind: 'text',
      default: 'Change or cancel any time.',
    },
    { prop: 'defaultValue', options: ['free', 'pro', 'team'], default: 'pro' },
    { prop: 'orientation', options: ['vertical', 'horizontal'], default: 'vertical' },
    { prop: 'error', label: 'error message', default: false },
    { prop: 'required', default: false },
    { prop: 'disabled', default: false },
    { prop: 'invalid', default: false },
  ],
  switch: [
    { prop: 'label', label: 'label', kind: 'text', default: 'Weekly digest' },
    { prop: 'description', label: 'description', kind: 'text', default: 'Sent every Friday.' },
    { prop: 'size', options: SIZES, default: 'md' },
    { prop: 'labelPosition', options: ['end', 'start'], default: 'end' },
    { prop: 'checked', label: 'defaultChecked', default: true },
    { prop: 'loading', default: false },
    { prop: 'disabled', default: false },
    { prop: 'invalid', default: false },
  ],
  'toggle-group': [
    { prop: 'label', label: 'label', kind: 'text', default: 'View' },
    {
      prop: 'description',
      label: 'description',
      kind: 'text',
      default: 'Choose how results are shown.',
    },
    { prop: 'type', options: ['single', 'multiple'], default: 'single' },
    {
      prop: 'defaultValue',
      label: 'defaultValue (comma list for multiple)',
      options: ['list', 'grid', 'table', 'list,grid', 'grid,table'],
      default: 'list',
    },
    { prop: 'variant', options: ['default', 'segmented'], default: 'default' },
    { prop: 'size', options: SIZES, default: 'md' },
    { prop: 'orientation', options: ['horizontal', 'vertical'], default: 'horizontal' },
    { prop: 'error', label: 'error message', default: false },
    { prop: 'required', default: false },
    { prop: 'disabled', default: false },
  ],
  'number-input': [
    { prop: 'size', options: SIZES, default: 'md' },
    { prop: 'defaultValue', label: 'defaultValue', options: ['2', '10', '199.5'], default: '2' },
    { prop: 'min', options: ['none', '0', '1', '-10'], default: '0' },
    { prop: 'max', options: ['none', '10', '100'], default: '10' },
    { prop: 'step', options: ['1', '0.1', '0.01', '5'], default: '1' },
    { prop: 'precision', options: ['auto', '0', '1', '2'], default: 'auto' },
    { prop: 'locale', options: ['auto', 'en-US', 'de-DE', 'ru-RU'], default: 'auto' },
    { prop: 'prefix', label: 'prefix (text)', kind: 'text', default: '' },
    { prop: 'suffix', label: 'suffix (text)', kind: 'text', default: '' },
    { prop: 'hideStepper', default: false },
    { prop: 'disabled', default: false },
    { prop: 'invalid', default: false },
    { prop: 'readOnly', default: false },
  ],
  'password-input': [
    {
      prop: 'defaultValue',
      label: 'defaultValue (text)',
      kind: 'text',
      default: 'correct-horse-battery',
    },
    { prop: 'size', options: SIZES, default: 'md' },
    { prop: 'defaultVisible', default: false },
    { prop: 'capsLockHint', default: true },
    { prop: 'showLabel', label: 'showLabel', kind: 'text', default: 'Show password' },
    { prop: 'hideLabel', label: 'hideLabel', kind: 'text', default: 'Hide password' },
    { prop: 'capsLockLabel', label: 'capsLockLabel', kind: 'text', default: 'Caps Lock is on' },
    { prop: 'clearable', default: false },
    { prop: 'invalid', default: false },
    { prop: 'disabled', default: false },
  ],
  'search-input': [
    { prop: 'defaultValue', label: 'defaultValue (text)', kind: 'text', default: 'spa' },
    {
      prop: 'placeholder',
      label: 'placeholder',
      kind: 'text',
      default: 'Search components, tokens, guides…',
    },
    { prop: 'size', options: SIZES, default: 'md' },
    { prop: 'loading', default: false },
    { prop: 'clearable', default: true },
    { prop: 'disabled', default: false },
    { prop: 'invalid', default: false },
  ],
  popover: [
    { prop: 'label', label: 'trigger label', kind: 'text', default: 'Open popover' },
    {
      prop: 'content',
      label: 'content text',
      kind: 'text',
      default: 'Invite teammates with this link.',
    },
    {
      prop: 'placement',
      options: [
        'top',
        'top-start',
        'top-end',
        'right',
        'right-start',
        'bottom',
        'bottom-start',
        'bottom-end',
        'left',
        'left-start',
      ],
      default: 'bottom',
    },
    { prop: 'offset', options: ['4', '8', '16'], default: '8' },
    { prop: 'defaultOpen', default: false },
  ],
  tooltip: [
    { prop: 'label', label: 'trigger label', kind: 'text', default: 'Delete draft' },
    {
      prop: 'content',
      label: 'content text',
      kind: 'text',
      default: 'This action cannot be undone.',
    },
    {
      prop: 'placement',
      options: [
        'top',
        'top-start',
        'top-end',
        'right',
        'bottom',
        'bottom-start',
        'bottom-end',
        'left',
      ],
      default: 'top',
    },
    { prop: 'delayDuration', options: ['0', '300', '600'], default: '300' },
    { prop: 'defaultOpen', default: false },
  ],
  'dropdown-menu': [
    { prop: 'label', label: 'trigger label', kind: 'text', default: 'Actions' },
    {
      prop: 'placement',
      options: ['bottom-start', 'bottom-end', 'top-start', 'top-end', 'right-start', 'left-start'],
      default: 'bottom-start',
    },
    { prop: 'defaultOpen', default: false },
  ],
  dialog: [
    { prop: 'trigger', label: 'trigger label', kind: 'text', default: 'Rename workspace' },
    { prop: 'title', label: 'title', kind: 'text', default: 'Rename workspace' },
    {
      prop: 'description',
      label: 'description',
      kind: 'text',
      default: 'Everyone in the workspace will see the new name.',
    },
    { prop: 'showCloseButton', label: 'showCloseButton', default: true },
    { prop: 'defaultOpen', default: false },
  ],
  select: [
    { prop: 'label', label: 'aria-label', kind: 'text', default: 'Plan' },
    { prop: 'placeholder', label: 'placeholder', kind: 'text', default: 'Select a plan…' },
    { prop: 'defaultValue', options: ['none', 'free', 'pro', 'team'], default: 'pro' },
    { prop: 'size', options: SIZES, default: 'md' },
    {
      prop: 'placement',
      options: ['bottom-start', 'bottom-end', 'top-start'],
      default: 'bottom-start',
    },
    { prop: 'invalid', default: false },
    { prop: 'disabled', default: false },
    { prop: 'defaultOpen', default: false },
  ],
  combobox: [
    { prop: 'label', label: 'aria-label', kind: 'text', default: 'Framework' },
    { prop: 'placeholder', label: 'placeholder', kind: 'text', default: 'Select a framework…' },
    {
      prop: 'searchPlaceholder',
      label: 'searchPlaceholder',
      kind: 'text',
      default: 'Search frameworks…',
    },
    { prop: 'defaultValue', options: ['none', 'react', 'vue', 'svelte'], default: 'react' },
    { prop: 'size', options: SIZES, default: 'md' },
    { prop: 'loading', default: false },
    { prop: 'clearable', default: true },
    { prop: 'invalid', default: false },
    { prop: 'disabled', default: false },
    { prop: 'defaultOpen', default: false },
  ],
  toast: [
    { prop: 'trigger', label: 'trigger label', kind: 'text', default: 'Show toast' },
    { prop: 'title', label: 'title', kind: 'text', default: 'Deployment finished' },
    {
      prop: 'description',
      label: 'description',
      kind: 'text',
      default: 'kern-ui is live on staging.',
    },
    {
      prop: 'tone',
      options: ['neutral', 'success', 'warning', 'danger', 'info'],
      default: 'success',
    },
    { prop: 'duration', options: ['3000', '5000', '0'], default: '5000' },
    {
      prop: 'actionLabel',
      label: 'action label (empty = none)',
      kind: 'text',
      default: 'View release',
    },
    {
      prop: 'position',
      options: ['bottom-right', 'bottom-left', 'top-right', 'top-left'],
      default: 'bottom-right',
    },
  ],
  alert: [
    { prop: 'tone', options: ['neutral', 'info', 'success', 'warning', 'danger'], default: 'info' },
    { prop: 'title', label: 'title', kind: 'text', default: 'Heads up' },
    {
      prop: 'description',
      label: 'description',
      kind: 'text',
      default: 'Your trial ends in three days.',
    },
    { prop: 'icon', label: 'icon (check mark)', default: true },
  ],
  avatar: [
    { prop: 'size', options: SIZES, default: 'md' },
    { prop: 'initials', label: 'fallback text', kind: 'text', default: 'AL' },
  ],
  skeleton: [
    { prop: 'rounded', options: ['none', 'sm', 'md', 'lg', 'full'], default: 'md' },
    { prop: 'width', label: 'width (css)', kind: 'text', default: '240px' },
    { prop: 'height', label: 'height (css)', kind: 'text', default: '16px' },
  ],
  separator: [
    { prop: 'orientation', options: ['horizontal', 'vertical'], default: 'horizontal' },
    { prop: 'decorative', default: false },
  ],
  tabs: [
    { prop: 'defaultValue', options: ['account', 'password', 'billing'], default: 'account' },
    { prop: 'orientation', options: ['horizontal', 'vertical'], default: 'horizontal' },
    { prop: 'activationMode', options: ['automatic', 'manual'], default: 'automatic' },
  ],
  accordion: [
    { prop: 'type', options: ['single', 'multiple'], default: 'single' },
    { prop: 'collapsible', default: false },
    {
      prop: 'defaultValue',
      label: 'defaultValue (single or comma list)',
      options: ['none', 'a', 'b', 'a,b'],
      default: 'a',
    },
    { prop: 'disabled', default: false },
  ],
};

const SCOPE = {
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
  ThemeProvider,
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
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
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
  Skeleton,
  Separator,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ArrowRightIcon,
  CheckIcon,
  DownloadIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
};

const API = api as Record<string, { props: Array<{ name: string; description: string }> }>;

function defaultsFor(slug: ComponentSlug): Record<string, Value> {
  const values: Record<string, Value> = {};
  for (const control of CONTROLS[slug]) values[control.prop] = control.default;
  return values;
}

const API_NAMES: Record<ComponentSlug, string> = {
  'theme-provider': 'ThemeProvider',
  button: 'Button',
  'icon-button': 'IconButton',
  spinner: 'Spinner',
  badge: 'Badge',
  field: 'Field',
  'field-group': 'FieldGroup',
  label: 'Label',
  input: 'Input',
  textarea: 'Textarea',
  checkbox: 'Checkbox',
  'checkbox-group': 'CheckboxGroup',
  'radio-group': 'RadioGroup',
  switch: 'Switch',
  'toggle-group': 'ToggleGroup',
  'number-input': 'NumberInput',
  'password-input': 'PasswordInput',
  'search-input': 'SearchInput',
  popover: 'Popover',
  tooltip: 'Tooltip',
  'dropdown-menu': 'DropdownMenu',
  dialog: 'Dialog',
  select: 'Select',
  combobox: 'Combobox',
  toast: 'ToastProvider',
  alert: 'Alert',
  avatar: 'Avatar',
  skeleton: 'Skeleton',
  separator: 'Separator',
  tabs: 'Tabs',
  accordion: 'Accordion',
  card: 'Card',
};

function descriptionFor(slug: ComponentSlug, prop: string): string {
  const name = API_NAMES[slug];
  return API[name]?.props.find((entry) => entry.name === prop)?.description ?? '';
}

function str(value: Value): string {
  return `"${String(value).replace(/"/g, "'").replace(/\s+/g, ' ')}"`;
}

function text(value: Value): string {
  return String(value)
    .replace(/[{}<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function iconJsx(name: string): string {
  const component = ICONS[name];
  return component ? `<${component} />` : '';
}

function attr(name: string, value: Value): string[] {
  return [`  ${name}=${str(value)}`];
}

function flags(names: Array<[string, Value]>): string[] {
  return names.filter(([, value]) => Boolean(value)).map(([name]) => `  ${name}`);
}

/** Builds a runnable react-live program for the current prop values. */
function buildBody(slug: ComponentSlug, v: Record<string, Value>): string {
  switch (slug) {
    case 'theme-provider': {
      return `<div data-kern-theme=${str(v.theme)} className="demo-island">
  <p className="demo-label">${text(v.children)}</p>
  <div className="demo-row">
    <Badge tone="accent">New</Badge>
    <Button size="sm">Save</Button>
    <Button size="sm" variant="outline">Cancel</Button>
  </div>
</div>`;
    }
    case 'button': {
      const lines = ['<Button', ...attr('variant', v.variant), ...attr('size', v.size)];
      lines.push(
        ...flags([
          ['loading', v.loading],
          ['disabled', v.disabled],
          ['fullWidth', v.fullWidth],
        ]),
      );
      if (iconJsx(String(v.leftIcon))) lines.push(`  leftIcon={${iconJsx(String(v.leftIcon))}}`);
      if (iconJsx(String(v.rightIcon))) lines.push(`  rightIcon={${iconJsx(String(v.rightIcon))}}`);
      lines.push(`>`, `  ${text(v.children) || 'Button'}`, `</Button>`);
      return lines.join('\n');
    }
    case 'icon-button': {
      const lines = [
        '<IconButton',
        ...attr('label', v.label),
        ...attr('variant', v.variant),
        ...attr('size', v.size),
      ];
      lines.push(
        ...flags([
          ['loading', v.loading],
          ['disabled', v.disabled],
        ]),
      );
      lines.push(`>`, `  ${iconJsx(String(v.icon)) || '<PlusIcon />'}`, `</IconButton>`);
      return lines.join('\n');
    }
    case 'spinner': {
      if (v.decorative) {
        return `<div className="demo-row">
  <Spinner size=${str(v.size)} label={null} />
  <span>Saving draft…</span>
</div>`;
      }
      return `<Spinner size=${str(v.size)} label=${str(v.label)} />`;
    }
    case 'badge': {
      const lines = [
        '<Badge',
        ...attr('tone', v.tone),
        ...attr('variant', v.variant),
        ...attr('size', v.size),
      ];
      lines.push(
        ...flags([
          ['dot', v.dot],
          ['onRemove={() => {}}', v.removable],
        ]),
      );
      lines.push(`>`, `  ${text(v.children) || 'Badge'}`, `</Badge>`);
      return lines.join('\n');
    }
    case 'field': {
      const lines = ['<Field', ...attr('label', v.label)];
      if (text(v.description)) lines.push(...attr('description', v.description));
      if (text(v.error)) lines.push(...attr('error', v.error));
      lines.push(
        ...flags([
          ['required', v.required],
          ['disabled', v.disabled],
          ['hideLabel', v.hideLabel],
        ]),
      );
      lines.push(`>`, `  <Input type="email" placeholder="you@company.com" />`, `</Field>`);
      return lines.join('\n');
    }
    case 'label': {
      return [
        '<>',
        `  <Label htmlFor="playground-label"${v.required ? ' required' : ''}>`,
        `    ${text(v.children) || 'Label'}`,
        '  </Label>',
        '  <Input id="playground-label" placeholder="Ada Lovelace" />',
        '</>',
      ].join('\n');
    }
    case 'input': {
      const lines = ['<Input', `  aria-label="Email"`, ...attr('size', v.size)];
      if (text(v.placeholder)) lines.push(...attr('placeholder', v.placeholder));
      if (text(v.defaultValue)) lines.push(`  defaultValue=${str(v.defaultValue)}`);
      lines.push(
        ...flags([
          ['invalid', v.invalid],
          ['disabled', v.disabled],
          ['readOnly', v.readOnly],
          ['clearable', v.clearable],
        ]),
      );
      if (v.prefix === 'search') lines.push(`  prefix={<SearchIcon />}`);
      if (text(v.suffix)) lines.push(...attr('suffix', v.suffix));
      lines.push(`/>`);
      return lines.join('\n');
    }
    case 'textarea': {
      const lines = [
        '<Textarea',
        `  aria-label="Message"`,
        ...attr('size', v.size),
        `  rows={${Number(v.rows)}}`,
      ];
      if (text(v.placeholder)) lines.push(...attr('placeholder', v.placeholder));
      if (text(v.defaultValue)) lines.push(`  defaultValue=${str(v.defaultValue)}`);
      if (v.showCount) lines.push(`  maxLength={${Number(v.maxLength)}}`);
      lines.push(
        ...flags([
          ['invalid', v.invalid],
          ['disabled', v.disabled],
          ['autoResize', v.autoResize],
          ['showCount', v.showCount],
        ]),
      );
      lines.push(`/>`);
      return lines.join('\n');
    }
    case 'card': {
      const lines = ['<Card', ...attr('variant', v.variant)];
      lines.push(
        ...flags([
          ['interactive', v.interactive],
          ['selected', v.selected],
          ['flush', v.flush],
        ]),
      );
      lines.push(
        `>`,
        `  <CardHeader>`,
        `    <CardTitle>Pro plan</CardTitle>`,
        `    <CardDescription>For teams with client domains</CardDescription>`,
        `  </CardHeader>`,
        `  <CardContent>25 domains, weekly client reports and white-label PDF.</CardContent>`,
        `  <CardFooter>`,
        `    <Button size="sm">Choose plan</Button>`,
        `    <Button size="sm" variant="ghost">Compare</Button>`,
        `  </CardFooter>`,
        `</Card>`,
      );
      return lines.join('\n');
    }
    case 'field-group': {
      const lines = ['<FieldGroup', ...attr('label', v.label)];
      if (text(v.description)) lines.push(...attr('description', v.description));
      if (text(v.error)) lines.push(...attr('error', v.error));
      lines.push(...attr('orientation', v.orientation));
      lines.push(
        ...flags([
          ['required', v.required],
          ['disabled', v.disabled],
          ['hideLabel', v.hideLabel],
        ]),
      );
      lines.push(
        `>`,
        `  <div className="demo-stack demo-stack--tight">`,
        `    <Switch label="Public profile" description="Anyone can see your domains." />`,
        `    <Switch label="Show email" description="Displayed next to your name." />`,
        `  </div>`,
        `</FieldGroup>`,
      );
      return lines.join('\n');
    }
    case 'checkbox': {
      const lines = ['<Checkbox', ...attr('label', v.label)];
      if (text(v.description)) lines.push(...attr('description', v.description));
      lines.push(...attr('size', v.size));
      lines.push(
        ...flags([
          ['defaultChecked', v.checked],
          ['indeterminate', v.indeterminate],
          ['disabled', v.disabled],
          ['invalid', v.invalid],
        ]),
      );
      lines.push(`/>`);
      return lines.join('\n');
    }
    case 'checkbox-group': {
      const selected =
        v.defaultValue === 'none' ? [] : String(v.defaultValue).split(',').filter(Boolean);
      const lines = ['<CheckboxGroup', ...attr('label', v.label)];
      if (text(v.description)) lines.push(...attr('description', v.description));
      if (v.error) lines.push(`  error="Choose at least one channel."`);
      lines.push(...attr('orientation', v.orientation));
      if (selected.length > 0) {
        lines.push(`  defaultValue={[${selected.map((item) => str(item)).join(', ')}]}`);
      }
      lines.push(
        ...flags([
          ['required', v.required],
          ['disabled', v.disabled],
        ]),
      );
      lines.push(
        `>`,
        `  <Checkbox value="email" label="Email" description="Release notes and receipts." />`,
        `  <Checkbox value="sms" label="SMS" description="Only for security alerts." />`,
        `  <Checkbox value="push" label="Push" />`,
        `</CheckboxGroup>`,
      );
      return lines.join('\n');
    }
    case 'radio-group': {
      const lines = ['<RadioGroup', ...attr('label', v.label)];
      if (text(v.description)) lines.push(...attr('description', v.description));
      if (v.error) lines.push(`  error="Pick a plan to continue."`);
      lines.push(...attr('orientation', v.orientation), `  defaultValue=${str(v.defaultValue)}`);
      lines.push(
        ...flags([
          ['required', v.required],
          ['disabled', v.disabled],
          ['invalid', v.invalid],
        ]),
      );
      lines.push(
        `>`,
        `  <Radio value="free" label="Free" description="One domain, weekly checks." />`,
        `  <Radio value="pro" label="Pro" description="Ten domains and client reports." />`,
        `  <Radio value="team" label="Team" description="Unlimited domains and SSO." />`,
        `</RadioGroup>`,
      );
      return lines.join('\n');
    }
    case 'switch': {
      const lines = ['<Switch', ...attr('label', v.label)];
      if (text(v.description)) lines.push(...attr('description', v.description));
      lines.push(...attr('size', v.size), ...attr('labelPosition', v.labelPosition));
      lines.push(
        ...flags([
          ['defaultChecked', v.checked],
          ['loading', v.loading],
          ['disabled', v.disabled],
          ['invalid', v.invalid],
        ]),
      );
      lines.push(`/>`);
      return lines.join('\n');
    }
    case 'toggle-group': {
      const selected = String(v.defaultValue).split(',').filter(Boolean);
      const lines = ['<ToggleGroup', ...attr('label', v.label)];
      if (text(v.description)) lines.push(...attr('description', v.description));
      if (v.error) lines.push(`  error="Pick an option to continue."`);
      lines.push(
        ...attr('type', v.type),
        ...attr('variant', v.variant),
        ...attr('size', v.size),
        ...attr('orientation', v.orientation),
      );
      if (v.type === 'multiple') {
        lines.push(`  defaultValue={[${selected.map((item) => str(item)).join(', ')}]}`);
      } else {
        lines.push(`  defaultValue=${str(selected[0] ?? 'list')}`);
      }
      lines.push(
        ...flags([
          ['required', v.required],
          ['disabled', v.disabled],
        ]),
      );
      lines.push(
        `>`,
        `  <ToggleGroupItem value="list">List</ToggleGroupItem>`,
        `  <ToggleGroupItem value="grid">Grid</ToggleGroupItem>`,
        `  <ToggleGroupItem value="table">Table</ToggleGroupItem>`,
        `</ToggleGroup>`,
      );
      return lines.join('\n');
    }
    case 'number-input': {
      const lines = ['<NumberInput', `  aria-label="Quantity"`, ...attr('size', v.size)];
      const fallback = Number(v.defaultValue);
      if (Number.isFinite(fallback)) lines.push(`  defaultValue={${fallback}}`);
      if (v.min !== 'none') lines.push(`  min={${Number(v.min)}}`);
      if (v.max !== 'none') lines.push(`  max={${Number(v.max)}}`);
      if (v.step !== '1') lines.push(`  step={${Number(v.step)}}`);
      if (v.precision !== 'auto') lines.push(`  precision={${Number(v.precision)}}`);
      if (v.locale !== 'auto') lines.push(...attr('locale', v.locale));
      if (text(v.prefix)) lines.push(...attr('prefix', v.prefix));
      if (text(v.suffix)) lines.push(...attr('suffix', v.suffix));
      lines.push(
        ...flags([
          ['hideStepper', v.hideStepper],
          ['disabled', v.disabled],
          ['readOnly', v.readOnly],
          ['invalid', v.invalid],
        ]),
      );
      lines.push(`/>`);
      return lines.join('\n');
    }
    case 'password-input': {
      const inner: string[] = [];
      inner.push(`    size=${str(v.size)}`);
      if (v.defaultVisible) inner.push('    defaultVisible');
      if (!v.capsLockHint) inner.push('    capsLockHint={false}');
      if (v.showLabel !== 'Show password') inner.push(`    showLabel=${str(v.showLabel)}`);
      if (v.hideLabel !== 'Hide password') inner.push(`    hideLabel=${str(v.hideLabel)}`);
      if (v.capsLockLabel !== 'Caps Lock is on') {
        inner.push(`    capsLockLabel=${str(v.capsLockLabel)}`);
      }
      if (v.clearable) inner.push('    clearable');
      if (v.disabled) inner.push('    disabled');
      if (v.invalid) inner.push('    invalid');
      return [
        '<Field label="Password" description="At least 12 characters.">',
        '  <PasswordInput',
        `    defaultValue=${str(v.defaultValue)}`,
        ...inner,
        '  />',
        '</Field>',
      ].join('\n');
    }
    case 'search-input': {
      const lines = [
        '<Field label="Search docs" description="Press Enter to search.">',
        '  <SearchInput',
        `    defaultValue=${str(v.defaultValue)}`,
      ];
      if (text(v.placeholder)) lines.push(`    placeholder=${str(v.placeholder)}`);
      lines.push(`    size=${str(v.size)}`);
      if (v.loading) lines.push('    loading');
      if (!v.clearable) lines.push('    clearable={false}');
      if (v.disabled) lines.push('    disabled');
      if (v.invalid) lines.push('    invalid');
      lines.push('  />', '</Field>');
      return lines.join('\n');
    }
    case 'popover': {
      const lines = [
        '<Popover',
        ...attr('placement', v.placement),
        `  offset={${Number(v.offset)}}`,
      ];
      lines.push(...flags([['defaultOpen', v.defaultOpen]]));
      lines.push(
        `>`,
        `  <PopoverTrigger asChild>`,
        `    <Button variant="outline">${text(v.label) || 'Open popover'}</Button>`,
        `  </PopoverTrigger>`,
        `  <PopoverContent>`,
        `    <p style={{ margin: 0 }}>${text(v.content)}</p>`,
        `  </PopoverContent>`,
        `</Popover>`,
      );
      return lines.join('\n');
    }
    case 'tooltip': {
      const lines = [
        '<Tooltip',
        ...attr('placement', v.placement),
        `  delayDuration={${Number(v.delayDuration)}}`,
      ];
      lines.push(...flags([['defaultOpen', v.defaultOpen]]));
      lines.push(
        `>`,
        `  <TooltipTrigger asChild>`,
        `    <Button variant="outline">${text(v.label) || 'Delete draft'}</Button>`,
        `  </TooltipTrigger>`,
        `  <TooltipContent>${text(v.content)}</TooltipContent>`,
        `</Tooltip>`,
      );
      return lines.join('\n');
    }
    case 'dropdown-menu': {
      const lines = ['<DropdownMenu', ...attr('placement', v.placement)];
      lines.push(...flags([['defaultOpen', v.defaultOpen]]));
      lines.push(
        `>`,
        `  <DropdownMenuTrigger asChild>`,
        `    <Button variant="outline">${text(v.label) || 'Actions'}</Button>`,
        `  </DropdownMenuTrigger>`,
        `  <DropdownMenuContent>`,
        `    <DropdownMenuLabel>Workspace</DropdownMenuLabel>`,
        `    <DropdownMenuGroup>`,
        `      <DropdownMenuItem shortcut="⌘E">Edit</DropdownMenuItem>`,
        `      <DropdownMenuItem>Duplicate</DropdownMenuItem>`,
        `      <DropdownMenuItem disabled>Archive</DropdownMenuItem>`,
        `    </DropdownMenuGroup>`,
        `    <DropdownMenuSeparator />`,
        `    <DropdownMenuItem destructive>Delete</DropdownMenuItem>`,
        `  </DropdownMenuContent>`,
        `</DropdownMenu>`,
      );
      return lines.join('\n');
    }
    case 'dialog': {
      const lines = ['<Dialog'];
      lines.push(...flags([['defaultOpen', v.defaultOpen]]));
      lines.push(
        `>`,
        `  <DialogTrigger asChild>`,
        `    <Button>${text(v.trigger) || 'Rename workspace'}</Button>`,
        `  </DialogTrigger>`,
        `  <DialogContent${v.showCloseButton ? '' : ' showCloseButton={false}'}>`,
        `    <DialogHeader>`,
        `      <DialogTitle>${text(v.title)}</DialogTitle>`,
      );
      if (text(v.description)) {
        lines.push(`      <DialogDescription>${text(v.description)}</DialogDescription>`);
      }
      lines.push(
        `    </DialogHeader>`,
        `    <Field label="Workspace name" description="Visible in the sidebar and emails.">`,
        `      <Input defaultValue="Acme" />`,
        `    </Field>`,
        `    <DialogFooter>`,
        `      <DialogClose asChild>`,
        `        <Button variant="outline">Cancel</Button>`,
        `      </DialogClose>`,
        `      <DialogClose asChild>`,
        `        <Button>Save</Button>`,
        `      </DialogClose>`,
        `    </DialogFooter>`,
        `  </DialogContent>`,
        `</Dialog>`,
      );
      return lines.join('\n');
    }
    case 'select': {
      const lines = [
        '<Select',
        `  aria-label=${str(v.label)}`,
        `  placeholder=${str(v.placeholder)}`,
        ...attr('size', v.size),
        ...attr('placement', v.placement),
      ];
      if (v.defaultValue !== 'none') lines.push(`  defaultValue=${str(v.defaultValue)}`);
      lines.push(
        `  options={[`,
        `    { value: "free", label: "Free", description: "One domain" },`,
        `    { value: "pro", label: "Pro", description: "Ten domains" },`,
        `    { value: "team", label: "Team", description: "Unlimited domains" },`,
        `    { value: "legacy", label: "Legacy", disabled: true },`,
        `  ]}`,
      );
      lines.push(
        ...flags([
          ['invalid', v.invalid],
          ['disabled', v.disabled],
          ['defaultOpen', v.defaultOpen],
        ]),
      );
      lines.push(`/>`);
      return lines.join('\n');
    }
    case 'combobox': {
      const lines = [
        '<Combobox',
        `  aria-label=${str(v.label)}`,
        `  placeholder=${str(v.placeholder)}`,
        `  searchPlaceholder=${str(v.searchPlaceholder)}`,
        ...attr('size', v.size),
      ];
      if (v.defaultValue !== 'none') lines.push(`  defaultValue=${str(v.defaultValue)}`);
      lines.push(
        `  options={[`,
        `    { value: "react", label: "React", description: "The library for web and native UIs." },`,
        `    { value: "vue", label: "Vue" },`,
        `    { value: "svelte", label: "Svelte" },`,
        `    { value: "solid", label: "Solid", disabled: true },`,
        `  ]}`,
      );
      lines.push(
        ...flags([
          ['defaultOpen', v.defaultOpen],
          ['loading', v.loading],
          ['clearable', v.clearable],
          ['invalid', v.invalid],
          ['disabled', v.disabled],
        ]),
      );
      lines.push(`/>`);
      return lines.join('\n');
    }
    case 'toast': {
      const lines = [
        '<ToastProvider',
        ...attr('position', v.position),
        `>`,
        `  <ToastTrigger`,
        `    toast={{`,
        `      title: ${str(v.title)},`,
      ];
      if (text(v.description)) lines.push(`      description: ${str(v.description)},`);
      lines.push(`      tone: ${str(v.tone)},`, `      duration: ${Number(v.duration)},`);
      if (text(v.actionLabel)) {
        lines.push(`      action: { label: ${str(v.actionLabel)}, onClick: () => {} },`);
      }
      lines.push(
        `    }}`,
        `  >`,
        `    ${text(v.trigger) || 'Show toast'}`,
        `  </ToastTrigger>`,
        `</ToastProvider>`,
      );
      return lines.join('\n');
    }
    case 'alert': {
      const lines = ['<Alert', ...attr('tone', v.tone)];
      if (v.icon) lines.push('  icon={<CheckIcon />}');
      lines.push('>');
      if (text(v.title)) lines.push(`  <AlertTitle>${text(v.title)}</AlertTitle>`);
      if (text(v.description)) {
        lines.push(`  <AlertDescription>${text(v.description)}</AlertDescription>`);
      }
      lines.push('</Alert>');
      return lines.join('\n');
    }
    case 'avatar': {
      const lines = ['<Avatar', ...attr('size', v.size), '>'];
      const fallback = text(v.initials) || 'AL';
      if (fallback === 'AL') {
        lines.push(
          '  <AvatarImage src="https://github.com/shadcn.png" alt="Ada Lovelace" />',
          '  <AvatarFallback>AL</AvatarFallback>',
        );
      } else {
        lines.push(`  <AvatarFallback>${fallback}</AvatarFallback>`);
      }
      lines.push('</Avatar>');
      return lines.join('\n');
    }
    case 'skeleton': {
      const width = text(v.width) || '240px';
      const height = text(v.height) || '16px';
      return [
        '<Skeleton',
        ...attr('rounded', v.rounded),
        `  style={{ width: ${str(width)}, height: ${str(height)} }}`,
        '/>',
      ].join('\n');
    }
    case 'separator': {
      if (v.orientation === 'vertical') {
        const lines = [
          '<div style={{ display: "flex", alignItems: "center", gap: "0.75rem", height: "2.5rem" }}>',
          '  <span>Account</span>',
          v.decorative
            ? '  <Separator orientation="vertical" decorative />'
            : '  <Separator orientation="vertical" />',
          '  <span>Billing</span>',
          '</div>',
        ];
        return lines.join('\n');
      }
      const lines = [
        '<div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", width: "18rem" }}>',
        '  <span>Account settings</span>',
        v.decorative ? '  <Separator decorative />' : '  <Separator />',
        '  <span>Notifications</span>',
        '</div>',
      ];
      return lines.join('\n');
    }
    case 'tabs': {
      return [
        '<Tabs',
        `  defaultValue=${str(v.defaultValue)}`,
        ...attr('orientation', v.orientation),
        ...attr('activationMode', v.activationMode),
        '>',
        '  <TabsList aria-label="Settings">',
        '    <TabsTrigger value="account">Account</TabsTrigger>',
        '    <TabsTrigger value="password">Password</TabsTrigger>',
        '    <TabsTrigger value="billing" disabled>Billing</TabsTrigger>',
        '  </TabsList>',
        '  <TabsContent value="account">Manage your account details and email address.</TabsContent>',
        '  <TabsContent value="password">Change your password and enable two-factor authentication.</TabsContent>',
        '  <TabsContent value="billing">Billing is disabled in this preview.</TabsContent>',
        '</Tabs>',
      ].join('\n');
    }
    case 'accordion': {
      const selected = String(v.defaultValue)
        .split(',')
        .filter((item) => item && item !== 'none');
      const lines = ['<Accordion', ...attr('type', v.type)];
      if (v.type === 'single' && v.collapsible) lines.push('  collapsible');
      lines.push(...flags([['disabled', v.disabled]]));
      if (selected.length > 0) {
        if (v.type === 'multiple') {
          lines.push(`  defaultValue={[${selected.map((item) => str(item)).join(', ')}]}`);
        } else {
          lines.push(`  defaultValue=${str(selected[0])}`);
        }
      }
      lines.push(
        '>',
        '  <AccordionItem value="a">',
        '    <AccordionTrigger>What is Kern UI?</AccordionTrigger>',
        '    <AccordionContent>A React component pack themed with plain CSS custom properties.</AccordionContent>',
        '  </AccordionItem>',
        '  <AccordionItem value="b">',
        '    <AccordionTrigger>Is it accessible?</AccordionTrigger>',
        '    <AccordionContent>Native controls, ARIA wiring, keyboard support and focus management are built in.</AccordionContent>',
        '  </AccordionItem>',
        '  <AccordionItem value="c" disabled>',
        '    <AccordionTrigger>Disabled item</AccordionTrigger>',
        '    <AccordionContent>This item cannot be opened.</AccordionContent>',
        '  </AccordionItem>',
        '</Accordion>',
      );
      return lines.join('\n');
    }
    default:
      return '';
  }
}

const IMPORT_HEADERS: Record<ComponentSlug, string> = {
  'theme-provider': `import { Badge, Button, ThemeProvider } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  button: `import { Button } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  'icon-button': `import { IconButton } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  spinner: `import { Spinner } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  badge: `import { Badge } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  field: `import { Field, Input } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  label: `import { Input, Label } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  input: `import { Input } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  textarea: `import { Textarea } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  card: `import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  'field-group': `import { FieldGroup, Switch } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  checkbox: `import { Checkbox } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  'checkbox-group': `import { Checkbox, CheckboxGroup } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  'radio-group': `import { Radio, RadioGroup } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  switch: `import { Switch } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  'toggle-group': `import { ToggleGroup, ToggleGroupItem } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  'number-input': `import { NumberInput } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  'password-input': `import { Field, PasswordInput } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  'search-input': `import { Field, SearchInput } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  popover: `import { Button, Popover, PopoverContent, PopoverTrigger } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  tooltip: `import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  'dropdown-menu': `import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  dialog: `import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, Field, Input } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  select: `import { Select } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  combobox: `import { Combobox } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  toast: `import { ToastProvider, ToastTrigger } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  alert: `import { Alert, AlertDescription, AlertTitle } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  avatar: `import { Avatar, AvatarFallback, AvatarImage } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  skeleton: `import { Skeleton } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  separator: `import { Separator } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  tabs: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
  accordion: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@kernui/ui';\nimport '@kernui/ui/styles.css';`,
};

export interface ComponentPlaygroundProps {
  slug: ComponentSlug;
}

/**
 * Interactive prop constructor for a component page: controls on the left,
 * live preview and editable code on the right. The code follows the controls
 * until you edit it; editing re-renders the preview immediately, and "Sync to
 * props" returns to the generated program. Prop state lives in the URL
 * (pg_<prop>=…) so a configuration can be shared as a link.
 */
export function ComponentPlayground({ slug }: ComponentPlaygroundProps) {
  const controls = useMemo(() => CONTROLS[slug], [slug]);
  const [values, setValues] = useState<Record<string, Value>>(() => defaultsFor(slug));
  const [editedCode, setEditedCode] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [width, setWidth] = useState<'full' | 'narrow'>('full');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next = defaultsFor(slug);
    for (const control of CONTROLS[slug]) {
      const raw = params.get(`pg_${control.prop}`);
      if (raw === null) continue;
      if (typeof control.default === 'boolean') next[control.prop] = raw === 'true';
      else if (control.options && !control.options.includes(raw)) continue;
      else next[control.prop] = raw;
    }
    setValues(next);
    setHydrated(true);
  }, [slug]);

  const update = (prop: string, value: Value) => {
    setValues((current) => ({ ...current, [prop]: value }));
    setEditedCode(null);
  };

  const reset = () => {
    setValues(defaultsFor(slug));
    setEditedCode(null);
  };

  const generated = useMemo(() => buildBody(slug, values), [slug, values]);
  const code = editedCode ?? generated;

  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams(window.location.search);
    for (const control of controls) {
      const current = String(values[control.prop] ?? control.default);
      if (current === String(control.default)) params.delete(`pg_${control.prop}`);
      else params.set(`pg_${control.prop}`, current);
    }
    const query = params.toString();
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`,
    );
  }, [values, hydrated, controls]);

  const handleCopy = async () => {
    const ok = await copyText(`${IMPORT_HEADERS[slug]}\n\n${code}`);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <LiveProvider code={code} scope={SCOPE} language="tsx">
      <div className="pg">
        <div className="pg__toolbar">
          <span className="pg__hint">
            Control the props — code and preview follow. Edit the code and it runs immediately.
          </span>
          <div className="pg__toolbar-actions">
            <button
              type="button"
              className="pg__chip"
              aria-pressed={width === 'full'}
              onClick={() => setWidth('full')}
            >
              Full width
            </button>
            <button
              type="button"
              className="pg__chip"
              aria-pressed={width === 'narrow'}
              onClick={() => setWidth('narrow')}
            >
              Narrow
            </button>
            <button type="button" className="pg__chip" onClick={reset}>
              Reset props
            </button>
          </div>
        </div>

        <div className="pg__body">
          <div className="pg__controls" role="group" aria-label={`${slug} props`}>
            {controls.map((control) => {
              const value = values[control.prop] ?? control.default;
              const description = descriptionFor(slug, control.prop);
              const label = control.label ?? control.prop;
              if (typeof control.default === 'boolean') {
                return (
                  <label className="pg__control pg__control--toggle" key={control.prop}>
                    <span className="pg__control-head">
                      <span className="pg__control-name">
                        <code>{label}</code>
                        <input
                          type="checkbox"
                          checked={Boolean(value)}
                          onChange={(event) => update(control.prop, event.target.checked)}
                        />
                      </span>
                      {description ? <span className="pg__control-desc">{description}</span> : null}
                    </span>
                  </label>
                );
              }
              return (
                <label className="pg__control" key={control.prop}>
                  <span className="pg__control-name">
                    <code>{label}</code>
                  </span>
                  {control.options ? (
                    <select
                      className="pg__select"
                      value={String(value)}
                      onChange={(event) => update(control.prop, event.target.value)}
                    >
                      {control.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      className="pg__input"
                      type="text"
                      value={String(value)}
                      onChange={(event) => update(control.prop, event.target.value)}
                    />
                  )}
                  {description ? <span className="pg__control-desc">{description}</span> : null}
                </label>
              );
            })}
          </div>

          <div className="pg__stage">
            <div className="pg__preview" data-width={width}>
              <LivePreview />
            </div>
            <LiveError className="pg__error" />
            <div className="docs-code pg__code">
              <div className="docs-code__bar">
                <span className="docs-code__label">
                  {editedCode !== null ? 'live code · edited' : 'live code · follows the props'}
                </span>
                <span className="pg__code-actions">
                  {editedCode !== null ? (
                    <button
                      type="button"
                      className="docs-code__copy"
                      onClick={() => setEditedCode(null)}
                    >
                      Sync to props
                    </button>
                  ) : null}
                  <button type="button" className="docs-code__copy" onClick={handleCopy}>
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </span>
              </div>
              <LiveEditor className="pg__editor" onChange={(next) => setEditedCode(next)} />
            </div>
          </div>
        </div>
      </div>
    </LiveProvider>
  );
}
