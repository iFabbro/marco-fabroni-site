(() => {
  const galleries = '.detail-gallery-grid, .case-gallery';
  const dialog = document.createElement('dialog');
  dialog.className = 'gallery-lightbox';
  dialog.setAttribute('aria-label', 'Image preview');
  dialog.innerHTML = '<button class="gallery-lightbox-close" type="button" aria-label="Close image preview">×</button><img class="gallery-lightbox-image" alt=""><p class="gallery-lightbox-caption"></p>';
  document.body.append(dialog);

  const image = dialog.querySelector('.gallery-lightbox-image');
  const caption = dialog.querySelector('.gallery-lightbox-caption');
  const closeButton = dialog.querySelector('.gallery-lightbox-close');

  function closeLightbox() {
    if (!dialog.open || dialog.dataset.closing === 'true') return;
    dialog.dataset.closing = 'true';
    dialog.classList.remove('is-visible');
    window.setTimeout(() => {
      if (dialog.open) dialog.close();
      delete dialog.dataset.closing;
    }, 220);
  }

  document.addEventListener('click', event => {
    const link = event.target.closest(galleries + ' a');
    if (!link) return;
    const thumbnail = link.querySelector('img');
    if (!thumbnail) return;

    event.preventDefault();
    image.removeAttribute('hidden');
    image.alt = thumbnail.alt;
    image.src = thumbnail.currentSrc || link.href;
    caption.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent.trim() || thumbnail.alt;
    dialog.showModal();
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
  });
})();