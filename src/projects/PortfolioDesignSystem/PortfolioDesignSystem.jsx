import { Link } from 'react-router-dom';
import './PortfolioDesignSystem.scss';
import { Title, BackButton, BigLink, Panel } from '../../design-system';
// The skill ships in the repo for Claude Code and is inlined here from the same
// file, so the copy on the site is always the one in use.
import skill from '../../../.claude/skills/design-system/SKILL.md?raw';

// Link to GitHub rather than a built asset: GitHub Pages runs Jekyll, which turns
// a Markdown file with front matter into HTML, so a served SKILL.md 404s.
const REPO_URL = 'https://github.com/michelle-pine/my-portfolio';
const SKILL_URL = `${REPO_URL}/blob/master/.claude/skills/design-system/SKILL.md`;
const SOURCE_URL = `${REPO_URL}/tree/master/src/design-system`;

export default function PortfolioDesignSystem() {
  return (
    <div className="page portfolio-design-system">
      <BackButton />
      <Title title="Portfolio Design System (2026)" overrideTitle="Portfolio Design System" />
      <Panel>
        <p>
          This site is built from its own small design system, and the system is opinionated on
          purpose: two themes drawn from one palette, an accent only for things you can act on,
          two typefaces with fixed jobs, three shapes, and accessibility rules that every
          component follows.
        </p>
        <p>
          <Link to="/design-system">Browse the live component library</Link>. It renders every
          component with the same code the pages use, along with its rules, props and the tokens
          behind it.
        </p>
        <h3>What I did</h3>
        <ul>
          <li>
            Moved the reusable components out of the site into a library with its own public API,
            keeping their git history, and extracted two more from markup that had been copied
            from page to page.
          </li>
          <li>
            Turned repeated values into shape and breakpoint tokens without changing a single
            pixel, and proved it by comparing every CSS rule of the built site before and after.
          </li>
          <li>
            Built the docs into the app. The swatches read their values straight from the SCSS
            tokens, so they cannot drift. Each component documents itself in a file next to it,
            and a test fails if a component ships without docs.
          </li>
          <li>The docs load on demand, so they add nothing to the main bundle.</li>
          <li>
            Added a light theme without touching a component. Every colour is a token named for
            its job, each theme sets every token, and switching changes one attribute on the page.
            The site follows the system setting until you pick a theme, with no flash on load.
          </li>
          <li>
            Wrote the method down as a Claude skill that works in any app, not just this one. It
            inventories hard-coded values, extracts them into tokens without changing a pixel,
            and adds light and dark themes, with scripts for contrast checks and a CI check that
            keeps raw colours out. Here it reads this site's own rules first, so changes made
            with Claude Code follow them.
          </li>
        </ul>
      </Panel>
      <Panel className="skill-preview">
        <details>
          <summary>Read the Claude skill (SKILL.md)</summary>
          <pre>
            <code>{skill}</code>
          </pre>
        </details>
      </Panel>
      <BigLink to={SKILL_URL} icon="fa-file-text-o" text="Open the Claude Skill" />
      <BigLink to={SOURCE_URL} icon="fa-github" text="View the Source on Github" />
    </div>
  );
}
