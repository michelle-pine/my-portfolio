import Skills from './Skills';

export default {
  name: 'Skills',
  summary: 'A titled group of pill-shaped chips.',
  rules: [
    'Chips are plain labels. They are not links or filters, so nothing about them should suggest a click.',
    'Use one icon per group, and give each group its own.',
  ],
  props: [
    { name: 'header', type: 'string', required: true, description: 'Group name (h3).' },
    { name: 'icon', type: 'string', required: true, description: 'Font Awesome 4 class.' },
    { name: 'skills', type: 'string[]', required: true, description: 'Chip labels, in display order.' },
  ],
  examples: [
    {
      title: 'Group',
      Demo: () => (
        <Skills header="Frontend" icon="fa-code" skills={['React', 'TypeScript', 'SASS', 'Design Tokens']} />
      ),
      code: '<Skills header="Frontend" icon="fa-code" skills={["React", "TypeScript", …]} />',
    },
  ],
};
