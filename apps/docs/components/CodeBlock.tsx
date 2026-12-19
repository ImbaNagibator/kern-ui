'use client';

import { useEffect, useRef, useState } from 'react';
import { copyText } from '../lib/clipboard';

export interface CodeBlockProps {
  code: string;
  /** Optional caption shown on the left side of the toolbar. */
  label?: string;
  className?: string;
}

export function CodeBlock({ code, label, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(timer.current);
  }, []);

  const handleCopy = async () => {
    const ok = await copyText(code);
    if (!ok) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={['docs-code', className].filter(Boolean).join(' ')}>
      <div className="docs-code__bar">
        <span className="docs-code__label">{label ?? 'tsx'}</span>
        <button
          type="button"
          className="docs-code__copy"
          onClick={handleCopy}
          aria-label={copied ? 'Copied' : 'Copy code'}
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="docs-code__pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}
