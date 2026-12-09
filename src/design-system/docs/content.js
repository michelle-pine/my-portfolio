// Written content of the docs page. Values come from tokens.module.scss;
// this file only says what each token is for.

export const PRINCIPLES = [
  {
    title: 'Dark, always',
    body: 'Every page sits on darkest purple. Surfaces are dark purple outlined in purple. There is no light theme and no white surface anywhere.',
  },
  {
    title: 'Yellow means “look here”',
    body: 'Titles, links, icons, interactive labels and the focus ring are yellow. Body text is white. Nothing decorative is yellow, so yellow always points at something.',
  },
  {
    title: 'Two typefaces, fixed jobs',
    body: 'Datatype, a monospace, is for anything you scan: titles and BigLinks in UPPERCASE, controls and options in lowercase. Inter Tight at weight 300 is for anything you read. They never swap.',
  },
  {
    title: 'Three shapes, one stroke',
    body: 'A surface is a panel (10px corners), a pill (25px) or a box (4px). Every border is 2px. A new component picks one of the three shapes.',
  },
  {
    title: 'Edge to edge on small screens',
    body: 'Below 900px, panels and BigLinks lose their side borders and corners and stack flush into one continuous column. Below 800px, cards go single-column.',
  },
  {
    title: 'Motion is slow, focus is instant',
    body: 'Everything transitions over 0.3s except the focus outline, which appears at once. Reduced-motion turns all of it off, and scroll reveals never hide a focused block.',
  },
  {
    title: 'Accessible by construction',
    body: 'Icon-only controls get screen-reader text and a Tooltip, links that open new tabs say so, every control works from the keyboard, and the focus ring is never removed.',
  },
];

export const COLOR_GROUPS = [
  {
    title: 'Surfaces',
    colors: [
      { token: 'darkest-purple', role: 'Page background' },
      { token: 'dark-purple', role: 'Panels, card headers, controls at rest' },
      { token: 'purple', role: 'Borders; controls on hover and focus' },
      { token: 'control-border', role: 'Form control borders (3:1 against every surface they sit on)' },
    ],
  },
  {
    title: 'Content',
    colors: [
      { token: 'yellow', role: 'Titles, links, icons, focus ring' },
      { token: 'white', role: 'Body text' },
      { token: 'muted-text', role: 'Secondary text: dates, descriptions' },
      { token: 'filter-placeholder', role: 'Placeholder text in controls' },
    ],
  },
  {
    title: 'Sky (site header only)',
    colors: [
      { token: 'magenta', role: 'Top of the sunset; logo surname' },
      { token: 'deep-magenta', role: 'Magenta text on the sun (4.5:1)' },
    ],
  },
];

export const SHAPES = [
  { token: 'radius-panel', role: 'Panels, cards, menus, BigLinks' },
  { token: 'radius-panel-inner', role: 'Fills inside a bordered panel: headers, the BigLink icon' },
  { token: 'radius-pill', role: 'Controls, chips, buttons' },
  { token: 'radius-box', role: 'Checkboxes' },
];

export const SCSS_API = [
  { name: '@include transition', description: '0.3s on everything except outline, so focus rings appear at once.' },
  { name: '@include body-text', description: 'Inter Tight at $body-weight. Use it for any prose.' },
  { name: '@include filter-control', description: 'Pill-shaped control: height, type, colours, border. Pair with filter-control-active for hover, focus and open.' },
  { name: '@include filter-icon', description: 'Yellow trailing icon inside a control (search, chevron).' },
  { name: '@include no-bullet', description: 'Strips list markers and indentation.' },
  { name: '@include shadow', description: 'The one elevation: menus and hovered cards.' },
  { name: '@include sun-gradient', description: 'The logo sun. Site chrome only.' },
];
