import Link from 'next/link';
import type { ComponentContent } from '../content/types';
import { getAdjacentComponents, type CatalogItem } from '../lib/catalog';
import { ComponentPlayground } from './ComponentPlayground';
import { Demo } from './Demo';
import { PropsTable } from './PropsTable';

const REPO_URL = 'https://github.com/ImbaNagibator/kern-ui';

export interface ComponentPageProps {
  entry: CatalogItem;
  content: ComponentContent;
}

/** Shared layout for every /components/<slug>/ page. */
export function ComponentPage({ entry, content }: ComponentPageProps) {
  const { previous, next } = getAdjacentComponents(entry.slug);

  return (
    <article className="comp">
      <div className="docs-container">
        <header className="comp__header">
          <nav className="docs-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/components/">Components</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{entry.name}</span>
          </nav>
          <p className="docs-kicker">{entry.category}</p>
          <h1 className="comp__title">{entry.name}</h1>
          <p className="comp__intro">{content.intro}</p>
          <a
            className="comp__source"
            href={`${REPO_URL}/blob/main/${entry.source}`}
            target="_blank"
            rel="noreferrer"
          >
            View source <span aria-hidden="true">↗</span>
          </a>
        </header>

        <section className="comp__section" aria-labelledby="examples">
          <h2 className="comp__section-title" id="examples">
            Examples
          </h2>
          <div className="comp__demos">
            {content.demos.map((demo) => (
              <Demo
                key={demo.title}
                title={demo.title}
                description={demo.description}
                code={demo.code}
              >
                {demo.preview}
              </Demo>
            ))}
          </div>
        </section>

        <section className="comp__section" aria-labelledby="playground">
          <h2 className="comp__section-title" id="playground">
            Playground
          </h2>
          <ComponentPlayground slug={entry.slug} />
        </section>

        <section className="comp__section" aria-labelledby="props">
          <h2 className="comp__section-title" id="props">
            Props
          </h2>
          <PropsTable component={content.apiComponent} note={content.propsNote} />
        </section>

        <div className="comp__meta">
          <section className="comp__section" aria-labelledby="accessibility">
            <h2 className="comp__section-title" id="accessibility">
              Accessibility
            </h2>
            <div className="comp__prose">{content.accessibility}</div>
          </section>
          <section className="comp__section" aria-labelledby="theming">
            <h2 className="comp__section-title" id="theming">
              Theming &amp; states
            </h2>
            <div className="comp__prose">{content.theming}</div>
          </section>
        </div>

        <nav className="comp__pager" aria-label="Component pages">
          {previous ? (
            <Link className="comp__pager-link" href={`/components/${previous.slug}/`}>
              <span className="comp__pager-hint">← Previous</span>
              <span className="comp__pager-name">{previous.name}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              className="comp__pager-link comp__pager-link--next"
              href={`/components/${next.slug}/`}
            >
              <span className="comp__pager-hint">Next →</span>
              <span className="comp__pager-name">{next.name}</span>
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  );
}
