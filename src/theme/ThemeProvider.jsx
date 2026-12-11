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

// The browser chrome colour (mobile address bar) for each theme.
const THEME_COLORS = { dark: '#01082d', light: '#fbf6f8' }; // $midnight, $blush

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
export function ThemeProvider({ children, initialTheme }) {
  const [theme, setThemeState] = useState(
    () => initialTheme ?? readSavedTheme() ?? readSystemTheme() ?? DEFAULT_THEME
  );

  // Until the visitor picks a theme, keep following the system if it changes.
  useEffect(() => {
    if (initialTheme) return undefined;
    const query = systemQuery();
    if (!query) return undefined;
    const onChange = (event) => {
      if (!readSavedTheme()) setThemeState(event.matches ? 'light' : 'dark');
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [initialTheme]);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  }, [theme]);

  // Only an explicit choice is saved, so visitors who never touch the toggle
  // keep following their system.
  const setTheme = useCallback((next) => {
    if (!THEMES.includes(next)) return;
    setThemeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Not saved; the choice still lasts for this visit.
    }
  }, []);

  const toggleTheme = useCallback(
    () => setTheme(theme === 'dark' ? 'light' : 'dark'),
    [theme, setTheme]
  );

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme]);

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
