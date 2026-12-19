import { createRef } from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from './Skeleton';

describe('Skeleton', () => {
  it('is hidden from assistive technology and applies rounded and size props', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <Skeleton ref={ref} rounded="full" className="custom" style={{ width: 120, height: 24 }} />,
    );

    const skeleton = container.querySelector('.kern-skeleton');
    expect(ref.current).toBe(skeleton);
    expect(skeleton).toHaveClass('kern-skeleton', 'custom');
    expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    expect(skeleton).toHaveAttribute('data-rounded', 'full');
    expect(skeleton).toHaveStyle({ width: '120px', height: '24px' });
  });

  it('defaults to the md radius', () => {
    const { container } = render(<Skeleton />);
    expect(container.querySelector('.kern-skeleton')).toHaveAttribute('data-rounded', 'md');
  });
});
