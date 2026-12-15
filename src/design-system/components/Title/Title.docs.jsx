import Title from './Title';

export default {
  name: 'Title',
  summary: 'A page heading (h1) or section heading (h2), in uppercase yellow Datatype. The page heading also sets the browser tab title.',
  rules: [
    'Every page starts with exactly one Title, an h1 that names the page. The tab reads "<title> - Michelle Pine".',
    'Further Titles on the same page mark sections: pass `as="h2"`. They leave the tab title alone.',
    'Never skip a level: whatever sits under a section Title starts at h3.',
    'Write it in title case. It is set in uppercase, so do not type capitals for emphasis.',
  ],
  props: [
    { name: 'title', type: 'string', required: true, description: 'Visible heading text.' },
    { name: 'as', type: "'h1' | 'h2' | 'h3' | 'h4'", default: "'h1'", description: 'Heading level. Only h1 sets the tab title.' },
    { name: 'overrideTitle', type: 'string', description: 'Used for the tab title instead of `title` (h1 only).' },
  ],
  examples: [
    {
      title: 'Section title',
      // h4 here only because the demo sits under this page's h3 for Title.
      Demo: () => <Title title="Experience" as="h4" />,
      code: '<Title title="About" />\n…\n<Title title="Experience" as="h2" />',
    },
  ],
};
