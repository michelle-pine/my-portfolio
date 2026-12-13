import React from 'react';
import PropTypes from 'prop-types';
import './ForbiddenIsland.scss';
import { Title, BackButton, BigLink, Lightbox } from '../../design-system';
import Preview from '../../media/project-media/forbidden-island.png';
import LockedProject from '../../components/LockedProject';

class ForbiddenIsland extends React.Component {
  constructor(props) {
    super(props)
  }

  render() {
    return (
    <div className='page'>
      <BackButton />
      <Title title="The Forbidden Island (2017)" />
      <div className="page-description">
        <p>A maze generator/solver game that utilizes Kruskal's Algorithm, breadth-first search, and depth-first search. Developed in Java.</p>
      </div>
      <Lightbox src={Preview} alt="Screenshot of the Forbidden Island game" className="no-border" />
      <LockedProject/>
    </div>
    );
  }
};

ForbiddenIsland.defaultProps = {

};

ForbiddenIsland.propTypes = {

};

export default ForbiddenIsland;
