// Written content of the docs page. Values come from tokens.module.scss;
// this file only says what each token is for.

export const PRINCIPLES = [
  {
    title: 'Two themes, one sky',
    body: 'The site follows the system’s light or dark setting until the visitor picks one with the navbar toggle; picking the system’s own theme goes back to following it. Components use the $color-* theme tokens, never the palette, so they follow the switch. The sun, moon and stars are the same in both. The sky and skyline take their colours from theme tokens, and the skyline fades into the page, so the header always runs seamlessly into the content.',
  },
  {
    title: 'The accent means “look here”',
    body: 'Titles, links, icons, interactive labels and the focus ring take the accent: yellow in dark, purple in light. The current page’s pill is yellow in dark and the skyline’s magenta in light. Body text is white in dark and black in light. Nothing decorative uses the accent, so it always points at something.',
  },
  {
    title: 'Two typefaces, fixed jobs',
    body: 'Datatype, a monospace, is for anything you scan: titles and BigLinks in UPPERCASE, controls and options in lowercase. Inter Tight at weight 300 is for anything you read. They never swap.',
  },
  {
    title: 'Three shapes, one stroke',
    body: 'A surface is a panel (10px corners), a pill (25px) or a box (4px). Every outline is 2px. A new component picks one of the three shapes.',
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

// Theme tokens: what components use. Each is $color-<token> in SCSS, and its
// swatch shows the active theme.
export const THEME_COLORS = [
  { token: 'page', role: 'Page background, footer, insets' },
  { token: 'surface', role: 'Panels, card headers, controls at rest' },
  { token: 'surface-hover', role: 'Controls on hover and focus' },
  { token: 'border', role: 'Panel and pill outlines' },
  { token: 'divider', role: 'Rules between table and list rows' },
  { token: 'rule', role: 'Rules under headings and between list items' },
  { token: 'shape-sample', role: 'Shape demos on this page' },
  { token: 'loader', role: 'Loading overlay' },
  { token: 'loader-ink', role: 'Loading spinner' },
  { token: 'overlay', role: 'Scrim behind the lightbox' },
  { token: 'card-shadow', role: 'Soft resting shadow on white cards and panels' },
  { token: 'big-link-border', role: 'BigLink outline' },
  { token: 'big-link', role: 'BigLink fill' },
  { token: 'big-link-hover', role: 'BigLink on hover and focus' },
  { token: 'big-link-icon', role: 'Fill behind the BigLink icon' },
  { token: 'big-link-ink', role: 'BigLink icon' },
  { token: 'big-link-text', role: 'BigLink label and arrow' },
  { token: 'chip', role: 'Fill of small pills: skills, tech stack, card year' },
  { token: 'hover-border', role: 'Outlines that appear on hover and focus: cards, logo, graphics' },
  { token: 'control-border', role: 'Checkbox borders (3:1 against every surface they sit on)' },
  { token: 'text', role: 'Body text' },
  { token: 'text-muted', role: 'Secondary text: dates, descriptions' },
  { token: 'text-faint', role: 'Footer' },
  { token: 'placeholder', role: 'Placeholder text in controls' },
  { token: 'accent', role: 'Titles, links, icons, focus ring' },
  { token: 'on-accent', role: 'Text on an accent fill' },
  { token: 'selected', role: 'The current page’s nav pill' },
  { token: 'on-selected', role: 'Text on the selected pill' },
  { token: 'nav', role: 'Scrolled navbar and open menu' },
  { token: 'nav-border', role: 'Line under the scrolled navbar' },
  { token: 'nav-shadow', role: 'Shadow under the scrolled navbar' },
  { token: 'inset', role: 'Quote blocks inside a panel' },
  { token: 'shadow', role: 'The one elevation' },
  { token: 'card', role: 'Project cards at rest' },
  { token: 'card-hover', role: 'Project cards on hover and focus' },
  { token: 'card-border', role: 'Project card outlines at rest' },
  { token: 'panel', role: 'Filled panels holding prose' },
  { token: 'panel-body', role: 'Body of an outlined panel holding text: Experience, Skills, BigLinks, swatches' },
  { token: 'intro-border', role: 'Projects page intro outline' },
  { token: 'field', role: 'Search and filter fields at rest' },
  { token: 'field-hover', role: 'Search and filter fields on hover, focus and open' },
  { token: 'field-border', role: 'Search and filter field outlines' },
  { token: 'field-shadow', role: 'Lifts the fields off the page' },
  { token: 'menu-border', role: 'Open dropdown menu outline' },
  { token: 'sky-top', role: 'Top of the sunset behind the parallax' },
  { token: 'skyline', role: 'Skyline rooftops; the skyline fades from it into the page' },
  { token: 'sky-bottom', role: 'Bottom of the sunset' },
  { token: 'pill', role: 'Nav pills, icon buttons, back button' },
  { token: 'pill-hover', role: 'Pills on hover and focus' },
  { token: 'pill-text', role: 'Text and icons on a pill' },
];

// The fixed palette the themes are built from. Components use theme tokens,
// not these; `also` notes the few places that use a colour directly.
export const COLOR_GROUPS = [
  {
    title: 'Purples',
    note: 'The raw colours behind the theme tokens, darkest first. Components use the tokens, not these.',
    colors: [
      { token: 'midnight' },
      { token: 'abyss' },
      { token: 'city-purple' },
      { token: 'deep-purple' },
      { token: 'purple', also: 'The M on the logo sun' },
      { token: 'heather' },
      { token: 'control-border' },
      { token: 'wisteria' },
      { token: 'thistle' },
      { token: 'haze', also: 'The moon’s shaded edge' },
      { token: 'lilac' },
      { token: 'lavender-hover' },
      { token: 'lavender' },
      { token: 'pearl', also: 'The moon’s highlight' },
    ],
  },
  {
    title: 'Pinks and magentas',
    colors: [
      { token: 'deep-magenta', also: 'The P on the logo sun (4.5:1)' },
      { token: 'pill-magenta' },
      { token: 'magenta', also: 'The logo surname' },
      { token: 'blush' },
    ],
  },
  {
    title: 'Yellows',
    colors: [
      { token: 'amber', also: 'The middle of the logo sun' },
      { token: 'marigold' },
      { token: 'yellow', also: 'Stars and the logo sun' },
      { token: 'butter' },
    ],
  },
  {
    title: 'Neutrals',
    colors: [
      { token: 'black' },
      { token: 'filter-placeholder' },
      { token: 'muted-text' },
      { token: 'white' },
    ],
  },
  {
    title: 'Translucent',
    colors: [
      { token: 'black-80' },
      { token: 'abyss-50' },
      { token: 'midnight-45' },
      { token: 'deep-purple-50' },
      { token: 'deep-purple-18' },
      { token: 'deep-purple-10' },
      { token: 'purple-08' },
      { token: 'amber-55', also: 'The logo sun’s glow' },
      { token: 'white-80' },
      { token: 'white-50' },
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
  { name: '@include filter-icon', description: 'Accent-coloured trailing icon inside a control (search, chevron).' },
  { name: '@include no-bullet', description: 'Strips list markers and indentation.' },
  { name: '@include shadow', description: 'The one elevation: menus and hovered cards.' },
  { name: '@include sun-gradient', description: 'The logo sun. Site chrome only.' },
];
