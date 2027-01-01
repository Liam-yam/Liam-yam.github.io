const previewDialog = find('#previewDialog');

function setPreviewZoom(isZoomed) {
  find('#previewPage').classList.toggle('zoomed', isZoomed);
  find('#zoomPreview').textContent = isZoomed ? 'Zoom out' : 'Zoom in';
}

function showPreview(item) {
  find('#previewTitle').textContent = item.title;
  find('#previewDetail').textContent = item.detail;
  find('#previewPage').innerHTML = `<img src="assets/images/${item.image}" alt="${item.alt}" />`;
  setPreviewZoom(false);
  previewDialog.showModal();
  find('#previewPage').scrollTo(0, 0);
}

function showCertificate(certificate) {
  showPreview({
    title: certificate.title,
    detail: `${certificate.issuer}, ${certificate.date}`,
    image: certificate.image,
    alt: `${certificate.title} certificate`
  });
}

function showTimelinePhoto(step) {
  showPreview({
    title: step.title,
    detail: `PUP Talisay Campus, ${step.date}`,
    image: step.image,
    alt: step.imageAlt
  });
}

function setUpPreview() {
  find('#viewCv').addEventListener('click', () => showPreview(cv));

  for (const button of document.querySelectorAll('.certificate-button')) {
    button.addEventListener('click', () => {
      showCertificate(certificates[Number(button.dataset.index)]);
    });
  }

  for (const button of document.querySelectorAll('.timeline-button')) {
    button.addEventListener('click', () => {
      showTimelinePhoto(talisayTimeline[Number(button.dataset.index)]);
    });
  }

  find('#zoomPreview').addEventListener('click', () => {
    setPreviewZoom(!find('#previewPage').classList.contains('zoomed'));
  });

  find('#closePreview').addEventListener('click', () => previewDialog.close());

  previewDialog.addEventListener('click', (event) => {
    if (event.target === previewDialog) {
      previewDialog.close();
    }
  });
}
