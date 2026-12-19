import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '../Field/Field';
import { FieldGroup } from '../Field/FieldGroup';
import { Switch } from './Switch';

describe('Switch', () => {
  it('renders a switch role, forwards its ref and toggles uncontrolled', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLInputElement>();
    const onCheckedChange = vi.fn();

    render(
      <Switch
        ref={ref}
        label="Weekly digest"
        description="Sent every Friday."
        onCheckedChange={onCheckedChange}
      />,
    );

    const control = screen.getByRole('switch', { name: 'Weekly digest' });
    expect(ref.current).toBe(control);
    expect(control).toHaveAccessibleDescription('Sent every Friday.');
    expect(control).not.toBeChecked();

    await user.click(screen.getByText('Weekly digest'));
    expect(control).toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);

    await user.click(control);
    expect(control).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
  });

  it('supports defaultChecked and Space to flip the switch', async () => {
    const user = userEvent.setup();
    render(<Switch label="Analytics" defaultChecked />);

    const control = screen.getByRole('switch', { name: 'Analytics' });
    expect(control).toBeChecked();

    control.focus();
    await user.keyboard(' ');
    expect(control).not.toBeChecked();
  });

  it('supports controlled checked state through onCheckedChange', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();

    function Controlled() {
      const [checked, setChecked] = useState(false);
      return (
        <Switch
          label="Two-factor auth"
          checked={checked}
          onCheckedChange={(next) => {
            onCheckedChange(next);
            setChecked(next);
          }}
        />
      );
    }

    render(<Controlled />);
    const control = screen.getByRole('switch', { name: 'Two-factor auth' });

    await user.click(control);
    expect(control).toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);

    await user.click(control);
    expect(control).not.toBeChecked();
  });

  it('blocks changes and shows a spinner while loading', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const { container } = render(
      <Switch label="Syncing" loading onCheckedChange={onCheckedChange} />,
    );

    const control = screen.getByRole('switch', { name: 'Syncing' });
    const root = control.closest('.kern-switch');
    expect(control).toBeDisabled();
    expect(root).toHaveAttribute('data-loading', 'true');
    expect(root).toHaveAttribute('data-disabled', 'true');
    expect(root).toHaveAttribute('aria-busy', 'true');
    expect(container.querySelector('.kern-spinner')).toBeInTheDocument();

    await user.click(control);
    expect(control).not.toBeChecked();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it('applies size, label position, invalid and disabled states', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <Switch
        label="Beta features"
        size="lg"
        labelPosition="start"
        invalid
        disabled
        className="custom"
        onCheckedChange={onCheckedChange}
      />,
    );

    const control = screen.getByRole('switch', { name: 'Beta features' });
    const root = control.closest('.kern-switch');
    expect(root).toHaveClass('kern-switch', 'custom');
    expect(root).toHaveAttribute('data-size', 'lg');
    expect(root).toHaveAttribute('data-label-position', 'start');
    expect(root).toHaveAttribute('data-invalid', 'true');
    expect(root).toHaveAttribute('data-disabled', 'true');
    expect(control).toBeDisabled();
    expect(control).toHaveAttribute('aria-invalid', 'true');

    await user.click(control);
    expect(control).not.toBeChecked();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it('works without a label as a bare switch with an aria-label', async () => {
    const user = userEvent.setup();
    render(<Switch aria-label="Compact mode" />);

    const control = screen.getByRole('switch', { name: 'Compact mode' });
    await user.click(control);
    expect(control).toBeChecked();
  });

  it('connects to a surrounding Field', async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <Field label="Public profile" description="Anyone can see your domains." required>
        <Switch />
      </Field>,
    );

    const control = screen.getByRole('switch', { name: 'Public profile' });
    expect(control).toBeRequired();
    expect(control).toHaveAccessibleDescription('Anyone can see your domains.');
    expect(control.id).toBeTruthy();

    await user.click(control);
    expect(control).toBeChecked();

    rerender(
      <Field label="Public profile" description="Helper" error="Saved, try again." disabled>
        <Switch />
      </Field>,
    );
    const disabled = screen.getByRole('switch', { name: 'Public profile' });
    expect(disabled).toBeDisabled();
    expect(disabled).toHaveAttribute('aria-invalid', 'true');
    expect(disabled).toHaveAccessibleDescription('Saved, try again.');
    expect(screen.getByRole('alert')).toHaveTextContent('Saved, try again.');
  });

  it('reads description and disabled state from a surrounding FieldGroup', () => {
    render(
      <FieldGroup label="Privacy" description="Applies to your workspace." disabled>
        <Switch label="Public profile" />
        <Switch label="Show email" />
      </FieldGroup>,
    );

    const first = screen.getByRole('switch', { name: 'Public profile' });
    const second = screen.getByRole('switch', { name: 'Show email' });
    expect(first).toBeDisabled();
    expect(second).toBeDisabled();
    expect(first).toHaveAccessibleDescription('Applies to your workspace.');
  });

  it('submits its state through a form and ignores read-only changes', async () => {
    const user = userEvent.setup();
    render(
      <form data-testid="form">
        <Switch name="digest" label="Digest" defaultChecked />
        <Switch name="locked" label="Locked" readOnly />
      </form>,
    );

    const form = screen.getByTestId('form') as HTMLFormElement;
    expect(new FormData(form).get('digest')).toBe('on');
    expect(new FormData(form).get('locked')).toBeNull();

    await user.click(screen.getByRole('switch', { name: 'Digest' }));
    expect(new FormData(form).get('digest')).toBeNull();

    await user.click(screen.getByRole('switch', { name: 'Locked' }));
    expect(screen.getByRole('switch', { name: 'Locked' })).not.toBeChecked();
  });
});
