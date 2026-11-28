import { useEffect, useRef, useState } from 'react';

// Plays a one-time entrance animation when an element scrolls into view.
// 'pending' -> 'in' (animating) -> 'done' (no animation styles left behind).
// Without IntersectionObserver the element is simply shown.
export default function useReveal() {
  const ref = useRef(null);
  const [state, setState] = useState(() =>
    typeof IntersectionObserver === 'undefined' ? 'done' : 'pending'
  );

  useEffect(() => {
    if (state !== 'pending') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setState('in');
      },
      // The huge top margin counts anything already scrolled past as seen, so
      // jumping down the page never leaves hidden cards above.
      { rootMargin: '100000px 0px -6% 0px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [state]);

  return {
    className: state === 'done' ? '' : `reveal reveal-${state}`,
    props: {
      ref,
      // A focused card must never be invisible.
      onFocus: () => setState('done'),
      onAnimationEnd: (e) => {
        if (e.target === e.currentTarget) setState('done');
      },
    },
  };
}
