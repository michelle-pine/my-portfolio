import { useId } from 'react';
import PropTypes from 'prop-types';
import './SearchInput.scss';

// A search landmark with a visually hidden label. It filters as you type, so
// submitting does nothing.
export default function SearchInput({ label, value, onChange, placeholder = 'Search...', id }) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <form className="search-input" role="search" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <input
        id={inputId}
        className="search-input-field"
        name="search"
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
      <i className="fa fa-search search-input-icon" aria-hidden="true"></i>
    </form>
  );
}

SearchInput.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  id: PropTypes.string,
};
