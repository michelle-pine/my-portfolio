import PropTypes from 'prop-types';

// Styles live in design-system/foundations.scss, because many pages still
// write `.page-description` by hand and need them without importing Panel.
export default function Panel({ children, attached = false, className = '' }) {
  const classes = ['page-description', attached && 'no-top-border', className]
    .filter(Boolean)
    .join(' ');
  return <div className={classes}>{children}</div>;
}

Panel.propTypes = {
  children: PropTypes.node.isRequired,
  attached: PropTypes.bool,
  className: PropTypes.string,
};
