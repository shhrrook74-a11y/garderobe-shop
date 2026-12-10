/* Product detail — reads ?id= and fills the shared product template. */
(() => {
  'use strict';

  const api = window.Garderobe;
  if (!api || !api.products) return;

  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('id') || 'tee';
  const product = api.getProduct(requested) || api.getProduct('tee') || api.products[0];

  const stars = (rating) => `
    <span class="stars" aria-label="Rated ${rating} out of 5">
      <span class="stars__base" aria-hidden="true">★★★★★</span>
      <span class="stars__fill" style="width:${(rating / 5) * 100}%" aria-hidden="true">★★★★★</span>
    </span>`;

  const price = (item, className = '') => {
    const old = item.oldPrice ? ` <del>${api.money(item.oldPrice)}</del>` : '';
    return `<span class="${className}">${api.money(item.price)}</span>${old}`;
  };

  const setText = (id, text) => {
    const el = $(id);
    if (el) el.textContent = text;
  };

  document.title = `${product.name} — Garderobe`;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.content = `${product.name} — ${product.short} Shop the full Garderobe edit.`;
  }
  setText('pdp-title', product.name);
  setText('pdp-crumb', product.name);
  setText('pdp-short', product.short);
  setText('pdp-description', product.description);
  setText('pdp-rating-value', `${product.rating.toFixed(1)} / 5 · ${product.reviews} reviews`);

  const categoryLink = $('pdp-category-link');
  if (categoryLink) {
    categoryLink.textContent = product.category;
    categoryLink.href = `products.html?category=${encodeURIComponent(product.category)}`;
  }

  const starsEl = $('pdp-stars');
  if (starsEl) starsEl.innerHTML = stars(product.rating);

  const priceEl = $('pdp-price');
  if (priceEl) priceEl.innerHTML = price(product);

  const badge = $('pdp-badge');
  if (badge) {
    if (product.oldPrice) {
      badge.hidden = false;
      badge.textContent = 'Sale';
    } else {
      badge.hidden = true;
    }
  }

  const img = $('pdp-image');
  if (img) {
    img.src = product.image;
    img.alt = `${product.name} — ${product.category}`;
  }

  const sizesWrap = $('pdp-sizes');
  const sizeLabel = $('pdp-size-selected');
  if (sizesWrap) {
    sizesWrap.innerHTML = product.sizes.map((size, index) => `
      <button class="size-chip${index === 0 ? ' is-active' : ''}" type="button" data-size="${size}" aria-pressed="${index === 0}">${size}</button>
    `).join('');
    if (sizeLabel) sizeLabel.textContent = product.sizes[0];
    sizesWrap.addEventListener('click', (event) => {
      const button = event.target.closest('[data-size]');
      if (!button) return;
      sizesWrap.querySelectorAll('[data-size]').forEach((chip) => {
        const active = chip === button;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      });
      if (sizeLabel) sizeLabel.textContent = button.dataset.size;
    });
  }

  const addButton = $('pdp-add');
  if (addButton) {
    addButton.dataset.id = product.id;
    addButton.dataset.name = product.name;
    addButton.dataset.price = String(product.price);
    addButton.dataset.image = product.image;
    addButton.dataset.category = product.category;
    addButton.textContent = 'Add to cart';
  }

  const detailsList = $('pdp-details-list');
  if (detailsList) {
    detailsList.innerHTML = product.details.map((detail) => `<li>${detail}</li>`).join('');
  }

  /* Gallery crops */
  const views = [
    { label: 'Studio view', position: '50% 50%' },
    { label: 'Detail view', position: '50% 26%' },
    { label: 'Texture view', position: '50% 74%' }
  ];
  const thumbs = $('pdp-thumbs');
  const caption = $('pdp-caption');
  if (thumbs && img) {
    thumbs.innerHTML = views.map((view, index) => `
      <button class="pdp-thumb${index === 0 ? ' is-active' : ''}" type="button" data-position="${view.position}" aria-label="${view.label}" aria-pressed="${index === 0}">
        <img src="${product.image}" alt="" style="object-position:${view.position}" loading="lazy">
      </button>
    `).join('');

    if (caption) caption.textContent = `${product.name} — ${views[0].label}`;

    thumbs.addEventListener('click', (event) => {
      const button = event.target.closest('.pdp-thumb');
      if (!button) return;
      const view = views.find((item) => item.position === button.dataset.position) || views[0];
      img.style.objectPosition = view.position;
      if (caption) caption.textContent = `${product.name} — ${view.label}`;
      thumbs.querySelectorAll('.pdp-thumb').forEach((thumb) => {
        const active = thumb === button;
        thumb.classList.toggle('is-active', active);
        thumb.setAttribute('aria-pressed', String(active));
      });
    });
  }

  /* Related products */
  const relatedGrid = $('related-grid');
  if (relatedGrid) {
    const others = api.products.filter((item) => item.id !== product.id);
    const sameCategory = others.filter((item) => item.category === product.category);
    const rest = others.filter((item) => item.category !== product.category);
    const related = [...sameCategory, ...rest].slice(0, 3);

    relatedGrid.innerHTML = related.map((item) => `
      <article class="product-card">
        <div class="product-card__media">
          ${item.oldPrice ? '<span class="badge">Sale</span>' : ''}
          <a href="product.html?id=${item.id}" aria-label="View ${item.name}">
            <img src="${item.image}" alt="${item.name}" width="1000" height="1200" loading="lazy">
          </a>
        </div>
        <div class="product-card__body">
          <h3 class="product-card__title"><a href="product.html?id=${item.id}">${item.name}</a></h3>
          <p class="price">${price(item)}</p>
          ${stars(item.rating)}
          <p class="product-card__cat">${item.category}</p>
          <button class="btn btn--cart" type="button"
            data-add data-id="${item.id}" data-name="${item.name}" data-price="${item.price}"
            data-image="${item.image}" data-category="${item.category}">Add to cart</button>
        </div>
      </article>`).join('');
  }

  if (typeof api.scanCatalog === 'function') api.scanCatalog();
})();
