import Title from './Title';

export default {
  name: 'Title',
  summary: 'A page or section heading (h2), in uppercase yellow Datatype. It also sets the browser tab title.',
  rules: [
    'Every page starts with exactly one Title, and it names the page. The tab reads "<title> - Michelle Pine".',
    'Further Titles on the same page mark sections. Give them `overrideTitle` with the page name, so the tab title does not change as they render.',
    'Write it in title case. It is set in uppercase, so do not type capitals for emphasis.',
  ],
  props: [
    { name: 'title', type: 'string', required: true, description: 'Visible heading text.' },
    { name: 'overrideTitle', type: 'string', description: 'Used for the tab title instead of `title`.' },
  ],
  examples: [
    {
      title: 'Section title',
      Demo: () => <Title title="Experience" overrideTitle="Design System" />,
      code: '<Title title="About" />\n…\n<Title title="Experience" overrideTitle="About" />',
    },
  ],
};
