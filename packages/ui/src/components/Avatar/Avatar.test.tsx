import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Avatar, AvatarFallback, AvatarImage } from './Avatar';

describe('Avatar', () => {
  it('renders the fallback with size and forwards its ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Avatar ref={ref} size="lg" className="custom">
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>,
    );

    const root = screen.getByText('AB').closest('.kern-avatar');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('kern-avatar', 'custom');
    expect(root).toHaveAttribute('data-size', 'lg');
    expect(screen.getByText('AB')).toHaveClass('kern-avatar__fallback');
  });

  it('shows the image and removes the fallback once it loads', () => {
    const onLoad = vi.fn();
    render(
      <Avatar size="sm">
        <AvatarImage src="/avatar.png" alt="Ada Lovelace" onLoad={onLoad} />
        <AvatarFallback>AL</AvatarFallback>
      </Avatar>,
    );

    const image = screen.getByRole('img', { name: 'Ada Lovelace' });
    expect(image).toHaveClass('kern-avatar__image');
    expect(screen.getByText('AL')).toBeInTheDocument();

    fireEvent.load(image);
    expect(onLoad).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('AL')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Ada Lovelace' })).toBeInTheDocument();
  });

  it('removes a broken image and shows the fallback again', () => {
    const onError = vi.fn();
    render(
      <Avatar>
        <AvatarImage src="/missing.png" alt="Broken avatar" onError={onError} />
        <AvatarFallback>BA</AvatarFallback>
      </Avatar>,
    );

    const image = screen.getByRole('img', { name: 'Broken avatar' });
    fireEvent.error(image);
    expect(onError).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('img', { name: 'Broken avatar' })).not.toBeInTheDocument();
    expect(screen.getByText('BA')).toBeVisible();
  });

  it('forwards refs to the image and fallback', () => {
    const imageRef = createRef<HTMLImageElement>();
    const fallbackRef = createRef<HTMLSpanElement>();
    render(
      <Avatar>
        <AvatarImage ref={imageRef} src="/avatar.png" alt="Avatar" />
        <AvatarFallback ref={fallbackRef}>AV</AvatarFallback>
      </Avatar>,
    );

    expect(imageRef.current).toBe(screen.getByRole('img', { name: 'Avatar' }));
    expect(fallbackRef.current).toBe(screen.getByText('AV'));
  });
});
