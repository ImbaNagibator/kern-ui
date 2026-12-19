import type { ReactNode } from 'react';
import { CodeBlock } from './CodeBlock';

export interface DemoProps {
  title: string;
  description?: string;
  /** Code sample shown under the live preview. */
  code: string;
  children: ReactNode;
}

/** Preview frame used by every component example: live canvas on top, copyable code below. */
export function Demo({ title, description, code, children }: DemoProps) {
  return (
    <div className="demo">
      <div className="demo__head">
        <h3 className="demo__title">{title}</h3>
        {description ? <p className="demo__desc">{description}</p> : null}
      </div>
      <div className="demo__canvas">{children}</div>
      <CodeBlock code={code} />
    </div>
  );
}
