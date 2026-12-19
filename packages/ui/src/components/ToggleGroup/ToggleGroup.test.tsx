import { createRef, useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ToggleGroup } from './ToggleGroup';
import { ToggleGroupItem } from './ToggleGroupItem';

describe('ToggleGroup', () => {
  it('selects a single option, shares a generated name and keeps the active item pressed', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const ref = createRef<HTMLDivElement>();

    render(
      <ToggleGroup
        ref={ref}
        label="View"
        defaultValue="list"
        onValueChange={onValueChange}
        className="custom"
      >
        <ToggleGroupItem value="list">List</ToggleGroupItem>
        <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
        <ToggleGroupItem value="table">Table</ToggleGroupItem>
      </ToggleGroup>,
    );

    const group = screen.getByRole('group', { name: 'View' });
    expect(ref.current).toBe(group.closest('.kern-toggle-group'));
    expect(ref.current).toHaveClass('kern-toggle-group', 'custom');

    const list = within(group).getByRole('radio', { name: 'List' });
    const grid = within(group).getByRole('radio', { name: 'Grid' });
    const table = within(group).getByRole('radio', { name: 'Table' });
    expect(list).toBeChecked();
    expect(grid).not.toBeChecked();
    expect(grid.getAttribute('name')).toBeTruthy();
    expect(grid).toHaveAttribute('name', list.getAttribute('name') ?? '');
    expect(table).toHaveAttribute('name', list.getAttribute('name') ?? '');

    await user.click(grid);
    expect(grid).toBeChecked();
    expect(list).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenLastCalledWith('grid');

    await user.click(grid);
    expect(grid).toBeChecked();
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it('supports controlled single selection and external value updates', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <ToggleGroup label="View" value="grid" onValueChange={onValueChange}>
        <ToggleGroupItem value="list">List</ToggleGroupItem>
        <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
        <ToggleGroupItem value="table">Table</ToggleGroupItem>
      </ToggleGroup>,
    );

    const table = screen.getByRole('radio', { name: 'Table' });
    await user.click(table);
    expect(onValueChange).toHaveBeenCalledWith('table');
    expect(table).not.toBeChecked();
    expect(screen.getByRole('radio', { name: 'Grid' })).toBeChecked();

    rerender(
      <ToggleGroup label="View" value="table" onValueChange={onValueChange}>
        <ToggleGroupItem value="list">List</ToggleGroupItem>
        <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
        <ToggleGroupItem value="table">Table</ToggleGroupItem>
      </ToggleGroup>,
    );
    expect(table).toBeChecked();
  });

  it('toggles multiple options and reports arrays', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <ToggleGroup
        type="multiple"
        label="Formatting"
        defaultValue={['bold']}
        onValueChange={onValueChange}
      >
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroup>,
    );

    const bold = screen.getByRole('checkbox', { name: 'Bold' });
    const italic = screen.getByRole('checkbox', { name: 'Italic' });
    expect(bold).toBeChecked();
    expect(italic).not.toBeChecked();

    await user.click(italic);
    expect(italic).toBeChecked();
    expect(onValueChange).toHaveBeenLastCalledWith(['bold', 'italic']);

    await user.click(bold);
    expect(bold).not.toBeChecked();
    expect(onValueChange).toHaveBeenLastCalledWith(['italic']);
  });

  it('supports controlled multiple selection', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <ToggleGroup
        type="multiple"
        label="Formatting"
        value={['bold']}
        onValueChange={onValueChange}
      >
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>,
    );

    const italic = screen.getByRole('checkbox', { name: 'Italic' });
    await user.click(italic);
    expect(onValueChange).toHaveBeenCalledWith(['bold', 'italic']);
    expect(italic).not.toBeChecked();

    rerender(
      <ToggleGroup
        type="multiple"
        label="Formatting"
        value={['bold', 'italic']}
        onValueChange={onValueChange}
      >
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>,
    );
    expect(italic).toBeChecked();
  });

  it('moves focus with arrows, Home and End in multiple mode without changing selection', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <ToggleGroup type="multiple" label="Formatting" onValueChange={onValueChange}>
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic" disabled>
          Italic
        </ToggleGroupItem>
        <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
      </ToggleGroup>,
    );

    const bold = screen.getByRole('checkbox', { name: 'Bold' });
    const underline = screen.getByRole('checkbox', { name: 'Underline' });
    bold.focus();

    await user.keyboard('{ArrowRight}');
    expect(underline).toHaveFocus();
    await user.keyboard('{ArrowLeft}');
    expect(bold).toHaveFocus();
    await user.keyboard('{End}');
    expect(underline).toHaveFocus();
    await user.keyboard('{Home}');
    expect(bold).toHaveFocus();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('handles Home and End in single mode and selects the focused option', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();

    render(
      <ToggleGroup label="View" onValueChange={onValueChange}>
        <ToggleGroupItem value="list">List</ToggleGroupItem>
        <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
        <ToggleGroupItem value="table">Table</ToggleGroupItem>
      </ToggleGroup>,
    );

    const list = screen.getByRole('radio', { name: 'List' });
    const table = screen.getByRole('radio', { name: 'Table' });
    list.focus();

    await user.keyboard('{End}');
    expect(table).toHaveFocus();
    expect(table).toBeChecked();
    expect(onValueChange).toHaveBeenLastCalledWith('table');

    await user.keyboard('{Home}');
    expect(list).toHaveFocus();
    expect(list).toBeChecked();
    expect(onValueChange).toHaveBeenLastCalledWith('list');
  });

  it('wires legend, description, error, required and disabled state to every item', () => {
    const { rerender } = render(
      <ToggleGroup
        label="Plan"
        name="plan"
        description="Helper"
        error="Pick a plan to continue."
        required
      >
        <ToggleGroupItem value="free">Free</ToggleGroupItem>
        <ToggleGroupItem value="pro">Pro</ToggleGroupItem>
      </ToggleGroup>,
    );

    const free = screen.getByRole('radio', { name: 'Free' });
    const pro = screen.getByRole('radio', { name: 'Pro' });
    expect(free).toBeRequired();
    expect(pro).toBeRequired();
    expect(free).toHaveAttribute('aria-invalid', 'true');
    expect(free).toHaveAccessibleDescription('Pick a plan to continue.');
    expect(screen.getByRole('alert')).toHaveTextContent('Pick a plan to continue.');
    expect(screen.getByText('Plan')).toHaveTextContent('Plan*');

    rerender(
      <ToggleGroup label="Plan" disabled hideLabel invalid>
        <ToggleGroupItem value="free">Free</ToggleGroupItem>
        <ToggleGroupItem value="pro" disabled={false}>
          Pro
        </ToggleGroupItem>
      </ToggleGroup>,
    );

    expect(screen.getByRole('radio', { name: 'Free' })).toBeDisabled();
    expect(screen.getByRole('radio', { name: 'Pro' })).toBeDisabled();
    expect(screen.getByRole('radio', { name: 'Free' })).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText('Plan')).toHaveClass('kern-sr-only');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('uses aria-required for an unnamed required multiple group', () => {
    render(
      <ToggleGroup type="multiple" label="Features" required>
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b">B</ToggleGroupItem>
      </ToggleGroup>,
    );

    const a = screen.getByRole('checkbox', { name: 'A' });
    expect(a).not.toHaveAttribute('required');
    expect(a).toHaveAttribute('aria-required', 'true');
  });

  it('exposes variant, size, orientation and decorative icons', () => {
    render(
      <ToggleGroup
        label="Alignment"
        variant="segmented"
        size="lg"
        orientation="vertical"
        defaultValue="left"
      >
        <ToggleGroupItem value="left" icon={<svg data-testid="left-icon" />}>
          Left
        </ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="Center" icon={<svg />} />
      </ToggleGroup>,
    );

    const root = screen.getByRole('group', { name: 'Alignment' }).closest('.kern-toggle-group');
    expect(root).toHaveAttribute('data-variant', 'segmented');
    expect(root).toHaveAttribute('data-size', 'lg');
    expect(root).toHaveAttribute('data-orientation', 'vertical');
    expect(screen.getByTestId('left-icon').parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('radio', { name: 'Center' })).toBeInTheDocument();
  });

  it('supports uncontrolled controlled-style usage and form submission', async () => {
    const user = userEvent.setup();

    function Controlled() {
      const [value, setValue] = useState<string | null>(null);
      return (
        <ToggleGroup label="View" name="view" value={value} onValueChange={setValue}>
          <ToggleGroupItem value="list">List</ToggleGroupItem>
          <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
        </ToggleGroup>
      );
    }

    render(
      <form data-testid="form">
        <Controlled />
        <ToggleGroup type="multiple" label="Features" name="features" defaultValue={['a']}>
          <ToggleGroupItem value="a">A</ToggleGroupItem>
          <ToggleGroupItem value="b">B</ToggleGroupItem>
        </ToggleGroup>
      </form>,
    );

    const form = screen.getByTestId('form') as HTMLFormElement;
    expect(new FormData(form).getAll('features')).toEqual(['a']);
    expect(new FormData(form).get('view')).toBeNull();

    await user.click(screen.getByRole('radio', { name: 'Grid' }));
    expect(new FormData(form).get('view')).toBe('grid');

    await user.click(screen.getByRole('checkbox', { name: 'B' }));
    expect(new FormData(form).getAll('features')).toEqual(['a', 'b']);
  });
});
