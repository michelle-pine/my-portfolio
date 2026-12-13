const LOADER_ID = 'loader';

// The loader stays up while anything holds it: the intro timer, a lazy page
// still downloading, … It fades out only when the last hold is released, so
// the intro timer can't hide it while a page is still loading.
let holds = 0;

function render() {
  document.getElementById(LOADER_ID)?.classList.toggle('hidden', holds === 0);
}

// Shows the full-screen loader until the returned release function is called.
// Releasing twice is harmless.
export function holdLoader({ solid = false } = {}) {
  holds += 1;
  document.getElementById(LOADER_ID)?.classList.toggle('solid', solid);
  render();
  let released = false;
  return () => {
    if (released) return;
    released = true;
    holds -= 1;
    render();
  };
}

// Shows the full-screen loader for `duration` ms. Returns a cleanup function
// that cancels the timer and releases the hold.
export function showLoader({ solid = false, duration = 2000 } = {}) {
  const release = holdLoader({ solid });
  const timer = setTimeout(release, duration);
  return () => {
    clearTimeout(timer);
    release();
  };
}
