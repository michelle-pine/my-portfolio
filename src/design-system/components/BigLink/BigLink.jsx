import PropTypes from 'prop-types';
import './BigLink.scss';

export default function BigLink({ icon, text, to, locked = false, onClick }) {
  // Spans, not divs: a <button> may only hold phrasing content.
  const content = (
    <>
      <span className="big-link-icon" aria-hidden="true">
        <i className={`fa ${icon}`}></i>
      </span>
      <span className="big-link-text">
        {text}
        {!locked && to && <span className="sr-only"> (opens in a new tab)</span>}
      </span>
      {!locked && (
        <span className="big-link-arrow" aria-hidden="true">
          <i className="fa fa-chevron-right"></i>
        </span>
      )}
    </>
  );

  if (locked) {
    return <div className="big-link locked">{content}</div>;
  }
  if (!to) {
    // An action, not a destination (e.g. opening a popup window): a real
    // button, so Enter, Space and focus work without extra code.
    return (
      <button type="button" className="big-link unlocked" onClick={onClick}>
        {content}
      </button>
    );
  }
  return (
    <a
      className="big-link unlocked"
      href={to}
      onClick={onClick}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  );
}

BigLink.propTypes = {
  icon: PropTypes.string,
  text: PropTypes.string,
  to: PropTypes.string,
  locked: PropTypes.bool,
  onClick: PropTypes.func,
};
