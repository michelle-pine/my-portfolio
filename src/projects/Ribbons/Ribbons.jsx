import React from 'react';
import PropTypes from 'prop-types';
import './Ribbons.scss';
import { Title, BackButton, BigLink, Lightbox } from '../../design-system';
import Preview from '../../media/project-media/ribbons-view.png';

class Ribbons extends React.Component {
  constructor(props) {
    super(props)
  }

  render() {
    return (
    <div className='page'>
      <BackButton />
      <Title title="Ribbons (2017)" />
      <div className="page-description">
        <p>A striking Tumblr theme that practically glows. Use colors and dynamic hover effects to beautify your blog. Developed in HTML and CSS.</p>
      </div>
      <Lightbox src={Preview} alt="Screenshot of the Ribbons Tumblr theme" />
      <BigLink to="https://pineribbonstheme.tumblr.com/" text="View Tumblr Preview" icon="fa-tumblr"/>
      <BigLink to="https://github.com/michelle-pine/RibbonsThemeForTumblr" text="View Github Code" icon="fa-github"/>
    </div>
    );
  }
};

Ribbons.defaultProps = {

};

Ribbons.propTypes = {

};

export default Ribbons;
