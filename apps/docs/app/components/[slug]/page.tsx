import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ComponentPage } from '../../../components/ComponentPage';
import { COMPONENT_CONTENT } from '../../../content/components';
import { CATALOG, getCatalogEntry } from '../../../lib/catalog';

interface ComponentRouteProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CATALOG.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: ComponentRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getCatalogEntry(slug);
  if (!entry) return {};
  return {
    title: entry.name,
    description: entry.summary,
    alternates: { canonical: `/components/${entry.slug}/` },
  };
}

export default async function ComponentRoute({ params }: ComponentRouteProps) {
  const { slug } = await params;
  const entry = getCatalogEntry(slug);
  if (!entry) notFound();

  return <ComponentPage entry={entry} content={COMPONENT_CONTENT[entry.slug]} />;
}
