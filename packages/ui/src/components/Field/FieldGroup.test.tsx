import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FieldGroup } from './FieldGroup';
import { useFieldGroupControl } from './context';

function CustomChoice() {
  const group = useFieldGroupControl();
  return <input type="checkbox" {...group} />;
}

describe('FieldGroup', () => {
  it('renders a fieldset with a legend and forwards its ref', () => {
    const ref = createRef<HTMLFieldSetElement>();
    render(
      <FieldGroup ref={ref} label="Channels" className="custom">
        <CustomChoice />
      </FieldGroup>,
    );

    const group = screen.getByRole('group', { name: 'Channels' });
    expect(ref.current).toBe(group);
    expect(group).toHaveClass('kern-field-group', 'custom');
    expect(group).toHaveAttribute('data-orientation', 'vertical');
  });

  it('shares description, required and disabled state through context', () => {
    render(
      <FieldGroup label="Channels" description="Pick at least one." required disabled>
        <CustomChoice />
      </FieldGroup>,
    );

    const control = screen.getByRole('checkbox');
    expect(control).toBeRequired();
    expect(control).toBeDisabled();
    expect(control).toHaveAccessibleDescription('Pick at least one.');
    expect(screen.getByRole('group', { name: 'Channels' })).toHaveAttribute(
      'data-disabled',
      'true',
    );
  });

  it('shows an error alert instead of the description and marks the group invalid', () => {
    const { rerender } = render(
      <FieldGroup label="Channels" description="Helper" error="Choose a channel.">
        <CustomChoice />
      </FieldGroup>,
    );

    const control = screen.getByRole('checkbox');
    expect(control).toHaveAttribute('aria-invalid', 'true');
    expect(control).toHaveAccessibleDescription('Choose a channel.');
    expect(screen.queryByText('Helper')).not.toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Choose a channel.');

    rerender(
      <FieldGroup label="Channels" description="Helper" error={undefined}>
        <CustomChoice />
      </FieldGroup>,
    );
    expect(control).not.toHaveAttribute('aria-invalid');
    expect(control).toHaveAccessibleDescription('Helper');
  });

  it('supports an explicit invalid state without an error message', () => {
    render(
      <FieldGroup label="Channels" invalid orientation="horizontal">
        <CustomChoice />
      </FieldGroup>,
    );

    const group = screen.getByRole('group', { name: 'Channels' });
    expect(group).toHaveAttribute('data-invalid', 'true');
    expect(group).toHaveAttribute('data-orientation', 'horizontal');
    expect(screen.getByRole('checkbox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('hides the legend visually while keeping it accessible', () => {
    render(
      <FieldGroup label="Hidden legend" hideLabel>
        <CustomChoice />
      </FieldGroup>,
    );

    expect(screen.getByText('Hidden legend')).toHaveClass('kern-sr-only');
    expect(screen.getByRole('group', { name: 'Hidden legend' })).toBeInTheDocument();
  });
});
