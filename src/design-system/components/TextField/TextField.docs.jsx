import TextField from './TextField';

export default {
  name: 'TextField',
  summary: 'A labelled text input, or a textarea with `multiline`. Used by the contact form.',
  rules: [
    'The label is always visible; a placeholder is never a substitute for it.',
    'Give every field a `name`: forms read their values with `FormData`, so the fields need no state.',
    'Use the browser’s own validation (`required`, `type="email"`) before anything custom. The asterisk on a required field is decorative; `required` is what screen readers announce.',
    'One line is a pill; `multiline` is a panel, because a block of text reads badly inside round ends.',
    'It fills its container. Set the width on a wrapper.',
  ],
  props: [
    { name: 'label', type: 'string', required: true, description: 'Visible label.' },
    { name: 'name', type: 'string', required: true, description: 'Field name, the key in FormData.' },
    { name: 'multiline', type: 'bool', default: 'false', description: 'Render a textarea instead of an input.' },
    { name: 'type', type: 'string', default: '"text"', description: 'Input type, e.g. "email". Ignored when multiline.' },
    { name: 'rows', type: 'number', default: '5', description: 'Visible lines when multiline.' },
    { name: 'id', type: 'string', description: 'Field id. Generated if absent.' },
    { name: 'required', type: 'bool', description: 'Passed to the field, along with any other attribute.' },
  ],
  examples: [
    {
      title: 'Single line',
      Demo: () => <TextField label="Email" name="email" type="email" autoComplete="email" required />,
      code: '<TextField label="Email" name="email" type="email" autoComplete="email" required />',
    },
    {
      title: 'Multiline',
      Demo: () => <TextField label="Message" name="message" multiline rows={4} />,
      code: '<TextField label="Message" name="message" multiline rows={4} />',
    },
  ],
};
