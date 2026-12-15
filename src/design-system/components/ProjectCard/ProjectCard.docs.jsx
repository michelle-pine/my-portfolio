import ProjectCard from './ProjectCard';
import projects from '../../../data/projects';

const sample = projects.find((p) => !p.redirect && !p.caseStudy) ?? projects[0];
const caseStudy = projects.find((p) => p.caseStudy);

export default {
  name: 'ProjectCard',
  summary:
    'A project in the grid: image left, title, type icons, year and description right. On small screens the image becomes a circle.',
  rules: [
    'Cards come two to a row and one to a row below 800px. Pass `single` when only one is showing, so it spans the row.',
    'It is an `<article>`. In a grid, put each card in an `<li>` of a `<ul>`.',
    'Only the title is a link, to `/projects/<url>`; it stretches over the card so all of it is clickable. With `redirect: true`, `url` is external and opens in a new tab.',
    'Set `headingLevel` one below the heading the card sits under.',
    'Type icons are fixed: professional, design, video, writing, coding, dog. Unknown types show the coding icon.',
    'Generated covers (`caseStudy`) fill the frame. Screenshots are scaled to fit.',
  ],
  props: [
    { name: 'project', type: 'object', required: true, description: '{ title, description, image, url, year, type[], redirect?, caseStudy?, fillImage? }, as in data/projects.js. Case studies and `fillImage` projects crop their image to cover the slot.' },
    { name: 'single', type: 'bool', default: 'false', description: 'Spans the full row.' },
    { name: 'headingLevel', type: '2–6', default: '2', description: 'Level of the title heading.' },
  ],
  examples: [
    {
      title: 'Screenshot',
      Demo: () => <ProjectCard project={sample} single headingLevel={4} />,
      code: '<ul>\n  <li><ProjectCard project={project} /></li>\n</ul>',
    },
    caseStudy && {
      title: 'Case study (generated cover)',
      Demo: () => <ProjectCard project={caseStudy} single headingLevel={4} />,
      code: '<ProjectCard project={{ …, caseStudy: {…} }} />',
    },
  ].filter(Boolean),
};
