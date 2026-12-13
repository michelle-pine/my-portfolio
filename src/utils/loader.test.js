import { holdLoader, showLoader } from './loader';

describe('loader', () => {
  let el;
  const visible = () => !el.classList.contains('hidden');

  beforeEach(() => {
    vi.useFakeTimers();
    el = document.createElement('div');
    el.id = 'loader';
    document.body.append(el);
  });

  afterEach(() => {
    el.remove();
    vi.useRealTimers();
  });

  it('hides once the timed intro is over', () => {
    showLoader({ duration: 2000 });
    expect(visible()).toBe(true);
    vi.advanceTimersByTime(2000);
    expect(visible()).toBe(false);
  });

  it('stays up past the intro while a page is still loading', () => {
    showLoader({ duration: 2000 });
    const release = holdLoader();
    vi.advanceTimersByTime(2000);
    expect(visible()).toBe(true);
    release();
    expect(visible()).toBe(false);
  });

  it('ignores a second release of the same hold', () => {
    const first = holdLoader();
    const second = holdLoader();
    first();
    first();
    expect(visible()).toBe(true);
    second();
    expect(visible()).toBe(false);
  });
});
