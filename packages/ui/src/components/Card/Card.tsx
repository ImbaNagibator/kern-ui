'use client';

import { forwardRef, type HTMLAttributes } from 'react';
import { Slot } from '../../primitives/Slot';
import { cx } from '../../utils/cx';

export type CardVariant = 'elevated' | 'outline' | 'sunken';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Surface treatment. @default 'elevated' */
  variant?: CardVariant;
  /**
   * Marks the whole card as interactive: pointer cursor, hover elevation and a
   * focus-visible ring. Use it when the card itself is clickable, or together
   * with `asChild` to render a link or button.
   */
  interactive?: boolean;
  /** Highlights the card as selected, for example inside a picker. */
  selected?: boolean;
  /** Removes the inner padding so media or tables can span edge to edge. */
  flush?: boolean;
  /** Render the single child element instead of a `<div>`. */
  asChild?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    variant = 'elevated',
    interactive = false,
    selected = false,
    flush = false,
    asChild = false,
    className,
    children,
    ...rest
  },
  ref,
) {
  const props = {
    className: cx('kern-card', className),
    'data-variant': variant,
    'data-interactive': interactive || undefined,
    'data-selected': selected || undefined,
    'data-flush': flush || undefined,
  };

  if (asChild) {
    return (
      <Slot ref={ref} {...rest} {...props}>
        {children}
      </Slot>
    );
  }

  return (
    <div ref={ref} {...rest} {...props}>
      {children}
    </div>
  );
});

Card.displayName = 'Card';

export type CardHeaderProps = HTMLAttributes<HTMLDivElement>;

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(function CardHeader(
  { className, ...rest },
  ref,
) {
  return <div ref={ref} className={cx('kern-card__header', className)} {...rest} />;
});

CardHeader.displayName = 'CardHeader';

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Render the single child element (for example `<h2>`) instead of the default `<h3>`. */
  asChild?: boolean;
}

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(function CardTitle(
  { className, asChild = false, children, ...rest },
  ref,
) {
  if (asChild) {
    return (
      <Slot ref={ref} className={cx('kern-card__title', className)} {...rest}>
        {children}
      </Slot>
    );
  }

  return (
    <h3 ref={ref} className={cx('kern-card__title', className)} {...rest}>
      {children}
    </h3>
  );
});

CardTitle.displayName = 'CardTitle';

export type CardDescriptionProps = HTMLAttributes<HTMLParagraphElement>;

export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  function CardDescription({ className, ...rest }, ref) {
    return <p ref={ref} className={cx('kern-card__description', className)} {...rest} />;
  },
);

CardDescription.displayName = 'CardDescription';

export type CardContentProps = HTMLAttributes<HTMLDivElement>;

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(function CardContent(
  { className, ...rest },
  ref,
) {
  return <div ref={ref} className={cx('kern-card__content', className)} {...rest} />;
});

CardContent.displayName = 'CardContent';

export type CardFooterProps = HTMLAttributes<HTMLDivElement>;

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(function CardFooter(
  { className, ...rest },
  ref,
) {
  return <div ref={ref} className={cx('kern-card__footer', className)} {...rest} />;
});

CardFooter.displayName = 'CardFooter';
