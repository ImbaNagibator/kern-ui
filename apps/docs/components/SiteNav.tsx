'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/', label: 'Overview' },
  { href: '/components/', label: 'Components' },
];

export function SiteNav() {
  const pathname = usePathname() ?? '/';

  return (
    <nav className="docs-nav" aria-label="Primary">
      {LINKS.map((link) => {
        const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className="docs-nav__link"
            aria-current={isActive ? 'page' : undefined}
          >
            {link.label}
          </Link>
        );
      })}
      <a
        className="docs-nav__link"
        href="https://github.com/ImbaNagibator/kern-ui"
        target="_blank"
        rel="noreferrer"
      >
        GitHub
      </a>
    </nav>
  );
}
