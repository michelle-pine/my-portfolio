import { Link } from 'react-router-dom';
import { Title, Panel } from '..';
import tokens from './tokens.module.scss';
import { useTheme } from '../../theme';
import { PRINCIPLES, THEME_COLORS, COLOR_GROUPS, SHAPES, SCSS_API } from './content';
import './DesignSystem.scss';

// Every component documents itself in a sibling *.docs.jsx file, so a new
// component appears here without touching this page.
const COMPONENTS = Object.values(
  import.meta.glob('../components/*/*.docs.jsx', { eager: true })
)
  .map((module) => module.default)
  .sort((a, b) => a.name.localeCompare(b.name));

const slug = (text) => `ds-${text.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
const token = (name) => tokens?.[name] ?? '';

// A theme token's value written with palette names: `$blush`, or for a
// shadow `0 1px 4px $deep-purple-10`.
const PALETTE = [...new Set(COLOR_GROUPS.flatMap((group) => group.colors.map((c) => c.token)))];
function paletteName(value) {
  if (!value) return value;
  // Longest values first, so rgba(…, 0.1) isn't matched inside rgba(…, 0.18).
  const byLength = [...PALETTE].sort((a, b) => token(b).length - token(a).length);
  let named = value;
  for (const name of byLength) {
    const raw = token(name);
    if (raw) named = named.split(raw).join(`$${name}`);
  }
  return named;
}


// HashRouter owns the URL hash, so in-page links move focus themselves.
function JumpLink({ to, children }) {
  const jump = (event) => {
    event.preventDefault();
    const target = document.getElementById(to);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start' });
  };
  return (
    <a href={`#${to}`} onClick={jump}>
      {children}
    </a>
  );
}

function SectionHeading({ id, children }) {
  return (
    <h3 id={id} tabIndex={-1} className="ds-heading">
      {children}
    </h3>
  );
}

function Code({ children }) {
  return (
    <pre className="ds-code">
      <code>{children}</code>
    </pre>
  );
}

