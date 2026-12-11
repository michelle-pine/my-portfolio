import './Loader.scss';

// Inlined (not an <img>) so the spinner takes its colour from the theme
// through currentColor.
export default function Loader() {
  return (
    <div id="loader" className="loader-wrapper" aria-hidden="true">
      <svg className="loader-spinner" width="217" height="217" viewBox="0 0 100 100">
        <path d="M10 50A40 40 0 0 0 90 50A40 45.2 0 0 1 10 50" fill="currentColor">
          <animateTransform
            attributeName="transform"
            type="rotate"
            dur="1s"
            repeatCount="indefinite"
            keyTimes="0;1"
            values="0 50 52.6;360 50 52.6"
          />
        </path>
      </svg>
    </div>
  );
}
