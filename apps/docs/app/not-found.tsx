import Link from 'next/link';
import { Button } from '@kern-ui/ui';

export default function NotFound() {
  return (
    <section className="docs-not-found">
      <div className="docs-container docs-not-found__inner">
        <p className="docs-kicker">404</p>
        <h1 className="docs-not-found__title">This page wandered off.</h1>
        <p className="docs-section__lead">
          The link may be outdated, or the component moved to its own page. Try the component
          catalog instead.
        </p>
        <div className="docs-actions">
          <Button asChild size="lg">
            <Link href="/components/">Browse components</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">Back to overview</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
