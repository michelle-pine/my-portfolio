import Panel from './Panel';
import BigLink from '../BigLink';

export default {
  name: 'Panel',
  summary:
    'The surface for prose: dark purple, outlined, at most 700px wide and centred. Links inside are yellow and underlined.',
  rules: [
    'Only inside a `.page`. The styles are scoped to it.',
    'Prose only. Put images, cards and BigLinks next to a panel, not inside it.',
    'Below 900px it goes edge to edge. Use `attached` when it sits directly under a BigLink, so the two share one border.',
    'Older pages write `<div className="page-description">` by hand. It looks the same; use Panel in new code.',
  ],
  props: [
    { name: 'children', type: 'node', required: true, description: 'Paragraphs, lists, links.' },
    { name: 'attached', type: 'bool', default: 'false', description: 'Drops the top border on small screens, to join the block above.' },
    { name: 'className', type: 'string', description: 'Extra class for page-level layout.' },
  ],
  examples: [
    {
      title: 'Prose',
      Demo: () => (
        <Panel>
          <p>
            A responsive theme built with Bootstrap 4 and Font Awesome. Read{' '}
            <a href="#/about">more about the process</a>.
          </p>
        </Panel>
      ),
      code: '<Panel>\n  <p>A responsive theme built with …</p>\n</Panel>',
    },
    {
      title: 'Attached under a BigLink',
      note: 'The shared border only shows below 900px. Narrow the window to see it.',
      Demo: () => (
        <>
          <BigLink locked icon="fa-lock" text="This Project is Locked" />
          <Panel attached>
            <p>This project can only be viewed on request.</p>
          </Panel>
        </>
      ),
      code: '<BigLink locked … />\n<Panel attached>…</Panel>',
    },
  ],
};
