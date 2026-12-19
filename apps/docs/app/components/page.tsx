import type { Metadata } from 'next';
import Link from 'next/link';
import { Card } from '@kernui/ui';
import { CATALOG, groupCatalogByCategory } from '../../lib/catalog';

export const metadata: Metadata = {
  title: 'Components',
  description:
    'Every Kern UI component with live examples, a generated props table, accessibility notes and theming hooks.',
  alternates: { canonical: '/components/' },
};

export default function ComponentsIndexPage() {
  const groups = groupCatalogByCategory();

  return (
    <>
      <div className="docs-page-head">
        <div className="docs-container">
          <p className="docs-kicker">Components</p>
          <h1 className="docs-page-head__title">
            {CATALOG.length} building blocks, each with its own page
          </h1>
          <p className="docs-page-head__lead">
            Every component comes with live examples, a props table generated from its TypeScript
            source, accessibility notes and theming hooks. Pick one to see how it works.
          </p>
        </div>
      </div>
      <div className="docs-container docs-catalog">
        {groups.map((group) => (
          <section
            key={group.category}
            className="docs-catalog__group"
            aria-labelledby={`category-${group.category.toLowerCase()}`}
          >
            <h2 className="docs-catalog__title" id={`category-${group.category.toLowerCase()}`}>
              {group.category}
            </h2>
            <ul className="docs-catalog__grid">
              {group.items.map((entry) => (
                <li key={entry.slug}>
                  <Card asChild interactive variant="outline" className="docs-component-link">
                    <Link href={`/components/${entry.slug}/`}>
                      <span className="docs-component-link__head">
                        <span className="docs-component-link__name">{entry.name}</span>
                        <span className="docs-component-link__arrow" aria-hidden="true">
                          →
                        </span>
                      </span>
                      <span className="docs-component-link__desc">{entry.summary}</span>
                    </Link>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
