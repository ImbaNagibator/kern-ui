import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider, useTheme } from './ThemeProvider';

type Listener = (event: MediaQueryListEvent) => void;

function mockMatchMedia(initialMatches: boolean) {
  const listeners = new Set<Listener>();
  const mql = {
    matches: initialMatches,
    media: '(prefers-color-scheme: dark)',
    onchange: null,
    addEventListener: (_type: string, listener: Listener) => listeners.add(listener),
    removeEventListener: (_type: string, listener: Listener) => listeners.delete(listener),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  };

  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => mql),
  );

  return {
    emit(matches: boolean) {
      mql.matches = matches;
      act(() => {
        listeners.forEach((listener) => listener({ matches } as MediaQueryListEvent));
      });
    },
  };
}

function Consumer() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <span data-testid="resolved">{resolvedTheme}</span>
      <button type="button" onClick={() => setTheme('dark')}>
        dark
      </button>
      <button type="button" onClick={() => setTheme('light')}>
        light
      </button>
      <button type="button" onClick={() => setTheme('system')}>
        system
      </button>
    </div>
  );
}

describe('ThemeProvider', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-kern-theme');
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    window.localStorage.clear();
    document.documentElement.removeAttribute('data-kern-theme');
  });

  it('applies the default system theme to the document', () => {
    mockMatchMedia(false);
    render(
      <ThemeProvider>
        <Consumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('theme')).toHaveTextContent('system');
    expect(screen.getByTestId('resolved')).toHaveTextContent('light');
    expect(document.documentElement).toHaveAttribute('data-kern-theme', 'system');
  });

  it('resolves the system theme from prefers-color-scheme and reacts to changes', () => {
    const media = mockMatchMedia(false);
    render(
      <ThemeProvider defaultTheme="system">
        <Consumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('resolved')).toHaveTextContent('light');

    media.emit(true);
    expect(screen.getByTestId('resolved')).toHaveTextContent('dark');
    expect(document.documentElement).toHaveAttribute('data-kern-theme', 'system');

    media.emit(false);
    expect(screen.getByTestId('resolved')).toHaveTextContent('light');
  });

  it('switches theme, updates the attribute and persists the choice', async () => {
    mockMatchMedia(false);
    const onThemeChange = vi.fn();
    const user = userEvent.setup();

    render(
      <ThemeProvider onThemeChange={onThemeChange}>
        <Consumer />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'dark' }));

    expect(screen.getByTestId('theme')).toHaveTextContent('dark');
    expect(screen.getByTestId('resolved')).toHaveTextContent('dark');
    expect(document.documentElement).toHaveAttribute('data-kern-theme', 'dark');
    expect(window.localStorage.getItem('kern-theme')).toBe('dark');
    expect(onThemeChange).toHaveBeenCalledWith('dark');
  });

  it('reads the stored theme on mount in uncontrolled mode', () => {
    mockMatchMedia(false);
    window.localStorage.setItem('kern-theme', 'dark');

    render(
      <ThemeProvider defaultTheme="system">
        <Consumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('theme')).toHaveTextContent('dark');
    expect(document.documentElement).toHaveAttribute('data-kern-theme', 'dark');
  });

  it('ignores stored values that are not valid themes', () => {
    mockMatchMedia(false);
    window.localStorage.setItem('kern-theme', 'midnight');

    render(
      <ThemeProvider defaultTheme="light">
        <Consumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('theme')).toHaveTextContent('light');
    expect(document.documentElement).toHaveAttribute('data-kern-theme', 'light');
  });

  it('uses a custom storage key and skips persistence when it is null', async () => {
    mockMatchMedia(false);
    const user = userEvent.setup();

    const { unmount } = render(
      <ThemeProvider storageKey="docs-theme">
        <Consumer />
      </ThemeProvider>,
    );
    await user.click(screen.getByRole('button', { name: 'dark' }));
    expect(window.localStorage.getItem('docs-theme')).toBe('dark');
    expect(window.localStorage.getItem('kern-theme')).toBeNull();
    unmount();

    window.localStorage.clear();
    render(
      <ThemeProvider storageKey={null} defaultTheme="light">
        <Consumer />
      </ThemeProvider>,
    );
    await user.click(screen.getByRole('button', { name: 'dark' }));
    expect(window.localStorage.length).toBe(0);
  });

  it('does not override the value in controlled mode and only reports changes', async () => {
    mockMatchMedia(false);
    const onThemeChange = vi.fn();
    const user = userEvent.setup();

    render(
      <ThemeProvider theme="light" onThemeChange={onThemeChange}>
        <Consumer />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'dark' }));

    expect(onThemeChange).toHaveBeenCalledWith('dark');
    expect(screen.getByTestId('theme')).toHaveTextContent('light');
    expect(document.documentElement).toHaveAttribute('data-kern-theme', 'light');
  });

  it('throws a helpful error when useTheme is used outside a provider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Consumer />)).toThrow('useTheme must be used within a <ThemeProvider>.');
    consoleError.mockRestore();
  });
});
