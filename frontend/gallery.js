
    const galleryLightbox = document.getElementById('galleryLightbox');
    const galleryLbImg = document.getElementById('galleryLbImg');
    const galleryLbClose = document.getElementById('galleryLbClose');

    document.querySelectorAll('.gallery-item img').forEach(img => {
      img.addEventListener('click', () => {
        galleryLbImg.src = img.src;
        galleryLightbox.classList.add('active');
      });
    });

    galleryLbClose.addEventListener('click', () => {
      galleryLightbox.classList.remove('active');
    });

    galleryLightbox.addEventListener('click', e => {
      if (e.target === galleryLightbox) {
        galleryLightbox.classList.remove('active');
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        galleryLightbox.classList.remove('active');
      }
    });