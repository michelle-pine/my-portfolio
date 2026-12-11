import * as designSystem from '.';

const docs = Object.values(import.meta.glob('./components/*/*.docs.jsx', { eager: true })).map(
  (module) => module.default
);

describe('design system', () => {
  it('documents every exported component', () => {
    const documented = docs.map((doc) => doc.name).sort();
    expect(documented).toEqual(Object.keys(designSystem).sort());
  });

  it.each(docs.map((doc) => [doc.name, doc]))('%s docs are complete', (_name, doc) => {
    expect(doc.summary).toBeTruthy();
    expect(doc.summary).not.toMatch(/TODO/);
    expect(doc.rules.length).toBeGreaterThan(0);
    expect(doc.examples.length).toBeGreaterThan(0);
    for (const example of doc.examples) expect(typeof example.Demo).toBe('function');
  });
});

import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { THEME_COLORS } from './docs/content';

// Read from disk: the test setup turns CSS processing off, which empties ?raw.
// Vitest runs from the project root.
const src = join(process.cwd(), 'src');
const here = join(src, 'design-system');
const tokensSource = readFileSync(join(here, '_tokens.scss'), 'utf8');

// Keys of one theme inside a Sass map such as `$themes: ( dark: ( … ), … )`.
function themeKeys(mapName, theme) {
  const map = tokensSource.slice(tokensSource.indexOf(`${mapName}: (`));
  const start = map.indexOf(`  ${theme}: (`);
  const body = map.slice(start, map.indexOf('\n  ),', start));
  return [...body.matchAll(/^ {4}([a-z-]+):/gm)].map((m) => m[1]).sort();
}

describe('themes', () => {
  it.each(['$themes', '$theme-metrics'])('%s sets every token in every theme', (mapName) => {
    const dark = themeKeys(mapName, 'dark');
    expect(dark.length).toBeGreaterThan(0);
    expect(themeKeys(mapName, 'light')).toEqual(dark);
  });

  it('builds every theme colour from the palette', () => {
    const map = tokensSource.slice(tokensSource.indexOf('$themes: ('));
    const body = map.slice(0, map.indexOf('\n);'));
    const values = [...body.matchAll(/^ {4}([a-z-]+): ([^\n]+?),\s*(?:\/\/.*)?$/gm)].map((m) => [m[1], m[2]]);
    expect(values.length).toBeGreaterThan(0);
    // Raw hex, rgb() and Sass colour functions belong in the palette, not here.
    const raw = values.filter(([, value]) => /#[0-9a-f]|rgba?\(|color\./i.test(value));
    expect(raw).toEqual([]);
  });

  it('documents every theme colour token', () => {
    expect(THEME_COLORS.map((c) => c.token).sort()).toEqual(themeKeys('$themes', 'dark'));
  });

  it('names no token after a theme', () => {
    const names = [...tokensSource.matchAll(/^\$([a-z-]+):/gm)].map((m) => m[1]);
    expect(names.filter((n) => /\b(dark|light)\b/.test(n))).toEqual([]);
    expect(themeKeys('$themes', 'dark').filter((n) => /\b(dark|light)\b/.test(n))).toEqual([]);
  });

  it('keeps theme switching in the tokens: no stylesheet branches on data-theme', () => {
    const allowed = ['design-system/_tokens.scss', 'design-system/foundations.scss'];
    const branching = readdirSync(src, { recursive: true })
      .filter((file) => file.endsWith('.scss'))
      .map((file) => relative(src, join(src, file)))
      .filter((file) => !allowed.includes(file))
      .filter((file) => readFileSync(join(src, file), 'utf8').includes('data-theme'));
    expect(branching).toEqual([]);
  });
});
