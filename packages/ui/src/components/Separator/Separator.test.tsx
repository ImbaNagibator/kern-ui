import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Separator } from './Separator';

describe('Separator', () => {
  it('renders a semantic horizontal separator by default', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Separator ref={ref} className="custom" />);

    const separator = screen.getByRole('separator');
    expect(ref.current).toBe(separator);
    expect(separator).toHaveClass('kern-separator', 'custom');
    expect(separator).toHaveAttribute('aria-orientation', 'horizontal');
    expect(separator).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('supports vertical orientation', () => {
    render(<Separator orientation="vertical" />);
    const separator = screen.getByRole('separator');
    expect(separator).toHaveAttribute('aria-orientation', 'vertical');
    expect(separator).toHaveAttribute('data-orientation', 'vertical');
  });

  it('hides decorative separators from assistive technology', () => {
    const { container } = render(<Separator decorative />);
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    const separator = container.querySelector('.kern-separator');
    expect(separator).toHaveAttribute('aria-hidden', 'true');
    expect(separator).toHaveAttribute('role', 'none');
  });
});
