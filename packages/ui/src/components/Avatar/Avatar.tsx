'use client';

import {
  createContext,
  forwardRef,
  useContext,
  useMemo,
  useState,
  type HTMLAttributes,
  type ImgHTMLAttributes,
} from 'react';
import { cx } from '../../utils/cx';

export type AvatarSize = 'sm' | 'md' | 'lg';

type AvatarStatus = 'idle' | 'loaded' | 'error';

interface AvatarContextValue {
  status: AvatarStatus;
  setStatus: (status: AvatarStatus) => void;
}

const AvatarContext = createContext<AvatarContextValue | null>(null);

function useAvatarContext(component: string): AvatarContextValue {
  const context = useContext(AvatarContext);
  if (!context) throw new Error(`Kern UI: <${component}> must be rendered inside <Avatar>.`);
  return context;
}

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Diameter and fallback text size. @default 'md' */
  size?: AvatarSize;
}

/**
 * Avatar is a circular identity badge that shows an image with an initials
 * fallback. Compose it from `AvatarImage` and `AvatarFallback`: the fallback is
 * shown until the image loads and again if the image fails.
 */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { size = 'md', className, children, ...rest },
  ref,
) {
  const [status, setStatus] = useState<AvatarStatus>('idle');
  const context = useMemo<AvatarContextValue>(() => ({ status, setStatus }), [status]);

  return (
    <AvatarContext.Provider value={context}>
      <span ref={ref} className={cx('kern-avatar', className)} data-size={size} {...rest}>
        {children}
      </span>
    </AvatarContext.Provider>
  );
});

Avatar.displayName = 'Avatar';

export type AvatarImageProps = ImgHTMLAttributes<HTMLImageElement>;

export const AvatarImage = forwardRef<HTMLImageElement, AvatarImageProps>(function AvatarImage(
  { className, onLoad, onError, ...rest },
  ref,
) {
  const context = useAvatarContext('AvatarImage');
  if (context.status === 'error') return null;

  return (
    <img
      {...rest}
      ref={ref}
      className={cx('kern-avatar__image', className)}
      onLoad={(event) => {
        onLoad?.(event);
        context.setStatus('loaded');
      }}
      onError={(event) => {
        onError?.(event);
        context.setStatus('error');
      }}
    />
  );
});

AvatarImage.displayName = 'AvatarImage';

export type AvatarFallbackProps = HTMLAttributes<HTMLSpanElement>;

export const AvatarFallback = forwardRef<HTMLSpanElement, AvatarFallbackProps>(
  function AvatarFallback({ className, ...rest }, ref) {
    const context = useAvatarContext('AvatarFallback');
    if (context.status === 'loaded') return null;
    return <span ref={ref} className={cx('kern-avatar__fallback', className)} {...rest} />;
  },
);

AvatarFallback.displayName = 'AvatarFallback';
