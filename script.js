/* ============================================================
   Space-intro by Supriya — v3
   ============================================================
   Interactive background, scroll animations, cart, lead catcher,
   analytics tracking (localStorage), portfolio filters.
   No floating physics tiles. Matter.js removed.
   ============================================================ */

(function () {
  'use strict';

  /* ========== SERVICES DATA ========== */
  const SERVICES = [
    { id: 1,  icon: '🏠', name: 'Residential Interior Design',     price: 75000,  unit: 'per room',       desc: 'Bespoke living spaces that reflect your identity — from cozy bedrooms to grand living rooms.' },
    { id: 2,  icon: '🏢', name: 'Commercial Fit-outs',             price: 150000, unit: 'per 1000 sq ft', desc: 'Dynamic work environments engineered for productivity, brand expression, and lasting impressions.' },
    { id: 3,  icon: '📐', name: 'Space Planning & Layout',         price: 25000,  unit: 'per project',    desc: 'Intelligent layouts that maximise every square foot — studios to sprawling penthouses.' },
    { id: 4,  icon: '🍳', name: 'Modular Kitchen Design',          price: 120000, unit: 'starting',       desc: 'Sleek, functional kitchen systems tailored to your culinary lifestyle, blending form with flow.' },
    { id: 5,  icon: '🪑', name: 'Custom Furniture Design',         price: 40000,  unit: 'per piece',      desc: 'One-of-a-kind furniture pieces crafted to your taste — tables, wardrobes, shelving & more.' },
    { id: 6,  icon: '💡', name: 'Lighting Design & Consultation',  price: 20000,  unit: 'per room',       desc: 'Ambient, task & accent lighting plans that set the perfect mood for every space.' },
    { id: 7,  icon: '🎨', name: 'Color Consultation',              price: 15000,  unit: 'per project',    desc: 'Curated color palettes that harmonise walls, furnishings, and décor into a cohesive story.' },
    { id: 8,  icon: '🏬', name: 'Retail & Showroom Design',        price: 200000, unit: 'per project',    desc: 'High-impact retail experiences designed to drive footfall and elevate brand perception.' },
    { id: 9,  icon: '🏨', name: 'Hospitality & Hotel Interiors',   price: 300000, unit: 'per project',    desc: 'Luxury hospitality spaces — lobbies, suites & restaurants that leave guests in awe.' },
    { id: 10, icon: '🖥️', name: 'Office Interior Design',          price: 100000, unit: 'per 1000 sq ft', desc: 'Modern workspaces that boost collaboration, well-being, and corporate identity.' },
    { id: 11, icon: '🛁', name: 'Bathroom Remodeling',             price: 60000,  unit: 'per bathroom',   desc: 'Spa-inspired bathrooms with premium fixtures, smart storage, and timeless finishes.' },
    { id: 12, icon: '🖼️', name: 'Art Curation & Styling',          price: 30000,  unit: 'per project',    desc: 'Handpicked art, sculptures & décor accessories that add soul to any interior.' },
    { id: 13, icon: '🌿', name: 'Landscape & Terrace Design',      price: 50000,  unit: 'per project',    desc: 'Green terraces, balcony gardens & outdoor living areas that bring nature indoors.' },
    { id: 14, icon: '🏗️', name: 'Turnkey Projects',                price: 500000, unit: 'starting',       desc: 'End-to-end design + execution — we handle everything from concept to key handover.' },
    { id: 15, icon: '🔄', name: 'Renovation & Remodeling',         price: 80000,  unit: 'per room',       desc: 'Breathing new life into dated spaces with structural changes, fresh materials & modern design.' },
    { id: 16, icon: '🪟', name: 'Window Treatments & Curtains',    price: 12000,  unit: 'per window',     desc: 'Blinds, drapes & sheers selected to complement your interior while controlling light & privacy.' },
    { id: 17, icon: '📊', name: '3D Visualization & Rendering',    price: 18000,  unit: 'per view',       desc: 'Photo-realistic 3D renders so you see and approve every detail before construction begins.' },
    { id: 18, icon: '🧭', name: 'Vastu / Feng Shui Consultation',  price: 10000,  unit: 'per session',    desc: 'Traditional Vastu Shastra or Feng Shui guidance to ensure positive energy flow in your space.' },
    { id: 19, icon: '🛋️', name: 'Home Staging',                    price: 35000,  unit: 'per property',   desc: 'Stage your property for sale or Airbnb — we style it to sell faster and at higher value.' },
    { id: 20, icon: '📦', name: 'Modular Wardrobe Design',         price: 55000,  unit: 'per unit',       desc: 'Walk-in closets, hinged, and sliding wardrobes designed for maximum storage and style.' },
  ];

  /* ========== PORTFOLIO DATA ========== */
  const PORTFOLIO = [
    { title: 'Luxury Penthouse Living Room',  category: 'residential', color: '#2a1f3d' },
    { title: 'Modern Corporate Office',       category: 'office',      color: '#1a2a3d' },
    { title: 'Minimalist Modular Kitchen',    category: 'kitchen',     color: '#2d2a1a' },
    { title: 'Boutique Hotel Lobby',          category: 'commercial',  color: '#1a3d2a' },
    { title: 'Contemporary Apartment Redesign', category: 'residential', color: '#3d1a2a' },
    { title: 'Tech Startup Workspace',        category: 'office',      color: '#1a2d3d' },
    { title: 'Chef\'s Gourmet Kitchen',       category: 'kitchen',     color: '#3d2d1a' },
    { title: 'High-End Retail Showroom',      category: 'commercial',  color: '#1a3d3d' },
    { title: 'Scandinavian Style Bedroom',    category: 'residential', color: '#2a2a3d' },
    { title: 'Co-Working Space Design',       category: 'office',      color: '#1a2a2d' },
    { title: 'Island Kitchen with Bar',       category: 'kitchen',     color: '#2d2a22' },
    { title: 'Fine Dining Restaurant',        category: 'commercial',  color: '#2a1a3d' },
  ];

  const WHATSAPP_NUMBER = '917219528771';

  /* ========== DOM REFS ========== */
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  const loader       = $('#loader');
  const loaderFill   = $('#loader-bar-fill');
  const cartBtn      = $('#cart-btn');
  const cartCount    = $('#cart-count');
  const cartOverlay  = $('#cart-overlay');
  const cartDrawer   = $('#cart-drawer');
  const cartClose    = $('#cart-close');
  const cartItemsEl  = $('#cart-items');
  const cartTotalEl  = $('#cart-total-amount');
  const cartCheckout = $('#cart-checkout');
  const leadOverlay  = $('#lead-overlay');
  const leadPopup    = $('#lead-popup');
  const leadCloseBtn = $('#lead-close');
  const leadForm     = $('#lead-form');
  const hamburger    = $('#hamburger');
  const headerNav    = $('#header-nav');
  const servicesGrid = $('#services-grid');
  const portfolioGrid= $('#portfolio-grid');
  const interactiveBg= $('#interactive-bg');

  /* ========== STATE ========== */
  let cart = [];
  let leadShown = false;
  let vw = window.innerWidth;
  let vh = window.innerHeight;

  /* ============================================================
     ANALYTICS — Track to localStorage
  ============================================================ */
  const ANALYTICS_KEY = 'spaceintro_analytics';

  function getAnalytics() {
    try { return JSON.parse(localStorage.getItem(ANALYTICS_KEY)) || { pageViews: [], leads: [], orders: [], events: [] }; }
    catch { return { pageViews: [], leads: [], orders: [], events: [] }; }
  }
  function saveAnalytics(data) { localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data)); }

  function trackPageView() {
    const data = getAnalytics();
    data.pageViews.push({
      timestamp: new Date().toISOString(),
      page: location.pathname,
      referrer: document.referrer || 'direct',
      userAgent: navigator.userAgent,
      screenWidth: screen.width,
      screenHeight: screen.height,
    });
    saveAnalytics(data);
  }

  function trackLead(lead) {
    const data = getAnalytics();
    data.leads.push({ ...lead, timestamp: new Date().toISOString() });
    saveAnalytics(data);
  }

  function trackOrder(order) {
    const data = getAnalytics();
    data.orders.push({ ...order, timestamp: new Date().toISOString() });
    saveAnalytics(data);
  }

  function trackEvent(name, details) {
    const data = getAnalytics();
    data.events.push({ name, details, timestamp: new Date().toISOString() });
    saveAnalytics(data);
  }

  // Track this page view
  trackPageView();

  /* ============================================================
     8-SECOND LOADER
  ============================================================ */
  const LOADER_DURATION = 8000;
  const loaderStart = Date.now();

  function animateLoader() {
    const elapsed = Date.now() - loaderStart;
    const pct = Math.min((elapsed / LOADER_DURATION) * 100, 100);
    loaderFill.style.width = pct + '%';
    if (pct < 100) requestAnimationFrame(animateLoader);
    else hideLoader();
  }
  animateLoader();

  function hideLoader() {
    loader.classList.add('hidden');
    setTimeout(() => { loader.style.display = 'none'; }, 600);
    initPage();
  }

  /* ============================================================
     INTERACTIVE BACKGROUND CANVAS
  ============================================================ */
  const ctx = interactiveBg.getContext('2d');
  let particles = [];
  let mouseX = vw / 2, mouseY = vh / 2;

  function resizeCanvas() {
    vw = window.innerWidth; vh = window.innerHeight;
    interactiveBg.width = vw; interactiveBg.height = vh;
  }
  resizeCanvas();

  class Particle {
    constructor() {
      this.x = Math.random() * vw;
      this.y = Math.random() * vh;
      this.size = 1 + Math.random() * 2;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = 0.05 + Math.random() * 0.12;
      this.baseOpacity = this.opacity;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      // Mouse attraction
      const dx = mouseX - this.x, dy = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 200) {
        const force = (200 - dist) / 200 * 0.02;
        this.x += dx * force;
        this.y += dy * force;
        this.opacity = this.baseOpacity + (200 - dist) / 200 * 0.2;
      } else {
        this.opacity += (this.baseOpacity - this.opacity) * 0.05;
      }
      // Wrap
      if (this.x < 0) this.x = vw;
      if (this.x > vw) this.x = 0;
      if (this.y < 0) this.y = vh;
      if (this.y > vh) this.y = 0;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201, 168, 76, ${this.opacity})`;
      ctx.fill();
    }
  }

  function initParticles() {
    const count = Math.min(80, Math.floor(vw * vh / 15000));
    particles = [];
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(201, 168, 76, ${0.04 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animateBg() {
    ctx.clearRect(0, 0, vw, vh);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animateBg);
  }

  document.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });
  document.addEventListener('touchmove', (e) => { if (e.touches[0]) { mouseX = e.touches[0].clientX; mouseY = e.touches[0].clientY; } }, { passive: true });

  initParticles();
  animateBg();

  /* ============================================================
     INIT PAGE (after loader)
  ============================================================ */
  function initPage() {
    gsap.registerPlugin(ScrollTrigger);
    introAnimations();
    setupScrollAnimations();
    setupCounters();
    setupNavHighlight();

    // Lead catcher after 8s
    setTimeout(showLeadPopup, 8000);
  }

  /* ============================================================
     RENDER SERVICES
  ============================================================ */
  (function renderServices() {
    servicesGrid.innerHTML = '';
    SERVICES.forEach((svc) => {
      const card = document.createElement('div');
      card.className = 'service-card';
      card.innerHTML = `
        <div class="service-card-icon">${svc.icon}</div>
        <h3 class="service-card-title">${svc.name}</h3>
        <p class="service-card-desc">${svc.desc}</p>
        <div class="service-card-price">₹${svc.price.toLocaleString('en-IN')} <small>/ ${svc.unit}</small></div>
        <button class="add-to-cart-btn" data-id="${svc.id}" id="atc-${svc.id}">Add to Cart</button>
      `;
      servicesGrid.appendChild(card);
    });
    $$('.add-to-cart-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart(parseInt(btn.dataset.id));
        trackEvent('add_to_cart', { serviceId: btn.dataset.id });
      });
    });
  })();

  /* ============================================================
     RENDER PORTFOLIO
  ============================================================ */
  (function renderPortfolio() {
    portfolioGrid.innerHTML = '';
    PORTFOLIO.forEach((item, i) => {
      const card = document.createElement('div');
      card.className = 'portfolio-card';
      card.dataset.category = item.category;
      card.innerHTML = `
        <div class="portfolio-img" style="background:linear-gradient(135deg, ${item.color}, ${item.color}dd); width:100%; height:100%; display:flex; align-items:center; justify-content:center;">
          <span style="font-size:3rem; opacity:0.3;">🏡</span>
        </div>
        <div class="portfolio-overlay">
          <h4>${item.title}</h4>
          <p>${item.category.charAt(0).toUpperCase() + item.category.slice(1)} Design</p>
        </div>
      `;
      portfolioGrid.appendChild(card);
    });
  })();

  /* -- Portfolio Filters -- */
  $$('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      $$('.portfolio-card').forEach((card) => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden-filter');
          card.style.display = '';
        } else {
          card.classList.add('hidden-filter');
        }
      });
      trackEvent('portfolio_filter', { filter });
    });
  });

  /* ============================================================
     CART LOGIC
  ============================================================ */
  function addToCart(id) {
    const existing = cart.find(c => c.id === id);
    if (existing) existing.qty++;
    else cart.push({ ...SERVICES.find(s => s.id === id), qty: 1 });
    updateCartUI();
    const btn = $(`#atc-${id}`);
    btn.classList.add('added'); btn.textContent = '✓ Added';
    setTimeout(() => { btn.classList.remove('added'); btn.textContent = 'Add to Cart'; }, 1200);
  }

  function removeFromCart(id) { cart = cart.filter(c => c.id !== id); updateCartUI(); }

  function updateCartUI() {
    const totalItems = cart.reduce((s, c) => s + c.qty, 0);
    const totalPrice = cart.reduce((s, c) => s + c.price * c.qty, 0);
    cartCount.textContent = totalItems;
    cartCount.classList.remove('bump'); void cartCount.offsetWidth; cartCount.classList.add('bump');
    cartCheckout.disabled = cart.length === 0;
    cartItemsEl.innerHTML = cart.length === 0 ? '<p class="cart-empty">Your cart is empty</p>'
      : cart.map(c => `
        <div class="cart-item">
          <div class="cart-item-icon">${c.icon}</div>
          <div class="cart-item-info">
            <div class="cart-item-name">${c.name}${c.qty > 1 ? ' × ' + c.qty : ''}</div>
            <div class="cart-item-price">₹${(c.price * c.qty).toLocaleString('en-IN')}</div>
          </div>
          <button class="cart-item-remove" data-id="${c.id}">✕</button>
        </div>`).join('');
    cartTotalEl.textContent = '₹' + totalPrice.toLocaleString('en-IN');
    cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id)));
    });
  }

  function openCart() { cartOverlay.classList.add('open'); cartDrawer.classList.add('open'); trackEvent('cart_open'); }
  function closeCart() { cartOverlay.classList.remove('open'); cartDrawer.classList.remove('open'); }
  cartBtn.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  cartCheckout.addEventListener('click', () => {
    if (cart.length === 0) return;
    const totalPrice = cart.reduce((s, c) => s + c.price * c.qty, 0);
    let msg = `🏠 *Space-intro by Supriya — New Order*\n\n`;
    cart.forEach((c, i) => { msg += `${i + 1}. ${c.name}${c.qty > 1 ? ` × ${c.qty}` : ''} — ₹${(c.price * c.qty).toLocaleString('en-IN')}\n`; });
    msg += `\n💰 *Total: ₹${totalPrice.toLocaleString('en-IN')}*\n\nPlease confirm the order. Thank you!`;
    trackOrder({ items: cart.map(c => ({ name: c.name, qty: c.qty, price: c.price })), total: totalPrice });
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  });

  /* ============================================================
     LEAD CATCHER
  ============================================================ */
  function showLeadPopup() {
    if (leadShown) return;
    leadShown = true;
    leadOverlay.classList.add('open');
    leadPopup.classList.add('open');
    trackEvent('lead_popup_shown');
  }
  function hideLeadPopup() { leadOverlay.classList.remove('open'); leadPopup.classList.remove('open'); }
  leadCloseBtn.addEventListener('click', hideLeadPopup);
  leadOverlay.addEventListener('click', hideLeadPopup);

  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(leadForm);
    const lead = {
      name: fd.get('name') || '', phone: fd.get('phone') || '',
      email: fd.get('email') || '', service: fd.get('service') || 'Not specified',
    };
    trackLead(lead);
    let msg = `✨ *New Lead — Space-intro by Supriya*\n\n👤 Name: ${lead.name}\n📞 Phone: ${lead.phone}\n`;
    if (lead.email) msg += `📧 Email: ${lead.email}\n`;
    msg += `🎯 Interested In: ${lead.service}\n\nPlease follow up. Thank you!`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    hideLeadPopup();
  });

  /* ============================================================
     HAMBURGER
  ============================================================ */
  hamburger.addEventListener('click', () => { headerNav.classList.toggle('open'); });

  /* ============================================================
     SCROLL ANIMATIONS (GSAP + ScrollTrigger)
  ============================================================ */
  function introAnimations() {
    gsap.from('#site-header', { y: -60, opacity: 0, duration: 0.7, delay: 0.2, ease: 'power3.out' });

    const fadeUps = document.querySelectorAll('.hero .anim-fade-up');
    fadeUps.forEach((el) => {
      const d = parseFloat(el.dataset.delay || 0);
      gsap.fromTo(el, { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.3 + d, ease: 'power3.out' });
    });

    gsap.fromTo('#cta-wa', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, delay: 1.2, ease: 'power3.out' });
  }

  function setupScrollAnimations() {
    // Header scroll state
    ScrollTrigger.create({
      start: 'top -80',
      onUpdate: (self) => {
        document.querySelector('.site-header').classList.toggle('scrolled', self.progress > 0);
      },
    });

    // Service cards stagger
    gsap.utils.toArray('.service-card').forEach((card, i) => {
      ScrollTrigger.create({
        trigger: card,
        start: 'top 88%',
        onEnter: () => {
          gsap.to(card, { opacity: 1, y: 0, duration: 0.6, delay: (i % 3) * 0.1, ease: 'power3.out' });
          card.classList.add('visible');
        },
        once: true,
      });
    });

    // Portfolio cards
    gsap.utils.toArray('.portfolio-card').forEach((card, i) => {
      ScrollTrigger.create({
        trigger: card,
        start: 'top 88%',
        onEnter: () => {
          gsap.to(card, { opacity: 1, scale: 1, duration: 0.55, delay: (i % 3) * 0.1, ease: 'back.out(1.2)' });
          card.classList.add('visible');
        },
        once: true,
      });
    });

    // Section headers
    gsap.utils.toArray('.section-header').forEach((header) => {
      gsap.fromTo(header, { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: header, start: 'top 85%', once: true },
      });
    });

    // About section  
    const aboutContent = document.querySelector('.about-content');
    if (aboutContent) {
      gsap.fromTo(aboutContent, { x: -50, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: aboutContent, start: 'top 80%', once: true },
      });
    }
    const aboutVisual = document.querySelector('.about-visual');
    if (aboutVisual) {
      gsap.fromTo(aboutVisual, { x: 50, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: aboutVisual, start: 'top 80%', once: true },
      });
    }

    // Value items
    gsap.utils.toArray('.value-item').forEach((item) => {
      const d = parseFloat(item.dataset.delay || 0);
      gsap.fromTo(item, { y: 25, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.5, delay: d, ease: 'power3.out',
        scrollTrigger: { trigger: item, start: 'top 88%', once: true },
      });
    });

    // CTA section
    const ctaSection = document.querySelector('.cta-section');
    if (ctaSection) {
      gsap.fromTo(ctaSection, { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: ctaSection, start: 'top 85%', once: true },
      });
    }

    // Portfolio filters
    const pf = document.querySelector('.portfolio-filters');
    if (pf) {
      gsap.fromTo(pf, { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.5, ease: 'power3.out',
        scrollTrigger: { trigger: pf, start: 'top 88%', once: true },
      });
    }
  }

  /* ============================================================
     COUNTERS (Hero stats)
  ============================================================ */
  function setupCounters() {
    $$('.counter').forEach((el) => {
      const target = parseInt(el.dataset.target);
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to({ val: 0 }, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function () { el.textContent = Math.round(this.targets()[0].val); },
          });
        },
      });
    });
  }

  /* ============================================================
     NAV HIGHLIGHT ON SCROLL
  ============================================================ */
  function setupNavHighlight() {
    const sections = ['hero', 'services', 'portfolio', 'about'];
    sections.forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      ScrollTrigger.create({
        trigger: sec,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (self.isActive) {
            $$('.nav-link').forEach(l => l.classList.remove('active'));
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) link.classList.add('active');
          }
        },
      });
    });
  }

  /* ============================================================
     RESIZE
  ============================================================ */
  window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
  });

})();
