---
name: design-system
description: Build on, extract into, or document this portfolio's design system in src/design-system. Use when adding or changing a reusable component, pulling a repeated UI pattern out of a page into a component, editing SCSS tokens or mixins, or updating the living docs at #/design-system. Not for one-off page layout.
---

# Design system

The portfolio's look comes from a small, opinionated design system that lives
in the app itself. It has three parts:

| Part | Where |
| --- | --- |
| Tokens and mixins (colours, type, shape, motion) | `src/design-system/_tokens.scss` |
| Global foundations (theme custom properties, focus ring, `.sr-only`, panels, reduced motion) | `src/design-system/foundations.scss`, imported once in `src/main.jsx` |
| Components | `src/design-system/components/<Name>/`, exported from `src/design-system/index.js` |
| Living docs, served at `#/design-system` | `src/design-system/docs/` plus one `<Name>.docs.jsx` per component |

Theming: `$themes` in `_tokens.scss` holds a dark and a light value for every
`$color-*` token; `foundations.scss` writes them as `--color-*` custom
properties under `:root` and `:root[data-theme='light']`. `<ThemeProvider>`
(`src/theme/`, at the top of the tree in `src/main.jsx`) sets `data-theme` on
`<html>`, following the system's `prefers-color-scheme` until the visitor uses the toggle, then saving that choice; `useTheme()` reads and changes it. An inline
script in `index.html` applies the same choice before first paint.

`src/styles/_variables.scss` only forwards the tokens, so old
`@use '../../styles/variables'` paths still work. `src/components/` holds site
pieces (Navbar, Header, Footer, Loader, LockedProject), not library components.

## The rules

These are the system's opinions. A change that breaks one is a bug, not a
variation. The wording shown on the docs page is in `docs/content.js`
(`PRINCIPLES`); keep the two in step.

1. **Two themes, one sky.** Dark (default) and light. Component SCSS uses the `$color-*` theme tokens, never palette colours (`$yellow`, `$deep-purple`, …), so it follows the theme. The sun, moon, logo and stars use the palette directly and look the same in both; the sunset (`$color-sky-*`) and skyline (`$color-skyline`, fading into `$color-page` via the `skyline` mixin in `Header.scss`) are themed like everything else. Theme-only values belong in `$themes` / `$theme-metrics` with a `transparent`, `none` or 0 counterpart, never in a `[data-theme]` selector, and no token is named after a theme; `index.test.js` enforces all three.
2. **The accent means "look here."** `$color-accent` (yellow in dark, purple in light) for titles, links, icons and the focus ring; `$color-selected` (yellow / magenta) for the current page's pill. Body text is white in dark, black in light. Nothing decorative uses it. Pills (`$color-pill`) are dark purple in dark and lavender in light.
3. **Two typefaces, fixed jobs.** Datatype (`$display-font`) for anything you scan: titles and BigLinks in UPPERCASE, controls in lowercase. Inter Tight at 300 (`@include body-text`) for prose.
4. **Three shapes, one stroke.** `$radius-panel` (10px), `$radius-pill` (25px), `$radius-box` (4px); every border is `$border-width`. Outlines that light mode drops use `$panel-border-width` (2px in dark, 0 in light) so no gap shows around filled headers, and white cards take `$color-card-shadow`: give anything that holds text a fill (`$color-panel`, `$color-panel-body`, `$color-chip`) so it keeps its shape without an outline.
5. **Edge to edge on small screens.** Below `$bp-full-bleed` panels and BigLinks lose side borders and corners; below `$bp-single-column` cards stack.
6. **Motion is slow, focus is instant.** `@include transition`. Never animate the outline. Reduced motion turns everything off.
7. **Accessible by construction.** Every control works from the keyboard. Icon-only controls get `.sr-only` text and a `Tooltip`. A link that opens a new tab says so. Never remove the focus ring.

In component SCSS, use tokens and mixins only. If a value has no token, either
it belongs to one of the shapes above or it needs a new token (see below).

## Library or site?

A component belongs in the design system if it could appear on two unrelated
pages and has no site copy or routes baked in. A component that hard-codes text
("This Project is Locked"), the owner's name, or a route stays in
`src/components/`, and is built *from* library components.

## Workflow: extract a pattern into a component

This is how the library was first carved out of the site.

1. **Find the pattern.** Grep for the class name or for its copy-pasted markup
   (`grep -rn "page-description" src`). Note every caller and every stylesheet
   that overrides it.
