import { useState } from 'react';
import MultiSelect from './MultiSelect';

const options = ['coding', 'design', 'writing'].map((t) => ({ label: t, value: t }));

function Demo() {
  const [selected, setSelected] = useState([]);
  return (
    <div className="ds-control-width">
      <MultiSelect
        label="Filter by type"
        placeholder="Type..."
        allSelectedLabel="All Types"
        options={options}
        selected={selected}
        onChange={setSelected}
      />
    </div>
  );
}

export default {
  name: 'MultiSelect',
  summary:
    'A pill-shaped button that opens a menu of real checkboxes. It filters; it is not a form field you submit.',
  rules: [
    'A "select all" option always comes first. Choosing every option shows `allSelectedLabel`; choosing none shows `placeholder`.',
    'Screen readers hear `label` and the current value ("Filter by type: any"), never the placeholder.',
    'Options are lowercase, like every control label.',
    'Keyboard: arrow keys open it and move between options, Home and End jump, Enter or Space toggles, Escape closes and returns focus. Tabbing out closes it.',
    'It fills its container. Set the width on a wrapper (the projects page uses 200px).',
  ],
  props: [
    { name: 'label', type: 'string', required: true, description: 'Accessible name of the button and the group.' },
    { name: 'placeholder', type: 'string', required: true, description: 'Shown when nothing is selected.' },
    { name: 'allSelectedLabel', type: 'string', required: true, description: 'Shown when everything is selected.' },
    { name: 'options', type: '{ label, value }[]', required: true, description: 'Choices, in order.' },
    { name: 'selected', type: 'array', required: true, description: 'Selected values (controlled).' },
    { name: 'onChange', type: 'func', required: true, description: 'Called with the new array of values.' },
  ],
  examples: [
    {
      title: 'Filter',
      Demo,
      code: '<MultiSelect\n  label="Filter by type"\n  placeholder="Type..."\n  allSelectedLabel="All Types"\n  options={options}\n  selected={selected}\n  onChange={setSelected}\n/>',
    },
  ],
};
