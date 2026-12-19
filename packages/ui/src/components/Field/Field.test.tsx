import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useFieldControl } from './context';
import { Field } from './Field';
import { Label } from './Label';

function CustomControl() {
  const props = useFieldControl();
  return <input {...props} />;
}

describe('Field', () => {
  it('connects the label, description and control', () => {
    render(
      <Field label="Email" description="We never share your address." required>
        <CustomControl />
      </Field>,
    );

    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toBeRequired();
    expect(input).toHaveAccessibleDescription('We never share your address.');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input.id).toBeTruthy();
  });

  it('marks the control invalid and replaces the description with an error alert', () => {
    const { rerender } = render(
      <Field label="Email" description="Helper text" error="Enter a valid email address.">
        <CustomControl />
      </Field>,
    );

    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Enter a valid email address.');
    expect(screen.queryByText('Helper text')).not.toBeInTheDocument();

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Enter a valid email address.');
    expect(alert.id).toBe(input.getAttribute('aria-describedby'));

    rerender(
      <Field label="Email" description="Helper text" error={undefined}>
        <CustomControl />
      </Field>,
    );
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).toHaveAccessibleDescription('Helper text');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('treats empty error values as no error', () => {
    render(
      <Field label="Email" description="Helper text" error="">
        <CustomControl />
      </Field>,
    );

    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input).toHaveAccessibleDescription('Helper text');
  });

  it('hides the label visually while keeping it accessible', () => {
    render(
      <Field label="Search" hideLabel>
        <CustomControl />
      </Field>,
    );

    const label = screen.getByText('Search');
    expect(label).toHaveClass('kern-sr-only');
    expect(screen.getByRole('textbox', { name: 'Search' })).toBeInTheDocument();
  });

  it('disables the control and reflects state on the root element', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Field ref={ref} label="Email" disabled className="custom">
        <CustomControl />
      </Field>,
    );

    expect(ref.current).toBe(screen.getByText('Email').closest('.kern-field'));
    expect(ref.current).toHaveClass('kern-field', 'custom');
    expect(ref.current).toHaveAttribute('data-disabled', 'true');
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeDisabled();
  });

  it('uses an explicit control id when provided', () => {
    render(
      <Field label="Email" id="contact-email">
        <CustomControl />
      </Field>,
    );

    const input = screen.getByRole('textbox', { name: 'Email' });
    expect(input).toHaveAttribute('id', 'contact-email');
  });

  it('returns an empty object from useFieldControl outside a Field', () => {
    render(<CustomControl />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('id');
  });
});

describe('Label', () => {
  it('renders a native label associated through htmlFor and forwards its ref', () => {
    const ref = createRef<HTMLLabelElement>();
    render(
      <>
        <Label ref={ref} htmlFor="name" className="custom">
          Name
        </Label>
        <input id="name" />
      </>,
    );

    const label = screen.getByText('Name');
    expect(ref.current).toBe(label);
    expect(label.tagName).toBe('LABEL');
    expect(label).toHaveAttribute('for', 'name');
    expect(label).toHaveClass('kern-label', 'custom');
    expect(screen.getByRole('textbox', { name: 'Name' })).toBeInTheDocument();
  });

  it('appends a decorative asterisk when required without polluting the accessible name', () => {
    render(
      <>
        <Label htmlFor="name" required>
          Name
        </Label>
        <input id="name" />
      </>,
    );

    const asterisk = screen.getByText('*');
    expect(asterisk).toHaveAttribute('aria-hidden', 'true');
    expect(asterisk).toHaveClass('kern-label__required');
    expect(screen.getByRole('textbox', { name: 'Name' })).toBeInTheDocument();
  });
});
