import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Field } from '../Field/Field';
import { Textarea } from './Textarea';

const originalScrollHeight = Object.getOwnPropertyDescriptor(
  HTMLTextAreaElement.prototype,
  'scrollHeight',
);

afterEach(() => {
  if (originalScrollHeight) {
    Object.defineProperty(HTMLTextAreaElement.prototype, 'scrollHeight', originalScrollHeight);
  }
});

describe('Textarea', () => {
  it('renders a multiline textbox with defaults and forwards its ref', () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} aria-label="Message" />);

    const textarea = screen.getByRole('textbox', { name: 'Message' });
    expect(ref.current).toBe(textarea);
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(textarea).toHaveAttribute('rows', '3');
    expect(textarea.closest('.kern-textarea')).toHaveAttribute('data-size', 'md');
  });

  it('applies size, invalid state and custom classes to the wrapper', () => {
    const { container } = render(
      <Textarea aria-label="Message" size="sm" invalid className="custom" />,
    );

    const wrapper = container.querySelector('.kern-textarea');
    expect(wrapper).toHaveClass('kern-textarea', 'custom');
    expect(wrapper).toHaveAttribute('data-size', 'sm');
    expect(wrapper).toHaveAttribute('data-invalid', 'true');
    expect(screen.getByRole('textbox', { name: 'Message' })).toHaveAttribute(
      'aria-invalid',
      'true',
    );
  });

  it('integrates with Field', () => {
    render(
      <Field label="Message" description="Max 500 characters" error="Message is required" required>
        <Textarea />
      </Field>,
    );

    const textarea = screen.getByRole('textbox', { name: 'Message' });
    expect(textarea).toBeRequired();
    expect(textarea).toHaveAttribute('aria-invalid', 'true');
    expect(textarea).toHaveAccessibleDescription('Message is required');
    expect(screen.getByRole('alert')).toHaveTextContent('Message is required');
  });

  it('shows a character counter for uncontrolled and controlled usage', async () => {
    const user = userEvent.setup();

    function Controlled() {
      const [value, setValue] = useState('hello');
      return (
        <Textarea
          aria-label="Bio"
          showCount
          maxLength={100}
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      );
    }

    const { unmount } = render(<Textarea aria-label="Note" showCount maxLength={20} />);
    expect(screen.getByText('0 / 20')).toBeInTheDocument();
    await user.type(screen.getByRole('textbox', { name: 'Note' }), 'kern');
    expect(screen.getByText('4 / 20')).toBeInTheDocument();
    unmount();

    render(<Controlled />);
    expect(screen.getByText('5 / 100')).toBeInTheDocument();
    await user.type(screen.getByRole('textbox', { name: 'Bio' }), '!');
    expect(screen.getByText('6 / 100')).toBeInTheDocument();
  });

  it('grows with its content when autoResize is enabled', async () => {
    const user = userEvent.setup();
    Object.defineProperty(HTMLTextAreaElement.prototype, 'scrollHeight', {
      configurable: true,
      get: () => 96,
    });

    render(<Textarea aria-label="Note" autoResize />);
    const textarea = screen.getByRole('textbox', { name: 'Note' });
    expect(textarea.closest('.kern-textarea')).toHaveAttribute('data-auto-resize', 'true');

    await user.type(textarea, 'hello');
    expect(textarea.style.height).toBe('96px');
  });

  it('calls onChange with the typed value', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Textarea aria-label="Note" onChange={onChange} />);

    await user.type(screen.getByRole('textbox', { name: 'Note' }), 'hi');
    expect(onChange).toHaveBeenCalledTimes(2);
  });
});
