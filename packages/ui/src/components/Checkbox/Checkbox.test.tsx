import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '../Field/Field';
import { Checkbox } from './Checkbox';
import { CheckboxGroup } from './CheckboxGroup';

describe('Checkbox', () => {
  it('renders a labelled native checkbox, forwards its ref and toggles uncontrolled', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLInputElement>();
    const onCheckedChange = vi.fn();

    render(
      <Checkbox
        ref={ref}
        label="Email updates"
        description="Weekly digest, no spam."
        onCheckedChange={onCheckedChange}
      />,
    );

    const box = screen.getByRole('checkbox', { name: 'Email updates' });
    expect(ref.current).toBe(box);
    expect(box).toHaveAccessibleDescription('Weekly digest, no spam.');
    expect(box).not.toBeChecked();

    await user.click(screen.getByText('Email updates'));
    expect(box).toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);

    await user.click(box);
    expect(box).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
  });

  it('supports controlled checked state through onCheckedChange', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();

    function Controlled() {
      const [checked, setChecked] = useState(false);
      return (
        <Checkbox
          label="Accept terms"
          checked={checked}
          onCheckedChange={(next) => {
            onCheckedChange(next);
            setChecked(next);
          }}
        />
      );
    }

    render(<Controlled />);
    const box = screen.getByRole('checkbox', { name: 'Accept terms' });

    await user.click(box);
    expect(box).toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);

    await user.click(box);
    expect(box).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
  });

  it('stays in sync with an external controlled value and does not mutate it alone', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const { rerender } = render(
      <Checkbox checked={false} onCheckedChange={onCheckedChange} aria-label="Fixed" />,
    );

    const box = screen.getByRole('checkbox', { name: 'Fixed' });
    await user.click(box);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(box).not.toBeChecked();

    rerender(<Checkbox checked onCheckedChange={onCheckedChange} aria-label="Fixed" />);
    expect(box).toBeChecked();
  });

  it('exposes the indeterminate state as a DOM flag and aria-checked="mixed"', () => {
    const { rerender } = render(<Checkbox label="Select all" indeterminate />);
    const box = screen.getByRole('checkbox', {
      name: 'Select all',
    }) as HTMLInputElement;

    expect(box.indeterminate).toBe(true);
    expect(box).toHaveAttribute('aria-checked', 'mixed');
    expect(box.closest('.kern-checkbox')).toHaveAttribute('data-indeterminate', 'true');

    rerender(<Checkbox label="Select all" indeterminate={false} />);
    expect(box.indeterminate).toBe(false);
    expect(box).not.toHaveAttribute('aria-checked');
  });

  it('applies size, invalid and disabled states and blocks toggling while disabled', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <Checkbox
        label="Locked"
        size="lg"
        invalid
        disabled
        className="custom"
        onCheckedChange={onCheckedChange}
      />,
    );

    const box = screen.getByRole('checkbox', { name: 'Locked' });
    const root = box.closest('.kern-checkbox');
    expect(root).toHaveClass('kern-checkbox', 'custom');
    expect(root).toHaveAttribute('data-size', 'lg');
    expect(root).toHaveAttribute('data-invalid', 'true');
    expect(root).toHaveAttribute('data-disabled', 'true');
    expect(box).toBeDisabled();
    expect(box).toHaveAttribute('aria-invalid', 'true');

    await user.click(box);
    expect(box).not.toBeChecked();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it('ignores changes while read-only', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Checkbox label="Read only" readOnly onCheckedChange={onCheckedChange} />);

    await user.click(screen.getByRole('checkbox', { name: 'Read only' }));
    expect(screen.getByRole('checkbox', { name: 'Read only' })).not.toBeChecked();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it('connects a single checkbox to a surrounding Field', async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <Field label="Accept terms" description="You can withdraw later." required>
        <Checkbox />
      </Field>,
    );

    const box = screen.getByRole('checkbox', { name: 'Accept terms' });
    expect(box).toBeRequired();
    expect(box).toHaveAccessibleDescription('You can withdraw later.');
    expect(box.id).toBeTruthy();

    await user.click(box);
    expect(box).toBeChecked();

    rerender(
      <Field label="Accept terms" description="Helper" error="You must accept the terms.">
        <Checkbox />
      </Field>,
    );
    const invalidBox = screen.getByRole('checkbox', { name: 'Accept terms' });
    expect(invalidBox).toHaveAttribute('aria-invalid', 'true');
    expect(invalidBox).toHaveAccessibleDescription('You must accept the terms.');
    expect(screen.getByRole('alert')).toHaveTextContent('You must accept the terms.');
  });
});

