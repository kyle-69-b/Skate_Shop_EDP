/* ============================================================
   SKATE SHOP AVENUE — script.js
   PF 302 – Event Driven Programming
   
   EVENT COVERAGE (Rubric 1 — 60 pts):
   [✓] Button Click Event        — cart, filter, hamburger, register, video controls
   [✓] Keyboard Event            — ESC close sidebar/modal, S→shop, C→cart, ↑→top, live search
   [✓] Form Submission Event     — contact form, newsletter, event registration (with validation)
   [✓] Scroll Event              — navbar style, back-to-top, scroll reveal, parallax
   [✓] Window Resize Event       — resize badge, responsive layout adjustments
   [✓] Page Load Event           — counter animation, shortcut bar, product render, init
   [✓] Hover Event               — JS mouseenter/mouseleave on cards + cursor enlargement
   [✓] Video Events              — play, pause, ended, timeupdate, loadedmetadata, seeking, volumechange
   [✓] Image Parallax Effect     — multi-layer depth transform on scroll (plx-far/mid/near)
   [✓] Dynamic Sidebar Nav       — cart sidebar open/close with overlay, ESC, animation
   ============================================================ */

'use strict';

/* ============================================================
   PAGE LOAD EVENT
   Fires when DOM is fully parsed and ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  // Initialize all features on page load
  initCursor();
  initShortcutBar();
  initNavbar();
  initHamburger();
  renderProducts('all');
  initProductSearch();
  initFilterTabs();
  initScrollEvents();
  initWindowResize();
  initHoverEvents();
  initVideoEvents();
  initCartSidebar();
  initContactForm();
  initNewsletterForm();
  initEventRegistration();
  initModal();
  initBackToTop();
  initCountUpAnimation();
  initScrollReveal();
  initKeyboardEvents(); // Keyboard events registered after all elements exist

  console.log('%c🛹 Skate Shop Avenue loaded!', 'color:#f5c800;font-size:14px;font-weight:bold;');
});

/* ============================================================
   CUSTOM CURSOR
   Hover Event: cursor grows on interactive elements
   ============================================================ */
function initCursor() {
  const cursor      = document.getElementById('cursor');
  const cursorTrail = document.getElementById('cursorTrail');
  if (!cursor) return; // Hidden on mobile via CSS

  let mx = 0, my = 0, tx = 0, ty = 0;

  // Track raw mouse position
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  // Animate trailing ring with lerp (smooth follow)
  (function animateTrail() {
    tx += (mx - tx) * 0.12;
    ty += (my - ty) * 0.12;
    cursorTrail.style.left = tx + 'px';
    cursorTrail.style.top  = ty + 'px';
    requestAnimationFrame(animateTrail);
  })();

  // Hover Event: enlarge cursor on interactive elements
  document.querySelectorAll('a, button, .product-card, .brand-item, .about-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('big'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
  });
}

/* ============================================================
   SHORTCUT BAR (Page Load Event)
   Shown on load; can be dismissed
   ============================================================ */
function initShortcutBar() {
  const bar     = document.getElementById('shortcutBar');
  const closeBtn = document.getElementById('closeShortcutBar');
  if (!bar) return;

  // Button Click Event: dismiss shortcut bar
  closeBtn.addEventListener('click', () => {
    bar.classList.add('hidden');
    // Move navbar up since bar is gone
    document.getElementById('navbar').classList.add('top-gone');
  });
}

/* ============================================================
   NAVBAR — Scroll Event
   Changes style when user scrolls past 60px
   ============================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');

  // Scroll Event: sticky nav styling + active link highlighting
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    highlightActiveNavLink();
  });
}

/* Highlights nav link matching the current visible section */
function highlightActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 140) {
      current = section.id;
    }
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
}

/* ============================================================
   HAMBURGER MENU
   Button Click Event: toggles mobile nav sidebar
   ============================================================ */
function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  // Button Click Event: open/close mobile menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

/* ============================================================
   KEYBOARD EVENT
   Global key bindings: ESC, S, C, ArrowUp
   ============================================================ */
