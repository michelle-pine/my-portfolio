import React from 'react';
import PropTypes from 'prop-types';
import './Phases.scss';
import { Title, BackButton, BigLink, Lightbox } from '../../design-system';
import Preview from '../../media/project-media/phases-view.png';

class Phases extends React.Component {
  constructor(props) {
    super(props)
  }

  render() {
    return (
    <div className='page'>
      <BackButton />
      <Title title="Phases (2016)" />
      <div className="page-description">
        <p>A colorful, interactive theme for Tumblr bloggers of all kinds! Developed in HTML and CSS.</p>
      </div>
      <Lightbox src={Preview} alt="Screenshot of the Phases Tumblr theme" />
      <BigLink to="https://pinephasestheme.tumblr.com/" text="View Tumblr Preview" icon="fa-tumblr"/>
      <BigLink to="https://github.com/michelle-pine/PhasesThemeForTumblr" text="View Github Code" icon="fa-github"/>
    </div>
    );
  }
};

Phases.defaultProps = {

};

Phases.propTypes = {

};

export default Phases;
