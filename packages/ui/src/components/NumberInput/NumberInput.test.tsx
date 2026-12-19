import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '../Field/Field';
import { NumberInput } from './NumberInput';

describe('NumberInput', () => {
  it('renders a spinbutton with ARIA values, forwards refs and wrapper state', () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(
      <NumberInput
        ref={ref}
        aria-label="Seats"
        defaultValue={3}
        min={1}
        max={10}
        size="lg"
        invalid
        className="custom"
        placeholder="0"
      />,
    );

    const input = screen.getByRole('spinbutton', { name: 'Seats' });
    expect(ref.current).toBe(input);
    expect(input).toHaveValue('3');
    expect(input).toHaveAttribute('aria-valuenow', '3');
    expect(input).toHaveAttribute('aria-valuemin', '1');
    expect(input).toHaveAttribute('aria-valuemax', '10');
    expect(input).toHaveAttribute('aria-valuetext', '3');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('placeholder', '0');

    const wrapper = container.querySelector('.kern-number-input');
    expect(wrapper).toHaveClass('kern-number-input', 'kern-number-input--stepper', 'custom');
    expect(wrapper).toHaveAttribute('data-size', 'lg');
    expect(wrapper).toHaveAttribute('data-invalid', 'true');
  });

  it('steps with ArrowUp/ArrowDown and PageUp/PageDown using exact precision', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <NumberInput
        aria-label="Amount"
        defaultValue={0.2}
        step={0.1}
        onValueChange={onValueChange}
      />,
    );

    const input = screen.getByRole('spinbutton', { name: 'Amount' });
    input.focus();

    await user.keyboard('{ArrowUp}');
    expect(input).toHaveValue('0.3');
    expect(onValueChange).toHaveBeenLastCalledWith(0.3);

    await user.keyboard('{PageUp}');
    expect(input).toHaveValue('1.3');
    expect(onValueChange).toHaveBeenLastCalledWith(1.3);

    await user.keyboard('{ArrowDown}');
    expect(onValueChange).toHaveBeenLastCalledWith(1.2);

    await user.keyboard('{PageDown}');
    expect(input).toHaveValue('0.2');
    expect(onValueChange).toHaveBeenLastCalledWith(0.2);
  });

  it('jumps to min and max with Home and End', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <NumberInput
        aria-label="Seats"
        defaultValue={15}
        min={10}
        max={20}
        onValueChange={onValueChange}
      />,
    );

    const input = screen.getByRole('spinbutton', { name: 'Seats' });
    input.focus();
    await user.keyboard('{Home}');
    expect(input).toHaveValue('10');
    expect(onValueChange).toHaveBeenLastCalledWith(10);

    await user.keyboard('{End}');
    expect(input).toHaveValue('20');
    expect(onValueChange).toHaveBeenLastCalledWith(20);
  });

  it('types numbers, clamps on blur and formats the display', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <NumberInput
        aria-label="Seats"
        min={0}
        max={10}
        onValueChange={onValueChange}
        locale="en-US"
      />,
    );

    const input = screen.getByRole('spinbutton', { name: 'Seats' });
    await user.type(input, '42');
    expect(input).toHaveValue('42');
    expect(onValueChange).toHaveBeenLastCalledWith(42);

    await user.tab();
    expect(input).toHaveValue('10');
    expect(onValueChange).toHaveBeenLastCalledWith(10);

    await user.clear(input);
    expect(onValueChange).toHaveBeenLastCalledWith(null);
    await user.type(input, '-5');
    await user.tab();
    expect(input).toHaveValue('0');
    expect(onValueChange).toHaveBeenLastCalledWith(0);
  });

  it('reverts unparseable text on blur without emitting', () => {
    const onValueChange = vi.fn();
    render(<NumberInput aria-label="Seats" defaultValue={5} onValueChange={onValueChange} />);

    const input = screen.getByRole('spinbutton', { name: 'Seats' });
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: 'abc' } });
    expect(input).toHaveValue('abc');
    fireEvent.blur(input);

    expect(input).toHaveValue('5');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('uses stepper buttons, updates uncontrolled values and disables at bounds', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <NumberInput
        aria-label="Seats"
        defaultValue={1}
        min={0}
        max={2}
        onValueChange={onValueChange}
      />,
    );

    const input = screen.getByRole('spinbutton', { name: 'Seats' });
    const increment = screen.getByRole('button', { name: 'Increment' });
    const decrement = screen.getByRole('button', { name: 'Decrement' });

    await user.click(increment);
    expect(input).toHaveValue('2');
    expect(onValueChange).toHaveBeenLastCalledWith(2);
    expect(increment).toBeDisabled();

    await user.click(decrement);
    expect(input).toHaveValue('1');
    expect(onValueChange).toHaveBeenLastCalledWith(1);
    await user.click(decrement);
    expect(input).toHaveValue('0');
    expect(decrement).toBeDisabled();
  });

  it('supports controlled values and custom stepper labels', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <NumberInput
        aria-label="Seats"
        value={2}
        incrementLabel="Add a seat"
        decrementLabel="Remove a seat"
        onValueChange={onValueChange}
      />,
    );

    const input = screen.getByRole('spinbutton', { name: 'Seats' });
    await user.click(screen.getByRole('button', { name: 'Add a seat' }));
    expect(onValueChange).toHaveBeenCalledWith(3);
    expect(input).toHaveValue('2');

    rerender(
      <NumberInput
        aria-label="Seats"
        value={3}
        incrementLabel="Add a seat"
        decrementLabel="Remove a seat"
        onValueChange={onValueChange}
      />,
    );
    expect(input).toHaveValue('3');
    expect(input).toHaveAttribute('aria-valuenow', '3');
  });

  it('hides the stepper when requested and renders prefix and suffix slots', () => {
    const { container } = render(
      <NumberInput
        aria-label="Price"
        hideStepper
        prefix={<span data-testid="prefix">$</span>}
        suffix={<span data-testid="suffix">USD</span>}
      />,
    );

    expect(screen.queryByRole('button', { name: 'Increment' })).not.toBeInTheDocument();
    expect(container.querySelector('.kern-number-input')).not.toHaveClass(
      'kern-number-input--stepper',
    );
    expect(screen.getByTestId('prefix').parentElement).toHaveClass('kern-number-input__affix');
    expect(screen.getByTestId('suffix').parentElement).toHaveClass('kern-number-input__affix');
  });

  it('blocks typing and stepping when disabled or read-only', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <NumberInput aria-label="Seats" defaultValue={2} disabled onValueChange={onValueChange} />,
    );

    const input = screen.getByRole('spinbutton', { name: 'Seats' });
    expect(input).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Increment' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Decrement' })).toBeDisabled();
    input.focus();
    await user.keyboard('{ArrowUp}');
    expect(onValueChange).not.toHaveBeenCalled();

    rerender(
      <NumberInput aria-label="Seats" defaultValue={2} readOnly onValueChange={onValueChange} />,
    );
    const readOnlyInput = screen.getByRole('spinbutton', { name: 'Seats' });
    expect(readOnlyInput).toHaveAttribute('readonly');
    expect(screen.getByRole('button', { name: 'Increment' })).toBeDisabled();
    readOnlyInput.focus();
    await user.keyboard('{ArrowUp}');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('connects to a surrounding Field', () => {
    const { rerender } = render(
      <Field label="Seats" description="Up to ten per workspace." required>
        <NumberInput defaultValue={2} />
      </Field>,
    );

    const input = screen.getByRole('spinbutton', { name: 'Seats' });
    expect(input).toBeRequired();
    expect(input).toHaveAccessibleDescription('Up to ten per workspace.');
    expect(input.id).toBeTruthy();

    rerender(
      <Field label="Seats" description="Helper" error="Pick at least one seat.">
        <NumberInput defaultValue={2} />
      </Field>,
    );
    const invalidInput = screen.getByRole('spinbutton', { name: 'Seats' });
    expect(invalidInput).toHaveAttribute('aria-invalid', 'true');
    expect(invalidInput).toHaveAccessibleDescription('Pick at least one seat.');
    expect(screen.getByRole('alert')).toHaveTextContent('Pick at least one seat.');
  });

  it('formats and parses using the requested locale', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <NumberInput
        aria-label="Preis"
        locale="de-DE"
        precision={1}
        defaultValue={1234.5}
        onValueChange={onValueChange}
      />,
    );

    const input = screen.getByRole('spinbutton', { name: 'Preis' });
    expect(input).toHaveValue('1.234,5');
    expect(input).toHaveAttribute('aria-valuetext', '1.234,5');

    await user.clear(input);
    await user.type(input, '1234,5');
    await user.tab();
    expect(onValueChange).toHaveBeenLastCalledWith(1234.5);
    expect(input).toHaveValue('1.234,5');
  });

  it('submits its numeric value through a hidden input named by name', async () => {
    const user = userEvent.setup();
    render(
      <form data-testid="form">
        <NumberInput aria-label="Seats" name="seats" defaultValue={3} />
        <NumberInput aria-label="Discount" name="discount" defaultValue={5} disabled />
      </form>,
    );

    const form = screen.getByTestId('form') as HTMLFormElement;
    expect(new FormData(form).get('seats')).toBe('3');
    expect(new FormData(form).get('discount')).toBeNull();

    const input = screen.getByRole('spinbutton', { name: 'Seats' });
    await user.clear(input);
    expect(new FormData(form).get('seats')).toBe('');
  });
});
