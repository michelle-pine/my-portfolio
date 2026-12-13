---
name: design-system
description: Extract an app's repeated UI values and patterns into design tokens and components, and add theme switching (especially light and dark mode) driven by those tokens. Works in any web app (plain CSS, CSS Modules, Sass, Tailwind, CSS-in-JS) and covers React Native. Use when hard-coding a colour, spacing, radius or font; when adding or changing a token, theme or shared component; when adding dark mode, light mode or a theme toggle; or when auditing an app for design consistency. Not for one-off page layout.
---

# Design system: tokens and themes

The goal is an app where **switching themes changes one attribute on `<html>`
and no component code**. Every colour a component uses comes from a token named
for its job. Each theme supplies a value for every token, and the theme switch
only chooses which set is live.

## First, orient

1. **Look for project notes** in `references/` (for example
   `references/portfolio.md`). If one matches this app, read it first. Its
   rules override the defaults below, and it records where things live.
2. If there are none, **identify the stack**: how styles are written (plain
   CSS, CSS Modules, Sass, Tailwind, CSS-in-JS, React Native), whether pages
   are server-rendered, and whether tokens or a theme already exist. Then
   read the matching section of `references/stacks.md`.
3. **Inventory the raw values**:

   ```sh
   node .claude/skills/design-system/scripts/inventory.mjs src
   ```

   It lists every colour literal by frequency and location, flags
   near-duplicate colours, and counts the values used for radius, font size,
   shadow, font family, z-index and transition. It also lists any existing
   theme branches (`[data-theme]`, `.dark`, `dark:`, `prefers-color-scheme`).
   Read the result as the map of what to tokenize.

## The token model

Three layers. Components only ever touch the second.

| Layer | Named by | Example | Changes with theme? |
| --- | --- | --- | --- |
| **Palette** | what it is | `blue-600`, `$midnight`, `ink-10` (10% alpha) | No. Fixed raw values, the only place literals live. |
| **Role tokens** | the job it does | `color-page`, `color-text-muted`, `color-accent`, `color-border` | Yes. Each theme maps every role to a palette entry. |
| **Component tokens** | component + job | `color-big-link`, `color-nav-shadow` | Yes. Only when a component must differ from the shared role in some theme. |

The naming rules are what make themes work:

