import Lightbox from './Lightbox';
import SampleImage from '../../../media/project-media/portfolio-design-system.svg';

// Shown at #/design-system.
export default {
  name: 'Lightbox',
  summary:
    'An image that opens full size in a dialog over the page. Project pages and case studies use it for every screenshot.',
  rules: [
    'It is a native `<dialog>` opened with `showModal()`: focus moves into it and stays there, the page behind is inert, and Escape closes it. Focus returns to the thumbnail.',
    'The thumbnail is a button with the `.page-image-wrapper` look, so existing page styles and overrides still apply. Pass extra classes such as `no-border` through `className`.',
    'Clicking the backdrop or the picture closes it, and so does the close button, which has a `Tooltip` and screen-reader text.',
    '`alt` is required and is used for both the thumbnail and the enlarged image. A caption shows under the enlarged image on a panel, so it stays readable on the scrim in both themes.',
    'The scrim is `$color-overlay`. The page behind stops scrolling while it is open, without shifting.',
  ],
  props: [
    { name: 'src', type: 'string', required: true, description: 'The image, shown as the thumbnail and full size.' },
    { name: 'alt', type: 'string', required: true, description: 'Describes the image for screen readers.' },
    { name: 'caption', type: 'node', description: 'Shown under the enlarged image.' },
    { name: 'className', type: 'string', description: 'Extra classes for the thumbnail, such as `no-border`.' },
    { name: 'loading', type: "'lazy' | 'eager'", description: 'Passed to the thumbnail `<img>`. Use `lazy` below the fold.' },
    { name: 'thumbnailWidth', type: 'number', description: 'Caps the thumbnail width in px, for tall images such as phone screens. The enlarged image is unaffected.' },
  ],
  examples: [
    {
      title: 'With a caption',
      note: 'Click the image, or tab to it and press Enter.',
      Demo: () => (
        <Lightbox
          src={SampleImage}
          alt="Design system tokens: colour swatches, a panel, a pill and a checkbox"
          caption="The cover art for this design system."
        />
      ),
      code: '<Lightbox\n  src={Screenshot}\n  alt="What the image shows"\n  caption="Optional caption."\n/>',
    },
  ],
};
