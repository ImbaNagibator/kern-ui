import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './Card';

describe('Card', () => {
  it('renders a div with the elevated variant by default and forwards its ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Card ref={ref} className="custom" data-testid="card" />);

    const card = screen.getByTestId('card');
    expect(ref.current).toBe(card);
    expect(card.tagName).toBe('DIV');
    expect(card).toHaveClass('kern-card', 'custom');
    expect(card).toHaveAttribute('data-variant', 'elevated');
    expect(card).not.toHaveAttribute('data-interactive');
    expect(card).not.toHaveAttribute('data-selected');
    expect(card).not.toHaveAttribute('data-flush');
  });

  it('exposes variant, interactive, selected and flush as data attributes', () => {
    render(<Card variant="sunken" interactive selected flush data-testid="card" />);

    const card = screen.getByTestId('card');
    expect(card).toHaveAttribute('data-variant', 'sunken');
    expect(card).toHaveAttribute('data-interactive', 'true');
    expect(card).toHaveAttribute('data-selected', 'true');
    expect(card).toHaveAttribute('data-flush', 'true');
  });

  it('renders the child element with asChild, merging classes and handlers', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const childClick = vi.fn();
    render(
      <Card asChild interactive className="from-card" onClick={onClick}>
        <a href="#details" className="from-child" onClick={childClick}>
          Details
        </a>
      </Card>,
    );

    const link = screen.getByRole('link', { name: 'Details' });
    expect(link).toHaveClass('kern-card', 'from-card', 'from-child');
    expect(link).toHaveAttribute('data-interactive', 'true');

    await user.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(childClick).toHaveBeenCalledTimes(1);
  });
});

describe('Card composition', () => {
  it('renders header, title, description, content and footer with semantic elements', () => {
    const headerRef = createRef<HTMLDivElement>();
    const titleRef = createRef<HTMLHeadingElement>();
    const footerRef = createRef<HTMLDivElement>();

    render(
      <Card>
        <CardHeader ref={headerRef} className="header">
          <CardTitle ref={titleRef}>Pro plan</CardTitle>
          <CardDescription>Everything in Free, plus monitors.</CardDescription>
        </CardHeader>
        <CardContent>Unlimited domains</CardContent>
        <CardFooter ref={footerRef} className="footer">
          <button type="button">Choose plan</button>
        </CardFooter>
      </Card>,
    );

    const title = screen.getByRole('heading', { name: 'Pro plan', level: 3 });
    expect(title).toHaveClass('kern-card__title');
    expect(titleRef.current).toBe(title);
    expect(title.parentElement).toBe(headerRef.current);
    expect(headerRef.current).toHaveClass('kern-card__header', 'header');

    const description = screen.getByText('Everything in Free, plus monitors.');
    expect(description.tagName).toBe('P');
    expect(description).toHaveClass('kern-card__description');

    expect(screen.getByText('Unlimited domains')).toHaveClass('kern-card__content');
    expect(footerRef.current).toHaveClass('kern-card__footer', 'footer');
  });

  it('lets CardTitle render a different heading level with asChild', () => {
    render(
      <CardTitle asChild>
        <h2>Section title</h2>
      </CardTitle>,
    );

    const heading = screen.getByRole('heading', { name: 'Section title', level: 2 });
    expect(heading).toHaveClass('kern-card__title');
  });
});