describe('CheckboxGroup', () => {
  it('coordinates uncontrolled options and reports the next values', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const onOptionChecked = vi.fn();

    render(
      <CheckboxGroup
        label="Notifications"
        description="Pick the channels you read."
        defaultValue={['email']}
        onValueChange={onValueChange}
      >
        <Checkbox value="email" label="Email" />
        <Checkbox value="sms" label="SMS" onCheckedChange={onOptionChecked} />
        <Checkbox value="push" label="Push" />
      </CheckboxGroup>,
    );

    expect(screen.getByRole('group', { name: 'Notifications' })).toBeInTheDocument();
    const email = screen.getByRole('checkbox', { name: 'Email' });
    const sms = screen.getByRole('checkbox', { name: 'SMS' });
    expect(email).toBeChecked();
    expect(sms).not.toBeChecked();
    expect(email).toHaveAccessibleDescription('Pick the channels you read.');

    await user.click(sms);
    expect(sms).toBeChecked();
    expect(onValueChange).toHaveBeenLastCalledWith(['email', 'sms']);
    expect(onOptionChecked).toHaveBeenLastCalledWith(true);

    await user.click(email);
    expect(email).not.toBeChecked();
    expect(onValueChange).toHaveBeenLastCalledWith(['sms']);
  });

  it('supports controlled values without mutating them on its own', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <CheckboxGroup label="Channels" value={['sms']} onValueChange={onValueChange}>
        <Checkbox value="email" label="Email" />
        <Checkbox value="sms" label="SMS" />
      </CheckboxGroup>,
    );

    const email = screen.getByRole('checkbox', { name: 'Email' });
    await user.click(email);
    expect(onValueChange).toHaveBeenCalledWith(['sms', 'email']);
    expect(email).not.toBeChecked();

    rerender(
      <CheckboxGroup label="Channels" value={['sms', 'email']} onValueChange={onValueChange}>
        <Checkbox value="email" label="Email" />
        <Checkbox value="sms" label="SMS" />
      </CheckboxGroup>,
    );
    expect(email).toBeChecked();
  });

  it('wires error, required, invalid, disabled and orientation to the options', () => {
    const { rerender } = render(
      <CheckboxGroup
        label="Channels"
        name="channels"
        description="Helper"
        error="Choose at least one channel."
        required
        orientation="horizontal"
      >
        <Checkbox value="email" label="Email" />
        <Checkbox value="sms" label="SMS" />
      </CheckboxGroup>,
    );

    const email = screen.getByRole('checkbox', { name: 'Email' });
    expect(email).toBeRequired();
    expect(email).toHaveAttribute('aria-invalid', 'true');
    expect(email).toHaveAccessibleDescription('Choose at least one channel.');
    expect(screen.getByRole('alert')).toHaveTextContent('Choose at least one channel.');
    expect(email.closest('.kern-checkbox-group__options')).toHaveAttribute(
      'data-orientation',
      'horizontal',
    );
    expect(screen.getByText('Channels')).toHaveTextContent('Channels*');

    rerender(
      <CheckboxGroup label="Channels" disabled hideLabel invalid>
        <Checkbox value="email" label="Email" />
        <Checkbox value="sms" label="SMS" />
      </CheckboxGroup>,
    );

    const disabledEmail = screen.getByRole('checkbox', { name: 'Email' });
    expect(disabledEmail).toBeDisabled();
    expect(disabledEmail).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('checkbox', { name: 'SMS' })).toBeDisabled();
    expect(screen.getByText('Channels')).toHaveClass('kern-sr-only');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('allows individual options to be disabled inside an enabled group', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <CheckboxGroup label="Channels" onValueChange={onValueChange}>
        <Checkbox value="email" label="Email" disabled />
        <Checkbox value="sms" label="SMS" />
      </CheckboxGroup>,
    );

    await user.click(screen.getByRole('checkbox', { name: 'Email' }));
    expect(screen.getByRole('checkbox', { name: 'Email' })).not.toBeChecked();
    expect(onValueChange).not.toHaveBeenCalled();

    await user.click(screen.getByRole('checkbox', { name: 'SMS' }));
    expect(onValueChange).toHaveBeenCalledWith(['sms']);
  });

  it('exposes required through aria-required when the group has no form name', () => {
    render(
      <CheckboxGroup label="Channels" required>
        <Checkbox value="email" label="Email" />
        <Checkbox value="sms" label="SMS" />
      </CheckboxGroup>,
    );

    const email = screen.getByRole('checkbox', { name: 'Email' });
    expect(email).not.toHaveAttribute('required');
    expect(email).toHaveAttribute('aria-required', 'true');
  });

  it('submits checked option values through a form', async () => {
    const user = userEvent.setup();
    render(
      <form data-testid="form">
        <CheckboxGroup
          label="Channels"
          name="channels"
          defaultValue={['email']}
          description="Pick channels."
        >
          <Checkbox value="email" label="Email" />
          <Checkbox value="sms" label="SMS" />
        </CheckboxGroup>
      </form>,
    );

    const form = screen.getByTestId('form') as HTMLFormElement;
    expect(new FormData(form).getAll('channels')).toEqual(['email']);

    await user.click(screen.getByRole('checkbox', { name: 'SMS' }));
    expect(new FormData(form).getAll('channels')).toEqual(['email', 'sms']);
  });
});
