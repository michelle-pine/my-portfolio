// WCAG 2 contrast ratio between two colours, with the thresholds it passes.
// A translucent foreground is composited over the background; a translucent
// background is composited over the optional third colour (default white).
//
// Usage: node contrast.mjs <foreground> <background> [<backdrop>]
//   node contrast.mjs '#ffff66' '#392270'
//   node contrast.mjs 'rgba(255,255,255,0.5)' '#01082d'
import process from 'node:process';

function parse(input) {
  const v = input.trim().toLowerCase();
  if (v === 'white') return [255, 255, 255, 1];
  if (v === 'black') return [0, 0, 0, 1];
  if (v.startsWith('#')) {
    let h = v.slice(1);
    if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    const n = [0, 2, 4, 6].map((i) => parseInt(h.slice(i, i + 2), 16));
    return [n[0], n[1], n[2], h.length === 8 ? n[3] / 255 : 1];
  }
  const m = v.match(/^rgba?\(([^)]+)\)$/);
  if (m) {
    const parts = m[1].split(/[\s,/]+/).filter(Boolean);
    const [r, g, b] = parts.slice(0, 3).map((p) => (p.endsWith('%') ? (parseFloat(p) / 100) * 255 : parseFloat(p)));
    const a = parts[3] === undefined ? 1 : parts[3].endsWith('%') ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
    return [r, g, b, a];
  }
  throw new Error(`Can't read colour "${input}". Use hex, rgb() or rgba().`);
}

const over = ([r, g, b, a], [br, bg, bb]) => [r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a), 1];

function luminance([r, g, b]) {
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

const [fgIn, bgIn, backdropIn = '#ffffff'] = process.argv.slice(2);
if (!fgIn || !bgIn) {
  console.error('Usage: node contrast.mjs <foreground> <background> [<backdrop>]');
  process.exit(2);
}

const bg = over(parse(bgIn), parse(backdropIn));
const fg = over(parse(fgIn), bg);
const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
const ratio = (hi + 0.05) / (lo + 0.05);
const pass = (min) => (ratio >= min ? 'pass' : 'FAIL');

console.log(`${fgIn} on ${bgIn}: ${ratio.toFixed(2)}:1`);
console.log(`  ${pass(4.5)}  4.5:1  body text`);
console.log(`  ${pass(3)}  3:1    large text (24px, or 18.66px bold), icons, borders, focus rings`);
