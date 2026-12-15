import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import './ProjectCard.scss';

const TYPE_ICONS = {
  professional: 'fa-briefcase',
  design: 'fa-crop',
  video: 'fa-play',
  writing: 'fa-pencil',
  coding: 'fa-code',
  dog: 'fa-paw',
};

/**
 * A project as an <article>. Only the title is a link, so a screen reader
 * hears a short link name instead of the whole card; the link's ::after
 * stretches over the card so all of it stays clickable.
 */
export default function ProjectCard({ project, single = false, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  const className = `project${single ? ' single' : ''}`;
  const title = project.redirect ? (
    <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
      {project.title}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link className="project-link" to={`/projects/${project.url}`}>
      {project.title}
    </Link>
  );

  return (
    <article className={className}>
      {/* Decorative: the title and description already say what the project is. */}
      <div
        className={`project-image${project.caseStudy || project.fillImage ? ' project-image--fill' : ''}`}
        style={{ backgroundImage: `url("${project.image}")` }}
        aria-hidden="true"
      ></div>
      <div className="project-info">
        <Heading className="project-title">{title}</Heading>
        <div className="project-topbar">
          <ul className="project-icons" aria-label="Project type">
            {project.type.map((type) => (
              <li className="project-icon" key={type} title={type}>
                <span className="sr-only">{type}</span>
                <i className={`fa ${TYPE_ICONS[type] || 'fa-code'}`} aria-hidden="true"></i>
              </li>
            ))}
          </ul>
          <p className="project-year">
            <span className="sr-only">Year: </span>
            {project.year}
          </p>
        </div>
        <p className="project-description">{project.description}</p>
      </div>
    </article>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.object.isRequired,
  single: PropTypes.bool,
  // The card's title level: one below the heading the card sits under.
  headingLevel: PropTypes.oneOf([2, 3, 4, 5, 6]),
};
