import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ToastProvider, ToastTrigger, useToast } from './index';

function ToastButtons({ onAction }: { onAction?: () => void }) {
  const { toast } = useToast();
  return (
    <>
      <button
        type="button"
        onClick={() => toast({ title: 'Saved', description: 'Changes are live.', duration: 0 })}
      >
        Show saved
      </button>
      <button
        type="button"
        onClick={() =>
          toast({
            title: 'Deployment failed',
            tone: 'danger',
            duration: 0,
            action: { label: 'Undo', onClick: onAction ?? (() => undefined) },
          })
        }
      >
        Show error
      </button>
    </>
  );
}

afterEach(() => {
  vi.useRealTimers();
});

describe('ToastProvider', () => {
  it('shows a toast through useToast and dismisses it with the close button', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <ToastProvider>
        <ToastButtons />
      </ToastProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Show saved' }));
    const toast = await screen.findByRole('status');
    expect(toast).toHaveTextContent('Saved');
    expect(toast).toHaveTextContent('Changes are live.');
    const viewport = container.ownerDocument.querySelector('.kern-toast-viewport');
    expect(viewport).toHaveAttribute('data-position', 'bottom-right');
    expect(viewport?.parentElement).toBe(container.ownerDocument.body);

    await user.click(screen.getByRole('button', { name: 'Close notification' }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('uses role="alert" for danger toasts and dismisses after the action', async () => {
    const user = userEvent.setup();
    const onAction = vi.fn();
    render(
      <ToastProvider position="top-left" closeLabel="Dismiss">
        <ToastButtons onAction={onAction} />
      </ToastProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Show error' }));
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveAttribute('data-tone', 'danger');
    expect(alert.closest('.kern-toast-viewport')).toHaveAttribute('data-position', 'top-left');

    await user.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('keeps at most maxToasts, dropping the oldest first', async () => {
    const user = userEvent.setup();

    function Many() {
      const { toast } = useToast();
      return (
        <button
          type="button"
          onClick={() => {
            toast({ title: 'A', duration: 0 });
            toast({ title: 'B', duration: 0 });
            toast({ title: 'C', duration: 0 });
          }}
        >
          Add three
        </button>
      );
    }

    render(
      <ToastProvider maxToasts={2}>
        <Many />
      </ToastProvider>,
    );
    await user.click(screen.getByRole('button', { name: 'Add three' }));
    const toasts = await screen.findAllByRole('status');
    expect(toasts).toHaveLength(2);
    expect(toasts.map((node) => node.textContent)).toEqual(['B', 'C']);
  });

  it('auto-dismisses after duration and pauses while hovered', () => {
    vi.useFakeTimers();

    function Auto() {
      const { toast } = useToast();
      return (
        <button type="button" onClick={() => toast({ title: 'Auto', duration: 1000 })}>
          Show auto
        </button>
      );
    }

    render(
      <ToastProvider>
        <Auto />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Show auto' }));
    const toast = screen.getByRole('status');
    expect(toast).toBeInTheDocument();

    fireEvent.pointerOver(toast);
    expect(toast).toHaveAttribute('data-paused', 'true');
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.getByRole('status')).toBeInTheDocument();

    fireEvent.pointerOut(toast);
    act(() => {
      vi.advanceTimersByTime(999);
    });
    expect(screen.getByRole('status')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('shows a toast declaratively with ToastTrigger and supports asChild', async () => {
    const user = userEvent.setup();
    render(
      <ToastProvider>
        <ToastTrigger toast={{ title: 'Copied', duration: 0 }}>Copy link</ToastTrigger>
        <ToastTrigger asChild toast={{ title: 'Shared', duration: 0 }}>
          <a href="#share">Share</a>
        </ToastTrigger>
      </ToastProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'Copy link' }));
    expect(await screen.findByRole('status')).toHaveTextContent('Copied');
    await user.click(screen.getByRole('button', { name: 'Close notification' }));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    const link = screen.getByRole('link', { name: 'Share' });
    expect(link).not.toHaveAttribute('type');
    await user.click(link);
    expect(await screen.findByRole('status')).toHaveTextContent('Shared');
  });

  it('throws when useToast is called outside a provider', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    function Orphan() {
      useToast();
      return null;
    }
    expect(() => render(<Orphan />)).toThrow(
      'Kern UI: useToast must be used inside <ToastProvider>.',
    );
    errorSpy.mockRestore();
  });
});
