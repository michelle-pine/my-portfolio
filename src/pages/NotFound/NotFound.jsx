import { Link } from 'react-router-dom';
import './NotFound.scss';
import { Title, Panel } from '../../design-system';

export default function NotFound() {
  return (
    <div className="page">
      <Title title="Not Found" />
      <Panel>
        <p>
          This page is not found. <Link to="/">Return to the homepage.</Link>
        </p>
      </Panel>
    </div>
  );
}