function initKeyboardEvents() {
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement.tagName.toLowerCase();
    const isTyping = (tag === 'input' || tag === 'textarea');

    // ESC — close any open overlay (cart, modal, mobile menu)
    if (e.key === 'Escape') {
      closeCartSidebar();
      closeModal();
      closeNavMenu();
    }

    // S — jump to Shop (only when not typing in a field)
    if (e.key === 's' && !isTyping) {
      e.preventDefault();
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
      showToast('⌨️ Navigated to Shop');
    }

    // C — open/close cart
    if (e.key === 'c' && !isTyping) {
      e.preventDefault();
      const sidebar = document.getElementById('cartSidebar');
      if (sidebar.classList.contains('open')) {
        closeCartSidebar();
      } else {
        openCartSidebar();
        showToast('⌨️ Cart opened');
      }
    }

    // ArrowUp — scroll to top of page
    if (e.key === 'ArrowUp' && !isTyping) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('⌨️ Back to top');
    }
  });
}

/* ============================================================
   PRODUCT DATA
   ============================================================ */
const products = [
  { id: 1,  name: 'Street Crusher 8.0',   brand: 'Powell Peralta', price: 2800, image: 'assets/images/image.png', category: 'decks',   badge: 'new'  },
  { id: 2,  name: 'Pro Deck Series 7.75', brand: 'Santa Cruz',     price: 3200, image: 'assets/images/santacruz.png', category: 'decks',   badge: null   },
  { id: 3,  name: 'Graphic Deck 8.25',    brand: 'Element',        price: 2600, oldPrice: 3000, image: 'assets/images/element.png', category: 'decks', badge: 'sale' },
  { id: 4,  name: 'Titanium 149mm',       brand: 'Independent',    price: 1500, image: 'assets/images/titanium.png', category: 'trucks',  badge: 'new'  },
  { id: 5,  name: 'Stage 11 Hollow',      brand: 'Thunder',        price: 1800, image: 'assets/images/stage11hollow.png', category: 'trucks',  badge: null   },
  { id: 6,  name: 'Venture 5.0 Lo',       brand: 'Venture',        price: 1400, oldPrice: 1700, image: 'assets/images/venture.png', category: 'trucks', badge: 'sale' },
  { id: 7,  name: 'Street Tech 52mm',     brand: 'Spitfire',       price: 900,  image: 'assets/images/spitfire.png', category: 'wheels',  badge: 'new'  },
  { id: 8,  name: 'Formula Four 54mm',    brand: 'Spitfire',       price: 1100, image: 'assets/images/formulafour.png', category: 'wheels',  badge: null   },
  { id: 9,  name: 'OJ 56mm Hard',         brand: 'OJ Wheels',      price: 850,  oldPrice: 1000, image: 'assets/images/oj56mm.png', category: 'wheels', badge: 'sale' },
  { id: 10, name: 'Era Classic',          brand: 'Vans',           price: 3500, image: 'assets/images/vanseraclassic.png', category: 'shoes',   badge: 'new'  },
  { id: 11, name: 'Old Skool Pro',        brand: 'Vans',           price: 3800, image: 'assets/images/vansoldschool.png', category: 'shoes',   badge: null   },
  { id: 12, name: 'Busenitz Pro',         brand: 'Adidas',         price: 4200, oldPrice: 4800, image: 'assets/images/busenitzpro.png', category: 'shoes',  badge: 'sale' },
  { id: 13, name: 'Logo Tee — Black',     brand: 'Skate Ave',      price: 750,  image: 'assets/images/logoteeblack.png', category: 'apparel', badge: 'new'  },
  { id: 14, name: 'Street Hoodie',        brand: 'Skate Ave',      price: 1800, image: 'assets/images/hoodie.png', category: 'apparel', badge: null   },
  { id: 15, name: 'Snap Cap',             brand: 'Skate Ave',      price: 600,  oldPrice: 850, image: 'assets/images/snapcap.png', category: 'apparel', badge: 'sale' },
  { id: 16, name: 'Signature Deck 8.5',  brand: 'Baker',          price: 3400, image: 'assets/images/signaturedeck.png', category: 'decks',   badge: 'new'  },
];

let activeFilter = 'all'; // tracks current category filter

/* ============================================================
   RENDER PRODUCTS
   Builds product cards dynamically (Page Load + Click Events)
   ============================================================ */
