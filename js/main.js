/* Kidpova website: draws the wordmark's star tag. */
(function () {
  'use strict';

  /* ---------- Wordmark ----------
     Pova's yellow star tag (from the collar) is the dot of the "i", as in the app's wordmark. */
  var STAR = '<svg viewBox="-11 -11 22 21" aria-hidden="true" focusable="false">' +
    '<path d="M0-9.5 2.47-3.4 9.04-2.94 3.99 1.3 5.58 7.69 0 4.2-5.58 7.69-3.99 1.3-9.04-2.94-2.47-3.4Z" fill="#FFDD3C" stroke="#0868BE" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<ellipse cx="-1.6" cy="-2.6" rx="1.7" ry="1.1" fill="#FFF7B5"/></svg>';
  document.querySelectorAll('.wm .i').forEach(function (el) { el.insertAdjacentHTML('beforeend', STAR); });

  /* ---------- Phone menu: close after a choice, a click outside or Escape ---------- */
  var menu = document.querySelector('.menu');
  if (menu) {
    document.addEventListener('click', function (e) { if (!menu.querySelector('summary').contains(e.target)) menu.open = false; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
  }

  /* ---------- Peek inside: arrows ---------- */
  var row = document.querySelector('.peek-row'), arrows = document.querySelector('.peek-nav');
  if (row && arrows) {
    arrows.hidden = false;
    arrows.querySelectorAll('button').forEach(function (b, i) {
      b.addEventListener('click', function () { row.scrollBy({ left: (i ? 1 : -1) * 456, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
    });
  }
})();
