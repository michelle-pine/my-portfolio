import { useEffect } from 'react';
import PropTypes from 'prop-types';
import './Title.scss';

// The page heading (h1) by default. Section titles pass `as="h2"`; only the
// h1 names the page, so only it sets the browser tab title.
export default function Title({ title, overrideTitle, as: Heading = 'h1' }) {
  const isPageTitle = Heading === 'h1';
  useEffect(() => {
    if (isPageTitle) document.title = `${overrideTitle || title} - Michelle Pine`;
  }, [title, overrideTitle, isPageTitle]);

  return <Heading className="title">{title}</Heading>;
}

Title.propTypes = {
  title: PropTypes.string.isRequired,
  overrideTitle: PropTypes.string,
  as: PropTypes.oneOf(['h1', 'h2', 'h3', 'h4']),
};
