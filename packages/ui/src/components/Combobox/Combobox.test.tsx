import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Field } from '../Field/Field';
import { Combobox, type ComboboxOption } from './Combobox';

const FRAMEWORKS: ComboboxOption[] = [
  { value: 'react', label: 'React', description: 'The library for web and native UIs.' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid', disabled: true },
];

const CITIES: ComboboxOption[] = [
  { value: 'berlin', label: 'Berlin' },
  { value: 'bern', label: 'Bern' },
  { value: 'paris', label: 'Paris' },
];

describe('Combobox', () => {
  it('opens with a focused search field, filters, selects with Enter and submits its value', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const ref = createRef<HTMLButtonElement>();

    render(
      <form data-testid="form">
        <Combobox
          ref={ref}
          aria-label="Framework"
          name="framework"
          options={FRAMEWORKS}
          onValueChange={onValueChange}
        />
      </form>,
    );

    const trigger = screen.getByRole('button', { name: 'Framework' });
    expect(ref.current).toBe(trigger);
    expect(trigger).toHaveTextContent('Select…');
    expect(screen.queryByRole('combobox')).not.toBeInTheDocument();

    await user.click(trigger);
    const search = screen.getByRole('combobox', { name: 'Search options' });
    expect(search).toHaveFocus();
    expect(search).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getAllByRole('option')).toHaveLength(4);

    await user.keyboard('vue');
    expect(screen.getAllByRole('option')).toHaveLength(1);
    expect(screen.getByRole('option', { name: 'Vue' })).toBeInTheDocument();
    await user.keyboard('{Enter}');

    expect(onValueChange).toHaveBeenCalledWith('vue');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(trigger).toHaveTextContent('Vue');
    expect(trigger).toHaveFocus();
    expect(new FormData(screen.getByTestId('form') as HTMLFormElement).get('framework')).toBe(
      'vue',
    );
  });

  it('navigates options with arrows, Home/End and wraps around, skipping disabled', async () => {
    const user = userEvent.setup();
    render(<Combobox aria-label="Framework" options={FRAMEWORKS} defaultValue="react" />);

    const trigger = screen.getByRole('button', { name: 'Framework' });
    trigger.focus();
    await user.keyboard('{ArrowDown}');
    const search = screen.getByRole('combobox', { name: 'Search options' });
    expect(search).toHaveFocus();

    const activeLabel = () => {
      const id = search.getAttribute('aria-activedescendant') ?? '';
      return document.getElementById(id)?.textContent ?? '';
    };
    expect(activeLabel()).toContain('React');
    await user.keyboard('{ArrowDown}');
    expect(activeLabel()).toContain('Vue');
    await user.keyboard('{ArrowDown}');
    expect(activeLabel()).toContain('Svelte');
    await user.keyboard('{ArrowDown}');
    expect(activeLabel()).toContain('React');
    await user.keyboard('{End}');
    expect(activeLabel()).toContain('Svelte');
    await user.keyboard('{Home}');
    expect(activeLabel()).toContain('React');
    await user.keyboard('{ArrowUp}');
    expect(activeLabel()).toContain('Svelte');

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('shows an empty state, a loading spinner and aria-busy', async () => {
    const user = userEvent.setup();
    const { container, rerender } = render(
      <Combobox aria-label="Framework" options={FRAMEWORKS} emptyText="Nothing matches." loading />,
    );

    await user.click(screen.getByRole('button', { name: 'Framework' }));
    const search = screen.getByRole('combobox', { name: 'Search options' });
    expect(search).toHaveAttribute('aria-busy', 'true');
    const spinner = container.ownerDocument.querySelector('.kern-combobox__spinner');
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveAttribute('aria-hidden', 'true');

    await user.type(search, 'zzz');
    expect(screen.queryByText('Nothing matches.')).not.toBeInTheDocument();
    expect(screen.queryByRole('option')).not.toBeInTheDocument();

    rerender(
      <Combobox
        aria-label="Framework"
        options={FRAMEWORKS}
        emptyText="Nothing matches."
        loading={false}
      />,
    );
    expect(search).not.toHaveAttribute('aria-busy');
    expect(screen.getByText('Nothing matches.')).toBeInTheDocument();
  });

  it('supports external search with filter={false} and onSearchChange', async () => {
    const user = userEvent.setup();
    const onSearchChange = vi.fn();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <Combobox
        aria-label="City"
        options={CITIES}
        filter={false}
        defaultOpen
        onSearchChange={onSearchChange}
        onValueChange={onValueChange}
      />,
    );

    const search = screen.getByRole('combobox', { name: 'Search options' });
    expect(search).toHaveFocus();
    await user.type(search, 'ber');
    expect(onSearchChange).toHaveBeenLastCalledWith('ber');
    expect(screen.getAllByRole('option')).toHaveLength(3);

    rerender(
      <Combobox
        aria-label="City"
        options={CITIES.slice(0, 2)}
        filter={false}
        defaultOpen
        onSearchChange={onSearchChange}
        onValueChange={onValueChange}
      />,
    );
    expect(screen.getAllByRole('option')).toHaveLength(2);
    await user.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledWith('berlin');
  });

  it('clears a selected value, focuses the trigger and supports controlled values', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <Combobox
        aria-label="City"
        options={CITIES}
        defaultValue="bern"
        clearable
        clearLabel="Clear city"
        onValueChange={onValueChange}
      />,
    );

    const trigger = screen.getByRole('button', { name: 'City' });
    expect(trigger).toHaveTextContent('Bern');
    const clear = screen.getByRole('button', { name: 'Clear city' });
    await user.click(clear);
    expect(onValueChange).toHaveBeenCalledWith(null);
    expect(trigger).toHaveTextContent('Select…');
    expect(trigger).toHaveFocus();
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Clear city' })).not.toBeInTheDocument();

    rerender(
      <Combobox
        aria-label="City"
        options={CITIES}
        value="paris"
        clearable
        clearLabel="Clear city"
        onValueChange={onValueChange}
      />,
    );
    expect(trigger).toHaveTextContent('Paris');
    await user.click(screen.getByRole('button', { name: 'Clear city' }));
    expect(onValueChange).toHaveBeenLastCalledWith(null);
    expect(trigger).toHaveTextContent('Paris');

    rerender(
      <Combobox
        aria-label="City"
        options={CITIES}
        value={null}
        clearable
        clearLabel="Clear city"
        onValueChange={onValueChange}
      />,
    );
    expect(trigger).toHaveTextContent('Select…');
  });

  it('connects to Field, forwards state attributes and supports custom labels', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Field
        label="City"
        description="Where should we ship the order?"
        error="Pick a city to continue."
        required
      >
        <Combobox
          options={CITIES}
          invalid
          size="sm"
          searchLabel="Find a city"
          searchPlaceholder="Type a city…"
          placeholder="Choose city…"
        />
      </Field>,
    );

    const trigger = screen.getByRole('button', { name: 'City' });
    expect(trigger).toHaveTextContent('Choose city…');
    expect(trigger).toHaveAttribute('aria-required', 'true');
    expect(trigger).toHaveAttribute('aria-invalid', 'true');
    expect(trigger).toHaveAttribute('data-size', 'sm');
    expect(trigger).toHaveAccessibleDescription('Pick a city to continue.');
    expect(screen.getByRole('alert')).toHaveTextContent('Pick a city to continue.');
    expect(trigger.id).toBeTruthy();

    await user.click(trigger);
    const search = screen.getByRole('combobox', { name: 'Find a city' });
    expect(search).toHaveAttribute('placeholder', 'Type a city…');
    expect(search).toHaveFocus();
    expect(container.querySelector('.kern-combobox__empty')).toBeNull();
  });
});
