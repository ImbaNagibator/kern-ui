import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '../Field/Field';
import { PasswordInput } from './PasswordInput';

describe('PasswordInput', () => {
  it('toggles between password and text while keeping the value and focus target', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLInputElement>();

    render(
      <PasswordInput
        ref={ref}
        aria-label="Password"
        defaultValue="correct horse"
        className="custom"
      />,
    );

    const input = screen.getByLabelText('Password');
    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute('type', 'password');
    expect(input).toHaveValue('correct horse');
    expect(input.closest('.kern-password-input')).toHaveClass('kern-password-input', 'custom');

    const toggle = screen.getByRole('button', { name: 'Show password' });
    expect(toggle).toHaveAttribute('aria-pressed', 'false');

    await user.click(toggle);
    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveValue('correct horse');
    expect(toggle).toHaveAccessibleName('Hide password');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');

    await user.click(toggle);
    expect(input).toHaveAttribute('type', 'password');
    expect(toggle).toHaveAccessibleName('Show password');
  });

  it('supports defaultVisible, controlled visibility and onVisibilityChange', async () => {
    const user = userEvent.setup();
    const onVisibilityChange = vi.fn();

    const { rerender } = render(
      <PasswordInput
        aria-label="Password"
        defaultVisible
        onVisibilityChange={onVisibilityChange}
      />,
    );
    const input = screen.getByLabelText('Password');
    expect(input).toHaveAttribute('type', 'text');
    expect(screen.getByRole('button', { name: 'Hide password' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    await user.click(screen.getByRole('button', { name: 'Hide password' }));
    expect(input).toHaveAttribute('type', 'password');
    expect(onVisibilityChange).toHaveBeenLastCalledWith(false);

    rerender(
      <PasswordInput
        aria-label="Password"
        visible={false}
        onVisibilityChange={onVisibilityChange}
      />,
    );
    const toggle = screen.getByRole('button', { name: 'Show password' });
    await user.click(toggle);
    expect(onVisibilityChange).toHaveBeenLastCalledWith(true);
    expect(input).toHaveAttribute('type', 'password');

    rerender(
      <PasswordInput aria-label="Password" visible onVisibilityChange={onVisibilityChange} />,
    );
    expect(input).toHaveAttribute('type', 'text');
    expect(screen.getByRole('button', { name: 'Hide password' })).toBeInTheDocument();
  });

  it('accepts custom toggle labels', () => {
    render(
      <PasswordInput
        aria-label="Passphrase"
        showLabel="Afficher le mot de passe"
        hideLabel="Masquer le mot de passe"
      />,
    );

    expect(screen.getByRole('button', { name: 'Afficher le mot de passe' })).toBeInTheDocument();
  });

  it('shows a Caps Lock hint linked through aria-describedby and clears it on key up or blur', () => {
    render(
      <Field label="Password" description="At least 12 characters.">
        <PasswordInput capsLockLabel="Caps Lock is on" />
      </Field>,
    );

    const input = screen.getByLabelText('Password');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    const capsEvent = (type: 'keydown' | 'keyup', caps: boolean) => {
      const event = new KeyboardEvent(type, { key: 'A', bubbles: true, cancelable: true });
      Object.defineProperty(event, 'getModifierState', { value: () => caps });
      fireEvent(input, event);
    };

    capsEvent('keydown', true);
    const hint = screen.getByRole('status');
    expect(hint).toHaveTextContent('Caps Lock is on');
    expect(input).toHaveAccessibleDescription('At least 12 characters. Caps Lock is on');
    expect(input.getAttribute('aria-describedby')).toContain(hint.id);

    capsEvent('keyup', false);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(input).toHaveAccessibleDescription('At least 12 characters.');

    capsEvent('keydown', true);
    expect(screen.getByRole('status')).toBeInTheDocument();
    fireEvent.blur(input);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('can disable the Caps Lock hint', () => {
    render(<PasswordInput aria-label="Password" capsLockHint={false} />);
    const input = screen.getByLabelText('Password');
    const event = new KeyboardEvent('keydown', { key: 'A', bubbles: true });
    Object.defineProperty(event, 'getModifierState', { value: () => true });
    fireEvent(input, event);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('connects to a surrounding Field and hides the toggle when disabled', () => {
    const { rerender } = render(
      <Field label="Password" description="At least 12 characters." required>
        <PasswordInput />
      </Field>,
    );

    const input = screen.getByLabelText(/Password/);
    expect(input).toHaveAttribute('type', 'password');
    expect(input).toBeRequired();
    expect(input).toHaveAccessibleDescription('At least 12 characters.');
    expect(screen.getByRole('button', { name: 'Show password' })).toBeInTheDocument();

    rerender(
      <Field label="Password" description="Helper" error="Password is too short.">
        <PasswordInput />
      </Field>,
    );
    const invalid = screen.getByLabelText(/Password/);
    expect(invalid).toHaveAttribute('aria-invalid', 'true');
    expect(invalid).toHaveAccessibleDescription('Password is too short.');
    expect(screen.getByRole('alert')).toHaveTextContent('Password is too short.');

    rerender(
      <Field label="Password" disabled>
        <PasswordInput />
      </Field>,
    );
    expect(screen.getByLabelText(/Password/)).toBeDisabled();
    expect(screen.queryByRole('button', { name: 'Show password' })).not.toBeInTheDocument();
  });

  it('passes Input features such as clearable and prefix through', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();

    render(
      <PasswordInput
        aria-label="Password"
        prefix={<span data-testid="lock">#</span>}
        defaultValue="secret"
        clearable
        onClear={onClear}
      />,
    );

    expect(screen.getByTestId('lock').parentElement).toHaveClass('kern-input__affix');
    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText('Password')).toHaveValue('');
  });
});