function renderProducts(filter = 'all', query = '') {
  const grid = document.getElementById('productsGrid');
  const q    = query.toLowerCase().trim();

  // Filter by category and search query
  const filtered = products.filter(p => {
    const matchCat   = filter === 'all' || p.category === filter;
    const matchQuery = !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  grid.innerHTML = '';

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="no-results">No products found. Try a different search.</p>';
    return;
  }

  filtered.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = (i * 0.04) + 's';
    card.innerHTML = `
      <div class="product-img">
        ${p.badge ? `<div class="product-badge badge-${p.badge}">${p.badge === 'new' ? '★ New' : '% Sale'}</div>` : ''}
        ${p.image 
        ? `<img src="${p.image}" alt="${p.name}" class="product-image">` 
        : `<span>${p.emoji || ''}</span>`
}
        <!-- Hover Event: overlay appears on CSS :hover -->
        <div class="product-overlay">
          <button class="btn btn-primary" onclick="addToCart(${p.id})">Add to Bag</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-footer">
          <div class="product-price">
            ₱${p.price.toLocaleString()}
            ${p.oldPrice ? `<span class="old">₱${p.oldPrice.toLocaleString()}</span>` : ''}
          </div>
          <!-- Button Click Event: add to cart -->
          <button class="add-cart-btn" onclick="addToCart(${p.id})" title="Add to cart">
            <i class="fas fa-plus"></i>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ============================================================
   FILTER TABS
   Button Click Event: filter products by category
   ============================================================ */
function initFilterTabs() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all, set on clicked
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      activeFilter = btn.dataset.filter;
      const query  = document.getElementById('searchInput')?.value || '';
      renderProducts(activeFilter, query);
    });
  });
}

/* ============================================================
   PRODUCT SEARCH
   Keyboard Event: keyup filters product list in real time
   ============================================================ */
function initProductSearch() {
  const input     = document.getElementById('searchInput');
  const clearBtn  = document.getElementById('searchClear');
  if (!input) return;

  // Keyboard Event: filter on each keystroke
  input.addEventListener('keyup', () => {
    const q = input.value;
    clearBtn.style.display = q.length ? 'flex' : 'none';
    renderProducts(activeFilter, q);
  });

  // Button Click Event: clear search
  clearBtn.addEventListener('click', () => {
    input.value = '';
    clearBtn.style.display = 'none';
    renderProducts(activeFilter, '');
    input.focus();
  });
}

/* ============================================================
   CART STATE
   ============================================================ */
let cart = [];

/* Add item to cart — called from product card buttons */
function addToCart(id) {
  const product  = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`${product.emoji} ${product.name} added to bag!`);
}

/* Remove item from cart */
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartUI();
  showToast('Item removed from bag.');
}

/* Sync cart count badge, items list, and total */
function updateCartUI() {
  const count      = cart.reduce((sum, item) => sum + item.qty, 0);
  const total      = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartItems  = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');
  const cartTotal  = document.getElementById('cartTotal');

  // Update badge counter
  document.getElementById('cartCount').textContent = count;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Your bag is empty. Go shop!</p>';
    cartFooter.style.display = 'none';
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-icon">
          ${item.image ? `<img src="${item.image}" alt="${item.name}" class="cart-item-thumb">` : item.emoji ? item.emoji : ''}
        </div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}${item.qty > 1 ? ` <em>×${item.qty}</em>` : ''}</div>
          <div class="cart-item-price">₱${(item.price * item.qty).toLocaleString()}</div>
        </div>
        <!-- Button Click Event: remove from cart -->
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `).join('');
    cartFooter.style.display = 'block';
    cartTotal.textContent    = '₱' + total.toLocaleString();
  }
}

/* ============================================================
   CART SIDEBAR (Dynamic Sidebar Navigation — 10 pts)
   Button Click Event (open/close) + Keyboard Event (ESC)
   ============================================================ */
function initCartSidebar() {
  const cartBtn    = document.getElementById('cartBtn');
  const closeCart  = document.getElementById('closeCart');
  const overlay    = document.getElementById('cartOverlay');
  const checkoutBtn = document.getElementById('checkoutBtn');

  // Button Click Event: open cart
  cartBtn.addEventListener('click', openCartSidebar);

  // Button Click Event: close cart
  closeCart.addEventListener('click', closeCartSidebar);

  // Click outside overlay to close
  overlay.addEventListener('click', closeCartSidebar);

  // Checkout button
  checkoutBtn?.addEventListener('click', () => {
    showToast('🛹 Order placed! Thanks for shopping!');
    cart = [];
    updateCartUI();
    closeCartSidebar();
  });
}

function openCartSidebar() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function closeNavMenu() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('navLinks').classList.remove('open');
}

/* ============================================================
   SCROLL EVENTS (Scroll Event — 5 pts)
   Drives: parallax layers, scroll reveal, back-to-top, hero parallax
   ============================================================ */
