/* assets/shop.js */
(function () {
  const modal = document.getElementById('itemModal');
  const dialog = modal?.querySelector('.item-dialog');
  const imgEl = modal?.querySelector('.item-media img');
  const titleEl = modal?.querySelector('.item-body h3');
  const descEl = modal?.querySelector('.item-body .muted');
  const specsEl = modal?.querySelector('#specs');
  const priceEl = modal?.querySelector('.price-val');

  let lastFocus = null;

  function money(n) {
    const v = Number(n || 0);
    return `$ ${v.toLocaleString('en-US')}`;
  }

  function openFromCard(card) {
    if (!modal || !card) return;

    const name = card.querySelector('h3')?.textContent?.trim() || 'Item';
    const imgSrc = card.querySelector('img')?.src || '';
    const imgAlt = card.querySelector('img')?.alt || name;
    const desc = card.getAttribute('data-desc') || '';
    const water = card.getAttribute('data-water') || '—';
    const sun = card.getAttribute('data-sun') || '—';
    const care = card.getAttribute('data-care') || '—';
    const sizeinfo = card.getAttribute('data-sizeinfo') || '—';
    const price = card.getAttribute('data-price') || '0';

    if (imgEl) { imgEl.src = imgSrc; imgEl.alt = imgAlt; }
    if (titleEl) titleEl.textContent = name;
    if (descEl) descEl.textContent = desc;
    if (priceEl) priceEl.textContent = money(price);

    if (specsEl) {
      specsEl.innerHTML = `
        <div class="spec-row"><strong>Sunlight</strong><span>${sun}</span></div>
        <div class="spec-row"><strong>Water</strong><span>${water}</span></div>
        <div class="spec-row"><strong>Care</strong><span>${care}</span></div>
        <div class="spec-row"><strong>Size</strong><span>${sizeinfo}</span></div>
      `;
    }

    lastFocus = document.activeElement;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    dialog?.focus();
  }

  function closeModal() {
    modal?.classList.remove('show');
    modal?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  // Open only from "View Details" buttons
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.view-details');
    if (btn) {
      const card = btn.closest('.product-card');
      e.preventDefault();
      openFromCard(card);
      return;
    }
    if (e.target.matches('[data-close]')) {
      e.preventDefault();
      closeModal();
    }
  });

  // Esc to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('show')) {
      e.preventDefault();
      closeModal();
    }
  });
})();
