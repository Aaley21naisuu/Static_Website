// script.js

// Smooth scroll for menu links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Newsletter form alert
document.querySelector('#newsletter-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Thanks for joining the Plant Party 🌱!");
    this.reset();
});


document.addEventListener('DOMContentLoaded', () => {
  const viewport = document.querySelector('.ts-viewport');
  const track = document.querySelector('.ts-track');
  const prev = document.querySelector('.ts-btn.prev');
  const next = document.querySelector('.ts-btn.next');

  if(!viewport) return;

  // amount to scroll = width of ~2 cards
  const card = track.querySelector('.ts-card');
  const step = card ? (card.getBoundingClientRect().width + 16) * 2 : 400;

  function scrollByAmount(dir){
    viewport.scrollBy({ left: dir * step, behavior: 'smooth' });
  }

  prev.addEventListener('click', () => scrollByAmount(-1));
  next.addEventListener('click', () => scrollByAmount(1));

  // keyboard support when viewport is focused
  viewport.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowRight') { e.preventDefault(); scrollByAmount(1); }
    if(e.key === 'ArrowLeft')  { e.preventDefault(); scrollByAmount(-1); }
  });
});



