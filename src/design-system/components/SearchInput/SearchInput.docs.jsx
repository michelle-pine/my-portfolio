import { useState } from 'react';
import SearchInput from './SearchInput';

function Demo() {
  const [value, setValue] = useState('');
  return (
    <div className="ds-control-width">
      <SearchInput label="Search examples" value={value} onChange={setValue} />
    </div>
  );
}

export default {
  name: 'SearchInput',
  summary: 'A pill-shaped search field that filters as you type. It matches MultiSelect, so the two sit side by side.',
  rules: [
    '`label` is required even though it is hidden. It is the field’s only accessible name; the placeholder is not one.',
    'It filters live and has no submit button. Announce the result count in a `role="status"` region next to it.',
    'It fills its container. Set the width on a wrapper.',
  ],
  props: [
    { name: 'label', type: 'string', required: true, description: 'Visually hidden label.' },
    { name: 'value', type: 'string', required: true, description: 'Controlled value.' },
    { name: 'onChange', type: 'func', required: true, description: 'Called with the new string.' },
    { name: 'placeholder', type: 'string', default: '"Search..."', description: 'Hint shown while empty.' },
    { name: 'id', type: 'string', description: 'Input id. Generated if absent.' },
  ],
  examples: [
    {
      title: 'Search',
      Demo,
      code: '<SearchInput label="Search projects" value={search} onChange={setSearch} />',
    },
  ],
};
