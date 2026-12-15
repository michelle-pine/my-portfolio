import React from 'react';
import PropTypes from 'prop-types';
import './WritingSamples.scss';
import { Title, BackButton } from '../../design-system';
import AdvWriting1 from '../../media/documents/adv-writing-1.pdf';
import AdvWriting3 from '../../media/documents/adv-writing-3.pdf';

const SAMPLES = [
  {
    href: AdvWriting1,
    icon: 'fa-file-pdf-o',
    title: 'Genre, Rhetoric, and Discourse Analysis',
    description: 'An analysis of “The Racist History Behind Facial Recognition” by New York Times graphics editor Sahil Chinoy',
  },
  {
    href: 'https://michelle-pine.github.io/accessible-front-end-dev/',
    icon: 'fa-link',
    title: 'Accessible Front-End Development',
    description: 'A reference document describing common mistakes and solutions when creating accessible websites.',
  },
  {
    href: AdvWriting3,
    icon: 'fa-file-pdf-o',
    title: 'Robot Recruiters: The Rise of AI in Recruiting',
    description: 'A literature review examining the circumstances the led to use of AI in recruiting practices, as well as the potentially consequences of such use.',
  },
];

class WritingSamples extends React.Component {
  constructor(props) {
    super(props)
  }

  render() {
    return (
    <div className='page writing-samples'>
      <BackButton />
      <Title title="Writing Samples (2019)" />
      <div className="page-description">
        <p>For Northeastern's Interdisciplinary Advanced Writing class, students are required to complete several writing projects. You may find these writing projects below.</p>
      </div>
      <ul className="writing-sample-links">
        {SAMPLES.map(({ href, icon, title, description }) => (
          <li key={title}>
            <a className="writing-sample-link" target="_blank" rel="noopener noreferrer" href={href}>
              <div className="icon-container" aria-hidden="true">
                <i className={`fa ${icon}`}></i>
              </div>
              <div className="writing-info">
                <h2 className="writing-title">
                  {title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </h2>
                <p className="writing-description">{description}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
    );
  }
};

WritingSamples.defaultProps = {

};

WritingSamples.propTypes = {

};

export default WritingSamples;
