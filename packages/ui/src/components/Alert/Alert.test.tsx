import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Alert, AlertDescription, AlertTitle } from './Alert';

describe('Alert', () => {
  it('renders an alert with tone, icon, title and description', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Alert ref={ref} tone="warning" icon={<svg data-testid="icon" />} className="custom">
        <AlertTitle>Heads up</AlertTitle>
        <AlertDescription>Check your billing details.</AlertDescription>
      </Alert>,
    );

    const alert = screen.getByRole('alert');
    expect(ref.current).toBe(alert);
    expect(alert).toHaveClass('kern-alert', 'custom');
    expect(alert).toHaveAttribute('data-tone', 'warning');
    expect(screen.getByText('Heads up')).toHaveClass('kern-alert__title');
    expect(screen.getByText('Check your billing details.')).toHaveClass('kern-alert__description');
    expect(screen.getByTestId('icon').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('uses the neutral tone by default and supports every tone value', () => {
    const { rerender } = render(<Alert>Message</Alert>);
    expect(screen.getByRole('alert')).toHaveAttribute('data-tone', 'neutral');

    for (const tone of ['info', 'success', 'warning', 'danger'] as const) {
      rerender(<Alert tone={tone}>Message</Alert>);
      expect(screen.getByRole('alert')).toHaveAttribute('data-tone', tone);
    }
  });

  it('allows overriding the role and forwards refs for title and description', () => {
    const titleRef = createRef<HTMLDivElement>();
    const descriptionRef = createRef<HTMLDivElement>();
    render(
      <Alert role="status">
        <AlertTitle ref={titleRef}>Saved</AlertTitle>
        <AlertDescription ref={descriptionRef}>All changes are live.</AlertDescription>
      </Alert>,
    );

    expect(screen.getByRole('status')).toHaveTextContent('Saved');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(titleRef.current).toBe(screen.getByText('Saved'));
    expect(descriptionRef.current).toBe(screen.getByText('All changes are live.'));
  });
});
