import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import './CaseStudy.scss';
import { Title, BigLink, BackButton, Lightbox } from '../../design-system';

// Case study text can link with [text](https://…) or, to another page on this
// site, [text](/projects/…). External links open in a new tab and say so to
// screen readers, as BigLink does; site links stay in the tab.
function RichText({ text }) {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!link) return part;
    if (link[2].startsWith('/')) {
      return (
        <Link key={i} to={link[2]}>
          {link[1]}
        </Link>
      );
    }
    return (
      <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">
        {link[1]}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  });
}

// A slide deck (a self-contained HTML page in public/) embedded in a 16:9
// frame, with a link to open it full size: slides are hard to read on a phone.
function Deck({ src, title, caption }) {
  const url = `${import.meta.env.BASE_URL}${src}`;
  return (
    <figure className="case-study-deck">
      <div className="case-study-deck-frame">
        <iframe src={url} title={title} loading="lazy" allowFullScreen></iframe>
      </div>
      <figcaption>
        {caption && <>{caption} </>}
        <a href={url} target="_blank" rel="noopener noreferrer">
          Open the presentation full size
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}

export default function CaseStudy({ caseStudy }) {
  const {
    title,
    year,
    organization,
    role,
    timeline,
    stack,
    summary,
    highlights,
    image,
    hero,
    gallery = [],
    links = [],
    quote,
    sections = [],
    deck,
    note = DEFAULT_NOTE,
  } = caseStudy;

  return (
    <div className="page case-study">
      <BackButton />
      <Title title={`${title} (${year})`} overrideTitle={title} />
      {/* The deck tells the whole story, so it comes first. */}
      {deck && <Deck {...deck} />}
      {hero ? (
        <figure className="case-study-hero-figure">
          <Lightbox
            src={hero.src}
            alt={hero.alt}
            caption={hero.caption}
            className="case-study-hero"
          />
          {hero.caption && <figcaption>{hero.caption}</figcaption>}
        </figure>
      ) : (
        <div className="page-image-wrapper no-zoom" aria-hidden="true">
          <img src={image} alt="" />
        </div>
      )}
      <dl className="case-study-meta">
        <div>
          <dt>Organization</dt>
          <dd>{organization}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{role}</dd>
        </div>
        <div>
          <dt>Timeline</dt>
          <dd>{timeline}</dd>
        </div>
      </dl>
      <div className="page-description">
        {summary.map((paragraph) => (
          <p key={paragraph}>
            <RichText text={paragraph} />
          </p>
        ))}
        {quote && (
          <figure className="case-study-quote">
            <blockquote>
              <p>“{quote.text}”</p>
            </blockquote>
            <figcaption>
              — <a href={quote.href} target="_blank" rel="noopener noreferrer">{quote.source}</a>
            </figcaption>
          </figure>
        )}
        <h2>Highlights</h2>
        <ul>
          {highlights.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
        {sections.map(({ heading, intro, items, ordered = false }) => {
          const List = ordered ? 'ol' : 'ul';
          return (
            <section key={heading}>
              <h2>{heading}</h2>
              {intro && (
                <p>
                  <RichText text={intro} />
                </p>
              )}
              <List>
                {items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </List>
            </section>
          );
        })}
        <h2>Tools &amp; technologies</h2>
        <ul className="case-study-stack">
          {stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      {gallery.length > 0 && (
        <section className="case-study-gallery" aria-label={`${title} screenshots`}>
          {gallery.map(({ src, alt, caption }) => (
            <figure key={src}>
              <Lightbox src={src} alt={alt} caption={caption} loading="lazy" />
              {caption && <figcaption>{caption}</figcaption>}
            </figure>
          ))}
        </section>
      )}
      {links.map(({ to, text, icon }) => (
        <BigLink key={to} to={to} text={text} icon={icon} />
      ))}
      {note && (
        <div className="page-description case-study-note">
          <p>
            <i className={`fa ${note.icon}`} aria-hidden="true"></i> {note.text}{' '}
            <Link to="/contact">Get in touch</Link>.
          </p>
        </div>
      )}
    </div>
  );
}

const DEFAULT_NOTE = {
  icon: 'fa-lock',
  text: "This is proprietary work, so source code and internal screenshots aren't public. I'm happy to walk through it in more detail.",
};

Deck.propTypes = {
  src: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  caption: PropTypes.string,
};

RichText.propTypes = {
  text: PropTypes.string.isRequired,
};

CaseStudy.propTypes = {
  caseStudy: PropTypes.shape({
    title: PropTypes.string.isRequired,
    year: PropTypes.number.isRequired,
    organization: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    timeline: PropTypes.string.isRequired,
    stack: PropTypes.arrayOf(PropTypes.string).isRequired,
    summary: PropTypes.arrayOf(PropTypes.string).isRequired,
    highlights: PropTypes.arrayOf(PropTypes.string).isRequired,
    image: PropTypes.string.isRequired,
    hero: PropTypes.shape({
      src: PropTypes.string.isRequired,
      alt: PropTypes.string.isRequired,
      caption: PropTypes.string,
    }),
    sections: PropTypes.arrayOf(
      PropTypes.shape({
        heading: PropTypes.string.isRequired,
        intro: PropTypes.string,
        items: PropTypes.arrayOf(PropTypes.string).isRequired,
        // Numbered list, for steps in order.
        ordered: PropTypes.bool,
      })
    ),
    gallery: PropTypes.arrayOf(
      PropTypes.shape({
        src: PropTypes.string.isRequired,
        alt: PropTypes.string.isRequired,
        caption: PropTypes.string,
      })
    ),
    // Path under public/, e.g. 'decks/foo.html'.
    deck: PropTypes.shape({
      src: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      caption: PropTypes.string,
    }),
    quote: PropTypes.shape({
      text: PropTypes.string.isRequired,
      source: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    }),
    links: PropTypes.arrayOf(
      PropTypes.shape({ to: PropTypes.string, text: PropTypes.string, icon: PropTypes.string })
    ),
    note: PropTypes.oneOfType([
      PropTypes.oneOf([null]),
      PropTypes.shape({ icon: PropTypes.string, text: PropTypes.string }),
    ]),
  }).isRequired,
};
