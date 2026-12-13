# Tokens in each styling stack

The model is the same everywhere:

- a **palette** of fixed, raw values, named by what they are (`blue-600`, `$midnight`);
- **role tokens** that each theme sets, named by job (`color-text`,
  `color-surface`), emitted as CSS custom properties;
- **components** that use role tokens only.

Only how you write that down changes. Find the section for the app's stack.

## Plain CSS and CSS Modules

```css
/* tokens.css, imported once, globally */
:root {
  --palette-ink: #0b0d12;
  --palette-white: #ffffff;
  --palette-blue-600: #2952cc;
  --palette-blue-300: #8aa6ff;
}
:root, :root[data-theme='light'] {
  color-scheme: light;
  --color-page: var(--palette-white);
  --color-text: var(--palette-ink);
  --color-accent: var(--palette-blue-600);
}
:root[data-theme='dark'] {
  color-scheme: dark;
  --color-page: var(--palette-ink);
  --color-text: var(--palette-white);
  --color-accent: var(--palette-blue-300);
}
```

CSS Modules consume these the same way (`color: var(--color-text)`). Keep the
token file global, not a module.

**Two themes, colours only?** `light-dark()` (Baseline 2024) avoids writing
the theme blocks twice. `--color-text: light-dark(#0b0d12, #fff)` follows
`color-scheme`, so `:root { color-scheme: light dark }` follows the system and
`:root[data-theme='dark'] { color-scheme: dark }` forces dark. It only works for
colours, so a themed border width or shadow still needs the attribute blocks.
Prefer the attribute approach once there are non-colour theme values or a third
theme.

## Sass (SCSS)

Keep the values in maps and generate the custom properties, so a test can check
that every theme sets every key:

```scss
$themes: (
  light: (page: $white, text: $ink, accent: $blue-600, card-shadow: 0 1px 4px $ink-10),
  dark:  (page: $ink,  text: $white, accent: $blue-300, card-shadow: none),
);
$theme-metrics: (                          // non-colour theme values
  light: (panel-border-width: 0px),
  dark:  (panel-border-width: 1px),
);

@mixin theme-properties($name) {
  @each $token, $value in map.get($themes, $name) { --color-#{$token}: #{$value}; }
  @each $token, $value in map.get($theme-metrics, $name) { --#{$token}: #{$value}; }
}

// Aliases, so components keep writing Sass variables.
$color-page: var(--color-page);
$color-text: var(--color-text);
```

```scss
:root, :root[data-theme='light'] { @include theme-properties(light); color-scheme: light; }
:root[data-theme='dark']          { @include theme-properties(dark);  color-scheme: dark; }
```

**The gotcha:** Sass colour functions can't read a custom property.
`rgba($color-text, 0.5)`, `darken($color-surface, 5%)` and `color.mix()` fail,
or silently emit nonsense, once the token is a `var()`. Two fixes:

- derive the colour in the palette (`$ink-50: rgba($ink, 0.5)`) and give each
  theme its own; or
- derive it at runtime: `color-mix(in srgb, var(--color-text) 50%, transparent)`.

`grep -rn "rgba(\$color-\|darken(\$color-\|lighten(\$color-\|color\.\(adjust\|mix\|scale\)(\$color-" src`
finds them before the build does.

## Tailwind

**v4**: semantic colours point at your role variables, and the `dark:` variant
follows the attribute instead of only the media query:

```css
@import 'tailwindcss';
@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));

@theme inline {
  --color-page: var(--color-page-value);
  --color-text: var(--color-text-value);
  --color-accent: var(--color-accent-value);
}
:root, [data-theme='light'] { --color-page-value: #fff; /* … */ color-scheme: light; }
[data-theme='dark']         { --color-page-value: #0b0d12; /* … */ color-scheme: dark; }
```

**v3**: `darkMode: ['selector', '[data-theme="dark"]']`, and
`theme.extend.colors = { page: 'var(--color-page)', … }`. For opacity
modifiers (`bg-page/50`), store channels (`--color-page: 255 255 255`) and use
`'rgb(var(--color-page) / <alpha-value>)'`.

Either way, **the point is `bg-page text-text`, not `bg-white dark:bg-gray-900`.**
`dark:` variants scattered through markup are theme branches: each component
decides its own dark values, so they drift and a third theme is impossible.
Allow `dark:` only for the rare value that isn't a role (an illustration swap).
`inventory.mjs --check` flags `dark:` classes.

## CSS-in-JS (styled-components, Emotion, MUI, Stitches, vanilla-extract)

Don't switch themes by swapping the JS theme object passed to a
`ThemeProvider`. That re-renders every styled component, can't apply before
hydration (so it flashes), and pushes colours into JS. Make the JS theme point
at CSS variables instead:

```ts
export const theme = {
  color: { page: 'var(--color-page)', text: 'var(--color-text)', accent: 'var(--color-accent)' },
  radius: { panel: '10px', pill: '999px' },
} as const;
```

Emit the variables from one global style (or a plain CSS file) using the
attribute blocks above. The theme object then never changes, and switching is
only the `data-theme` attribute.

- **MUI**: enable its CSS-variables mode with both colour schemes and an
  attribute selector (`cssVariables` and `colorSchemes` on `createTheme`; check
  the current docs for the selector option's exact name). Then use
  `theme.vars.palette.*` in `sx` and `styled`.
- **vanilla-extract**: `createThemeContract` for the role names and
  `createGlobalTheme(':root[data-theme="dark"]', vars, {...})` for each theme.
  The contract makes "every theme sets every key" a type error.

## One source, many platforms

When web and React Native (or iOS, Android, email) share a brand, keep the
tokens in a data file (JSON or TS, ideally the W3C design tokens format) and
generate each platform's output: CSS custom properties for web, a typed object
for React Native. Style Dictionary does this; a 50-line script also works. The
generated files are build output, so components never edit them.

## Enforcing it in any stack

Run `scripts/inventory.mjs <src> --check --allow <token files>` in CI. It
fails on raw colour literals and on theme branches (`[data-theme]`, `.dark`,
`prefers-color-scheme`, Tailwind `dark:`, `.dark &`) outside the token files.
Add stack-specific checks as tests where you can:

- every theme sets the same keys (compare map keys, or let a TS type do it).
  No token belongs to only one theme; a theme that doesn't use one sets
  `transparent`, `none` or `0px`;
- theme values reference palette entries only, so no raw literals in the theme map;
- no token is named after a theme (`color-dark-bg`) or a hue (`color-purple`).
  Role names only.
