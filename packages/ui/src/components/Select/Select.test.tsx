import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '../Field/Field';
import { Select, type SelectOption } from './Select';

const PLANS: SelectOption[] = [
  { value: 'free', label: 'Free', description: 'One domain' },
  { value: 'pro', label: 'Pro', description: 'Ten domains' },
  { value: 'team', label: 'Team', description: 'Unlimited domains' },
  { value: 'legacy', label: 'Legacy', disabled: true },
];

describe('Select', () => {
  it('opens a listbox, selects an option and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const ref = createRef<HTMLButtonElement>();
    const { container } = render(
      <Select
        ref={ref}
        aria-label="Plan"
        options={PLANS}
        onValueChange={onValueChange}
        className="custom"
        size="lg"
      />,
    );

    const trigger = screen.getByRole('combobox', { name: 'Plan' });
    expect(ref.current).toBe(trigger);
    expect(trigger).toHaveClass('kern-select', 'custom');
    expect(trigger).toHaveAttribute('data-size', 'lg');
    expect(trigger).toHaveTextContent('Select…');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const listbox = screen.getByRole('listbox');
    expect(trigger).toHaveAttribute('aria-controls', listbox.id);
    expect(screen.getAllByRole('option')).toHaveLength(4);
    expect(screen.getByRole('option', { name: /Legacy/ })).toHaveAttribute('aria-disabled', 'true');

    await user.click(screen.getByRole('option', { name: /Pro/ }));
    expect(onValueChange).toHaveBeenCalledWith('pro');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(container.querySelector('.kern-select__value')).toHaveTextContent('Pro');
    expect(trigger).toHaveFocus();
  });

  it('supports uncontrolled defaultValue and controlled value updates', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(<Select aria-label="Plan" options={PLANS} defaultValue="free" />);
    expect(screen.getByRole('combobox', { name: 'Plan' })).toHaveTextContent('Free');

    rerender(
      <Select aria-label="Controlled" options={PLANS} value="pro" onValueChange={onValueChange} />,
    );
    const controlled = screen.getByRole('combobox', { name: 'Controlled' });
    expect(controlled).toHaveTextContent('Pro');

    await user.click(controlled);
    await user.click(screen.getByRole('option', { name: /Free/ }));
    expect(onValueChange).toHaveBeenCalledWith('free');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(controlled).toHaveTextContent('Pro');

    rerender(
      <Select aria-label="Controlled" options={PLANS} value="free" onValueChange={onValueChange} />,
    );
    expect(controlled).toHaveTextContent('Free');
  });

  it('navigates with the keyboard, skipping disabled options', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Select aria-label="Plan" options={PLANS} defaultValue="pro" onValueChange={onValueChange} />,
    );

    const trigger = screen.getByRole('combobox', { name: 'Plan' });
    trigger.focus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('listbox')).toBeInTheDocument();

    const activeLabel = () => {
      const id = trigger.getAttribute('aria-activedescendant') ?? '';
      return document.getElementById(id)?.textContent ?? '';
    };
    expect(activeLabel()).toContain('Pro');

    await user.keyboard('{ArrowDown}');
    expect(activeLabel()).toContain('Team');
    await user.keyboard('{ArrowDown}');
    expect(activeLabel()).toContain('Free');
    await user.keyboard('{ArrowUp}');
    expect(activeLabel()).toContain('Team');
    await user.keyboard('{Home}');
    expect(activeLabel()).toContain('Free');
    await user.keyboard('{End}');
    expect(activeLabel()).toContain('Team');

    await user.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('team');
    expect(trigger).toHaveTextContent('Team');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('closes on Escape and Tab, and opens with ArrowUp/Home/End', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Select aria-label="Plan" options={PLANS} defaultValue="pro" />
        <button type="button">After</button>
      </div>,
    );

    const trigger = screen.getByRole('combobox', { name: 'Plan' });
    trigger.focus();
    await user.keyboard('{Home}');
    expect(trigger).toHaveAttribute('aria-activedescendant', expect.stringContaining('option-0'));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();

    await user.keyboard('{End}');
    expect(trigger).toHaveAttribute('aria-activedescendant', expect.stringContaining('option-2'));
    await user.keyboard('{Tab}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('shows emptyText for empty options and supports defaultOpen and disabled', async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <Select aria-label="Empty" options={[]} emptyText="Nothing here" defaultOpen />,
    );
    expect(screen.getByRole('listbox')).toHaveTextContent('Nothing here');
    expect(screen.queryByRole('option')).not.toBeInTheDocument();
    unmount();

    render(<Select aria-label="Disabled" options={PLANS} disabled />);
    const trigger = screen.getByRole('combobox', { name: 'Disabled' });
    expect(trigger).toBeDisabled();
    await user.click(trigger);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('connects to Field and submits a hidden input through forms', async () => {
    const user = userEvent.setup();
    render(
      <form data-testid="form">
        <Field
          label="Plan"
          description="Change or cancel any time."
          error="Pick a plan to continue."
          required
        >
          <Select options={PLANS} name="plan" defaultValue="pro" invalid />
        </Field>
      </form>,
    );

    const trigger = screen.getByRole('combobox', { name: 'Plan' });
    expect(trigger).toHaveAttribute('aria-required', 'true');
    expect(trigger).toHaveAttribute('aria-invalid', 'true');
    expect(trigger).toHaveAccessibleDescription('Pick a plan to continue.');
    expect(screen.getByRole('alert')).toHaveTextContent('Pick a plan to continue.');
    expect(trigger).toHaveAttribute('data-invalid', 'true');

    const form = screen.getByTestId('form') as HTMLFormElement;
    expect(new FormData(form).get('plan')).toBe('pro');
    await user.click(trigger);
    await user.click(screen.getByRole('option', { name: /Team/ }));
    expect(new FormData(form).get('plan')).toBe('team');
  });

  it('supports controlled open state through onOpenChange', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <Select
          aria-label="Plan"
          options={PLANS}
          open={open}
          onOpenChange={(next) => {
            onOpenChange(next);
            setOpen(next);
          }}
          defaultValue="free"
        />
      );
    }

    render(<Controlled />);
    const trigger = screen.getByRole('combobox', { name: 'Plan' });
    await user.click(trigger);
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
