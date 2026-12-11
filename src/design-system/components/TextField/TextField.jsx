import { useId } from 'react';
import PropTypes from 'prop-types';
import './TextField.scss';

// A labelled text input, or a textarea with `multiline`. Uncontrolled by
// default, so a form can read it with FormData; pass value/onChange to control
// it. Any other prop (required, autoComplete, maxLength…) goes to the field.
export default function TextField({ label, name, multiline = false, type = 'text', rows = 5, id, ...rest }) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <div className="text-field">
      <label htmlFor={fieldId} className="text-field-label">
        {label}
        {rest.required && (
          <span className="text-field-required" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {multiline ? (
        <textarea id={fieldId} name={name} rows={rows} className="text-field-input text-field-input--multiline" {...rest} />
      ) : (
        <input id={fieldId} name={name} type={type} className="text-field-input" {...rest} />
      )}
    </div>
  );
}

TextField.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  multiline: PropTypes.bool,
  type: PropTypes.string,
  rows: PropTypes.number,
  id: PropTypes.string,
  required: PropTypes.bool,
};
