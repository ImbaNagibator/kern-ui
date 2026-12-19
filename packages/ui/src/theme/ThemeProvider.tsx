'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export type Theme = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export interface ThemeContextValue {
  /** The theme currently requested: `light`, `dark` or `system`. */
  theme: Theme;
  /** The concrete theme in effect. `system` is resolved through `prefers-color-scheme`. */
  resolvedTheme: ResolvedTheme;
  /** Switch the theme. In controlled mode this only notifies `onThemeChange`. */
  setTheme: (theme: Theme) => void;
}

export interface ThemeProviderProps {
  children: ReactNode;
  /** Controlled theme. When provided, the provider does not manage the value itself. */
  theme?: Theme;
  /** Initial theme for uncontrolled usage. Defaults to `system`. */
  defaultTheme?: Theme;
  /** Called whenever `setTheme` is invoked, in both controlled and uncontrolled modes. */
  onThemeChange?: (theme: Theme) => void;
  /**
   * localStorage key used to remember the user's choice. Pass `null` to keep
   * the theme in memory only.
   */
  storageKey?: string | null;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEMES: readonly Theme[] = ['light', 'dark', 'system'];
const DARK_QUERY = '(prefers-color-scheme: dark)';

function isTheme(value: unknown): value is Theme {
  return typeof value === 'string' && (THEMES as readonly string[]).includes(value);
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light';
  }
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
}

function readStoredTheme(storageKey: string): Theme | null {
  try {
    const stored = window.localStorage.getItem(storageKey);
    return isTheme(stored) ? stored : null;
  } catch {
    // Storage can throw in private modes or when blocked by the user.
    return null;
  }
}

function writeStoredTheme(storageKey: string, theme: Theme): void {
  try {
    window.localStorage.setItem(storageKey, theme);
  } catch {
    // Not being able to persist the choice is not worth breaking the UI over.
  }
}

/**
 * Applies the Kern UI theme to the document and exposes it through `useTheme`.
 * The provider writes `data-kern-theme` on `<html>`, which is all the bundled
 * stylesheet needs to switch between light and dark tokens.
 */
export function ThemeProvider({
  children,
  theme,
  defaultTheme = 'system',
  onThemeChange,
  storageKey = 'kern-theme',
}: ThemeProviderProps) {
  const isControlled = theme !== undefined;
  const [uncontrolledTheme, setUncontrolledTheme] = useState<Theme>(defaultTheme);
  const currentTheme = isControlled ? theme : uncontrolledTheme;

  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemTheme);

  const onThemeChangeRef = useRef(onThemeChange);
  useEffect(() => {
    onThemeChangeRef.current = onThemeChange;
  }, [onThemeChange]);

  // Restore a previously saved choice before the user interacts with the page.
  useEffect(() => {
    if (isControlled || !storageKey) return;
    const stored = readStoredTheme(storageKey);
    if (stored) setUncontrolledTheme(stored);
  }, [isControlled, storageKey]);

  // Keep the document attribute and persisted value in sync with the theme.
  useEffect(() => {
    document.documentElement.setAttribute('data-kern-theme', currentTheme);
    if (storageKey) writeStoredTheme(storageKey, currentTheme);
  }, [currentTheme, storageKey]);

  // Track the OS preference only while it can actually affect the result.
  useEffect(() => {
    if (currentTheme !== 'system' || typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia(DARK_QUERY);
    const update = () => setSystemTheme(query.matches ? 'dark' : 'light');
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [currentTheme]);

  const setTheme = useCallback(
    (next: Theme) => {
      if (!isControlled) setUncontrolledTheme(next);
      onThemeChangeRef.current?.(next);
    },
    [isControlled],
  );

  const resolvedTheme: ResolvedTheme = currentTheme === 'system' ? systemTheme : currentTheme;

  const value = useMemo<ThemeContextValue>(
    () => ({ theme: currentTheme, resolvedTheme, setTheme }),
    [currentTheme, resolvedTheme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** Read and update the nearest Kern UI theme. Must be used inside `ThemeProvider`. */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a <ThemeProvider>.');
  }
  return context;
}
