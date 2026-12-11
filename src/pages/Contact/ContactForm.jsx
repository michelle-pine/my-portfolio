import { useState } from 'react';
import { TextField } from '../../design-system';

// Formspree receives the submission and emails it on. Set in .env.
export const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT;
const LINKEDIN_URL = 'https://www.linkedin.com/in/michelle-pine';

const MESSAGES = {
  sending: 'Sending…',
  sent: 'Thanks! Your message is on its way, and I’ll be in touch soon.',
};

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        // Ask for JSON; otherwise Formspree redirects to its own thank-you page.
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!response.ok) throw new Error(`Formspree returned ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  const sending = status === 'sending';

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {/* Names and required flags match the form's validations in Formspree. */}
      <TextField label="Name" name="name" autoComplete="name" required />
      <TextField label="Email" name="email" type="email" autoComplete="email" required />
      <TextField label="How can I help you?" name="reason" multiline rows={6} required />
      {/* Honeypot: hidden from people, filled in by bots, dropped by Formspree. */}
      <input type="text" name="_gotcha" className="contact-form-honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="contact-form-submit" disabled={sending}>
        {sending ? 'sending…' : 'send message'}
      </button>
      <p className="contact-form-status" role="status">
        {status === 'error' ? (
          <>
            Something went wrong and your message wasn’t sent. Please try again, or{' '}
            <a href={LINKEDIN_URL}>message me on LinkedIn</a>.
          </>
        ) : (
          MESSAGES[status]
        )}
      </p>
    </form>
  );
}
