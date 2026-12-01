// misc.js — tap/click toggles a piece's details box (hover/focus already show it). Click elsewhere or Esc closes.
const pieces = document.querySelectorAll('.piece');
const closeAll = except => pieces.forEach(p => p !== except && p.classList.remove('is-open'));
pieces.forEach(p => p.addEventListener('click', e => { e.stopPropagation(); closeAll(p); p.classList.toggle('is-open'); }));
document.addEventListener('click', () => closeAll());
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
