/**
 * @file
 * Adds the overlay class to the helfi-dialog dialogs.
 */
window.addEventListener('dialog:aftercreate', (event) => {
  if (!event.target.closest('.helfi-dialog')) {
    return;
  }
  const overlays = document.querySelectorAll('body > .ui-widget-overlay');
  overlays[overlays.length - 1]?.classList.add('helfi-dialog__overlay');
});
