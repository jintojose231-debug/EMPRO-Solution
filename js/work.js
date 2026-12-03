/* =========================================================
   EMPro Solutions — Our Work page behaviour
   ========================================================= */
(function () {
  // ---------- Story expand / collapse ----------
  document.querySelectorAll('.story-toggle').forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    const label = btn.querySelector('.btn-label');
    if (!panel) return;

    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('open', open);
      panel.setAttribute('aria-hidden', String(!open));
      panel.inert = !open;
      if (label) label.textContent = open ? 'Hide the story' : 'Read the story';

      if (open) {
        setTimeout(() => {
          const rect = panel.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.7) {
            panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 350);
      }
    });
  });

  // ---------- Screenshot lightbox ----------
  const box = document.getElementById('lightbox');
  const boxImg = document.getElementById('lightboxImg');
  if (!box || !boxImg) return;
  let lastFocus = null;

  const openBox = (src, alt) => {
    lastFocus = document.activeElement;
    boxImg.src = src;
    boxImg.alt = alt || '';
    box.classList.add('is-open');
    box.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-lock');
    box.querySelector('.lightbox-close').focus();
  };
  const closeBox = () => {
    box.classList.remove('is-open');
    box.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-lock');
    if (lastFocus) lastFocus.focus();
  };

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const img = el.querySelector('img');
      openBox(el.getAttribute('data-lightbox'), img ? img.alt : '');
    });
  });
  box.addEventListener('click', (e) => {
    if (e.target === box || e.target.closest('.lightbox-close')) closeBox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && box.classList.contains('is-open')) closeBox();
  });
})();
