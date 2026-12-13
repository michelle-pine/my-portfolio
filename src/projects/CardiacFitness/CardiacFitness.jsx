import React from 'react';
import PropTypes from 'prop-types';
import './CardiacFitness.scss';
import { Title, BackButton, BigLink, Lightbox } from '../../design-system';
import CF1 from '../../media/project-media/cf-screenshot1.png';
import CF2 from '../../media/project-media/cf-screenshot2.png';


class CardiacFitness extends React.Component {
  constructor(props) {
    super(props)
  }

  render() {
    return (
    <div className='page'>
      <BackButton />
      <Title title="Cardiac Fitness (2018)" />
      <div className="page-description">
        <p>In 2018, while I was on co-op at Boston Children's Hospital, I helped develop the front-end of a fitness application intended to help children with heart problems improve their fitness! This project was mocked-up in Balsamiq, prototyped with Invision and HTML, and developed in Angular.</p>
      </div>
      <div className="side-by-side-image">
        <Lightbox src={CF1} alt="Cardiac Fitness app screenshot 1" />
        <Lightbox src={CF2} alt="Cardiac Fitness app screenshot 2" />
      </div>
      <BigLink target="_blank" to="https://michelle-pine.github.io/cf/" text="View Demo" icon="fa-laptop"/>
    </div>
    );
  }
};

CardiacFitness.defaultProps = {

};

CardiacFitness.propTypes = {

};

export default CardiacFitness;
