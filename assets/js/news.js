/* News page — progressively reveal the archive. */
(() => {
  'use strict';

  const button = document.getElementById('load-more-news');
  if (!button) return;

  const hiddenCards = Array.from(document.querySelectorAll('.journal-card[data-news-extra]'));

  button.addEventListener('click', () => {
    hiddenCards.forEach((card, index) => {
      window.setTimeout(() => {
        card.hidden = false;
        card.classList.add('is-in');
      }, index * 90);
    });
    button.setAttribute('aria-expanded', 'true');
    button.hidden = true;
  });
})();
