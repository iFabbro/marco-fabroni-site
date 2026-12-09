(() => {
  const galleries = '.detail-gallery-grid, .case-gallery';
  const isItalian = document.documentElement.lang.toLowerCase().startsWith('it');
  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-lightbox';
  dialog.setAttribute('aria-labelledby', 'gallery-lightbox-title');
  dialog.setAttribute('aria-describedby', 'gallery-lightbox-caption');

  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = 'gallery-lightbox-close';
  closeButton.textContent = isItalian ? 'Chiudi' : 'Close';
  closeButton.setAttribute('aria-label', isItalian ? 'Chiudi anteprima immagine' : 'Close image preview');

  const title = document.createElement('h2');
  title.id = 'gallery-lightbox-title';
  title.className = 'gallery-lightbox-title';
  title.textContent = isItalian ? 'Anteprima immagine' : 'Image preview';

  const image = document.createElement('img');
  image.className = 'gallery-lightbox-image';
  image.alt = '';

  const caption = document.createElement('p');
  caption.id = 'gallery-lightbox-caption';
  caption.className = 'gallery-lightbox-caption';

  dialog.append(closeButton, title, image, caption);
  document.body.append(dialog);

  let returnFocusElement = null;

  function closeLightbox() {
    if (!dialog.open || dialog.dataset.closing === 'true') return;
    dialog.dataset.closing = 'true';
    dialog.classList.remove('is-visible');
    window.setTimeout(() => {
      if (dialog.open) dialog.close();
      delete dialog.dataset.closing;
    }, 320);
  }

  document.addEventListener('click', event => {
    const link = event.target.closest(galleries + ' a');
    if (!link) return;
    const thumbnail = link.querySelector('img');
    if (!thumbnail) return;

    event.preventDefault();
    returnFocusElement = link;
    image.removeAttribute('hidden');
    image.alt = thumbnail.alt;
    image.src = thumbnail.currentSrc || link.href;
    caption.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent.trim() || thumbnail.alt;
    dialog.showModal();
    closeButton.focus();
    requestAnimationFrame(() => dialog.classList.add('is-visible'));
  });

  closeButton.addEventListener('click', closeLightbox);
  dialog.addEventListener('click', event => {
    if (event.target === dialog) closeLightbox();
  });
  dialog.addEventListener('close', () => {
    dialog.classList.remove('is-visible');
    image.removeAttribute('src');
    delete dialog.dataset.closing;
    if (returnFocusElement?.isConnected) returnFocusElement.focus();
    returnFocusElement = null;
  });
})();