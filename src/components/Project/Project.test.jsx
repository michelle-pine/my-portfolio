import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Project from './Project';

const project = { title: 'Card', description: 'd', url: 'card', image: 'x.png', year: 2025, type: ['coding'] };
let trigger;
const renderCard = () => {
  render(<MemoryRouter><Project project={project} /></MemoryRouter>);
  return screen.getByRole('link');
};

describe('Project scroll reveal', () => {
  afterEach(() => vi.unstubAllGlobals());
  const stubObserver = () =>
    vi.stubGlobal('IntersectionObserver', class {
      constructor(cb) { trigger = cb; }
      observe() {}
      disconnect() {}
    });

  it('waits until in view, animates, then drops the animation', () => {
    stubObserver();
    const card = renderCard();
    expect(card).toHaveClass('reveal-pending');
    act(() => trigger([{ isIntersecting: true }]));
    expect(card).toHaveClass('reveal-in');
    // jsdom has no AnimationEvent, so React listens for the prefixed name there.
    expect('AnimationEvent' in window).toBe(false);
    fireEvent(card, new Event('webkitAnimationEnd', { bubbles: true }));
    expect(card).not.toHaveClass('reveal');
  });

  it('shows immediately on keyboard focus', () => {
    stubObserver();
    const card = renderCard();
    act(() => card.focus());
    expect(card).not.toHaveClass('reveal');
  });

  it('shows immediately without IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    expect(renderCard()).not.toHaveClass('reveal');
  });
});
