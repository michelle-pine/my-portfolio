// Lists the raw design values in an app's source, so they can be turned into
// tokens: every colour literal (grouped by value, with near-duplicates flagged)
// and the values used for radius, font size, shadow, font family, z-index and
// transition. With --check it instead fails if any colour literal or theme
// branch lives outside the allowed token files, for CI.
//
// Usage:
//   node inventory.mjs src                         # report
//   node inventory.mjs src --near 12               # flag colours within distance 12
//   node inventory.mjs src --json                  # machine-readable
//   node inventory.mjs src --check --allow src/design-system/_tokens.scss \
//                                  --allow src/design-system/foundations.scss
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const roots = [];
const allow = [];
let near = 10;
let json = false;
let check = false;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--allow') allow.push(path.resolve(args[++i]));
  else if (a === '--near') near = Number(args[++i]);
  else if (a === '--json') json = true;
  else if (a === '--check') check = true;
  else roots.push(a);
}
if (!roots.length) {
  console.error('Usage: node inventory.mjs <dir...> [--near N] [--json] [--check --allow <file>...]');
  process.exit(2);
}

const STYLE = /\.(css|scss|sass|less|styl)$/;
const CODE = /\.(js|jsx|ts|tsx|mjs|cjs|vue|svelte|astro|html)$/;
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', 'out', 'coverage', '.git', '.next', '.nuxt', '.svelte-kit']);

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) yield* walk(path.join(dir, entry.name));
    } else if (STYLE.test(entry.name) || CODE.test(entry.name)) {
      if (!/\.(test|spec|stories)\./.test(entry.name)) yield path.join(dir, entry.name);
    }
  }
}

