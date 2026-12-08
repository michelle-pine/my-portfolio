import Experience from './Experience';

export default {
  name: 'Experience',
  summary: 'One role: organisation (h3), position (h4) with dates, and an optional description.',
  rules: [
    'Place it in a section under a Title, so its h3 sits beneath an h2.',
    'Write dates as text, as they should be read: "Oct 2025 – Present", with an en dash.',
    'Leave out the description for short lists such as leadership roles.',
  ],
  props: [
    { name: 'organization', type: 'string', required: true, description: 'Header band.' },
    { name: 'position', type: 'string', required: true, description: 'Role title.' },
    { name: 'year', type: 'string', required: true, description: 'Date range, shown muted in parentheses.' },
    { name: 'description', type: 'string', description: 'One paragraph.' },
  ],
  examples: [
    {
      title: 'With description',
      Demo: () => (
        <Experience
          organization="Acme Corp"
          position="Frontend Engineer"
          year="Jan 2020 – Present"
          description="Built and maintained a shared component library used by every product team."
        />
      ),
      code: '<Experience\n  organization="Acme Corp"\n  position="Frontend Engineer"\n  year="Jan 2020 – Present"\n  description="…"\n/>',
    },
    {
      title: 'Without description',
      Demo: () => <Experience organization="Women in Technology" position="President" year="2019–2020" />,
      code: '<Experience organization="…" position="President" year="2019–2020" />',
    },
  ],
};
