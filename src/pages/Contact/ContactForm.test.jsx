import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ContactForm, { CONTACT_ENDPOINT } from './ContactForm';

function fillIn() {
  fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Ada' } });
  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'ada@example.com' } });
  fireEvent.change(screen.getByLabelText(/how can i help/i), { target: { value: 'Hello!' } });
}

afterEach(() => vi.unstubAllGlobals());

describe('ContactForm', () => {
  it('uses the field names Formspree validates', () => {
    render(<ContactForm />);
    expect(screen.getByLabelText(/name/i)).toHaveAttribute('name', 'name');
    expect(screen.getByLabelText(/name/i)).toBeRequired();
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('name', 'email');
    expect(screen.getByLabelText(/email/i)).toBeRequired();
    expect(screen.getByLabelText(/how can i help/i)).toHaveAttribute('name', 'reason');
    expect(screen.getByLabelText(/how can i help/i)).toBeRequired();
  });

  it('posts the fields to Formspree, then thanks the sender and clears the form', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    render(<ContactForm />);
    fillIn();
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(screen.getByRole('button', { name: /sending/i })).toBeDisabled();
    expect(await screen.findByText(/your message is on its way/i)).toBeInTheDocument();

    const [url, options] = fetchMock.mock.calls[0];
    expect(url).toBe(CONTACT_ENDPOINT);
    expect(url).toMatch(/^https:\/\/formspree\.io\/f\//);
    expect(options.method).toBe('POST');
    expect(options.headers.Accept).toBe('application/json');
    expect(Object.fromEntries(options.body)).toMatchObject({
      name: 'Ada',
      email: 'ada@example.com',
      reason: 'Hello!',
      _gotcha: '',
    });
    expect(screen.getByLabelText(/name/i)).toHaveValue('');
  });

  it('keeps what was typed and offers another way to reach me when sending fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 422 }));
    render(<ContactForm />);
    fillIn();
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    expect(await screen.findByText(/wasn’t sent/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /linkedin/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/how can i help/i)).toHaveValue('Hello!');
    await waitFor(() => expect(screen.getByRole('button', { name: /send message/i })).toBeEnabled());
  });
});