// Colour literals. Hex in code files is only counted inside quotes, so ids
// like `#add` in selectors and routes don't show up.
const HEX = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b/gi;
const QUOTED_HEX = /['"`](#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4}))['"`]/gi;
const FUNC = /\b(?:rgba?|hsla?)\(\s*[\d.]+%?[\s,]+[\d.]+%?[\s,]+[\d.]+%?(?:\s*[,/]\s*[\d.]+%?)?\s*\)/gi;
// Named colours, only as a property value in a stylesheet.
const NAMED = /:\s*[^;{}]*?(?<![\w$@.-])(white|black|red|green|blue|gray|grey|orange|purple|pink|yellow|silver|navy|teal)(?![\w-])/gi;
// Theme branches: selectors or queries that switch styles by theme.
// In code, only selector-shaped branches count: a theme runtime reading
// prefers-color-scheme with matchMedia is the switch itself, not a branch.
const BRANCH = /\[data-theme|\[data-color-scheme|\[data-mode|\.(?:dark|light)(?:-mode|-theme)?\b|prefers-color-scheme|:global\(\.(?:dark|light)/;
const CODE_BRANCH = /\[data-theme|\[data-color-scheme|\[data-mode|\.(?:dark|light)(?:-mode|-theme)?\s*&|&\s*\.(?:dark|light)\b|(?:^|[\s'"`])dark:[a-z]/;

const PROPS = {
  'border-radius': 'radius',
  borderRadius: 'radius',
  'font-size': 'font-size',
  fontSize: 'font-size',
  'box-shadow': 'shadow',
  boxShadow: 'shadow',
  'font-family': 'font-family',
  fontFamily: 'font-family',
  'z-index': 'z-index',
  zIndex: 'z-index',
  transition: 'transition',
};
const PROP_RE = new RegExp(`(?:^|[\\s;{,])(${Object.keys(PROPS).join('|')})\\s*:\\s*([^;}\\n]+)`, 'g');

function toHex(raw) {
  const v = raw.toLowerCase();
  if (v.startsWith('#')) {
    let h = v.slice(1);
    if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    return h.length === 8 && h.endsWith('ff') ? `#${h.slice(0, 6)}` : `#${h}`;
  }
  if (!/\d/.test(v)) return v; // named colour
  const nums = v.match(/[\d.]+%?/g).map((n) => (n.endsWith('%') ? parseFloat(n) / 100 : parseFloat(n)));
  if (v.startsWith('hsl')) return v.replace(/\s+/g, ''); // left as written
  const [r, g, b] = nums.slice(0, 3).map((n) => Math.round(n <= 1 && v.includes('%') ? n * 255 : n));
  const a = nums[3];
  const hex = `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
  return a === undefined || a >= 1 ? hex : `${hex}${Math.round(a * 255).toString(16).padStart(2, '0')}`;
}

function rgbOf(hex) {
  if (!/^#[0-9a-f]{6}/.test(hex)) return null;
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

const colours = new Map(); // value -> [{file, line, raw}]
const props = new Map(); // kind -> Map(value -> count)
const branches = [];

const add = (map, key, item) => (map.get(key) ?? map.set(key, []).get(key)).push(item);

for (const root of roots) {
  for (const file of walk(root)) {
    const isStyle = STYLE.test(file);
    const rel = path.relative(process.cwd(), file);
    const allowed = allow.includes(path.resolve(file));
    fs.readFileSync(file, 'utf8')
      .split('\n')
      .forEach((text, i) => {
        if (/^\s*(\/\/|\*|\/\*)/.test(text)) return; // comment lines
        const at = { file: rel, line: i + 1, allowed };
        const found = [];
        if (isStyle) for (const m of text.matchAll(HEX)) found.push(m[0]);
        else for (const m of text.matchAll(QUOTED_HEX)) found.push(m[1]);
        for (const m of text.matchAll(FUNC)) found.push(m[0]);
        if (isStyle) for (const m of text.matchAll(NAMED)) found.push(m[1]);
        for (const raw of found) add(colours, toHex(raw), { ...at, raw });
        if ((isStyle ? BRANCH : CODE_BRANCH).test(text) && !allowed) branches.push({ ...at, text: text.trim() });
        for (const m of text.matchAll(PROP_RE)) {
          const kind = PROPS[m[1]];
          const value = m[2].trim().replace(/\s*!important$/, '').replace(/['"`]/g, '');
          if (/^(\$|var\(|@|theme\.|props\.)/.test(value)) continue; // already a token
          const counts = props.get(kind) ?? props.set(kind, new Map()).get(kind);
          counts.set(value, (counts.get(value) ?? 0) + 1);
        }
      });
  }
}

if (check) {
  const stray = [...colours.values()].flat().filter((c) => !c.allowed);
  for (const c of stray) console.log(`${c.file}:${c.line}  raw colour ${c.raw}`);
  for (const b of branches) console.log(`${b.file}:${b.line}  theme branch: ${b.text}`);
  if (stray.length || branches.length) {
    console.log(`\n${stray.length} raw colour(s), ${branches.length} theme branch(es) outside the token files.`);
    process.exit(1);
  }
  console.log('OK: every colour and theme switch lives in the token files.');
  process.exit(0);
}

// Near-duplicates: distinct opaque colours closer than --near (RGB distance).
const opaque = [...colours.keys()].filter((k) => rgbOf(k) && k.length === 7);
const pairs = [];
for (let i = 0; i < opaque.length; i++) {
  for (let j = i + 1; j < opaque.length; j++) {
    const [a, b] = [rgbOf(opaque[i]), rgbOf(opaque[j])];
    const d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    if (d > 0 && d <= near) pairs.push([opaque[i], opaque[j], Math.round(d)]);
  }
}

const byCount = [...colours.entries()].sort((a, b) => b[1].length - a[1].length);

if (json) {
  console.log(
    JSON.stringify(
      {
        colours: Object.fromEntries(byCount.map(([k, v]) => [k, v.map(({ file, line, raw }) => ({ file, line, raw }))])),
        nearDuplicates: pairs,
        values: Object.fromEntries([...props].map(([k, m]) => [k, Object.fromEntries([...m].sort((a, b) => b[1] - a[1]))])),
        themeBranches: branches,
      },
      null,
      2
    )
  );
} else {
  console.log(`COLOURS (${byCount.length} distinct)\n`);
  for (const [value, uses] of byCount) {
    const files = [...new Set(uses.map((u) => u.file))];
    console.log(`${value.padEnd(12)} ${String(uses.length).padStart(3)}x  ${files.slice(0, 3).join(', ')}${files.length > 3 ? ` +${files.length - 3} more` : ''}`);
  }
  if (pairs.length) {
    console.log(`\nNEAR-DUPLICATES (distance <= ${near}): candidates to merge, as a visible change\n`);
    for (const [a, b, d] of pairs) console.log(`${a}  ${b}  (${d})`);
  }
  for (const [kind, counts] of props) {
    console.log(`\n${kind.toUpperCase()} (${counts.size} distinct)\n`);
    for (const [value, n] of [...counts].sort((a, b) => b[1] - a[1])) console.log(`${String(n).padStart(3)}x  ${value}`);
  }
  if (branches.length) {
    console.log(`\nTHEME BRANCHES (${branches.length}): styles that switch on a theme selector\n`);
    for (const b of branches) console.log(`${b.file}:${b.line}  ${b.text}`);
  }
}
