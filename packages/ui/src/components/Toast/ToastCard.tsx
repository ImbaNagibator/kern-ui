'use client';

import { useEffect, useState, type FocusEvent } from 'react';
import type { ToastItem } from './context';

export interface ToastCardProps {
  item: ToastItem;
  closeLabel: string;
  onDismiss: (id: string) => void;
}

export function ToastCard({ item, closeLabel, onDismiss }: ToastCardProps) {
  const [paused, setPaused] = useState(false);
  const duration = item.duration ?? 5000;
  const tone = item.tone ?? 'neutral';

  useEffect(() => {
    if (paused || duration <= 0) return;
    const timer = window.setTimeout(() => onDismiss(item.id), duration);
    return () => window.clearTimeout(timer);
  }, [paused, duration, onDismiss, item.id]);

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const next = event.relatedTarget;
    if (!(next instanceof Node) || !event.currentTarget.contains(next)) setPaused(false);
  };

  return (
    <div
      className="kern-toast"
      role={tone === 'danger' ? 'alert' : 'status'}
      data-tone={tone}
      data-paused={paused || undefined}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={handleBlur}
    >
      <div className="kern-toast__content">
        <p className="kern-toast__title">{item.title}</p>
        {item.description !== undefined && item.description !== null && item.description !== '' ? (
          <p className="kern-toast__description">{item.description}</p>
        ) : null}
        {item.action ? (
          <button
            type="button"
            className="kern-toast__action"
            onClick={() => {
              item.action?.onClick();
              onDismiss(item.id);
            }}
          >
            {item.action.label}
          </button>
        ) : null}
      </div>
      <button
        type="button"
        className="kern-toast__close"
        aria-label={closeLabel}
        onClick={() => onDismiss(item.id)}
      >
        <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" focusable="false">
          <path
            d="M2.5 2.5l7 7m0-7l-7 7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
