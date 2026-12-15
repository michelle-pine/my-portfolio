import { useState } from 'react';
import './Projects.scss';

import { Title, ProjectCard, MultiSelect, SearchInput } from '../../design-system';
import projects from '../../data/projects';
import michelle from '../../media/michelle1.jpeg';

const yearOptions = [...new Set(projects.map((p) => p.year))]
  .sort((a, b) => b - a)
  .map((year) => ({ label: String(year), value: year }));

const typeOptions = ['professional', 'coding', 'design', 'video', 'writing'].map(
  (type) => ({ label: type, value: type })
);

function matchesSearch(project, search) {
  const haystack = [project.title, project.description, ...(project.tags || [])]
    .join(' ')
    .toLowerCase();
  return haystack.includes(search.trim().toLowerCase());
}

export default function Projects() {
  const [yearSelected, setYearSelected] = useState([]);
  const [typeSelected, setTypeSelected] = useState([]);
  const [search, setSearch] = useState('');

  const filteredProjects = projects.filter(
    (project) =>
      (yearSelected.length === 0 || yearSelected.includes(project.year)) &&
      (typeSelected.length === 0 || project.type.some((t) => typeSelected.includes(t))) &&
      (!search.trim() || matchesSearch(project, search))
  );

  return (
    <div className="projects-page page">
      <Title title="Projects" />
      <div className="info-section">
        {/* Decorative: the text beside it already introduces Michelle. */}
        <div
          style={{ backgroundImage: `url("${michelle}")` }}
          className="info-photo"
          aria-hidden="true"
        />
        <p className="info-description">
          Michelle Pine is a Frontend Technical Lead, Senior Software Engineer, and
          designer specializing in design systems, accessible user interfaces, and
          scalable React and TypeScript applications.
        </p>
      </div>
      <div className="projects-filter" role="group" aria-label="Filter projects">
        <div className="search-filter">
          <SearchInput label="Search projects" value={search} onChange={setSearch} />
        </div>
        <div className="year-filter">
          <MultiSelect
            label="Filter by year"
            placeholder="Year..."
            allSelectedLabel="All Years"
            options={yearOptions}
            selected={yearSelected}
            onChange={setYearSelected}
          />
        </div>
        <div className="type-filter">
          <MultiSelect
            label="Filter by project type"
            placeholder="Project Type..."
            allSelectedLabel="All Project Types"
            options={typeOptions}
            selected={typeSelected}
            onChange={setTypeSelected}
          />
        </div>
      </div>
      <p className="sr-only" role="status">
        {filteredProjects.length === projects.length
          ? `Showing all ${projects.length} projects`
          : `Showing ${filteredProjects.length} of ${projects.length} projects`}
      </p>
      {filteredProjects.length > 0 ? (
        <ul className="projects-container" aria-label="Projects">
          {filteredProjects.map((project) => (
            <li
              key={project.url}
              className={`projects-item${filteredProjects.length === 1 ? ' single' : ''}`}
            >
              <ProjectCard project={project} single={filteredProjects.length === 1} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="projects-empty">No projects match those filters.</p>
      )}
    </div>
  );
}
