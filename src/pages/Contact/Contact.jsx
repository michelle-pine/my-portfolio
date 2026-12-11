import './Contact.scss';
import { Title } from '../../design-system';
import { RESUME_URL } from '../../data/links';
import ContactForm from './ContactForm';

export default function Contact() {
  return (
    <div className="page contact-page">
      <Title title="Contact" />
      <div className="page-description">
        <p>
          Interested in my work? Feel free to contact me, or{' '}
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
            view my resume
          </a>
          .
        </p>
      </div>
      {/* On the page, not in the panel: the fields need the page behind them to stand out. */}
      <ContactForm />
    </div>
  );
}
