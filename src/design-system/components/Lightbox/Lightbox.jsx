import { useRef } from 'react';
import { createPortal } from 'react-dom';
import PropTypes from 'prop-types';
import Tooltip from '../Tooltip';
import './Lightbox.scss';

// Opens and closes a <dialog>. showModal() puts it in the top layer, keeps
// focus inside, makes the page behind it inert and closes it on Escape. Where
// it's missing (old browsers, jsdom), the dialog still opens, just not modally.
function openDialog(dialog) {
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}
function closeDialog(dialog) {
  if (typeof dialog.close === 'function') dialog.close();
  else {
    dialog.removeAttribute('open');
    dialog.dispatchEvent(new Event('close'));
  }
}

/**
 * An image that opens full size in a dialog. The thumbnail is a button with
 * the .page-image-wrapper look, so page styles and overrides still apply.
 */
export default function Lightbox({ src, alt, caption, className = '', loading, thumbnailWidth }) {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  const close = () => closeDialog(dialogRef.current);

  // The backdrop and the picture close it; the caption and the button don't
  // need to, but clicks on them shouldn't either.
  const onDialogClick = (event) => {
    if (event.target === event.currentTarget || event.target.tagName === 'IMG') close();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`page-image-wrapper lightbox-trigger ${className}`.trim()}
        aria-haspopup="dialog"
        onClick={() => openDialog(dialogRef.current)}
      >
        <img
          src={src}
          alt={alt}
          loading={loading}
          style={thumbnailWidth ? { maxWidth: thumbnailWidth } : undefined}
        />
        <span className="sr-only"> (enlarge)</span>
      </button>
      {/* Rendered at the end of <body>, not next to the thumbnail, so sibling
          selectors between images (.side-by-side-image) still match. */}
      {createPortal(
        <dialog
          ref={dialogRef}
          className="lightbox"
          aria-label="Enlarged image"
          onClick={onDialogClick}
          onClose={() => triggerRef.current?.focus()}
        >
          <figure className="lightbox-figure">
            <img src={src} alt={alt} />
            {caption && <figcaption className="lightbox-caption">{caption}</figcaption>}
          </figure>
          <div className="lightbox-close">
            <Tooltip label="close">
              <button type="button" className="lightbox-close-button" onClick={close}>
                <i className="fa fa-times" aria-hidden="true"></i>
                <span className="sr-only">Close</span>
              </button>
            </Tooltip>
          </div>
        </dialog>,
        document.body
      )}
    </>
  );
}

Lightbox.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  caption: PropTypes.node,
  // Extra classes for the thumbnail, such as `no-border`.
  className: PropTypes.string,
  loading: PropTypes.oneOf(['lazy', 'eager']),
  // Caps the thumbnail's width in px, for tall images such as phone screens.
  thumbnailWidth: PropTypes.number,
};
