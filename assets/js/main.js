/* ==========================================================================
   Garderobe — shared storefront data + interactions
   ========================================================================== */
(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const money = (value) => '$' + Number(value).toFixed(2);
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ESC[char]);

  /* ---------- Product catalogue (shared across every page) ---------- */
  const SITE_PRODUCTS = [
    {
      id: 'tee',
      name: 'Black T-shirt',
      price: 50,
      oldPrice: 60,
      category: 'T-Shirts',
      image: 'assets/img/product-tee.jpg',
      rating: 5,
      reviews: 2,
      badge: 'Sale',
      short: 'Heavyweight organic cotton, washed soft. A relaxed black tee that earns its place.',
      description: 'Cut from heavyweight organic cotton and garment-washed for an easy hand feel, this is the black tee that becomes the one you reach for. Relaxed through the body with a clean straight hem and a round graphic print at the chest.',
      details: ['100% organic cotton, 220 gsm', 'Relaxed fit with a straight hem', 'Cold wash, line dry', 'Made in small runs'],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'cap-washed',
      name: 'Washed Cap',
      price: 25,
      oldPrice: null,
      category: 'Accessories',
      image: 'assets/img/product-cap-washed.jpg',
      rating: 4,
      reviews: 12,
      badge: null,
      short: 'A weekend cap in garment-washed cotton, dyed for a lived-in grey.',
      description: 'Six soft panels, a curved brim and an adjustable back strap. The washed cotton gives it a broken-in feel from the first wear.',
      details: ['100% cotton twill', 'Adjustable metal clasp', 'Hand wash cold', 'One size fits most'],
      sizes: ['One Size']
    },
    {
      id: 'kicks',
      name: 'Color Sneakers',
      price: 50,
      oldPrice: 60,
      category: 'Sneakers',
      image: 'assets/img/product-kicks.jpg',
      rating: 4.5,
      reviews: 27,
      badge: 'Sale',
      short: 'A chunky colour-block runner with pastel panels and a cushioned sole.',
      description: 'Built for long days and louder outfits. The layered upper mixes pastel panels with a sculpted sole, while the padded collar keeps things comfortable.',
      details: ['Mixed leather and textile upper', 'Rubber cupsole', 'Cushioned footbed', 'Spot clean only'],
      sizes: ['36', '37', '38', '39', '40', '41', '42', '43', '44']
    },
    {
      id: 'bag',
      name: 'Elegant Bag',
      price: 50,
      oldPrice: null,
      category: 'Accessories',
      image: 'assets/img/category-accessories.jpg',
      rating: 4.5,
      reviews: 14,
      badge: null,
      short: 'A structured shoulder bag in soft blue leather with an antique-gold clasp.',
      description: 'Compact but considered: a soft leather body, a polished clasp and just enough room for the essentials. The slim strap sits comfortably on the shoulder.',
      details: ['Soft leather outer', 'Antique-gold hardware', 'Cotton-lined interior', 'Protective dust bag included'],
      sizes: ['One Size']
    },
    {
      id: 'sneakers',
      name: 'Court Sneakers',
      price: 50,
      oldPrice: null,
      category: 'Sneakers',
      image: 'assets/img/product-sneakers.jpg',
      rating: 4,
      reviews: 18,
      badge: null,
      short: 'A low-profile court sneaker in supple white leather.',
      description: 'The quiet everyday sneaker: a clean leather upper, a slim rubber sole and a silhouette that works with everything in the wardrobe.',
      details: ['Italian leather upper', 'Rubber sole', 'Cotton laces', 'Wipe clean with a soft cloth'],
      sizes: ['38', '39', '40', '41', '42', '43', '44', '45']
    },
    {
      id: 'watch',
      name: 'Quartz Watch',
      price: 50,
      oldPrice: 60,
      category: 'Accessories',
      image: 'assets/img/product-watch.jpg',
      rating: 5,
      reviews: 16,
      badge: 'Sale',
      short: 'A precise quartz movement in a brushed steel case with a brown leather strap.',
      description: 'Classic proportions, honest materials. A brushed steel case, a clean dial and a supple brown leather strap that only gets better with wear.',
      details: ['Japanese quartz movement', 'Stainless-steel case, 38 mm', 'Genuine leather strap', 'Water resistant to 3 ATM'],
      sizes: ['One Size']
    },
    {
      id: 'sunglasses',
      name: 'Retro Sunglasses',
      price: 55,
      oldPrice: 60,
      category: 'Accessories',
      image: 'assets/img/product-sunglasses.jpg',
      rating: 4.5,
      reviews: 21,
      badge: 'Sale',
      short: 'Retro square frames with smoke-gradient lenses and a lightweight build.',
      description: 'A modern take on a familiar shape. Lightweight acetate frames, smoke-gradient lenses and a comfortable fit for everyday wear.',
      details: ['Acetate frame', 'UV400 protection', 'Smoke-gradient lenses', 'Protective case included'],
      sizes: ['One Size']
    },
    {
      id: 'cap',
      name: 'Snapback Cap',
      price: 30,
      oldPrice: 45,
      category: 'Accessories',
      image: 'assets/img/product-cap.jpg',
      rating: 4.5,
      reviews: 24,
      badge: 'Sale',
      short: 'A clean six-panel cap with a soft, broken-in crown.',
      description: 'Six-panel construction in brushed cotton twill, with a lightly structured crown, a flat brim and an adjustable snapback closure.',
      details: ['Brushed cotton twill', 'Adjustable snapback', 'Spot clean only', 'One size fits most'],
      sizes: ['One Size']
    },
    {
      id: 'stonewall',
      name: 'Stonewall Sneakers',
      price: 60,
      oldPrice: 70,
      category: 'Sneakers',
      image: 'assets/img/product-stonewall.jpg',
      rating: 4,
      reviews: 11,
      badge: 'Sale',
      short: 'A tonal high-top with premium suede panels and a durable cupsole.',
      description: 'A substantial high-top built for long city days. The tonal upper mixes leather and suede, and the cupsole is made to take a beating.',
      details: ['Leather and suede upper', 'Rubber cupsole', 'Padded collar', 'Spot clean only'],
      sizes: ['39', '40', '41', '42', '43', '44', '45']
    }
  ];

  const catalog = new Map(SITE_PRODUCTS.map((product) => [product.id, product]));

  /* ---------- Sticky header ---------- */
  const header = $('#site-header');
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-stuck', window.scrollY > 56);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  let toastTimer = null;
  const toast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
  };

  /* ---------- Catalogue scan (for buttons added to a page by scripts) ---------- */
  const scanCatalog = () => {
    $$('[data-add]').forEach((button) => {
      const { id, name, price, image, category } = button.dataset;
      if (!id) return;
      if (!catalog.has(id)) {
        catalog.set(id, {
          id,
          name: name || 'Product',
          price: Number(price) || 0,
          image: image || '',
          category: category || 'Shop',
          rating: 5,
          reviews: 0,
          short: '',
          description: '',
          details: [],
          sizes: ['One Size']
        });
      }
    });
  };
  scanCatalog();

  /* ---------- Cart ---------- */
  const CART_KEY = 'garderobe-bag-v1';
  let cart = {};

  try {
    const stored = JSON.parse(window.localStorage.getItem(CART_KEY) || '{}');
    if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
      Object.keys(stored).forEach((id) => {
        const qty = Number(stored[id]);
        if (catalog.has(id) && Number.isFinite(qty) && qty > 0) {
          cart[id] = Math.floor(qty);
        }
      });
    }
  } catch (_) {
    cart = {};
  }

  const saveCart = () => {
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (_) { /* private mode */ }
  };

  const cartCount = () => Object.values(cart).reduce((total, qty) => total + qty, 0);

  const bumpBadges = () => {
    $$('.cart-count').forEach((badge) => {
      badge.classList.remove('bump');
      void badge.offsetWidth;
      badge.classList.add('bump');
    });
  };

  const renderCart = () => {
    const entries = Object.keys(cart)
      .map((id) => ({ ...catalog.get(id), qty: cart[id] }))
      .filter((item) => item.id);

    const count = cartCount();
    $$('[data-cart-count]').forEach((badge) => { badge.textContent = count; });
    const cartTrigger = $('.icon-btn--cart');
    if (cartTrigger) {
      cartTrigger.setAttribute('aria-label', count
        ? `Open shopping bag, ${count} item${count === 1 ? '' : 's'}`
        : 'Open shopping bag');
    }

    const itemsEl = $('#cart-items');
    const footEl = $('#cart-foot');
    const subtotalEl = $('#cart-subtotal');
    if (!itemsEl) return;

    if (!entries.length) {
      itemsEl.innerHTML = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5.5 8.5h13l1 12h-15l1-12Z"/><path d="M9 8.5v-2a3 3 0 0 1 6 0v2"/>
          </svg>
          <p>Your bag is empty — for now.</p>
          <button class="btn btn--outline" type="button" data-cart-shop>Start shopping</button>
        </div>`;
      if (footEl) footEl.hidden = true;
      return;
    }

    itemsEl.innerHTML = entries.map((item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" width="78" height="92" loading="lazy">
        <div>
          <p class="cart-item__name">${escapeHtml(item.name)}</p>
          <p class="cart-item__price">${money(item.price)}</p>
          <div class="cart-qty" role="group" aria-label="Quantity for ${escapeHtml(item.name)}">
            <button type="button" data-qty="dec" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span aria-live="polite">${item.qty}</span>
            <button type="button" data-qty="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="cart-remove" type="button" data-remove data-id="${item.id}" aria-label="Remove ${escapeHtml(item.name)}">Remove</button>
      </div>`).join('');

    if (footEl) footEl.hidden = false;
    if (subtotalEl) {
      subtotalEl.textContent = money(entries.reduce((total, item) => total + item.price * item.qty, 0));
    }
  };

  const addToCart = (id, quantity = 1) => {
    if (!catalog.has(id)) return;
    const amount = Math.max(1, Math.floor(Number(quantity) || 1));
    cart[id] = (cart[id] || 0) + amount;
    saveCart();
    renderCart();
    bumpBadges();
    toast(amount > 1
      ? `${catalog.get(id).name} × ${amount} added to your bag.`
      : `${catalog.get(id).name} added to your bag.`);
  };

  document.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add]');
    if (addButton) {
      event.preventDefault();
      addToCart(addButton.dataset.id);
    }
  });

  /* ---------- Product cards link to their detail page ---------- */
  document.addEventListener('click', (event) => {
    const card = event.target.closest('.product-card, .sale-card');
    if (!card || event.target.closest('button, a')) return;
    const add = card.querySelector('[data-add]');
    if (!add) return;
    window.location.href = `product.html?id=${encodeURIComponent(add.dataset.id)}`;
  });

  const cartItemsEl = $('#cart-items');
  if (cartItemsEl) {
    cartItemsEl.addEventListener('click', (event) => {
      const qtyButton = event.target.closest('[data-qty]');
      if (qtyButton) {
        const id = qtyButton.dataset.id;
        if (!cart[id]) return;
        if (qtyButton.dataset.qty === 'inc') {
          cart[id] += 1;
        } else {
          cart[id] -= 1;
          if (cart[id] <= 0) delete cart[id];
        }
        saveCart();
        renderCart();
        return;
      }

      const removeButton = event.target.closest('[data-remove]');
      if (removeButton) {
        const id = removeButton.dataset.id;
        if (id) {
          delete cart[id];
          saveCart();
          renderCart();
          toast('Removed from your bag.');
        }
        return;
      }

      if (event.target.closest('[data-cart-shop]')) {
        closePanel();
        const target = $('#arrivals');
        if (target) {
          window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 160);
        } else {
          window.location.href = 'products.html';
        }
      }
    });
  }

  const checkoutButton = $('#checkout-btn');
  if (checkoutButton) {
    checkoutButton.addEventListener('click', () => {
      toast('Checkout is disabled in this design demo.');
    });
  }

  /* ---------- Overlays ---------- */
  const panels = {
    search: $('#search-panel'),
    menu: $('#menu-panel'),
    cart: $('#cart-panel')
  };

  let activePanel = null;
  let lastFocus = null;

  const lockScroll = () => {
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    document.body.classList.add('no-scroll');
  };

  const unlockScroll = () => {
    document.body.classList.remove('no-scroll');
    document.body.style.paddingRight = '';
  };

  const openPanel = (name, trigger) => {
    const panel = panels[name];
    if (!panel) return;

    Object.entries(panels).forEach(([key, element]) => {
      if (!element) return;
      if (key !== name) {
        element.classList.remove('is-open');
        element.setAttribute('aria-hidden', 'true');
      }
    });

    lastFocus = trigger && typeof trigger.focus === 'function' ? trigger : document.activeElement;
    activePanel = name;
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    lockScroll();

    if (name === 'cart') renderCart();
    if (name === 'search') {
      const input = $('#search-input');
      const results = $('#search-results');
      if (results) results.innerHTML = '';
      window.setTimeout(() => { if (input) input.focus(); }, 140);
    } else {
      const focusTarget = panel.querySelector('.overlay__close, .mobile-nav a, button');
      window.setTimeout(() => {
        if (focusTarget && panel.classList.contains('is-open')) {
          focusTarget.focus({ preventScroll: true });
        }
      }, 140);
    }
  };

  const closePanel = () => {
    if (!activePanel) {
      unlockScroll();
      return;
    }
    const panel = panels[activePanel];
    if (panel) {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
    }
    activePanel = null;
    unlockScroll();
    if (lastFocus && document.contains(lastFocus)) {
      lastFocus.focus({ preventScroll: true });
    }
    lastFocus = null;
  };

  document.addEventListener('click', (event) => {
    const opener = event.target.closest('[data-open]');
    if (opener) {
      const name = opener.dataset.open;
      if (name in panels) {
        event.preventDefault();
        openPanel(name, opener);
      }
    }

    const closer = event.target.closest('[data-close]');
    if (closer) {
      event.preventDefault();
      closePanel();
    }

    const demoLink = event.target.closest('[data-demo]');
    if (demoLink) {
      event.preventDefault();
      toast(`${demoLink.dataset.demo} is part of the visual demo.`);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closePanel();

    if (event.key === 'Tab' && activePanel && panels[activePanel]) {
      const panel = panels[activePanel];
      const focusables = Array.from(panel.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
      )).filter((element) => element.getClientRects().length > 0);
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- More dropdown ---------- */
  const moreWrap = $('.has-sub');
  const moreButton = $('.main-nav__link--button');
  if (moreWrap && moreButton) {
    moreButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = moreWrap.classList.toggle('is-open');
      moreButton.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (event) => {
      if (!moreWrap.contains(event.target)) {
        moreWrap.classList.remove('is-open');
        moreButton.setAttribute('aria-expanded', 'false');
      }
    });

    $$('#more-menu a').forEach((link) => {
      link.addEventListener('click', () => {
        moreWrap.classList.remove('is-open');
        moreButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Search ---------- */
  const searchInput = $('#search-input');
  const searchResults = $('#search-results');
  const searchForm = $('#search-form');
  const uniqueProducts = SITE_PRODUCTS;

  const renderSearch = (query) => {
    if (!searchInput || !searchResults) return;
    const term = query.trim().toLowerCase();
    if (!term) {
      searchResults.innerHTML = '';
      return;
    }

    const matches = uniqueProducts
      .filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(term))
      .slice(0, 6);

    if (!matches.length) {
      searchResults.innerHTML = `<p class="search-empty">No products found for “${escapeHtml(query.trim())}”. Try “cap”, “shirt” or “watch”.</p>`;
      return;
    }

    searchResults.innerHTML = matches.map((product) => `
      <button class="search-result" type="button" data-goto="${product.id}">
        <img src="${product.image}" alt="" width="54" height="64" loading="lazy">
        <span>
          <span class="search-result__name">${escapeHtml(product.name)}</span>
          <span class="search-result__meta">${escapeHtml(product.category)} · ${money(product.price)}</span>
        </span>
      </button>`).join('');
  };

  if (searchInput) {
    searchInput.addEventListener('input', () => renderSearch(searchInput.value));
  }

  if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!searchInput) return;
      if (!searchInput.value.trim()) {
        searchInput.focus();
        return;
      }
      const firstMatch = searchResults ? searchResults.querySelector('.search-result') : null;
      if (firstMatch) {
        firstMatch.click();
      } else {
        toast(`No matches for “${searchInput.value.trim()}”.`);
      }
    });
  }

  if (searchResults) {
    searchResults.addEventListener('click', (event) => {
      const result = event.target.closest('[data-goto]');
      if (!result) return;
      const id = result.dataset.goto;
      const addButton = Array.from(document.querySelectorAll('[data-add]')).find((button) => button.dataset.id === id);
      const card = addButton ? addButton.closest('.product-card, .sale-card') : null;
      closePanel();

      if (card) {
        window.setTimeout(() => {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.classList.add('is-highlighted');
          window.setTimeout(() => card.classList.remove('is-highlighted'), 2200);
        }, 220);
      } else {
        window.location.href = `product.html?id=${encodeURIComponent(id)}`;
      }
    });
  }

  /* ---------- Newsletter ---------- */
  const newsletterForm = $('#newsletter-form');
  const newsletterEmail = $('#newsletter-email');
  const newsletterNote = $('#newsletter-note');

  if (newsletterForm && newsletterEmail && newsletterNote) {
    newsletterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = newsletterEmail.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      if (!valid) {
        newsletterNote.textContent = 'Please enter a valid email address.';
        newsletterNote.classList.add('is-error');
        newsletterEmail.focus();
        return;
      }

      newsletterNote.classList.remove('is-error');
      newsletterNote.textContent = "Thank you — you're on the list. Watch your inbox.";
      newsletterForm.reset();
      toast('Welcome to the list.');
    });

    newsletterEmail.addEventListener('input', () => {
      if (newsletterNote.classList.contains('is-error')) {
        newsletterNote.textContent = '';
        newsletterNote.classList.remove('is-error');
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-in'));
  }

  /* ---------- Shared API for page scripts ---------- */
  window.Garderobe = {
    products: SITE_PRODUCTS,
    getProduct: (id) => catalog.get(id),
    addToCart,
    scanCatalog,
    money,
    toast,
    openPanel: (name) => openPanel(name, document.activeElement),
    closePanel
  };

  /* ---------- Misc ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  renderCart();
})();
