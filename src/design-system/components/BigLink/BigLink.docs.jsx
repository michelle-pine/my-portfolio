import { useState } from 'react';
import BigLink from './BigLink';

function ActionDemo() {
  const [count, setCount] = useState(0);
  return (
    <BigLink
      icon="fa-play"
      text={count ? `Played ${count} time${count === 1 ? '' : 's'}` : 'Play the Demo'}
      onClick={() => setCount((c) => c + 1)}
    />
  );
}

export default {
  name: 'BigLink',
  summary:
    'The call to action at the end of a project page. An icon cell, an uppercase label and an arrow, full width.',
  rules: [
    'Write the label as a short title-case command ("View Github Code"). It renders in uppercase.',
    'With `to`, it always opens in a new tab and tells screen readers so. Internal navigation uses an ordinary link, not a BigLink.',
    'Without `to`, pass `onClick`: it becomes a button that works from the keyboard.',
    'Stack BigLinks directly. Below 900px they lose their side borders and join into one list.',
  ],
  props: [
    { name: 'icon', type: 'string', description: 'Font Awesome 4 class, e.g. "fa-github".' },
    { name: 'text', type: 'string', description: 'Label.' },
    { name: 'to', type: 'string', description: 'External URL. Opens in a new tab.' },
    { name: 'onClick', type: 'func', description: 'Click handler; the only action when `to` is absent.' },
    { name: 'locked', type: 'bool', default: 'false', description: 'Not interactive: no arrow, no hover, no link.' },
  ],
  examples: [
    {
      title: 'External link',
      Demo: () => (
        <BigLink to="https://github.com/michelle-pine" icon="fa-github" text="View Github Code" />
      ),
      code: '<BigLink to="https://github.com/…" icon="fa-github" text="View Github Code" />',
    },
    {
      title: 'Action',
      Demo: ActionDemo,
      code: '<BigLink icon="fa-play" text="Play the Demo" onClick={play} />',
    },
    {
      title: 'Locked',
      Demo: () => <BigLink locked icon="fa-lock" text="This Project is Locked" />,
      code: '<BigLink locked icon="fa-lock" text="This Project is Locked" />',
    },
  ],
};
