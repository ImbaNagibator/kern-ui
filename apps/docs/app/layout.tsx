import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@kern-ui/ui';
import '@kern-ui/ui/styles.css';
import './globals.css';
import { SiteHeader } from '../components/SiteHeader';
import { SITE_URL } from '../lib/site';

const DESCRIPTION =
  'Batteries-included React components with a CSS-first theming layer: accessible, typed and free of runtime dependencies.';

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: 'Kern UI — React components with a CSS-first core',
    template: '%s · Kern UI',
  },
  description: DESCRIPTION,
  applicationName: 'Kern UI',
  keywords: [
    'react',
    'react components',
    'ui components',
    'design system',
    'css variables',
    'accessible',
    'typescript',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Kern UI',
    locale: 'en_US',
    url: '/',
    title: 'Kern UI — React components with a CSS-first core',
    description: DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/og.png`,
        width: 1200,
        height: 630,
        alt: 'Kern UI — React components with a CSS-first core',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kern UI — React components with a CSS-first core',
    description: DESCRIPTION,
    images: [`${SITE_URL}/og.png`],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
};

// Applied before first paint so the page does not flash the wrong palette.
const themeScript = `(function(){try{var t=localStorage.getItem('kern-docs-theme')||'system';document.documentElement.setAttribute('data-kern-theme',t);}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider storageKey="kern-docs-theme">
          <a className="docs-skip" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <footer className="docs-footer">
            <div className="docs-container docs-footer__inner">
              <p>
                MIT © 2026 Dmitriy Zhuk ·{' '}
                <a href="https://github.com/ImbaNagibator/kern-ui">Source on GitHub</a>
              </p>
              <p className="docs-footer__note">
                Kern UI is in early development — APIs may change before 1.0.
              </p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