- **Name roles by job, never by look or theme.** `color-accent`, not
  `color-yellow` (it's purple in light), and not `color-dark-bg`. A name that
  stops being true in the other theme is a bug.
- **Split by job, even when values match today.** If yellow is both the link
  colour and a decorative star, make two tokens. In light mode the link must
  change for contrast and the star may not. Merging two jobs into one token is
  how light mode ends up broken in places nobody looked.
- **Don't split without a reason.** A component token exists only because some
  theme needs it to differ from the shared role. Otherwise use the role.
- **Pair each fill with an `on-` token.** `color-accent` with
  `color-on-accent`, `color-selected` with `color-on-selected`. Text on a fill
  has to be checked against that fill in every theme.
- **No token belongs to only one theme.** Every theme sets every token. When
  a theme doesn't use one (light has card shadows, dark has outlines), that
  theme sets it to a neutral value: `transparent` for a colour, `none` for a
  shadow. Never define a token in one theme and leave it unset in another, and
  never add a style only under one theme's selector. A one-theme token is
  brittle: each new theme has to find and copy every exception, and a theme
  that misses one inherits whatever the cascade leaves behind. With neutral
  values, a new theme is a complete list of values, and a test can check that
  the keys match.
- **Themes never change layout.** Theme colours, shadows and opacity, never
  sizes: no themed border width, padding, radius or font size. A border that
  is 2px in one theme and `0px` in another moves everything inside it when the
  theme switches. Keep the width and make the colour `transparent`. When a fill
  has to reach the edge of a panel whose outline is transparent (a header
  inside a card), let it bleed into the border: a negative margin of the border
  width on the edges it touches, plus its own border of the same width and
  colour. A visible outline then looks the same, and a transparent one lets
  the fill run to the edge.

Shape, type, spacing, breakpoints and motion are usually theme-independent.
They're still tokens (or mixins), because the inventory shows they drift just
as colours do (`4px`, `5px`, `6px` radii doing one job).

A starting set of roles that most apps need: `page`, `surface`,
`surface-hover`, `border`, `divider`, `text`, `text-muted`, `text-faint`,
`placeholder`, `accent`, `on-accent`, `selected`, `on-selected`, `danger`,
`on-danger`, `success`, `warning`, `focus`, `shadow`, `overlay`. Add roles
when a real usage needs one. Every token must have at least one use.

## Workflow: extract tokens from an app

Do this as a series of small, reviewable changes, in this order.

1. **Palette.** Collect the distinct values from the inventory into the
   palette. Don't merge near-duplicates yet. Name each one by what it is; the
   first pass has to reproduce the current UI exactly.
2. **Roles.** For each usage, ask what job the value does (page background?
   muted text? focus ring?) and map it to a role token. A value with three jobs
   becomes three roles pointing at one palette entry.
3. **Replace, without changing a single pixel.** Swap literals for role tokens
   only where the value is identical. Keep selectors and their specificity
   exactly as they were. Prove it with the CSS diff (Verify, below).
4. **Enforce.** Add the check to CI so new literals can't come back:
   `inventory.mjs src --check --allow <token files>`, plus the stack's own tests
   (see "Enforcing it" in `references/stacks.md`).
5. **Consolidate, as a visible change.** Now merge the near-duplicates the
   inventory flagged, and snap stray radii and sizes to the scale. Each merge
   changes pixels, so do it in its own change and look at it.
6. **Then add themes** (next workflow).

Extracting a repeated **component** follows the same discipline. Grep for its
markup or class name and note every caller and every override. Move it with
`git mv` so its history follows. Keep its class names (scripts and page styles
may select by them). Move at least one caller onto it in the same change.

## Workflow: add a second theme (light ↔ dark)

Once components use role tokens only, a new theme is a new set of values. No
component changes. If a component has to change, a role is missing or is doing
two jobs: fix the token, not the component.

1. **Copy the existing theme's map** and give every key a value. Don't invert
   it mechanically; design it with the guidance below.
2. **Check contrast for every pair**, in each theme:

   ```sh
   node .claude/skills/design-system/scripts/contrast.mjs '<text>' '<surface>'
   ```

   Body text needs 4.5:1. Large text (24px, or 18.66px bold), icons, control
   borders and the focus ring need 3:1. Check `text`, `text-muted`,
   `placeholder` and `accent` on `page`, on each surface and on each hover
   state, plus each `on-*` token on its fill. Record the ratios in a comment
   next to the theme.
3. **Wire up switching** with `references/theme-switching.md`: the preference
   order (explicit choice > system > default), `color-scheme`, the inline
   script in `<head>` that prevents a flash, `<meta name="theme-color">`, and
   an accessible toggle.
   A token the new theme doesn't need still gets a value: `transparent`,
   `none`, never a missing key and never a size that differs.
4. **Add the enforcement tests**: every theme sets the same keys, theme values
   use palette entries only, no token is named after a theme, and no stylesheet
   outside the token files branches on the theme.

### Designing light from dark (and back)

Same roles, different physics. What changes:

- **Elevation flips.** In dark, raised surfaces get *lighter* and shadows
  barely show. In light, surfaces are white or near-white and *shadows*
  separate them. Expect themed `card-shadow` and `border` tokens: outlines that
  define a card in dark often look like noise in light. Drop them
  (make them `transparent`, keeping their width) and let fill and shadow do
  the work.
- **Accents need new values, not new hues.** Bright accents on dark (yellow,
  cyan, lime) fail on white. Keep the role and pick a darker accent that passes.
  In light, the accent may move to the brand's deeper colour.
- **Pure black and pure white are harsh in big areas.** Use an off-black page
  (`#0b0d12`-ish) in dark and a barely tinted page in light. Keep text
  high-contrast.
- **Desaturate large fills.** A saturated hero or gradient that glows on dark
  shouts on light. Give big decorative areas paler, themed values.
- **Translucent colours change meaning.** `white 10%` is a highlight on dark
  and invisible on light. Translucent palette entries are per-theme: name them
  by base colour and alpha (`ink-10`, `white-10`) and choose per theme.
- **Some art shouldn't theme.** Logos, illustrations and brand marks may stay
  fixed. Let those use palette values directly, list them as exceptions in the
  project notes, and give them a background that works in both themes. SVG
  icons should use `currentColor`.
- **Images and embeds.** Check screenshots with white edges, charts, maps and
  syntax highlighting in both themes; they're the usual leftovers.

## Project notes

When you apply this skill to a new app, write what you decided down in
`references/<app>.md`, in the style of `references/portfolio.md`: where the
tokens and theme runtime live, the app's own design rules, known exceptions,
gotchas, and how to verify. Future sessions read it first.

## Verify

1. The app's tests and build pass.
2. `inventory.mjs src --check --allow <token files>` passes, or reports only
   the known exceptions listed in the project notes.
3. **For an extraction, prove the CSS didn't change.** Build before and after,
   then diff the rules regardless of order:

   ```sh
   S=$(mktemp -d)
   git worktree add --detach "$S/head" HEAD && ln -s "$PWD/node_modules" "$S/head/node_modules"
   (cd "$S/head" && <build command, output to "$S/before">)
   git worktree remove --force "$S/head"
   <build command, output to "$S/after">
   node .claude/skills/design-system/scripts/css-rules.mjs "$S"/before/<css file> > "$S/a.txt"
   node .claude/skills/design-system/scripts/css-rules.mjs "$S"/after/<css file> > "$S/b.txt"
   diff "$S/a.txt" "$S/b.txt"
   ```

   Expect only your intended changes. Replacing a literal with `var(--x)` shows
   up as a changed declaration; check that `--x` resolves to the old value in
   the default theme.
4. **Look at it in every theme**: each page you touched, at desktop width and
   at 375px, with keyboard focus visible. Also check native controls (selects,
   scrollbars, date inputs), a hard reload with the cache off (no flash), and a
   change of OS theme while the page is open.
