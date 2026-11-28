(function () {
  'use strict';

  /* Mobile menu — instant toggle, no transition on transform */
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-mobile-menu]');

  function setMenu(open) {
    if (!menu || !toggle) return;
    if (open) {
      menu.removeAttribute('hidden');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      toggle.classList.add('open');
    } else {
      menu.setAttribute('hidden', '');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      toggle.classList.remove('open');
    }
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(menu.hasAttribute('hidden'));
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hasAttribute('hidden')) setMenu(false);
    });
  }

  /* FAQ accordion */
  document.querySelectorAll('.acc-head').forEach(function (head) {
    head.addEventListener('click', function () {
      var item = head.closest('.acc-item');
      var body = item.querySelector('.acc-body');
      var open = head.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.acc-head').forEach(function (h) {
        h.setAttribute('aria-expanded', 'false');
        h.closest('.acc-item').querySelector('.acc-body').setAttribute('hidden', '');
      });
      if (!open) {
        head.setAttribute('aria-expanded', 'true');
        body.removeAttribute('hidden');
      }
    });
  });

  /* Gallery lightbox */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
  var current = 0;

  function show(index) {
    current = (index + items.length) % items.length;
    var item = items[current];
    lightboxImg.src = item.getAttribute('data-lightbox');
    lightboxImg.alt = item.getAttribute('data-alt') || '';
    lightboxCaption.textContent = item.getAttribute('data-alt') || '';
  }

  function openLightbox(index) {
    show(index);
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  items.forEach(function (item, i) {
    item.addEventListener('click', function () { openLightbox(i); });
  });

  var closeBtn = document.querySelector('[data-lightbox-close]');
  var prevBtn = document.querySelector('[data-lightbox-prev]');
  var nextBtn = document.querySelector('[data-lightbox-next]');
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', function () { show(current - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { show(current + 1); });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (lightbox.hasAttribute('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();
