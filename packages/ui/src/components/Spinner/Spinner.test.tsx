import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Spinner } from './Spinner';

describe('Spinner', () => {
  it('exposes a status role with an accessible label by default', () => {
    render(<Spinner />);

    const spinner = screen.getByRole('status');
    expect(spinner).toHaveTextContent('Loading');
    expect(spinner).toHaveAttribute('data-size', 'md');
    expect(spinner).not.toHaveAttribute('aria-hidden');
  });

  it('supports a custom label and size', () => {
    render(<Spinner size="lg" label="Saving changes" />);

    const spinner = screen.getByRole('status');
    expect(spinner).toHaveTextContent('Saving changes');
    expect(spinner).toHaveAttribute('data-size', 'lg');
  });

  it('becomes hidden from assistive technology when label is null', () => {
    render(<Spinner label={null} />);

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    const spinner = document.querySelector('.kern-spinner');
    expect(spinner).toHaveAttribute('aria-hidden', 'true');
    expect(spinner).not.toHaveTextContent('Loading');
  });

  it('forwards the ref, merges className and passes through attributes', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Spinner ref={ref} className="custom" data-testid="spinner" />);

    expect(ref.current).toBe(screen.getByTestId('spinner'));
    expect(ref.current).toHaveClass('kern-spinner', 'custom');
  });
});
