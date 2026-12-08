import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import './Tooltip.scss';

/**
 * A visible label for an icon-only control, shown on hover and on keyboard
 * focus. The control must already have its own accessible name (e.g. .sr-only
 * text); the tooltip repeats it for sighted users, so it is aria-hidden.
 * Escape hides it until the pointer leaves or focus moves (WCAG 1.4.13).
 */
export default function Tooltip({ label, children }) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDismissed(true);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const reset = () => setDismissed(false);

  return (
    <span
      className={`tooltip${dismissed ? ' tooltip--dismissed' : ''}`}
      onMouseLeave={reset}
      onBlur={reset}
    >
      {children}
      <span className="tooltip-bubble" aria-hidden="true">
        <span className="tooltip-label">{label}</span>
      </span>
    </span>
  );
}

Tooltip.propTypes = {
  label: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};
