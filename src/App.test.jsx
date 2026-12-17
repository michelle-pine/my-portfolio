import { act, render, screen, within, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { ThemeProvider, STORAGE_KEY } from './theme';
import projects from './data/projects';
import fruitbat from './data/fruitbat';
import { RESUME_URL } from './data/links';

beforeAll(() => {
  window.scrollTo = () => {};
});

afterEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

function renderAt(path) {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </ThemeProvider>
  );
}

describe('App', () => {
  it('renders every project card on the home page', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { name: 'Projects', level: 1 })).toBeInTheDocument();
    for (const project of projects) {
      // External projects say so to screen readers.
      const name = project.redirect
        ? (text) => text.replace(/\s+/g, '') === `${project.title}(opens in a new tab)`.replace(/\s+/g, '')
        : project.title;
      expect(screen.getByRole('heading', { name, level: 2 })).toBeInTheDocument();
    }
  });

  it('lists projects as articles in list items, linked by title only', () => {
    renderAt('/');
    const list = screen.getByRole('list', { name: 'Projects' });
    const items = within(list).getAllByRole('listitem').filter((li) => li.parentElement === list);
    expect(items).toHaveLength(projects.length);
    for (const item of items) {
      const article = within(item).getByRole('article');
      const heading = within(article).getByRole('heading', { level: 2 });
      // The link is named by the title alone, not the whole card.
      expect(within(heading).getByRole('link').textContent).toMatch(heading.textContent);
      expect(within(article).getByRole('list', { name: 'Project type' })).toBeInTheDocument();
    }
  });

  it('gives every page exactly one h1, its title', () => {
    for (const [path, name] of [['/', 'Projects'], ['/about', 'About'], ['/contact', 'Contact']]) {
      const { unmount } = renderAt(path);
      expect(screen.getAllByRole('heading', { level: 1 }).map((h) => h.textContent)).toEqual([name]);
      unmount();
    }
  });

  it('filters projects by search text', () => {
    renderAt('/');
    fireEvent.change(screen.getByLabelText('Search projects'), {
      target: { value: 'reactflow' },
    });
    const cards = screen.getAllByRole('heading', { level: 2 });
    expect(cards.map((c) => c.textContent)).toEqual(['Data Model Visualizer']);
  });

  it('filters projects by type', () => {
    renderAt('/');
    fireEvent.click(screen.getByRole('button', { name: /filter by project type/i }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'professional' }));
    const titles = screen.getAllByRole('heading', { level: 2 }).map((c) => c.textContent);
    const expected = projects.filter((p) => p.type.includes('professional')).map((p) => p.title);
    expect(titles).toEqual(expected);
    expect(screen.getByRole('status')).toHaveTextContent(
      `Showing ${expected.length} of ${projects.length} projects`
    );
  });

  it('links to the resume from the navbar', () => {
    renderAt('/');
    expect(screen.getByRole('link', { name: /resume/i })).toHaveAttribute('href', RESUME_URL);
  });

  it('shows current experience on the about page', () => {
    renderAt('/about');
    expect(
      screen.getByRole('heading', { name: /Frontend Technical Lead II – Design System/ })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /download my resume/i })).toHaveAttribute("href", RESUME_URL);
  });

  it('features Fruitbat on the about page, not in the projects grid', () => {
    renderAt('/about');
    expect(screen.getByRole('link', { name: /Fruitbat/ })).toHaveAttribute('href', '/projects/fruitbat');
    expect(projects.map((p) => p.title)).not.toContain('Fruitbat');
  });

  it.each([...projects, fruitbat].filter((p) => !p.redirect).map((p) => [p.title, p.url]))(
    'renders the %s project page',
    (_title, url) => {
      renderAt(`/projects/${url}`);
      expect(screen.getByRole('button', { name: /back/i })).toBeInTheDocument();
      expect(screen.queryByText(/This page is not found/)).not.toBeInTheDocument();
    }
  );

  it('renders case study details', () => {
    renderAt('/projects/design-system-migration');
    const meta = screen.getByText('Organization').closest('dl');
    expect(within(meta).getByText('HubSpot')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Highlights', level: 2 })).toBeInTheDocument();
  });

  it('embeds the Trellis deck on the Trellis Design System case study', () => {
    renderAt('/projects/modernized-design-system');
    const frame = screen.getByTitle('Trellis Design System Case Study');
    expect(frame.tagName).toBe('IFRAME');
    expect(frame).toHaveAttribute('src', '/decks/trellis-case-study.html');
    expect(screen.getByRole('link', { name: /open the presentation full size/i })).toHaveAttribute(
      'href',
      '/decks/trellis-case-study.html'
    );
  });

  it('links the token migration to the Trellis case study, in the same tab', () => {
    renderAt('/projects/design-system-migration');
    const link = screen.getByRole('link', { name: 'the Trellis Design System' });
    expect(link).toHaveAttribute('href', '/projects/modernized-design-system');
    expect(link).not.toHaveAttribute('target');
  });

  it('tells the Trellis rollout as numbered steps, with the redesign links', () => {
    renderAt('/projects/modernized-design-system');
    const steps = screen.getByRole('heading', { name: 'How it rolled out' }).closest('section');
    expect(within(steps).getByRole('list').tagName).toBe('OL');
    expect(within(steps).getAllByRole('listitem')).toHaveLength(5);
    expect(screen.getByRole('link', { name: /redesign announcement/i })).toBeInTheDocument();
  });

  it('keeps the redesign links off the token migration case study', () => {
    renderAt('/projects/design-system-migration');
    expect(screen.queryByRole('link', { name: /redesign announcement/i })).not.toBeInTheDocument();
  });

  it('renders the BookBub screenshot gallery and site link', () => {
    renderAt('/projects/bookbub-component-library');
    const gallery = screen.getByRole('region', { name: /screenshots/i });
    expect(within(gallery).getAllByRole('img')).toHaveLength(3);
    expect(screen.getByRole('link', { name: /visit bookbub/i })).toHaveAttribute(
      'href',
      'https://www.bookbub.com'
    );
    expect(screen.queryByText(/proprietary work/i)).not.toBeInTheDocument();
  });

  it('hosts the design system docs, linked from the footer', async () => {
    renderAt('/');
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('link', { name: 'Design system' })).toHaveAttribute(
      'href',
      '/design-system'
    );

    renderAt('/design-system');
    expect(await screen.findByRole('heading', { name: 'Design System' })).toBeInTheDocument();
    for (const name of ['BigLink', 'MultiSelect', 'Panel', 'SearchInput', 'Title']) {
      expect(screen.getByRole('heading', { name, level: 3 })).toBeInTheDocument();
    }
  });

  it('links to the design system from the navbar, with tooltips on every icon', () => {
    renderAt('/design-system');
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const link = within(nav).getByRole('link', { name: 'design system' });
    expect(link).toHaveAttribute('href', '/design-system');
    expect(link).toHaveClass('active');
    // Tooltips repeat the accessible name visually, so they stay out of the a11y tree.
    for (const name of ['Resume (PDF)', 'GitHub', 'LinkedIn']) {
      const icon = within(nav).getByRole('link', { name });
      const bubble = icon.closest('.tooltip').querySelector('.tooltip-bubble');
      expect(bubble).toHaveAttribute('aria-hidden', 'true');
      expect(bubble.textContent).toBeTruthy();
    }
  });

  it('collapses the page links behind a menu button that Escape closes', () => {
    renderAt('/');
    const button = screen.getByRole('button', { name: 'menu' });
    const nav = button.closest('nav');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(document.getElementById(button.getAttribute('aria-controls'))).toHaveClass('navbar-links');

    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(nav).toHaveClass('menu-open');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveFocus();

    fireEvent.click(button);
    fireEvent.click(within(nav).getByRole('link', { name: 'about' }));
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('serves the design system Claude skill from its project page', () => {
    renderAt('/projects/portfolio-design-system');
    expect(screen.getByRole('link', { name: 'Browse the live component library' })).toHaveAttribute(
      'href',
      '/design-system'
    );
    expect(screen.getByText(/name: design-system/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /open the claude skill/i })).toHaveAttribute(
      'href',
      expect.stringMatching(/SKILL\.md$/)
    );
  });

  it('switches between dark and light themes from the navbar, and remembers the choice', () => {
    renderAt('/');
    const root = document.documentElement;
    expect(root.dataset.theme).toBe('dark');

    fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
    expect(root.dataset.theme).toBe('light');
    expect(localStorage.getItem(STORAGE_KEY)).toBe('light');

    // Dark is what this browser would show anyway, so going back to it
    // forgets the choice instead of saving it.
    fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
    expect(root.dataset.theme).toBe('dark');
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('follows the system theme until the visitor picks one', () => {
    let listener;
    const query = {
      matches: true, // system prefers light
      addEventListener: (_type, fn) => (listener = fn),
      removeEventListener: () => {},
    };
    window.matchMedia = vi.fn(() => query);
    try {
      renderAt('/');
      const root = document.documentElement;
      expect(root.dataset.theme).toBe('light');

      act(() => listener({ matches: false }));
      expect(root.dataset.theme).toBe('dark');

      // Once picked with the toggle, the system no longer wins.
      fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
      act(() => listener({ matches: false }));
      expect(root.dataset.theme).toBe('light');

      // Picking the system's own theme follows the system again.
      fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
      expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
      act(() => listener({ matches: true }));
      expect(root.dataset.theme).toBe('light');
    } finally {
      delete window.matchMedia;
    }
  });

  it('prefers a saved theme over the system theme', () => {
    window.matchMedia = vi.fn(() => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
    localStorage.setItem(STORAGE_KEY, 'light');
    try {
      renderAt('/');
      expect(document.documentElement.dataset.theme).toBe('light');
    } finally {
      delete window.matchMedia;
    }
  });

  it('keeps a pick for the visit when storage is blocked', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    let listener;
    window.matchMedia = vi.fn(() => ({
      matches: false, // system prefers dark
      addEventListener: (_type, fn) => (listener = fn),
      removeEventListener: () => {},
    }));
    try {
      renderAt('/');
      fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
      act(() => listener({ matches: false }));
      expect(document.documentElement.dataset.theme).toBe('light');
    } finally {
      setItem.mockRestore();
      delete window.matchMedia;
    }
  });

  it('starts in a saved theme', () => {
    localStorage.setItem(STORAGE_KEY, 'light');
    renderAt('/');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(screen.getByRole('button', { name: 'Switch to dark mode' })).toBeInTheDocument();
  });

  it('links to outside sources from case study text, in a new tab', () => {
    renderAt('/projects/modernized-design-system');
    const link = screen.getByRole('link', { name: /^Base UI\s*\(opens in a new tab\)$/ });
    expect(link).toHaveAttribute('href', 'https://base-ui.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('link', { name: /^shadcn\/ui/ })).toHaveAttribute('href', 'https://ui.shadcn.com');
  });

  it('shows the not-found page for unknown routes', () => {
    renderAt('/nope');
    expect(screen.getByText(/This page is not found/)).toBeInTheDocument();
  });
});
