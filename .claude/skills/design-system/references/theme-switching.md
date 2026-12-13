# Theme switching

The runtime half of theming: deciding which theme is active, applying it
before first paint, and letting people change it. The token half lives in
`stacks.md`. Everything here assumes tokens are CSS custom properties keyed off
an attribute on `<html>`; React Native, which has no CSS, is at the end.

## The preference model

Resolve the active theme in this order, every time:

1. **An explicit choice** the person made with the control, if one is saved.
2. **The system setting**, `prefers-color-scheme`.
3. **The app's default**, for browsers that can't report a system setting.

Rules that follow from it:

- **Save only explicit choices.** Someone who never touches the control keeps
  following their OS, including when it flips at sunset. Saving the resolved
  theme on first load would freeze them on whatever it was that day.
- **Listen for system changes** while no explicit choice exists.
- **Offer a way back to "system"** if you save choices. Either a three-way
  control (Light / Dark / System), or a two-way toggle plus clearing the choice
  when it matches the system again. A two-way toggle with no way back is the
  common bug.
- **Storage can throw** (Safari private mode, sandboxed iframes, storage
  disabled). Wrap every read and write; the choice should still last for the
  visit.

## Applying it

```css
/* Default theme on :root, so the page is styled even before any script runs. */
:root,
:root[data-theme='light'] { /* light values */ color-scheme: light; }
:root[data-theme='dark']  { /* dark values */  color-scheme: dark; }
```

- **Set `color-scheme`** in each theme. Without it, scrollbars, form controls,
  date pickers and autofill stay light in the dark theme.
- **One attribute on `<html>`**, `data-theme`. Not a class on `<body>`: `<html>`
  exists before the body is parsed, so the inline script can set it.
- **Update `<meta name="theme-color">`** for mobile browser chrome. Keep the two
  values next to the runtime code with a comment naming the tokens they match,
  since the meta tag can't read CSS variables.

## No flash on load

A script that runs after the bundle loads paints the default theme first, then
flips. Put a tiny blocking script in `<head>`, before any stylesheet:

```html
<script>
  // Keep the key and values in step with the theme module.
  (function () {
    var t = null;
    try { t = localStorage.getItem('theme'); } catch (e) {}
    if (t !== 'light' && t !== 'dark') {
      t = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.dataset.theme = t;
  })();
</script>
```

Hard-reload in each theme with the cache disabled and a throttled network to
check for a flash.

**Server rendering** (Next.js, Remix, Rails, Django templates): the server can't
read `localStorage`. Store the explicit choice in a cookie as well, render
`data-theme` from it on the server, and keep the inline script for visitors with
no cookie, so it can read the system setting. In React, put
`suppressHydrationWarning` on `<html>`, because the script changes the
attribute before hydration.

## Transitions on switch

If components animate colours (`transition: all`), switching themes fades every
surface at once. That can be intended. If it isn't, turn transitions off for
one frame:

```js
root.classList.add('theme-switching'); // .theme-switching * { transition: none !important; }
root.dataset.theme = next;
requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')));
```

## A framework-agnostic theme module

Client-only. Wrap it for any framework; a React hook follows.

```js
// theme.js. Keep KEY and THEMES in step with the inline script in <head>.
export const THEMES = ['light', 'dark'];
const KEY = 'theme';
const DEFAULT = 'light';
const META = { light: '#ffffff', dark: '#0b0d12' }; // = color-page in each theme

const query = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
const systemTheme = () => (query ? (query.matches ? 'dark' : 'light') : DEFAULT);

function readChoice() {
  try {
    const saved = localStorage.getItem(KEY);
    return THEMES.includes(saved) ? saved : 'system';
  } catch {
    return 'system';
  }
}

const listeners = new Set();
let state = { choice: readChoice(), theme: DEFAULT };

function update(choice) {
  const theme = choice === 'system' ? systemTheme() : choice;
  state = { choice, theme };
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META[theme]);
  listeners.forEach((fn) => fn());
}

export const getState = () => state;
export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// 'light' | 'dark' | 'system'. Only an explicit theme is saved.
export function setTheme(choice) {
  if (choice !== 'system' && !THEMES.includes(choice)) return;
  try {
    if (choice === 'system') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
  } catch {
    // Not saved; it still lasts for this visit.
  }
  update(choice);
}

query?.addEventListener('change', () => {
  if (state.choice === 'system') update('system');
});
update(state.choice);
```

React, with no provider needed:

```js
import { useSyncExternalStore } from 'react';
import { getState, subscribe, setTheme } from './theme';

const serverState = { choice: 'system', theme: 'light' };
export function useTheme() {
  const { choice, theme } = useSyncExternalStore(subscribe, getState, () => serverState);
  return { choice, theme, setTheme };
}
```

Components rarely need `theme`: colours come from CSS. Read it only for things
CSS can't reach, such as a chart library's palette, a map style or a code
highlighter theme. Even then, prefer reading the token with
`getComputedStyle(document.documentElement).getPropertyValue('--color-text')`
so the values stay in one place.

## The toggle control

- A real `<button>`. For a two-way toggle use `aria-pressed`, or a label that
  names the action ("Switch to light theme"). For three ways, use a radio group
  or a menu of radio items.
- Icon-only? Give it accessible text and a tooltip.
- Don't hide it on small screens.

## React Native

There's no cascade, so tokens are a JS object per theme with identical keys.
Pick one with `useColorScheme()` (or `Appearance`) plus the saved choice
(AsyncStorage), and provide it through context:

```ts
const themes = { light: { page: palette.white, text: palette.ink /* … */ }, dark: { /* same keys */ } } as const;
type Theme = typeof themes.light; // dark must satisfy the same type
```

Generate both the web CSS and this object from one token source (see
`stacks.md`, "One source, many platforms") so web and mobile can't drift.
