import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './Accordion';

function Items() {
  return (
    <>
      <AccordionItem value="a">
        <AccordionTrigger>What is Kern UI?</AccordionTrigger>
        <AccordionContent>Content A</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Content B</AccordionContent>
      </AccordionItem>
      <AccordionItem value="c" disabled>
        <AccordionTrigger>Disabled item</AccordionTrigger>
        <AccordionContent>Content C</AccordionContent>
      </AccordionItem>
    </>
  );
}

describe('Accordion', () => {
  it('opens one item at a time in single mode and wires ARIA ids', async () => {
    const user = userEvent.setup();
    render(
      <Accordion defaultValue="a">
        <Items />
      </Accordion>,
    );

    const triggerA = screen.getByRole('button', { name: 'What is Kern UI?' });
    const triggerB = screen.getByRole('button', { name: 'Is it accessible?' });
    const regionA = screen.getByRole('region', { name: 'What is Kern UI?' });
    expect(triggerA).toHaveAttribute('aria-expanded', 'true');
    expect(triggerA).toHaveAttribute('aria-controls', regionA.id);
    expect(regionA).toHaveAttribute('aria-labelledby', triggerA.id);
    expect(regionA).toBeVisible();
    expect(triggerB).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('region', { name: 'Is it accessible?' })).not.toBeInTheDocument();

    await user.click(triggerB);
    expect(triggerB).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Content B')).toBeVisible();
    expect(screen.getByText('Content A')).not.toBeVisible();
    expect(triggerA).toHaveAttribute('aria-expanded', 'false');

    // Not collapsible: clicking the open item keeps it open.
    await user.click(triggerB);
    expect(triggerB).toHaveAttribute('aria-expanded', 'true');
  });

  it('allows closing the open item when collapsible', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Accordion defaultValue="a" collapsible onValueChange={onValueChange}>
        <Items />
      </Accordion>,
    );

    const triggerA = screen.getByRole('button', { name: 'What is Kern UI?' });
    await user.click(triggerA);
    expect(triggerA).toHaveAttribute('aria-expanded', 'false');
    expect(onValueChange).toHaveBeenLastCalledWith(null);
    expect(screen.getByText('Content A')).not.toBeVisible();
  });

  it('toggles independent items in multiple mode', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Accordion type="multiple" defaultValue={['a']} onValueChange={onValueChange}>
        <Items />
      </Accordion>,
    );

    const triggerA = screen.getByRole('button', { name: 'What is Kern UI?' });
    const triggerB = screen.getByRole('button', { name: 'Is it accessible?' });
    await user.click(triggerB);
    expect(triggerA).toHaveAttribute('aria-expanded', 'true');
    expect(triggerB).toHaveAttribute('aria-expanded', 'true');
    expect(onValueChange).toHaveBeenLastCalledWith(['a', 'b']);

    await user.click(triggerA);
    expect(triggerA).toHaveAttribute('aria-expanded', 'false');
    expect(triggerB).toHaveAttribute('aria-expanded', 'true');
    expect(onValueChange).toHaveBeenLastCalledWith(['b']);
  });

  it('supports controlled single and multiple values', async () => {
    const user = userEvent.setup();
    const onSingle = vi.fn();
    const onMultiple = vi.fn();

    const { rerender } = render(
      <Accordion value="a" onValueChange={onSingle}>
        <Items />
      </Accordion>,
    );
    await user.click(screen.getByRole('button', { name: 'Is it accessible?' }));
    expect(onSingle).toHaveBeenLastCalledWith('b');
    expect(screen.getByRole('button', { name: 'Is it accessible?' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );

    rerender(
      <Accordion value="b" onValueChange={onSingle}>
        <Items />
      </Accordion>,
    );
    expect(screen.getByRole('button', { name: 'Is it accessible?' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );

    const { container } = render(
      <Accordion type="multiple" value={['a']} onValueChange={onMultiple}>
        <Items />
      </Accordion>,
    );
    await user.click(container.querySelector('[aria-controls]') as HTMLElement);
    await user.click(
      screen.getAllByRole('button', { name: 'Is it accessible?' }).at(-1) as HTMLElement,
    );
    expect(onMultiple).toHaveBeenLastCalledWith(['a', 'b']);
  });

  it('disables items from the root or individually and toggles with the keyboard', async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="multiple">
        <Items />
      </Accordion>,
    );

    const triggerA = screen.getByRole('button', { name: 'What is Kern UI?' });
    const disabledTrigger = screen.getByRole('button', { name: 'Disabled item' });
    expect(disabledTrigger).toBeDisabled();
    expect(disabledTrigger.closest('.kern-accordion__item')).toHaveAttribute(
      'data-disabled',
      'true',
    );

    triggerA.focus();
    await user.keyboard(' ');
    expect(triggerA).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Enter}');
    expect(triggerA).toHaveAttribute('aria-expanded', 'false');
    await user.click(disabledTrigger);
    expect(disabledTrigger).toHaveAttribute('aria-expanded', 'false');

    const { container } = render(
      <Accordion disabled>
        <Items />
      </Accordion>,
    );
    expect(container.querySelector('.kern-accordion')).toHaveAttribute('data-disabled', 'true');
    expect(screen.getAllByRole('button', { name: 'What is Kern UI?' }).at(-1)).toBeDisabled();
  });

  it('supports initial open through state, custom className and forwarded refs', async () => {
    const user = userEvent.setup();
    const rootRef = createRef<HTMLDivElement>();
    const itemRef = createRef<HTMLDivElement>();
    const triggerRef = createRef<HTMLButtonElement>();
    const contentRef = createRef<HTMLDivElement>();

    function ControlledOpen() {
      const [value, setValue] = useState<string | null>(null);
      return (
        <Accordion ref={rootRef} value={value} onValueChange={setValue} collapsible>
          <AccordionItem ref={itemRef} value="a" className="item-custom">
            <AccordionTrigger ref={triggerRef} className="trigger-custom">
              First
            </AccordionTrigger>
            <AccordionContent ref={contentRef} className="content-custom">
              First content
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      );
    }

    render(<ControlledOpen />);
    expect(rootRef.current).toHaveClass('kern-accordion');
    expect(itemRef.current).toHaveClass('kern-accordion__item', 'item-custom');
    expect(triggerRef.current).toHaveClass('kern-accordion__trigger', 'trigger-custom');
    expect(contentRef.current).toHaveClass('kern-accordion__content', 'content-custom');

    await user.click(screen.getByRole('button', { name: 'First' }));
    expect(triggerRef.current).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('First content')).toBeVisible();
    expect(itemRef.current).toHaveAttribute('data-state', 'open');
  });
});