function PropsTable({ props }) {
  if (!props.length) return <p className="ds-muted">No props.</p>;
  return (
    <div className="ds-table-wrapper">
      <table className="ds-table">
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {props.map((prop) => (
            <tr key={prop.name}>
              <th scope="row">
                <code>{prop.name}</code>
                {prop.required && <span className="ds-required"> required</span>}
              </th>
              <td>
                <code>{prop.type}</code>
              </td>
              <td>{prop.default ? <code>{prop.default}</code> : '—'}</td>
              <td>{prop.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Inline `code` in rule text, written with backticks.
function RichText({ text }) {
  return text
    .split(/(`[^`]+`)/)
    .map((part, i) =>
      part.startsWith('`') ? <code key={i}>{part.slice(1, -1)}</code> : part
    );
}

function ComponentDoc({ doc }) {
  const id = slug(doc.name);
  return (
    <section className="ds-component ds-block" aria-labelledby={id}>
      <SectionHeading id={id}>{doc.name}</SectionHeading>
      <p className="ds-summary">{doc.summary}</p>
      <Code>{`import { ${doc.name} } from '../../design-system';`}</Code>

      {doc.examples.map(({ title, note, Demo, code }) => (
        <figure key={title} className="ds-example">
          <figcaption className="ds-example-caption">
            <span className="ds-example-title">{title}</span>
            {note && <span className="ds-muted"> {note}</span>}
          </figcaption>
          <div className="ds-stage">
            <Demo />
          </div>
          {code && <Code>{code}</Code>}
        </figure>
      ))}

      <h4 className="ds-subheading">Rules</h4>
      <ul className="ds-rules">
        {doc.rules.map((rule) => (
          <li key={rule}>
            <RichText text={rule} />
          </li>
        ))}
      </ul>

      <h4 className="ds-subheading">Props</h4>
      <PropsTable props={doc.props} />
    </section>
  );
}

function Tokens() {
  const { theme } = useTheme();
  return (
    <>
      <div className="ds-block ds-token-group">
        <h4 className="ds-subheading">Theme</h4>
        <p className="ds-muted">
          What components use. Swatches show the active theme; switch it from the navbar.
        </p>
        <ul className="ds-swatches">
          {THEME_COLORS.map(({ token: name, role }) => (
            <li key={name} className="ds-swatch">
              <span className="ds-swatch-chip" style={{ background: `var(--color-${name})` }} />
              <span className="ds-swatch-text">
                <code>$color-{name}</code>
                <span className="ds-swatch-value">
                  {paletteName(token(`theme-${theme}-${name}`))}
                </span>
                <span className="ds-swatch-role">{role}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {COLOR_GROUPS.map((group) => (
        <div key={group.title} className="ds-block ds-token-group">
          <h4 className="ds-subheading">{group.title}</h4>
          {group.note && <p className="ds-muted">{group.note}</p>}
          <ul className="ds-swatches">
            {group.colors.map(({ token: name, also }) => (
              <li key={name} className="ds-swatch">
                <span className="ds-swatch-chip" style={{ background: token(name) }} />
                <span className="ds-swatch-text">
                  <code>${name}</code>
                  <span className="ds-swatch-value">{token(name)}</span>
                  {also && <span className="ds-swatch-role">{also}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="ds-block ds-token-group">
        <h4 className="ds-subheading">Type</h4>
        <div className="ds-type-sample ds-type-sample--display">
          <span>Display · Datatype</span>
          <p>Titles in uppercase, controls in lowercase</p>
          <code>$display-font</code>
        </div>
        <div className="ds-type-sample ds-type-sample--body">
          <span>Body · Inter Tight {token('body-weight')}</span>
          <p>Long passages stay light, so a page of prose never looks heavy.</p>
          <code>@include body-text</code>
        </div>
        <div className="ds-type-sample ds-type-sample--interface">
          <span>Interface · Inter Tight</span>
          <p>Navigation, buttons, chips and card details.</p>
          <code>$font-stack</code>
        </div>
      </div>

      <div className="ds-block ds-token-group">
        <h4 className="ds-subheading">Shape</h4>
        <ul className="ds-shapes">
          {SHAPES.map(({ token: name, role }) => (
            <li key={name}>
              <span
                className="ds-shape"
                style={{ borderRadius: token(name), borderWidth: token('border-width') }}
              />
              <code>${name}</code>
              <span className="ds-swatch-value">{token(name)}</span>
              <span className="ds-swatch-role">{role}</span>
            </li>
          ))}
        </ul>
        <p className="ds-muted">
          Every border is <code>$border-width</code> ({token('border-width')}). Controls are{' '}
          <code>$filter-height</code> ({token('filter-height')}) tall. Full-bleed below{' '}
          <code>$bp-full-bleed</code> ({token('bp-full-bleed')}); one column below{' '}
          <code>$bp-single-column</code> ({token('bp-single-column')}).
        </p>
      </div>

      <div className="ds-block ds-token-group">
        <h4 className="ds-subheading">Mixins</h4>
        <Code>{"@use '../../design-system/tokens' as *;"}</Code>
        <dl className="ds-mixins">
          {SCSS_API.map(({ name, description }) => (
            <div key={name}>
              <dt>
                <code>{name}</code>
              </dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}

export default function DesignSystem() {
  return (
    <div className="page design-system-page">
      <Title title="Design System" />
      <Panel>
        <p>
          The components and tokens this site is built from, rendered live by the same code the
          pages use. The system has strong opinions: a component that breaks one of the rules
          below is a bug.{' '}
          <Link to="/projects/portfolio-design-system">How and why it was built</Link>.
        </p>
        <nav aria-label="Design system sections" className="ds-toc">
          <JumpLink to="ds-principles">Principles</JumpLink>
          <JumpLink to="ds-tokens">Tokens</JumpLink>
          {COMPONENTS.map((doc) => (
            <JumpLink key={doc.name} to={slug(doc.name)}>
              {doc.name}
            </JumpLink>
          ))}
        </nav>
      </Panel>

      <section aria-labelledby="ds-principles">
        <h2 id="ds-principles" tabIndex={-1} className="title">
          Principles
        </h2>
        <ol className="ds-principles">
          {PRINCIPLES.map(({ title, body }) => (
            <li key={title} className="ds-block">
              <strong>{title}</strong>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="ds-tokens">
        <h2 id="ds-tokens" tabIndex={-1} className="title">
          Tokens
        </h2>
        <Tokens />
      </section>

      <section aria-labelledby="ds-components">
        <h2 id="ds-components" tabIndex={-1} className="title">
          Components
        </h2>
        {COMPONENTS.map((doc) => (
          <ComponentDoc key={doc.name} doc={doc} />
        ))}
      </section>
    </div>
  );
}
