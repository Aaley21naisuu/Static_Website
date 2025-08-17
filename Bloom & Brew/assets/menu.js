/* assets/menu.js */
(function () {
  // ---------- tiny helpers ----------
  const q  = (s, el = document) => el.querySelector(s);
  const qa = (s, el = document) => [...el.querySelectorAll(s)];

  // Any of these classes will be treated as a "menu card"
  const CARD_SELECTOR = '.menu-card, .product-card, .menu-item';

  // ---------- simplified option presets (read-only) ----------
  // (no sugar; add-ons are names only; sizes have deltas so we can compute full prices)
  const PRESETS = {
    drinks: {
      size: [
        { label: 'Small',  delta: 0  },
        { label: 'Medium', delta: 30 },
        { label: 'Large',  delta: 60 }
      ],
      milk:   ['Whole', 'Skim', 'Soy', 'Almond', 'Oat'],
      addons: ['Extra shot', 'Vanilla syrup', 'Caramel syrup', 'Whipped cream']
    },
    teas: {
      size: [
        { label: 'Small',  delta: 0  },
        { label: 'Medium', delta: 20 },
        { label: 'Large',  delta: 40 }
      ],
      milk:   ['None', 'Whole', 'Skim', 'Soy', 'Oat'],
      addons: ['Boba pearls', 'Lemon slice', 'Honey']
    },
    snacks: {
      size:   [],
      milk:   [],
      addons: ['Warm it up', 'Chocolate drizzle']
    }
  };

  // ---------- category resolver (from tab id / container id) ----------
  const CATEGORY_FROM_ID = (id = '') => {
    const s = id.toLowerCase();
    if (s.includes('snack') || s.includes('pastr')) return 'snacks';
    if (s.includes('tea')) return 'teas';
    return 'drinks';
  };

  // ---------- extract data from a card ----------
  function cardInfo(card) {
    const name = (q('h3,h4,.title', card)?.textContent || '').trim();

    // grab first number in ".price" or ".price-val"
    const priceText = (q('.price,.price-val', card)?.textContent || '').trim();
    const m = priceText.replace(/[, ]/g, '').match(/(\d+(\.\d+)?)/);
    const price = m ? +m[1] : 0;

    const img  = q('img', card)?.getAttribute('src') || '';
    const desc = q('p', card)?.textContent?.trim() || '';

    // Optional per-item overrides via:
    // <script type="application/json" class="item-config">{ ... }</script>
    let config = null;
    const cfgEl = q('script.item-config', card);
    if (cfgEl) { try { config = JSON.parse(cfgEl.textContent); } catch {} }

    const tab = card.closest('.tab-content, [data-tab], section[id]');
    const cat = CATEGORY_FROM_ID(tab?.id || tab?.getAttribute?.('data-tab') || '');

    return { name, price, img, desc, config, category: cat };
  }

  // ---------- build simple, read-only groups ----------
  const mount = () => q('#infoGroups');

  // basePrice = item’s “From Rs. …” price so we can show full prices on sizes
  function buildGroups(category, cfg, basePrice) {
    const mountEl = mount();
    if (!mountEl) return;

    mountEl.innerHTML = '';
    const preset = PRESETS[category] || PRESETS.drinks;
    const use = {
      size:   (cfg && cfg.size)   || preset.size,
      milk:   (cfg && cfg.milk)   || preset.milk,
      addons: (cfg && cfg.addons) || preset.addons
    };

    // Sizes -> show full price (base + delta) as chips
    if (Array.isArray(use.size) && use.size.length) {
      const g = document.createElement('section');
      g.className = 'info-group';
      g.innerHTML = `<h4>Size</h4><div class="info-chips"></div>`;
      use.size.forEach(opt => {
        const delta = typeof opt === 'object' ? (opt.delta || 0) : 0;
        const label = typeof opt === 'object' ? opt.label : String(opt);
        const el = document.createElement('span');
        el.className = 'info-chip';
        el.innerHTML = `${label} <small>Rs. ${basePrice + delta}</small>`;
        g.querySelector('.info-chips').appendChild(el);
      });
      mountEl.appendChild(g);
    }

    // Milk -> chips only
    if (Array.isArray(use.milk) && use.milk.length) {
      const g = document.createElement('section');
      g.className = 'info-group';
      g.innerHTML = `<h4>Milk</h4><div class="info-chips"></div>`;
      use.milk.forEach(label => {
        const el = document.createElement('span');
        el.className = 'info-chip';
        el.textContent = label;
        g.querySelector('.info-chips').appendChild(el);
      });
      mountEl.appendChild(g);
    }

    // Add-ons -> chips only (no price)
    if (Array.isArray(use.addons) && use.addons.length) {
      const g = document.createElement('section');
      g.className = 'info-group';
      g.innerHTML = `<h4>Add-ons</h4><div class="info-chips"></div>`;
      use.addons.forEach(opt => {
        const label = typeof opt === 'object' ? opt.label : String(opt);
        const el = document.createElement('span');
        el.className = 'info-chip';
        el.textContent = label;
        g.querySelector('.info-chips').appendChild(el);
      });
      mountEl.appendChild(g);
    }
  }

  // ---------- modal wiring ----------
  function initMenuModal() {
    const modal   = q('#itemInfo');
    if (!modal) return; // not on this page

    const imgEl   = q('#infoImg');
    const titleEl = q('#infoTitle');
    const descEl  = q('#infoDesc');
    const priceEl = q('#infoPrice');

    const openModal = () => {
      modal.classList.add('show');
      document.body.classList.add('modal-open');
    };
    const closeModal = () => {
      modal.classList.remove('show');
      document.body.classList.remove('modal-open');
    };

    // Close buttons/backdrop
    const xBtn = q('.modal-close');
    if (xBtn) xBtn.addEventListener('click', closeModal);

    const closeBtn = q('#infoCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target.classList.contains('item-backdrop')) closeModal();
    });

    // Delegate clicks to any supported card
    document.addEventListener('click', (e) => {
      const card = e.target.closest(CARD_SELECTOR);
      if (!card) return;

      // Ignore clicks on links/buttons inside the card
      if (e.target.closest('button,a,[data-ignore-modal]')) return;

      const info = cardInfo(card);
      if (!info || !info.name) return;

      if (imgEl)   { imgEl.src = info.img || ''; imgEl.alt = info.name; }
      if (titleEl) titleEl.textContent = info.name;
      if (descEl)  descEl.textContent  = info.desc || '';
      if (priceEl) priceEl.textContent  = `Rs. ${info.price || 0}`;

      buildGroups(info.category, info.config, info.price || 0);
      openModal();
    });
  }

  // ---------- boot ----------
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMenuModal);
  } else {
    initMenuModal();
  }
})();
