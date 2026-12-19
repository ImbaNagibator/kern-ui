import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '../Field/Field';
import { SearchInput } from './SearchInput';

describe('SearchInput', () => {
  it('renders a searchbox with a search icon and calls onSearch on Enter', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    const ref = createRef<HTMLInputElement>();

    render(
      <SearchInput
        ref={ref}
        aria-label="Search docs"
        defaultValue="spf"
        onSearch={onSearch}
        className="custom"
      />,
    );

    const input = screen.getByRole('searchbox', { name: 'Search docs' });
    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute('type', 'search');
    expect(input).toHaveAttribute('enterkeyhint', 'search');
    expect(input.closest('.kern-input')).toHaveClass('kern-search-input', 'custom');
    expect(input).toHaveValue('spf');
    expect(
      input.closest('.kern-input')?.querySelector('.kern-input__affix--prefix svg'),
    ).toBeTruthy();

    await user.type(input, ' record');
    await user.keyboard('{Enter}');
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenLastCalledWith('spf record');
  });

  it('clears uncontrolled input with the clear button and Escape, returning focus', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();

    render(
      <SearchInput
        aria-label="Search docs"
        defaultValue="kern"
        onClear={onClear}
        onSearch={vi.fn()}
      />,
    );

    const input = screen.getByRole('searchbox', { name: 'Search docs' });
    const clear = screen.getByRole('button', { name: 'Clear' });

    await user.click(clear);
    expect(input).toHaveValue('');
    expect(onClear).toHaveBeenCalledTimes(1);
    expect(input).toHaveFocus();
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();

    await user.type(input, 'pricing');
    await user.keyboard('{Escape}');
    expect(input).toHaveValue('');
    expect(onClear).toHaveBeenCalledTimes(2);
    expect(input).toHaveFocus();
  });

  it('supports controlled values with onChange and onClear', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();

    function Controlled() {
      const [value, setValue] = useState('kern');
      return (
        <SearchInput
          aria-label="Search docs"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onClear={() => setValue('')}
          onSearch={onSearch}
        />
      );
    }

    render(<Controlled />);
    const input = screen.getByRole('searchbox', { name: 'Search docs' });

    await user.clear(input);
    expect(input).toHaveValue('');
    await user.type(input, 'radio');
    await user.keyboard('{Enter}');
    expect(onSearch).toHaveBeenCalledWith('radio');

    await user.click(await screen.findByRole('button', { name: 'Clear' }));
    expect(input).toHaveValue('');
  });

  it('shows a decorative spinner and aria-busy while loading', () => {
    const { container, rerender } = render(
      <SearchInput aria-label="Search docs" loading defaultValue="kern" />,
    );

    const input = screen.getByRole('searchbox', { name: 'Search docs' });
    expect(input).toHaveAttribute('aria-busy', 'true');
    const spinner = container.querySelector('.kern-search-input__spinner');
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('.kern-input__affix--prefix .kern-spinner')).toBe(spinner);

    rerender(<SearchInput aria-label="Search docs" loading={false} defaultValue="kern" />);
    expect(screen.getByRole('searchbox', { name: 'Search docs' })).not.toHaveAttribute('aria-busy');
    expect(container.querySelector('.kern-search-input__spinner')).not.toBeInTheDocument();
    expect(container.querySelector('.kern-input__affix--prefix svg')).toBeTruthy();
  });

  it('supports a custom prefix, suffix and disabling the clear affordance', async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();

    const { rerender } = render(
      <SearchInput
        aria-label="Search"
        prefix={<span data-testid="prefix">#</span>}
        suffix={<span data-testid="suffix">⌘K</span>}
        defaultValue="kern"
        clearable={false}
        onClear={onClear}
      />,
    );

    const input = screen.getByRole('searchbox', { name: 'Search' });
    expect(screen.getByTestId('prefix').parentElement).toHaveClass('kern-input__affix--prefix');
    expect(screen.getByTestId('suffix').parentElement).toHaveClass('kern-input__affix--suffix');
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();

    await user.click(input);
    await user.keyboard('{Escape}');
    expect(input).toHaveValue('kern');
    expect(onClear).not.toHaveBeenCalled();

    rerender(<SearchInput aria-label="Search" defaultValue="kern" disabled />);
    expect(screen.getByRole('searchbox', { name: 'Search' })).toBeDisabled();
    expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument();
  });

  it('connects to a surrounding Field and forwards keyboard handlers', async () => {
    const user = userEvent.setup();
    const onKeyDown = vi.fn();

    render(
      <Field
        label="Search"
        description="Searches domains and records."
        error="Enter at least two characters."
        required
      >
        <SearchInput defaultValue="a" onKeyDown={onKeyDown} />
      </Field>,
    );

    const input = screen.getByRole('searchbox', { name: 'Search' });
    expect(input).toBeRequired();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Enter at least two characters.');
    expect(screen.getByRole('alert')).toHaveTextContent('Enter at least two characters.');

    await user.type(input, 'b');
    expect(onKeyDown).toHaveBeenCalled();
  });

  it('supports custom clear label and a search button cleared by click', async () => {
    const user = userEvent.setup();
    render(<SearchInput aria-label="Search" defaultValue="kern" clearLabel="Clear search" />);

    const clear = screen.getByRole('button', { name: 'Clear search' });
    await user.click(clear);
    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue('');
  });
});
