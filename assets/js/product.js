/* Product detail — three-column reference layout, live catalogue data. */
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

  const priceLine = (item) => {
    const old = item.oldPrice ? ` <del>${api.money(item.oldPrice)}</del>` : '';
    return `<span>${api.money(item.price)}</span>${old}`;
  };

  const categoryUrl = `products.html?category=${encodeURIComponent(product.category)}`;

  /* ---------- Page content ---------- */
  document.title = `${product.name} — Garderobe`;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.content = `${product.name} — ${product.short} Shop the full Garderobe edit.`;
  }

  $('pdp-title').textContent = product.name;
  $('pdp-crumb').textContent = product.name;

  const categoryCrumb = $('pdp-category-crumb');
  categoryCrumb.textContent = product.category;
  categoryCrumb.href = categoryUrl;

  const categoryLink = $('pdp-category-link');
  categoryLink.textContent = product.category;
  categoryLink.href = categoryUrl;

  $('pdp-stars').innerHTML = stars(product.rating);
  $('pdp-rating-count').textContent = `(${product.reviews} customer review${product.reviews === 1 ? '' : 's'})`;
  $('pdp-price').innerHTML = priceLine(product);

  const badge = $('pdp-badge');
  badge.hidden = !product.oldPrice;
  if (product.oldPrice) badge.textContent = 'Sale';

  const image = $('pdp-image');
  image.src = product.image;
  image.alt = product.name;

  const paragraphs = [
    product.description,
    `Made in small runs from materials chosen for the way they wear — ${product.details[0] ? product.details[0].toLowerCase() : 'natural fibres'} and ${product.details[1] ? product.details[1].toLowerCase() : 'honest construction'}.`,
    'Delivered in recycled packaging, with complimentary shipping over $80 and 30-day returns on unworn pieces.'
  ];

  $('pdp-description').innerHTML = paragraphs.map((text) => `<p>${text}</p>`).join('');
  $('pdp-tab-description').innerHTML = `
    <p>${product.description}</p>
    <p>${paragraphs[1]}</p>
    <ul>${product.details.map((detail) => `<li>${detail}</li>`).join('')}</ul>`;

  $('pdp-review-count').textContent = product.reviews;
  $('pdp-reviews-heading').textContent = `${product.reviews} review${product.reviews === 1 ? '' : 's'} for ${product.name}`;

  const reviews = [
    {
      name: 'Jane Blayck',
      date: 'March 12, 2026',
      rating: 5,
      text: "The weight is perfect — heavy enough to feel considered, but it still falls softly. I've worn it twice a week since it arrived."
    },
    {
      name: 'Noah Bennett',
      date: 'February 28, 2026',
      rating: 5,
      text: 'A clean, boxy fit and the print is subtle in person. The collar has held up well after several washes.'
    }
  ];

  $('pdp-reviews').innerHTML = reviews.map((review) => `
    <article class="review-item">
      <div class="review-item__head">
        <span>${review.name}</span>
        <span class="review-item__meta">${review.date}</span>
      </div>
      ${stars(review.rating)}
      <p>${review.text}</p>
    </article>`).join('');

  /* ---------- Quantity + add to cart ---------- */
  const addButton = $('pdp-add');
  addButton.dataset.id = product.id;
  addButton.dataset.name = product.name;
  addButton.dataset.price = String(product.price);
  addButton.dataset.image = product.image;
  addButton.dataset.category = product.category;

  let quantity = 1;
  const minQty = 1;
  const maxQty = 10;
  const qtyValue = $('qty-value');
  const qtyMinus = $('qty-minus');
  const qtyPlus = $('qty-plus');

  const paintQty = () => {
    qtyValue.textContent = quantity;
    qtyMinus.disabled = quantity <= minQty;
    qtyPlus.disabled = quantity >= maxQty;
  };

  qtyMinus.addEventListener('click', () => {
    quantity = Math.max(minQty, quantity - 1);
    paintQty();
  });

  qtyPlus.addEventListener('click', () => {
    quantity = Math.min(maxQty, quantity + 1);
    paintQty();
  });

  paintQty();

  addButton.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    api.addToCart(product.id, quantity);
  });

  /* ---------- Top rated products ---------- */
  const ratedList = $('pdp-top-rated');
  const ratedIds = ['tee', 'watch', 'kicks', 'cap', 'sneakers'];

  ratedList.innerHTML = ratedIds
    .map((id) => api.getProduct(id))
    .filter(Boolean)
    .map((item) => `
      <a class="rated-item" href="product.html?id=${item.id}">
        <span class="rated-item__media">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </span>
        <span class="rated-item__body">
          <span class="rated-item__name">${item.name}</span>
          ${stars(item.rating)}
          <span class="rated-item__price">${priceLine(item)}</span>
        </span>
      </a>`).join('');

  /* ---------- Tabs ---------- */
  const tabs = Array.from(document.querySelectorAll('.product-tab'));
  const panels = {
    description: $('panel-description'),
    reviews: $('panel-reviews')
  };

  const activateTab = (name) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.tab === name;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    Object.entries(panels).forEach(([key, panel]) => {
      if (panel) panel.hidden = key !== name;
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab.dataset.tab));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const next = tabs[(index + direction + tabs.length) % tabs.length];
      next.focus();
      activateTab(next.dataset.tab);
    });
  });

  /* ---------- Image lightbox ---------- */
  const lightbox = $('pdp-lightbox');
  const lightboxImage = $('pdp-lightbox-image');
  const lightboxClose = $('pdp-lightbox-close');
  const zoom = $('pdp-zoom');

  const openLightbox = () => {
    lightboxImage.src = product.image;
    lightboxImage.alt = product.name;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    zoom.focus();
  };

  zoom.addEventListener('click', openLightbox);
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });
})();
