import { Link } from 'react-router-dom';
import './LockedProject.scss';
import { BigLink, Panel } from '../../design-system';

export default function LockedProject() {
  return (
    <div>
      <BigLink locked text="This Project is Locked" icon="fa-lock" />
      <Panel attached>
        <p>
          To prevent plagiarism, this project can only be viewed upon{' '}
          <Link to="/contact">request.</Link>
        </p>
      </Panel>
    </div>
  );
}
