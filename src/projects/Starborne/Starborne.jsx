import React from 'react';
import PropTypes from 'prop-types';
import './Starborne.scss';
import { Title, BackButton, BigLink, Lightbox } from '../../design-system';
import Preview from '../../media/project-media/starborne-view.png';

class Starborne extends React.Component {
  constructor(props) {
    super(props)
  }

  render() {
    return (
    <div className='page'>
      <BackButton />
      <Title title="Starborne (2016)" />
      <div className="page-description">
        <p>Clean up your blog with this minimalistic but still colorful Tumblr theme. Developed in HTML and CSS.</p>
      </div>
      <Lightbox src={Preview} alt="Screenshot of the Starborne Tumblr theme" />
      <BigLink to="https://pinestarbornetheme.tumblr.com/"  text="View Tumblr Preview" icon="fa-tumblr"/>
      <BigLink to="https://github.com/michelle-pine/StarborneThemeForTumblr" text="View Github Code" icon="fa-github"/>
    </div>
    );
  }
};

Starborne.defaultProps = {

};

Starborne.propTypes = {

};

export default Starborne;
