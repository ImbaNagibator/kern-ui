import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '../Field/Field';
import { Input } from './Input';

describe('Input', () => {
  it('renders a textbox, forwards native props and the ref', () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <Input
        ref={ref}
        aria-label="Email"
        type="email"
        name="email"
        placeholder="you@example.com"
        autoComplete="email"
      />,
    );

    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute('type', 'email');
    expect(input).toHaveAttribute('name', 'email');
    expect(input).toHaveAttribute('placeholder', 'you@example.com');
    expect(input).toHaveAttribute('autocomplete', 'email');
  });

  it('applies size and invalid state to the wrapper and merges className', () => {
    const { container } = render(<Input aria-label="Email" size="lg" invalid className="custom" />);

    const wrapper = container.querySelector('.kern-input');
    expect(wrapper).toHaveClass('kern-input', 'custom');
    expect(wrapper).toHaveAttribute('data-size', 'lg');
    expect(wrapper).toHaveAttribute('data-invalid', 'true');
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveAttribute('aria-invalid', 'true');
  });

  it('renders prefix and suffix decorations', () => {
    render(
      <Input
        aria-label="Price"
        prefix={<span data-testid="prefix">$</span>}
        suffix={<span data-testid="suffix">USD</span>}
      />,
    );

    expect(screen.getByTestId('prefix').parentElement).toHaveClass(
      'kern-input__affix',
      'kern-input__affix--prefix',
    );
    expect(screen.getByTestId('suffix').parentElement).toHaveClass(
      'kern-input__affix',
      'kern-input__affix--suffix',
    );
  });

  it('shows a clear button for a controlled value and calls onClear', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();

    function Controlled() {
      const [value, setValue] = useState('kern');
      return (
        <Input
          aria-label="Search"
          clearable
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onClear={() => {
            onClear();
            setValue('');
          }}
        />
      );
    }

    render(<Controlled />);
    await user.click(screen.getByRole('button', { name: 'Clear' }));

    expect(onClear).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveValue('');
    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveFocus();
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
  });

  it('clears an uncontrolled input and hides the clear button', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    render(<Input aria-label="Search" clearable defaultValue="kern" onClear={onClear} />);

    const clear = screen.getByRole('button', { name: 'Clear' });
    await user.click(clear);

    expect(onClear).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveValue('');
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
  });

  it('toggles the clear button as an uncontrolled input is typed into', async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Search" clearable />);

    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
    await user.type(screen.getByRole('textbox', { name: 'Search' }), 'kern');
    expect(screen.getByRole('button', { name: 'Clear' })).toBeInTheDocument();
  });

  it('hides the clear button when the input is disabled or read-only', () => {
    const { rerender } = render(<Input aria-label="Search" clearable value="kern" disabled />);
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();

    rerender(<Input aria-label="Search" clearable value="kern" readOnly />);
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
  });

  it('supports a custom clear button label and fires onChange', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Input
        aria-label="Search"
        clearable
        defaultValue="kern"
        clearLabel="Clear search"
        onChange={onChange}
      />,
    );

    expect(screen.getByRole('button', { name: 'Clear search' })).toBeInTheDocument();
    await user.type(screen.getByRole('textbox', { name: 'Search' }), '!');
    expect(onChange).toHaveBeenCalled();
  });

  it('picks up label, description, required and invalid state from a surrounding Field', () => {
    const { rerender } = render(
      <Field label="Email" description="We never share your address." required>
        <Input type="email" />
      </Field>,
    );

    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toBeRequired();
    expect(input).toHaveAccessibleDescription('We never share your address.');
    expect(input).not.toHaveAttribute('aria-invalid');

    rerender(
      <Field label="Email" error="Enter a valid email address." disabled>
        <Input type="email" />
      </Field>,
    );
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toBeDisabled();
    expect(input).toHaveAccessibleDescription('Enter a valid email address.');
  });

  it('lets explicit props override the Field context and merges aria-describedby', () => {
    render(
      <>
        <Field label="Email" description="Field description" disabled>
          <Input
            aria-describedby="external-hint"
            aria-invalid="true"
            disabled={false}
            required
            invalid={false}
          />
        </Field>
        <p id="external-hint">External hint</p>
      </>,
    );

    const input = screen.getByRole('textbox');
    expect(input).toBeEnabled();
    expect(input).toBeRequired();
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).toHaveAccessibleDescription('Field description External hint');
  });
});