function initScrollEvents() {
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Show/hide back-to-top button after 400px
    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 400);
    }

    // IMAGE PARALLAX EFFECT (10 pts)
    // Each layer moves at a different speed, creating depth illusion
    const plxFar  = document.getElementById('plxFar');
    const plxMid  = document.getElementById('plxMid');
    const plxNear = document.getElementById('plxNear');
    const section = document.getElementById('parallaxSection');

    if (plxFar && section) {
      const rect   = section.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;

      if (inView) {
        const progress = -rect.top; // how far we've scrolled into the section
        plxFar.style.transform  = `translateY(${progress * 0.08}px)`;  // slowest — far background
        plxMid.style.transform  = `translateY(${progress * 0.18}px)`;  // medium — mid layer
        plxNear.style.transform = `translateY(${progress * 0.32}px)`;  // fastest — near layer
      }
    }

    // Hero skater icon parallax (hero section)
    const skater = document.getElementById('parallaxSkater');
    if (skater && scrollY < window.innerHeight) {
      skater.style.transform = `translateY(${scrollY * 0.25}px)`;
    }

    // Hero background parallax
    const heroBg = document.getElementById('parallaxBg');
    if (heroBg && scrollY < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrollY * 0.15}px)`;
    }

    // Hero decorative text parallax
    const deco1 = document.querySelector('.deco1');
    const deco2 = document.querySelector('.deco2');
    if (deco1) deco1.style.transform = `rotate(-8deg) translateY(${scrollY * 0.12}px)`;
    if (deco2) deco2.style.transform = `rotate(6deg) translateY(${-scrollY * 0.08}px)`;
  });
}

/* ============================================================
   BACK TO TOP
   Button Click Event: scroll to top smoothly
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   WINDOW RESIZE EVENT (5 pts)
   Displays current viewport dimensions and breakpoint
   ============================================================ */
function initWindowResize() {
  const badge = document.getElementById('resizeBadge');
  if (!badge) return;

  let resizeTimer;

  window.addEventListener('resize', () => {
    const w   = window.innerWidth;
    const h   = window.innerHeight;
    const bp  = w >= 1024 ? 'Desktop' : w >= 768 ? 'Tablet' : 'Mobile';

    // Show badge with dimensions
    badge.textContent = `📐 ${w} × ${h}px — ${bp}`;
    badge.classList.add('show');

    // Hide badge after 2 seconds of no resizing
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => badge.classList.remove('show'), 2000);
  });
}

/* ============================================================
   HOVER EVENTS (5 pts)
   JS mouseenter/mouseleave on about cards for tilt effect
   ============================================================ */
function initHoverEvents() {
  // Tilt effect on about cards (JS hover events)
  document.querySelectorAll('.about-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.transition = 'transform 0.2s ease, border-color 0.3s, box-shadow 0.3s';
    });

    // Track mouse position within card for tilt
    card.addEventListener('mousemove', function (e) {
      const rect  = this.getBoundingClientRect();
      const relX  = (e.clientX - rect.left) / rect.width  - 0.5;
      const relY  = (e.clientY - rect.top)  / rect.height - 0.5;
      this.style.transform = `translateY(-5px) rotateX(${-relY * 6}deg) rotateY(${relX * 6}deg)`;
    });

    card.addEventListener('mouseleave', function () {
      this.style.transform = '';
    });
  });

  // Brand item hover ripple (Hover Event)
  document.querySelectorAll('.brand-item').forEach(item => {
    item.addEventListener('mouseenter', function () {
      this.style.letterSpacing = '0.2em';
    });
    item.addEventListener('mouseleave', function () {
      this.style.letterSpacing = '';
    });
  });
}

/* ============================================================
   VIDEO EVENTS (5 pts)
   play, pause, ended, timeupdate, loadedmetadata, seeking, volumechange
   ============================================================ */
function initVideoEvents() {
  const video        = document.getElementById('skateVideo');
  const overlay      = document.getElementById('videoOverlay');
  const bigPlay      = document.getElementById('videoBigPlay');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playIcon     = document.getElementById('playIcon');
  const muteBtn      = document.getElementById('muteBtn');
  const muteIcon     = document.getElementById('muteIcon');
  const progressFill = document.getElementById('progressFilled');
  const progressWrap = document.getElementById('progressWrap');
  const timeDisplay  = document.getElementById('videoTime');
  const volumeSlider = document.getElementById('volumeSlider');
  const statusBadge  = document.getElementById('videoStatusBadge');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const logList      = document.getElementById('videoLogList');

  if (!video) return;

  /* Helper: log a video event entry */
  function logVideoEvent(label, cssClass) {
    const li = document.createElement('li');
    li.className = cssClass || '';
    const now = new Date().toLocaleTimeString();
    li.textContent = `[${now}] ${label}`;
    logList.prepend(li); // newest on top
    // Keep max 20 entries
    while (logList.children.length > 20) logList.removeChild(logList.lastChild);
  }

  /* Helper: format seconds as M:SS */
  function formatTime(secs) {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  /* — VIDEO EVENT: play — */
  video.addEventListener('play', () => {
    playIcon.className    = 'fas fa-pause';
    overlay.classList.add('hidden');
    statusBadge.textContent = '▶ PLAYING';
    statusBadge.className   = 'video-status-badge playing';
    logVideoEvent('▶  Video started playing', 'ev-play');
  });

  /* — VIDEO EVENT: pause — */
  video.addEventListener('pause', () => {
    playIcon.className    = 'fas fa-play';
    overlay.classList.remove('hidden');
    statusBadge.textContent = '⏸ PAUSED';
    statusBadge.className   = 'video-status-badge';
    logVideoEvent('⏸  Video paused', 'ev-pause');
  });

  /* — VIDEO EVENT: ended — */
  video.addEventListener('ended', () => {
    playIcon.className    = 'fas fa-play';
    overlay.classList.remove('hidden');
    statusBadge.textContent = '⏹ ENDED';
    statusBadge.className   = 'video-status-badge ended';
    logVideoEvent('⏹  Video ended', 'ev-ended');
    showToast('🎬 Video finished! Click play to watch again.');
  });

  /* — VIDEO EVENT: timeupdate — updates progress bar and time display */
  video.addEventListener('timeupdate', () => {
    if (!video.duration) return;
    const pct = (video.currentTime / video.duration) * 100;
    progressFill.style.width = pct + '%';
    timeDisplay.textContent  = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
  });

  /* — VIDEO EVENT: loadedmetadata — fired when duration is known */
  video.addEventListener('loadedmetadata', () => {
    timeDisplay.textContent = `0:00 / ${formatTime(video.duration)}`;
    logVideoEvent(`📐 Metadata loaded — duration: ${formatTime(video.duration)}`, '');
  });

  /* — VIDEO EVENT: seeking — user drags progress bar */
  video.addEventListener('seeking', () => {
    logVideoEvent(`⏩ Seeking to ${formatTime(video.currentTime)}`, 'ev-seeking');
  });

  /* — VIDEO EVENT: volumechange — mute/unmute or slider change */
  video.addEventListener('volumechange', () => {
    const label = video.muted || video.volume === 0
      ? `🔇 Volume muted`
      : `🔊 Volume: ${Math.round(video.volume * 100)}%`;
    muteIcon.className = (video.muted || video.volume === 0) ? 'fas fa-volume-mute' : 'fas fa-volume-up';
    logVideoEvent(label, '');
  });

  /* — BUTTON CLICK EVENT: big play / pause overlay — */
  bigPlay.addEventListener('click', () => {
    video.paused ? video.play() : video.pause();
  });

  /* — BUTTON CLICK EVENT: play/pause control bar — */
  playPauseBtn.addEventListener('click', () => {
    video.paused ? video.play() : video.pause();
  });

  /* — BUTTON CLICK EVENT: mute toggle — */
  muteBtn.addEventListener('click', () => {
    video.muted = !video.muted;
  });

  /* — BUTTON CLICK EVENT: fullscreen — */
  fullscreenBtn.addEventListener('click', () => {
    if (video.requestFullscreen) video.requestFullscreen();
    logVideoEvent('⛶ Fullscreen requested', '');
  });

  /* — CLICK EVENT: seek by clicking progress bar — */
  progressWrap.addEventListener('click', (e) => {
    const rect  = progressWrap.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    video.currentTime = ratio * video.duration;
  });

  /* — INPUT EVENT: volume slider — */
  volumeSlider?.addEventListener('input', () => {
    video.volume = parseFloat(volumeSlider.value);
    video.muted  = video.volume === 0;
  });

  // Log initial state on page load
  logVideoEvent('🎬 Video player initialized', '');
}

/* ============================================================
   FORM SUBMISSION EVENT + VALIDATION — Contact Form (5 pts)
   ============================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent default page reload

    // Validate all fields
    const name    = validateField('cName',    'cNameErr',    'Name is required');
    const email   = validateEmail('cEmail',   'cEmailErr');
    const subject = validateField('cSubject', 'cSubjectErr', 'Subject is required');
    const msg     = validateField('cMessage', 'cMessageErr', 'Message cannot be empty');

    if (name && email && subject && msg) {
      showToast('✅ Message sent! We\'ll get back to you soon.');
      form.reset();
      clearValidation(['cName', 'cEmail', 'cSubject', 'cMessage']);
    }
  });
}

/* ============================================================
   FORM SUBMISSION EVENT + VALIDATION — Newsletter Form (5 pts)
   ============================================================ */
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = validateEmail('newsletterEmail', 'newsletterError');
    if (email) {
      showToast('🔔 Subscribed! Stay tuned for updates.');
      form.reset();
      clearValidation(['newsletterEmail']);
    }
  });
}

/* ============================================================
   EVENT REGISTRATION MODAL
   Button Click Event: opens modal with event name
   ============================================================ */
function initEventRegistration() {
  // Button Click Event: each "Register" button opens modal
  document.querySelectorAll('.event-register-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const eventName = btn.dataset.event || 'Event';
      document.getElementById('modalTitle').textContent = `Register: ${eventName}`;
      openModal();
    });
  });
}

function initModal() {
  const closeModalBtn  = document.getElementById('closeModal');
  const modalOverlay   = document.getElementById('modalOverlay');
  const eventForm      = document.getElementById('eventForm');

  // Button Click Event: close modal button
  closeModalBtn.addEventListener('click', closeModal);

  // Click on overlay closes modal
  modalOverlay.addEventListener('click', closeModal);

  // Form Submission Event: event registration form
  eventForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name  = validateField('mName',  'mNameErr',  'Please enter your name');
    const email = validateEmail('mEmail', 'mEmailErr');

    if (name && email) {
      showToast('🎉 Registration confirmed! See you at the event!');
      eventForm.reset();
      clearValidation(['mName', 'mEmail']);
      closeModal();
    }
  });
}

function openModal() {
  document.getElementById('eventModal').classList.add('open');
  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('eventModal').classList.remove('open');
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

/* ============================================================
   SCROLL REVEAL
   Scroll Event: fade-in elements as they enter viewport
   ============================================================ */
function initScrollReveal() {
  const elements = document.querySelectorAll(
    '.about-card, .event-card, .brand-item, .contact-item, .product-card'
  );

  // Set initial hidden state
  elements.forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  // IntersectionObserver fires scroll-based reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay based on element order in its parent
        const siblings = Array.from(entry.target.parentElement.children);
        const idx      = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(el => observer.observe(el));
}

/* ============================================================
   COUNT-UP ANIMATION (Page Load Event)
   Animates stat numbers from 0 to target value
   ============================================================ */
function initCountUpAnimation() {
  const counters = document.querySelectorAll('.count-up');

  // Use IntersectionObserver to start when hero is visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = target >= 1000 ? 'K+' : '+';
        const display = target >= 1000 ? Math.round(target / 1000) : target;
        let current  = 0;
        const step   = Math.max(1, Math.floor(display / 40));

        const timer = setInterval(() => {
          current += step;
          if (current >= display) {
            el.textContent = display + (target >= 1000 ? 'K' : '');
            clearInterval(timer);
          } else {
            el.textContent = current;
          }
        }, 30);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ============================================================
   FORM VALIDATION HELPERS
   ============================================================ */

/* Validates a required text/textarea field */
function validateField(inputId, errorId, msg) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  const val   = input.value.trim();

  if (!val) {
    setInvalid(input, error, msg);
    return false;
  }
  setValid(input, error);
  return true;
}

/* Validates an email field with regex */
function validateEmail(inputId, errorId) {
  const input  = document.getElementById(inputId);
  const error  = document.getElementById(errorId);
  const val    = input.value.trim();
  const re     = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!val) {
    setInvalid(input, error, 'Email address is required');
    return false;
  }
  if (!re.test(val)) {
    setInvalid(input, error, 'Please enter a valid email address');
    return false;
  }
  setValid(input, error);
  return true;
}

function setInvalid(input, error, msg) {
  input.classList.add('invalid');
  input.classList.remove('valid');
  if (error) error.textContent = msg;
}

function setValid(input, error) {
  input.classList.remove('invalid');
  input.classList.add('valid');
  if (error) error.textContent = '';
}

function clearValidation(ids) {
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.classList.remove('valid', 'invalid'); }
  });
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}