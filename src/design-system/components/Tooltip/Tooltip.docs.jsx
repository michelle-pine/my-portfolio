import Tooltip from './Tooltip';

function IconButton({ icon, label }) {
  return (
    <Tooltip label={label}>
      <a className="ds-icon-button" href="#/design-system" onClick={(e) => e.preventDefault()}>
        <i className={`fa ${icon}`} aria-hidden="true"></i>
        <span className="sr-only">{label}</span>
      </a>
    </Tooltip>
  );
}

export default {
  name: 'Tooltip',
  summary: 'A short lowercase label under an icon-only control. It appears on hover and on keyboard focus.',
  rules: [
    'Only for icon-only controls, and only to name them. Anything a reader needs belongs on the page, not in a tooltip.',
    'The control still needs its own accessible name (`.sr-only` text). The tooltip repeats it visually and is hidden from screen readers, so nothing is read twice.',
    'It shows on keyboard focus (`:focus-visible`) as well as hover, the pointer can move onto it, and Escape hides it.',
    'It appears below the control. Keep labels to a word or two.',
  ],
  props: [
    { name: 'label', type: 'string', required: true, description: 'Text shown in the bubble.' },
    { name: 'children', type: 'node', required: true, description: 'One focusable, icon-only control.' },
  ],
  examples: [
    {
      title: 'Icon links',
      note: 'Hover, or tab to one.',
      Demo: () => (
        <div className="ds-icon-row">
          <IconButton icon="fa-github" label="GitHub" />
          <IconButton icon="fa-file-text-o" label="Resume (PDF)" />
          <IconButton icon="fa-linkedin" label="LinkedIn" />
        </div>
      ),
      code: '<Tooltip label="GitHub">\n  <a href="…">\n    <i className="fa fa-github" aria-hidden="true" />\n    <span className="sr-only">GitHub</span>\n  </a>\n</Tooltip>',
    },
  ],
};
