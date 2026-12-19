import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@kern-ui/ui';
import '@kern-ui/ui/styles.css';
import './globals.css';
import { SiteHeader } from '../components/SiteHeader';

export const metadata: Metadata = {
  title: {
    default: 'Kern UI — React components with a CSS-first core',
    template: '%s · Kern UI',
  },
  description:
    'Batteries-included React components with a CSS-first theming layer: accessible, typed and free of runtime dependencies.',
  applicationName: 'Kern UI',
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
