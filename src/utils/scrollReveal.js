// Fades content blocks in as they enter the screen and out as they leave, every
// time and in both directions. Uses the Web Animations API because many blocks
// have their own "transition: all", which would fight class-based fades.

const BLOCKS = [
  '.title',
  '.back-button',
  '.info-section',
  '.projects-filter',
  '.projects-empty',
  '.project',
  '.about-bio',
  '.big-link',
  '.experience',
  '.skills',
  '.page-description',
  '.page-image-wrapper',
  '.case-study-hero-figure',
  '.case-study-meta > div',
  '.case-study-gallery figure',
  '.writing-sample-links',
  '.pj-graphic-wrapper',
  '.emotiquote-accomplishments-wrapper',
  '.contact-form',
  '.page iframe',
  '.ds-block',
].join(', ');

const SHIFT = 24; // px
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
// Blocks count as on screen once inside this zone: clear of the navbar at the
// top, and a little in from the bottom. The bottom inset plus SHIFT must stay
// below the footer's height so the last block on a page can always appear.
const ZONE = { top: 80, bottom: 48 };

export function startScrollReveal(root) {
  if (
    !root ||
    typeof IntersectionObserver === 'undefined' ||
    typeof root.animate !== 'function' ||
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ) {
    return () => {};
  }

  const items = new Map(); // element -> { side, onScreen, shift, animation }

  // side: 'in' | 'above' | 'below'. Hidden blocks sit further from the screen
  // than visible ones, so hiding can't nudge a block back over its own trigger.
  const move = (el, item, side, instant = false) => {
    if (item.side === side) return;
    const wasHidden = item.side !== 'in';
    // Start from how the block looks right now, read before the running
    // animation is cancelled. A block that reverses halfway through a fade
    // turns around from where it is instead of jumping.
    const from = getComputedStyle(el);
    const start = { opacity: from.opacity, translate: from.translate };
    item.side = side;
    item.animation?.cancel();

    // Reveal: fade in and slide back to the block's natural position.
    if (side === 'in') {
      // In the two-column projects grid (wider than 800px), even cards are the
      // right column. Delaying them a little reveals a row left, then right.
      const rightColumn = window.innerWidth > 800 && el.matches('.project:nth-child(even)');
      // `translate` rather than `transform`, so a component's own transform
      // isn't overwritten.
      item.animation = el.animate([start, { opacity: 1, translate: '0 0' }], {
        duration: 700, // slow and settling, like the rest of the site's motion
        delay: rightColumn ? 100 : 0,
        easing: EASE,
        // 'backwards' holds the start frame during the delay, so a delayed
        // card stays hidden instead of flashing visible for 100ms. Not
        // 'forwards': the end frame is the block's natural look, so once the
        // animation finishes it can let go, and it never fights the block's
        // own transitions or hover styles.
        fill: 'backwards',
      });
      return;
    }

    // Hide: fade out and drift away from the screen edge the block left by.
    // Quicker than the reveal, and instant if the block was already hidden or
    // is only being registered.
    const offset = `0 ${side === 'above' ? -item.shift : item.shift}px`;
    item.animation = el.animate([start, { opacity: 0, translate: offset }], {
      duration: instant || wasHidden ? 0 : 400,
      easing: 'ease-out',
      // 'forwards': hidden isn't the block's natural look, so the end frame
      // has to stay applied after the animation finishes.
      fill: 'forwards',
    });
  };

  const onIntersect = (entries) => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      const item = items.get(target);
      if (!item) continue;
      item.offSide =
        boundingClientRect.top + boundingClientRect.height / 2 < window.innerHeight / 2
          ? 'above'
          : 'below';
      item.onScreen = isIntersecting;
      if (isIntersecting) move(target, item, 'in');
      else if (!target.contains(document.activeElement)) move(target, item, item.offSide);
    }
  };
  const blocks = new IntersectionObserver(onIntersect, {
    rootMargin: `-${ZONE.top}px 0px -${ZONE.bottom}px 0px`,
  });
  // The footer ends the page, so it can't be inset or shifted.
  const footers = new IntersectionObserver(onIntersect);

  const add = (el, observer, shift) => {
    if (items.has(el)) return;
    const item = { side: 'in', onScreen: false, shift, animation: null };
    items.set(el, item);
    if (!el.contains(document.activeElement)) move(el, item, 'below', true);
    observer.observe(el);
  };
  const scan = () => {
    for (const [el, item] of items) {
      if (el.isConnected) continue;
      item.animation?.cancel();
      blocks.unobserve(el);
      footers.unobserve(el);
      items.delete(el);
    }
    root.querySelectorAll(BLOCKS).forEach((el) => {
      // Only the outermost block animates.
      if (!el.parentElement.closest(BLOCKS)) add(el, blocks, SHIFT);
    });
    root.querySelectorAll('.footer').forEach((el) => add(el, footers, 0));
  };

  // A block that holds keyboard focus is never hidden.
  const blockOf = (node) => {
    for (let el = node; el && el !== root; el = el.parentElement) if (items.has(el)) return el;
    return null;
  };
  const onFocusIn = (e) => {
    const el = blockOf(e.target);
    if (el) move(el, items.get(el), 'in');
  };
  const onFocusOut = (e) => {
    const el = blockOf(e.target);
    if (!el || el.contains(e.relatedTarget)) return;
    const item = items.get(el);
    if (!item.onScreen) move(el, item, item.offSide ?? 'below');
  };

  scan();
  const mutations = new MutationObserver(scan);
  mutations.observe(root, { childList: true, subtree: true });
  root.addEventListener('focusin', onFocusIn);
  root.addEventListener('focusout', onFocusOut);

  return () => {
    mutations.disconnect();
    blocks.disconnect();
    footers.disconnect();
    root.removeEventListener('focusin', onFocusIn);
    root.removeEventListener('focusout', onFocusOut);
    items.forEach((item) => item.animation?.cancel());
    items.clear();
  };
}
