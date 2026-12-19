import Link from 'next/link';
import { SiteNav } from './SiteNav';
import { ThemeToggle } from './ThemeToggle';

export function SiteHeader() {
  return (
    <header className="docs-header">
      <div className="docs-container docs-header__inner">
        <Link href="/" className="docs-brand">
          <span className="docs-brand__mark" aria-hidden="true">
            K
          </span>
          <span className="docs-brand__name">Kern UI</span>
        </Link>
        <div className="docs-header__right">
          <SiteNav />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
