/* ==========================================================================
   DEEPAK PHOTOGRAPHY - PORTFOLIO & LIGHTBOX JAVASCRIPT
   Tab Category Filtering & Fullscreen Gallery Lightbox Modal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPortfolioFilter();
  initLightbox();
});

let visibleGalleryItems = [];
let currentLightboxIndex = 0;

/**
 * Tab Category Filtering
 */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (!filterBtns.length || !portfolioItems.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');

        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hide');
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
        } else {
          item.classList.add('hide');
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
        }
      });

      updateVisibleGalleryItems();
    });
  });

  updateVisibleGalleryItems();
}

function updateVisibleGalleryItems() {
  visibleGalleryItems = Array.from(document.querySelectorAll('.portfolio-item:not(.hide)'));
}

/**
 * Fullscreen Gallery Lightbox Modal
 */
function initLightbox() {
  const modal = document.querySelector('.lightbox-modal');
  const modalImg = document.querySelector('.lightbox-img');
  const modalCaption = document.querySelector('.lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');

  if (!modal || !modalImg) return;

  // Open Lightbox when clicking a portfolio item
  document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('click', () => {
      updateVisibleGalleryItems();
      const itemIndex = visibleGalleryItems.indexOf(item);
      if (itemIndex !== -1) {
        openLightbox(itemIndex);
      }
    });
  });

  function openLightbox(index) {
    if (!visibleGalleryItems.length) return;

    currentLightboxIndex = index;
    const currentItem = visibleGalleryItems[currentLightboxIndex];
    const img = currentItem.querySelector('img');
    const title = currentItem.querySelector('.portfolio-hover-title')?.textContent || 'Photography Shoot';
    const category = currentItem.querySelector('.portfolio-hover-category')?.textContent || '';

    modalImg.src = img.src;
    modalCaption.innerHTML = `<strong>${title}</strong> &bull; <span style="color: var(--gold-light);">${category}</span> (${currentLightboxIndex + 1}/${visibleGalleryItems.length})`;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showNext() {
    if (!visibleGalleryItems.length) return;
    currentLightboxIndex = (currentLightboxIndex + 1) % visibleGalleryItems.length;
    openLightbox(currentLightboxIndex);
  }

  function showPrev() {
    if (!visibleGalleryItems.length) return;
    currentLightboxIndex = (currentLightboxIndex - 1 + visibleGalleryItems.length) % visibleGalleryItems.length;
    openLightbox(currentLightboxIndex);
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (nextBtn) nextBtn.addEventListener('click', showNext);
  if (prevBtn) prevBtn.addEventListener('click', showPrev);

  // Close on clicking backdrop
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });

  // Keyboard navigation for Lightbox
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
}
