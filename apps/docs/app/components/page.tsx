import type { Metadata } from 'next';
import { Showcase } from '../../components/Showcase';

export const metadata: Metadata = {
  title: 'Components',
  description:
    'Live examples of every Kern UI component: Button, IconButton, Spinner, Field, Label, Input, Textarea, Card and Badge.',
};

export default function ComponentsPage() {
  return (
    <>
      <div className="docs-page-head">
        <div className="docs-container">
          <p className="docs-kicker">Components</p>
          <h1 className="docs-page-head__title">See them in action</h1>
          <p className="docs-page-head__lead">
            Every example below is rendered by the published package with the bundled stylesheet.
            Use the theme switch in the header to flip palettes — nothing here is hard-coded to
            light or dark.
          </p>
        </div>
      </div>
      <div className="docs-container">
        <Showcase />
      </div>
    </>
  );
}