2. **Move, don't copy.** Use `git mv` for an existing component, so its history
   follows it. Change the SCSS `@use` path to `'../../tokens' as *`.
3. **Keep the class names.** `utils/scrollReveal.js` and `SCROLL_TRIGGERS` in
   `App.jsx` select elements by class, and page stylesheets override them by class.
   Renaming a component (Project → ProjectCard) is fine; renaming its CSS
   classes is a separate, deliberate change.
4. **Use tokens only where the value is identical.** Replace `10px` with
   `$radius-panel` only where it was already 10px. Extraction should not change
   a single pixel.
5. **Keep selector specificity.** Global styles keep their exact selectors
   (`.page .page-description`, not `.page-description`); otherwise overrides in
   page stylesheets start winning or losing.
6. **Export it** from `src/design-system/index.js`, and point callers at the
   barrel: `import { Title, BigLink } from '../../design-system';`.
7. **Move at least one caller** to the new component in the same change, so
   the component is used from day one. Leave the rest for later.
8. **Document it** (next section).

## Workflow: add a new component

```sh
yarn generate ds-component   # scaffolds jsx, scss, index, docs; registers it in the barrel
```

Then fill in `<Name>.docs.jsx`. The docs page finds it by glob, so it needs no
other wiring:

```jsx
export default {
  name: 'Name',            // must match the barrel export
  summary: 'One sentence: what it is and where it is used.',
  rules: ['Opinions this component enforces. `code` in backticks renders as code.'],
  props: [{ name, type, required, default, description }],
  examples: [{ title, note, Demo: () => <Name />, code: '<Name />' }],
};
```

`src/design-system/index.test.js` fails if a component is exported without
docs, or if its docs still contain `TODO`.

Demos render live inside `.page`, on a positioned canvas. If a demo has state,
give it a small wrapper component. Pass `overrideTitle="Design System"` to any
`Title` in a demo, because Title sets the browser tab title.

## Workflow: add or change a token

1. Add it to `_tokens.scss`, with a comment saying what it is for. A colour
   components use goes in **both** themes in `$themes`, plus a
   `$color-<name>: var(--color-<name>)` alias; check its contrast in each.
   Theme values name palette colours only (or `transparent` / `none`): a new
   shade, tint or translucent colour goes in the palette first, translucent
   ones named `<colour>-<opacity %>` (`$deep-purple-10`).
2. Add it to `docs/tokens.module.scss` (the `:export` block). The docs read
   values from there, so the swatches can never drift from the SCSS.
3. Give it a role in `docs/content.js` (`THEME_COLORS`, `COLOR_GROUPS` or `SHAPES`). Every
   token has a job; when the last use of one goes, delete the token too.

## Gotchas

- **HashRouter owns `#`.** In-page anchor links break routing. Move focus and
  scroll in an `onClick` instead; see `JumpLink` in `docs/DesignSystem.jsx` and
  the skip link in `App.jsx`.
- **Tests do not process CSS** (`css: false`). Token exports are empty under
  Vitest, so do not assert on token values in tests.
- **CSS order.** `foundations.scss` is imported just before `index.scss`, after
  the app's component CSS. Keep that order; the focus ring and panels rely on it.
- **BigLink `to` always opens a new tab.** For internal navigation use a normal
  `Link`.
- **The docs are lazy-loaded** (`React.lazy` in `App.jsx`), so they add nothing
  to the main bundle. Keep imports of `docs/` out of site code.

## Verify

1. `yarn test --run`. The suite covers every project page, the docs route, and docs completeness.
2. `yarn build`.
3. For an extraction, also prove the CSS did not change. Build `HEAD` and your
   change, then compare the rules regardless of order:

   ```sh
   S=$(mktemp -d)
   git worktree add --detach "$S/head" HEAD && ln -s "$PWD/node_modules" "$S/head/node_modules"
   (cd "$S/head" && npx vite build --outDir "$S/before" --emptyOutDir)
   git worktree remove --force "$S/head"
   npx vite build --outDir "$S/after" --emptyOutDir
   node .claude/skills/design-system/scripts/css-rules.mjs "$S"/before/assets/index-*.css > "$S/a.txt"
   node .claude/skills/design-system/scripts/css-rules.mjs "$S"/after/assets/index-*.css > "$S/b.txt"
   diff "$S/a.txt" "$S/b.txt"
   ```

   Expect only your intended changes. The `#stars` box-shadows are random on
   every build, so ignore them.
4. Open `#/design-system`, and every page you touched, at desktop width and at 375px, in both themes (toggle in the navbar).
