// Prints every rule in a built CSS file, one per line and sorted, with its
// @media context, so two builds can be diffed regardless of rule order.
// Usage: node css-rules.mjs path/to/index.css
import fs from 'node:fs';

const css = fs.readFileSync(process.argv[2], 'utf8');
const AT_RULE = /^@(media|supports|container|layer|keyframes)/;
const rules = [];
const context = [];
let buffer = '';

for (const ch of css) {
  buffer += ch;
  if (ch === '{') {
    const head = buffer.slice(0, -1).trim();
    if (AT_RULE.test(head)) {
      context.push(head);
      buffer = '';
    } else {
      buffer = `${head} {`;
    }
  } else if (ch === '}') {
    const text = buffer.trim();
    if (text === '}') context.pop();
    else rules.push(`${context.join(' ')} ${text}`.replace(/\s+/g, ' ').trim());
    buffer = '';
  }
}

console.log(rules.sort().join('\n'));
