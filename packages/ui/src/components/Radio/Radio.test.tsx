import { createRef, useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '../Field/Field';
import { Radio } from './Radio';
import { RadioGroup } from './RadioGroup';

describe('RadioGroup', () => {
  it('selects uncontrolled options, shares a generated name and reports changes', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <RadioGroup label="Plan" defaultValue="pro" onValueChange={onValueChange}>
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
        <Radio value="team" label="Team" />
      </RadioGroup>,
    );

    const group = screen.getByRole('group', { name: 'Plan' });
    const free = within(group).getByRole('radio', { name: 'Free' });
    const pro = within(group).getByRole('radio', { name: 'Pro' });
    const team = within(group).getByRole('radio', { name: 'Team' });

    expect(pro).toBeChecked();
    expect(free).not.toBeChecked();
    expect(free.getAttribute('name')).toBeTruthy();
    expect(free).toHaveAttribute('name', team.getAttribute('name') ?? '');
    expect(free).toHaveAttribute('name', pro.getAttribute('name') ?? '');

    await user.click(team);
    expect(team).toBeChecked();
    expect(pro).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith('team');

    await user.click(pro);
    expect(pro).toBeChecked();
    expect(team).not.toBeChecked();
    expect(onValueChange).toHaveBeenLastCalledWith('pro');
  });

  it('supports controlled values and an external value update', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <RadioGroup label="Plan" value="pro" onValueChange={onValueChange}>
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
      </RadioGroup>,
    );

    const free = screen.getByRole('radio', { name: 'Free' });
    await user.click(free);
    expect(onValueChange).toHaveBeenCalledWith('free');
    expect(free).not.toBeChecked();
    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked();

    rerender(
      <RadioGroup label="Plan" value="free" onValueChange={onValueChange}>
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
      </RadioGroup>,
    );
    expect(free).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Pro' })).not.toBeChecked();
  });

  it('forwards group and option state to every radio and shows an error alert', () => {
    render(
      <RadioGroup
        label="Plan"
        description="Change any time."
        error="Pick a plan to continue."
        required
        orientation="horizontal"
        id="billing-plan"
      >
        <Radio value="free" label="Free" description="For one domain." />
        <Radio value="pro" label="Pro" />
      </RadioGroup>,
    );

    const free = screen.getByRole('radio', { name: 'Free' });
    const pro = screen.getByRole('radio', { name: 'Pro' });
    expect(free).toBeRequired();
    expect(pro).toBeRequired();
    expect(free).toHaveAttribute('aria-invalid', 'true');
    expect(pro).toHaveAttribute('aria-invalid', 'true');
    expect(free).toHaveAccessibleDescription('Pick a plan to continue. For one domain.');
    expect(pro).toHaveAccessibleDescription('Pick a plan to continue.');
    expect(screen.getByRole('alert')).toHaveTextContent('Pick a plan to continue.');
    expect(screen.getByRole('alert').id).toBe('billing-plan-error');
    expect(screen.getByText('Plan')).toHaveTextContent('Plan*');
    expect(free.closest('.kern-radio-group__options')).toHaveAttribute(
      'data-orientation',
      'horizontal',
    );
  });

  it('disables options from the group and from the individual radio', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <RadioGroup label="Plan" defaultValue="free" onValueChange={onValueChange}>
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" disabled />
      </RadioGroup>,
    );

    const pro = screen.getByRole('radio', { name: 'Pro' });
    expect(pro).toBeDisabled();
    await user.click(pro);
    expect(pro).not.toBeChecked();
    expect(onValueChange).not.toHaveBeenCalled();

    rerender(
      <RadioGroup label="Plan" defaultValue="free" disabled onValueChange={onValueChange}>
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radio', { name: 'Free' })).toBeDisabled();
    expect(screen.getByRole('radio', { name: 'Pro' })).toBeDisabled();
    expect(screen.getByRole('group', { name: 'Plan' })).toHaveAttribute('data-disabled', 'true');
  });

  it('uses an explicit name and submits the selected value with the form', async () => {
    const user = userEvent.setup();
    render(
      <form data-testid="form">
        <RadioGroup label="Plan" name="plan" defaultValue="pro">
          <Radio value="free" label="Free" />
          <Radio value="pro" label="Pro" />
        </RadioGroup>
      </form>,
    );

    const form = screen.getByTestId('form') as HTMLFormElement;
    expect(new FormData(form).get('plan')).toBe('pro');
    expect(screen.getByRole('radio', { name: 'Pro' })).toHaveAttribute('name', 'plan');

    await user.click(screen.getByRole('radio', { name: 'Free' }));
    expect(new FormData(form).get('plan')).toBe('free');
  });

  it('hides the legend visually when requested and forwards the fieldset ref', () => {
    const ref = createRef<HTMLFieldSetElement>();
    render(
      <RadioGroup ref={ref} label="Hidden legend" hideLabel invalid>
        <Radio value="a" label="A" />
      </RadioGroup>,
    );

    expect(ref.current).toBe(screen.getByRole('group', { name: 'Hidden legend' }));
    expect(screen.getByText('Hidden legend')).toHaveClass('kern-sr-only');
    expect(screen.getByRole('radio', { name: 'A' })).toHaveAttribute('aria-invalid', 'true');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

describe('Radio', () => {
  it('works standalone with its own label, description and checked state', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const ref = createRef<HTMLInputElement>();

    function Controlled() {
      const [checked, setChecked] = useState(false);
      return (
        <Radio
          ref={ref}
          name="attend"
          value="yes"
          label="Yes"
          description="Count me in."
          checked={checked}
          onCheckedChange={(next) => {
            onCheckedChange(next);
            setChecked(next);
          }}
        />
      );
    }

    render(<Controlled />);
    const radio = screen.getByRole('radio', { name: 'Yes' });
    expect(ref.current).toBe(radio);
    expect(radio).toHaveAccessibleDescription('Count me in.');
    expect(radio).not.toBeChecked();

    await user.click(screen.getByText('Yes'));
    expect(radio).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('connects to a surrounding Field when it has no option label', async () => {
    const user = userEvent.setup();
    render(
      <Field label="Attending" description="Let us know." required>
        <Radio defaultChecked={false} />
      </Field>,
    );

    const radio = screen.getByRole('radio', { name: 'Attending' });
    expect(radio).toBeRequired();
    expect(radio).toHaveAccessibleDescription('Let us know.');
    expect(radio.id).toBeTruthy();

    await user.click(radio);
    expect(radio).toBeChecked();
  });
});
