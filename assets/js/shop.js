/* Shop page — category + price filtering, sorting, result count. */
(() => {
  'use strict';

  const grid = document.getElementById('shop-grid');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.shop-card'));
  const categoryButtons = Array.from(document.querySelectorAll('[data-filter-category]'));
  const minRange = document.getElementById('price-min');
  const maxRange = document.getElementById('price-max');
  const minLabel = document.getElementById('price-min-value');
  const maxLabel = document.getElementById('price-max-value');
  const slider = document.getElementById('price-slider');
  const sortSelect = document.getElementById('shop-sort');
  const countEl = document.getElementById('shop-result-count');
  const emptyEl = document.getElementById('shop-empty');
  const resetButton = document.getElementById('shop-reset');

  const total = cards.length;
  let category = 'All';
  let minPrice = 0;
  let maxPrice = 70;
  let sort = 'featured';

  const money = (value) => '$' + Number(value).toFixed(0);

  const readQueryCategory = () => {
    const params = new URLSearchParams(window.location.search);
    const value = params.get('category');
    if (!value) return;
    const match = categoryButtons.find((button) => button.dataset.filterCategory.toLowerCase() === value.toLowerCase());
    if (match) category = match.dataset.filterCategory;
  };

  const paintSlider = () => {
    if (!slider || !minRange || !maxRange) return;
    const min = Number(minRange.value);
    const max = Number(maxRange.value);
    const range = Number(maxRange.max) - Number(minRange.min) || 1;
    slider.style.setProperty('--range-start', `${((min - Number(minRange.min)) / range) * 100}%`);
    slider.style.setProperty('--range-end', `${((max - Number(minRange.min)) / range) * 100}%`);
  };

  const apply = () => {
    let visible = 0;

    cards.forEach((card) => {
      const cardCategory = card.dataset.category || '';
      const price = Number(card.dataset.price || 0);
      const inCategory = category === 'All' || cardCategory === category;
      const inPrice = price >= minPrice && price <= maxPrice;
      const show = inCategory && inPrice;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (countEl) countEl.textContent = String(visible);
    if (emptyEl) emptyEl.hidden = visible !== 0;

    const sliderWrap = document.getElementById('shop-filters');
    if (sliderWrap) sliderWrap.dataset.active = String(category !== 'All' || minPrice > 0 || maxPrice < 70);
  };

  const sortCards = () => {
    const sorted = [...cards].sort((a, b) => {
      if (sort === 'price-asc') return Number(a.dataset.price) - Number(b.dataset.price);
      if (sort === 'price-desc') return Number(b.dataset.price) - Number(a.dataset.price);
      if (sort === 'name-asc') return (a.dataset.name || '').localeCompare(b.dataset.name || '');
      return Number(a.dataset.order || 0) - Number(b.dataset.order || 0);
    });
    sorted.forEach((card) => grid.appendChild(card));
  };

  categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      category = button.dataset.filterCategory;
      categoryButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      apply();
    });
  });

  const onRange = (event) => {
    let min = Number(minRange.value);
    let max = Number(maxRange.value);
    if (min > max - 1) {
      if (event.target === minRange) min = max - 1;
      else max = min + 1;
      minRange.value = String(min);
      maxRange.value = String(max);
    }
    minPrice = min;
    maxPrice = max;
    if (minLabel) minLabel.textContent = money(min);
    if (maxLabel) maxLabel.textContent = money(max);
    paintSlider();
    apply();
  };

  if (minRange && maxRange) {
    minRange.addEventListener('input', onRange);
    maxRange.addEventListener('input', onRange);
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      sort = sortSelect.value;
      sortCards();
      apply();
    });
  }

  if (resetButton) {
    resetButton.addEventListener('click', () => {
      category = 'All';
      minPrice = 0;
      maxPrice = 70;
      if (minRange) minRange.value = '0';
      if (maxRange) maxRange.value = '70';
      if (minLabel) minLabel.textContent = '$0';
      if (maxLabel) maxLabel.textContent = '$70';
      if (sortSelect) sortSelect.value = 'featured';
      sort = 'featured';
      sortCards();
      categoryButtons.forEach((item) => {
        const active = item.dataset.filterCategory === 'All';
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      paintSlider();
      apply();
    });
  }

  readQueryCategory();
  categoryButtons.forEach((item) => {
    const active = item.dataset.filterCategory === category;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  paintSlider();
  apply();
})();
