import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';

// The colours themselves live in design-system/_tokens.scss ($themes). This
// only decides which set is active, by setting data-theme on <html>.
export const THEMES = ['dark', 'light'];
// Used when the system has no preference (or the browser can't tell us).
export const DEFAULT_THEME = 'dark';
// Also read by the inline script in index.html, which applies the same choice
// (saved theme, else the system's) before first paint, so nobody sees a flash.
export const STORAGE_KEY = 'theme';

const ThemeContext = createContext(null);

function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return THEMES.includes(saved) ? saved : null;
  } catch {
    return null; // storage blocked (private mode, sandboxed iframe)
  }
}

const LIGHT_QUERY = '(prefers-color-scheme: light)';

// The machine's light/dark setting, or null if the browser can't report it.
function systemQuery() {
  return typeof window.matchMedia === 'function' ? window.matchMedia(LIGHT_QUERY) : null;
}
function readSystemTheme() {
  const query = systemQuery();
  if (!query) return null;
  return query.matches ? 'light' : 'dark';
}

// A theme picked with the toggle wins; otherwise follow the system.
// `choice` is 'system' until the visitor picks a theme. It's kept in state as
// well as storage, so a pick still beats the system when storage is blocked.
export function ThemeProvider({ children, initialTheme }) {
  const [choice, setChoice] = useState(() => initialTheme ?? readSavedTheme() ?? 'system');
  const [systemTheme, setSystemTheme] = useState(() => readSystemTheme() ?? DEFAULT_THEME);
  const theme = choice === 'system' ? systemTheme : choice;

  // Track the system setting, so a visitor following it sees it change live.
  useEffect(() => {
    const query = systemQuery();
    if (!query) return undefined;
    const onChange = (event) => setSystemTheme(event.matches ? 'light' : 'dark');
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    // The browser chrome (mobile address bar) takes the page colour, read from
    // the token so it can't drift. Empty when CSS isn't loaded (tests).
    const page = getComputedStyle(root).getPropertyValue('--color-page').trim();
    if (page) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', page);
  }, [theme]);

  // Only an explicit choice is saved, so visitors who never touch the toggle
  // keep following their system. Picking the theme the system already uses
  // goes back to following it, so the one toggle can always undo a choice.
  const setTheme = useCallback(
    (next) => {
      if (!THEMES.includes(next)) return;
      const followSystem = next === systemTheme;
      setChoice(followSystem ? 'system' : next);
      try {
        if (followSystem) localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Not saved; the choice still lasts for this visit.
      }
    },
    [systemTheme]
  );

  const toggleTheme = useCallback(
    () => setTheme(theme === 'dark' ? 'light' : 'dark'),
    [theme, setTheme]
  );

  const value = useMemo(
    () => ({ theme, choice, setTheme, toggleTheme }),
    [theme, choice, setTheme, toggleTheme]
  );

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
  // Skips the saved and system preferences; for tests and stories.
  initialTheme: PropTypes.oneOf(THEMES),
};

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside <ThemeProvider>');
  return context;
}
