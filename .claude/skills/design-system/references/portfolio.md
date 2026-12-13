# This repo: michellepine.com

How the method in `SKILL.md` is applied here, and the rules that are this
site's own opinions. Read it before changing anything under `src/design-system`,
`src/theme`, or a component's SCSS.

| Part | Where |
| --- | --- |
| Palette, role tokens (`$themes`) and mixins (type, shape, motion) | `src/design-system/_tokens.scss` |
| Global foundations (theme custom properties, `color-scheme`, focus ring, `.sr-only`, panels, reduced motion) | `src/design-system/foundations.scss`, imported once in `src/main.jsx` |
| Components | `src/design-system/components/<Name>/`, exported from `src/design-system/index.js` |
| Living docs, served at `#/design-system` | `src/design-system/docs/` plus one `<Name>.docs.jsx` per component |
| Theme runtime | `src/theme/ThemeProvider.jsx` (`<ThemeProvider>`, `useTheme()`), and the inline script in `index.html` |
| Enforcement | `src/design-system/index.test.js` |

The stack is Sass: the `$themes` map pattern from `references/stacks.md`.
Components write `$color-*` aliases for `var(--color-*)`.

Theming: dark is the default. `<ThemeProvider>` sets `data-theme` on `<html>`,
following `prefers-color-scheme` until the visitor uses the navbar toggle, then
saving that choice under `localStorage['theme']`. The toggle is two-way: picking
the theme the system already uses clears the saved choice, so the site follows
the system again. `<meta name="theme-color">` is set from the computed
`--color-page`, so it has no hex values of its own.

`src/styles/_variables.scss` only forwards the tokens, so old
`@use '../../styles/variables'` paths still work. `src/components/` holds site
pieces (Navbar, Header, Footer, Loader, LockedProject), not library components.

## The rules

These are the system's opinions. A change that breaks one is a bug, not a
variation. The wording on the docs page is in `docs/content.js` (`PRINCIPLES`);
keep the two in step.

1. **Two themes, one sky.** Dark (default) and light. Component SCSS uses the `$color-*` theme tokens, never palette colours (`$yellow`, `$deep-purple`, …), so it follows the theme. The sun, moon, logo and stars use the palette directly and look the same in both; the sunset (`$color-sky-*`) and skyline (`$color-skyline`, fading into `$color-page` via the `skyline` mixin in `Header.scss`) are themed like everything else. Theme-only values belong in `$themes` with a `transparent` or `none` counterpart, never in a `[data-theme]` selector, and no token is named after a theme; `index.test.js` enforces all three. Themes never change a size, so switching moves nothing.
2. **The accent means "look here."** `$color-accent` (yellow in dark, purple in light) for titles, links, icons and the focus ring; `$color-selected` (yellow / magenta) for the current page's pill. Body text is white in dark, black in light. Nothing decorative uses it. Pills (`$color-pill`) are dark purple in dark and lavender in light.
3. **Two typefaces, fixed jobs.** Datatype (`$display-font`) for anything you scan: titles and BigLinks in UPPERCASE, controls in lowercase. Inter Tight at 300 (`@include body-text`) for prose.
4. **Three shapes, one stroke.** `$radius-panel` (10px), `$radius-pill` (25px), `$radius-box` (4px); every border is `$border-width`, in both themes. Outlines that light mode drops keep their width and turn `transparent`; a filled header inside one uses `@include bleed-into-border(top, left, right)` (with `$radius-panel` corners) so its fill reaches the panel's edge, and a layout that drops the panel's side borders (About on mobile) resets those sides. White cards take `$color-card-shadow`: give anything that holds text a fill (`$color-panel`, `$color-panel-body`, `$color-chip`) so it keeps its shape without an outline.
5. **Edge to edge on small screens.** Below `$bp-full-bleed` panels and BigLinks lose side borders and corners; below `$bp-single-column` cards stack.
6. **Motion is slow, focus is instant.** `@include transition`. Never animate the outline. Reduced motion turns everything off.
7. **Accessible by construction.** Every control works from the keyboard. Icon-only controls get `.sr-only` text and a `Tooltip`. A link that opens a new tab says so. Never remove the focus ring.

In component SCSS, use tokens and mixins only. If a value has no token, either
it belongs to one of the shapes above or it needs a new token (below).

## Library or site?

