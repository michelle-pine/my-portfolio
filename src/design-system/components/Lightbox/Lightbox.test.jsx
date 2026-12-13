import { fireEvent, render, screen } from '@testing-library/react';
import Lightbox from './Lightbox';

function setup() {
  render(<Lightbox src="/shot.png" alt="A screenshot" caption="The caption" />);
  const trigger = screen.getByRole('button', { name: /A screenshot\s*\(enlarge\)/ });
  // The dialog is rendered into <body>, outside the component's container.
  const dialog = document.querySelector('dialog.lightbox');
  return { trigger, dialog };
}

describe('Lightbox', () => {
  it('opens the image in a dialog', () => {
    const { trigger, dialog } = setup();
    expect(dialog.open).toBe(false);
    fireEvent.click(trigger);
    expect(dialog.open).toBe(true);
    expect(dialog.querySelector('figcaption')).toHaveTextContent('The caption');
  });

  it('closes from the close button and returns focus to the thumbnail', () => {
    const { trigger, dialog } = setup();
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(dialog.open).toBe(false);
    expect(trigger).toHaveFocus();
  });

  it('closes when the backdrop or the picture is clicked, not the caption', () => {
    const { trigger, dialog } = setup();
    fireEvent.click(trigger);
    fireEvent.click(dialog.querySelector('figcaption'));
    expect(dialog.open).toBe(true);
    fireEvent.click(dialog.querySelector('img'));
    expect(dialog.open).toBe(false);
    fireEvent.click(trigger);
    fireEvent.click(dialog);
    expect(dialog.open).toBe(false);
  });
});
