import type { ReactNode } from 'react';
import type { ComponentSlug } from '../lib/catalog';

export interface DemoContent {
  title: string;
  description?: string;
  /** Code sample displayed under the live preview. */
  code: string;
  /** Live preview rendered in the demo canvas. */
  preview: ReactNode;
}

export interface ComponentContent {
  /** Introduction shown under the page title. */
  intro: string;
  /** Component name from generated/api.json used for the props table. */
  apiComponent: string;
  /** Note rendered under the props table. */
  propsNote?: string;
  demos: DemoContent[];
  accessibility: ReactNode;
  theming: ReactNode;
}

export type ComponentContentMap = Record<ComponentSlug, ComponentContent>;