A component belongs in the design system if it could appear on two unrelated
pages and has no site copy or routes baked in. A component that hard-codes text
("This Project is Locked"), the owner's name, or a route stays in
`src/components/`, and is built *from* library components.

## Extracting a component here

The general steps are in `SKILL.md`. Specific to this repo:

- `git mv` an existing component into `src/design-system/components/<Name>/` and
  change its SCSS `@use` to `'../../tokens' as *`.
- **Keep the class names.** `utils/scrollReveal.js` and `SCROLL_TRIGGERS` in
  `App.jsx` select elements by class, and page stylesheets override them by class.
- **Keep selector specificity.** Global styles keep their exact selectors
  (`.page .page-description`, not `.page-description`).
- Export it from `src/design-system/index.js`; callers import from the barrel:
  `import { Title, BigLink } from '../../design-system';`. Move at least one
  caller in the same change.

## Adding a component

```sh
yarn generate ds-component   # scaffolds jsx, scss, index, docs; registers it in the barrel
```

Then fill in `<Name>.docs.jsx`. The docs page finds it by glob:

```jsx
export default {
  name: 'Name',            // must match the barrel export
  summary: 'One sentence: what it is and where it is used.',
  rules: ['Opinions this component enforces. `code` in backticks renders as code.'],
  props: [{ name, type, required, default, description }],
  examples: [{ title, note, Demo: () => <Name />, code: '<Name />' }],
};
```

`index.test.js` fails if a component is exported without docs, or if its docs
still contain `TODO`. Demos render live inside `.page`, on a positioned canvas;
give a stateful demo a small wrapper component, and pass
`overrideTitle="Design System"` to any `Title` in a demo (Title sets the tab title).

## Adding or changing a token

1. Add it to `_tokens.scss` with a comment saying what it's for. A colour
   components use goes in **both** themes in `$themes`, plus a
   `$color-<name>: var(--color-<name>)` alias. Check its contrast in each theme
   with `scripts/contrast.mjs`, and record the ratio in the comment above
   `$themes`. Theme values name palette colours only (or `transparent` /
   `none`): a new shade, tint or translucent colour goes in the palette first,
   translucent ones named `<colour>-<opacity %>` (`$deep-purple-10`).
2. Add it to `docs/tokens.module.scss` (the `:export` block). The docs read
   values from there, so the swatches can't drift from the SCSS.
3. Give it a role in `docs/content.js` (`THEME_COLORS`, `COLOR_GROUPS` or
   `SHAPES`). Every token has a job; when its last use goes, delete the token too.

## Raw values

This passes, and must keep passing:

```sh
node .claude/skills/design-system/scripts/inventory.mjs src --check \
  --allow src/design-system/_tokens.scss --allow src/design-system/foundations.scss
```

Fully transparent is written `transparent`, not `rgba(…, 0)`. Fixed artwork
(the sun, moon, logo and stars) uses palette variables such as `$amber`,
`$pearl` and `$haze`, never literals.

## Gotchas

- **HashRouter owns `#`.** In-page anchor links break routing. Move focus and
  scroll in an `onClick` instead; see `JumpLink` in `docs/DesignSystem.jsx` and
  the skip link in `App.jsx`.
- **Tests don't process CSS** (`css: false`). Token exports are empty under
  Vitest, so don't assert on token values in tests; `index.test.js` reads
  `_tokens.scss` from disk instead.
- **CSS order.** `foundations.scss` is imported just before `index.scss`, after
  the app's component CSS. Keep that order; the focus ring and panels rely on it.
- **BigLink `to` always opens a new tab.** For internal navigation use a normal `Link`.
- **The docs are lazy-loaded** (`React.lazy` in `App.jsx`), so they add nothing
  to the main bundle. Keep imports of `docs/` out of site code.
- **`SKILL.md` is shown on the site.** `src/projects/PortfolioDesignSystem`
  imports it with `?raw`, so it's public. Keep it readable as a portfolio piece.

## Verify

1. `yarn test --run`. It covers every project page, the docs route, docs
   completeness and the theme rules.
2. `yarn build`, and the raw-value check above.
3. For an extraction, run the CSS diff from `SKILL.md` with
   `npx vite build --outDir "$S/before" --emptyOutDir` as the build command and
   `"$S"/before/assets/index-*.css` as the CSS. The `#stars` box-shadows are
   random on every build, so ignore them.
4. Open `#/design-system`, and every page you touched, at desktop width and at
   375px, in both themes (toggle in the navbar).
