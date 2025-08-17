// assets/ui.js — carousels + event modal

// simple horizontal scroller with prev/next buttons
function makeScroller(sectionSel, viewportSel, prevSel, nextSel){
  const section = document.querySelector(sectionSel);
  if (!section) return;
  const viewport = section.querySelector(viewportSel);
  const prev = section.querySelector(prevSel);
  const next = section.querySelector(nextSel);
  if (!viewport) return;

  const step = () => Math.max(240, Math.floor(viewport.clientWidth * 0.9));
  prev?.addEventListener('click', () => viewport.scrollBy({ left: -step(), behavior: 'smooth' }));
  next?.addEventListener('click', () => viewport.scrollBy({ left:  step(), behavior: 'smooth' }));
}

// wire scrollers (call only on pages that have them)
makeScroller('.top-selling', '.ts-viewport', '.ts-btn.prev', '.ts-btn.next');
makeScroller('.workshops', '.wk-viewport', '.wk-prev', '.wk-next');

// Event details modal (shared with events.html if you include this file there too)
(() => {
  const modal = document.getElementById('eventModal');
  if (!modal) return;

  const img   = modal.querySelector('#evImg');
  const title = modal.querySelector('#evTitle');
  const date  = modal.querySelector('#evDate');
  const desc  = modal.querySelector('#evDesc');

  function openModal(data){
    if (img)   { img.src = data.img || ''; img.alt = data.title || ''; }
    if (title) { title.textContent = data.title || ''; }
    if (date)  { date.textContent  = data.date || ''; }
    if (desc)  { desc.textContent  = data.desc || ''; }
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
    modal.querySelector('[data-close]')?.focus();
    document.body.classList.add('modal-open');
  }
  function closeModal(){
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
    document.body.classList.remove('modal-open');
  }

  modal.addEventListener('click', e => {
    if (e.target.matches('[data-close]') || e.target.classList.contains('item-backdrop')) closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('show')) closeModal(); });

  // Only the "View Details" buttons open it
  document.querySelectorAll('.workshops .event-details-btn, .events-grid .event-details-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('[data-title]');
      openModal({
        title: card?.dataset.title || card?.querySelector('h3')?.textContent?.trim(),
        date : card?.dataset.date  || card?.querySelector('.wk-date')?.textContent?.replace('Date:','').trim(),
        desc : card?.dataset.desc  || card?.querySelector('p:nth-of-type(2)')?.textContent?.trim(),
        img  : card?.dataset.img   || card?.querySelector('img')?.src
      });
    });
  });
})();
