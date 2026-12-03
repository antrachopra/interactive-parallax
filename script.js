/* ==========================================================================
   BEYOND THE HORIZON // Multi-Layer Parallax & GSAP ScrollTrigger Engine
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------------------
  // 1. Mobile Drawer & Navigation
  // ------------------------------------------------------------------------
  const mobToggle = document.getElementById('h-mobile-toggle');
  const mobDrawer = document.getElementById('h-mobile-drawer');
  const mobLinks = document.querySelectorAll('.h-mob-link');

  function setDrawer(open) {
    mobDrawer?.classList.toggle('open', open);
    mobToggle?.setAttribute('aria-expanded', String(open));
    mobDrawer?.setAttribute('aria-hidden', String(!open));
  }

  mobToggle?.addEventListener('click', () => {
    setDrawer(!mobDrawer.classList.contains('open'));
  });

  mobLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  // ------------------------------------------------------------------------
  // 2. Scroll Progress Rail, Active Chapters & Distance HUD
  // ------------------------------------------------------------------------
  const railFill = document.getElementById('scroll-rail-fill');
  const hudDistance = document.getElementById('hud-distance');
  const navLinks = document.querySelectorAll('.h-nav-link[href^="#"]');
  const railDots = document.querySelectorAll('.rail-dot');
  const chapterEls = document.querySelectorAll('main .chapter[id]');

  let scrollVelocity = 0;
  let lastScrollY = window.scrollY;

  function updateScrollHUD() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;

    if (railFill) railFill.style.height = `${progress * 100}%`;
    if (hudDistance) hudDistance.textContent = `${(progress * 14.8).toFixed(2)} LY`;

    const currentScroll = window.scrollY;
    scrollVelocity = Math.min(Math.abs(currentScroll - lastScrollY) * 0.14, 14);
    lastScrollY = currentScroll;
  }

  window.addEventListener('scroll', updateScrollHUD, { passive: true });
  updateScrollHUD();

  const chapterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const hash = `#${entry.target.id}`;
      navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === hash));
      railDots.forEach((d) => d.classList.toggle('active', d.getAttribute('href') === hash));
    });
  }, { rootMargin: '-38% 0px -45% 0px' });

  chapterEls.forEach((ch) => chapterObserver.observe(ch));

  // ------------------------------------------------------------------------
  // 3. Multi-Depth Starfield Canvas Reacting to Scroll Velocity
  // ------------------------------------------------------------------------
  const starCanvas = document.getElementById('cosmos-stars');
  const starCtx = starCanvas?.getContext('2d');
  let stars = [];
  let starRaf = null;

  function initStars() {
    if (!starCanvas) return;
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
    const count = Math.min(Math.floor((starCanvas.width * starCanvas.height) / 9500), 165);

    stars = Array.from({ length: count }, () => ({
      x: Math.random() * starCanvas.width,
      y: Math.random() * starCanvas.height,
      depth: Math.random() * 0.85 + 0.15,
      size: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.65 + 0.25
    }));
  }

  function renderStars() {
    if (!starCanvas || !starCtx) return;
    const w = starCanvas.width;
    const h = starCanvas.height;
    starCtx.clearRect(0, 0, w, h);

    scrollVelocity *= 0.92;

    stars.forEach((s) => {
      s.y -= (0.12 + scrollVelocity * 0.65) * s.depth;
      if (s.y < -4) {
        s.y = h + 4;
        s.x = Math.random() * w;
      }

      const stretch = Math.min(scrollVelocity * s.depth * 1.8, 18);
      starCtx.strokeStyle = `rgba(246, 244, 239, ${s.alpha})`;
      starCtx.lineWidth = s.size;
      starCtx.beginPath();
      starCtx.moveTo(s.x, s.y);
      starCtx.lineTo(s.x, s.y + Math.max(s.size, stretch));
      starCtx.stroke();
    });

    if (!prefersReducedMotion && !document.hidden) {
      starRaf = requestAnimationFrame(renderStars);
    }
  }

  window.addEventListener('resize', () => {
    initStars();
    if (prefersReducedMotion) renderStars();
  });

  initStars();
  renderStars();

  // ------------------------------------------------------------------------
  // 4. GSAP ScrollTrigger Multi-Layer Parallax Choreographies
  // ------------------------------------------------------------------------
  function initParallax() {
    if (prefersReducedMotion) return;

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      // Section 1: Prologue 5-Layer Vertical & Split Parallax
      document.querySelectorAll('#prologue .p-layer').forEach((layer) => {
        const speed = parseFloat(layer.dataset.speed || '0.3');
        gsap.to(layer, {
          y: () => -window.innerHeight * speed * 0.55,
          ease: 'none',
          scrollTrigger: {
            trigger: '#prologue',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      });

      gsap.to('.line-top', {
        xPercent: -6,
        ease: 'none',
        scrollTrigger: { trigger: '#prologue', start: 'top top', end: 'bottom top', scrub: true }
      });

      gsap.to('.line-bottom', {
        xPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: '#prologue', start: 'top top', end: 'bottom top', scrub: true }
      });

      // Section 2: Orbital Drift Multi-Directional Parallax
      gsap.to('#orb-ring-lg', {
        y: -110,
        rotation: 40,
        ease: 'none',
        scrollTrigger: { trigger: '#orbital-drift', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      gsap.to('#orb-ring-sm', {
        y: -170,
        rotation: -65,
        ease: 'none',
        scrollTrigger: { trigger: '#orbital-drift', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      gsap.to('#orb-planet', {
        y: -85,
        x: -45,
        ease: 'none',
        scrollTrigger: { trigger: '#orbital-drift', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      gsap.to('#ast-1', {
        y: -190,
        x: 60,
        rotation: 90,
        ease: 'none',
        scrollTrigger: { trigger: '#orbital-drift', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      gsap.to('#ast-2', {
        y: -140,
        x: -70,
        rotation: -70,
        ease: 'none',
        scrollTrigger: { trigger: '#orbital-drift', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      gsap.to('#drift-card-1', {
        y: -36,
        ease: 'none',
        scrollTrigger: { trigger: '#orbital-drift', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      gsap.to('#drift-card-2', {
        y: -72,
        ease: 'none',
        scrollTrigger: { trigger: '#orbital-drift', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      // Section 3: Exoplanet Descent Layered Planes & Probe Flight Path
      gsap.to('#descent-bg-wrap', {
        y: 90,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: { trigger: '#exoplanet-descent', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      gsap.to('#descent-mid-mist', {
        y: -90,
        x: 40,
        ease: 'none',
        scrollTrigger: { trigger: '#exoplanet-descent', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      gsap.to('#descent-fg-ridge', {
        y: -155,
        ease: 'none',
        scrollTrigger: { trigger: '#exoplanet-descent', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      gsap.fromTo('#descent-probe',
        { x: -30, y: -30, rotation: -6 },
        {
          x: () => (window.innerWidth > 768 ? 320 : 140),
          y: 230,
          rotation: 8,
          ease: 'none',
          scrollTrigger: { trigger: '#exoplanet-descent', start: 'top 80%', end: 'bottom 20%', scrub: true }
        }
      );

      // Section 4: Discovery Staggered Parallax Strata
      gsap.to('.panel-a', {
        y: -25,
        ease: 'none',
        scrollTrigger: { trigger: '#horizon-array', start: 'top bottom', end: 'bottom top', scrub: true }
      });
      gsap.to('.panel-b', {
        y: -65,
        ease: 'none',
        scrollTrigger: { trigger: '#horizon-array', start: 'top bottom', end: 'bottom top', scrub: true }
      });
      gsap.to('.panel-c', {
        y: -105,
        ease: 'none',
        scrollTrigger: { trigger: '#horizon-array', start: 'top bottom', end: 'bottom top', scrub: true }
      });

      // Section 5: Pinned Singularity Gate Portal Transition
      const gateTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#singularity-gate',
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.7
        }
      });

      gateTl
        .to('#gate-ring-1', { scale: 2.3, opacity: 0.9, rotation: 90 }, 0)
        .to('#gate-ring-2', { scale: 2.0, opacity: 0.85, rotation: -75 }, 0)
        .to('#gate-ring-3', { scale: 1.8, opacity: 0.8, rotation: 45 }, 0)
        .to('#gate-dawn-glow', { scale: 3.4, opacity: 0.95 }, 0)
        .fromTo('#gate-copy', { scale: 0.9, opacity: 0.65 }, { scale: 1.06, opacity: 1 }, 0);

      // Section 6: Epilogue Horizon Ridge Lift
      gsap.to('#epilogue-ridge', {
        y: -55,
        ease: 'none',
        scrollTrigger: { trigger: '#epilogue', start: 'top bottom', end: 'bottom bottom', scrub: true }
      });

      // Reveal Animations
      document.querySelectorAll('.reveal-block').forEach((block) => {
        gsap.from(block, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 84%',
            once: true
          }
        });
      });
    } else {
      // Lightweight Native Parallax Fallback if GSAP is unavailable
      const layers = document.querySelectorAll('#prologue .p-layer');
      window.addEventListener('scroll', () => {
        const y = window.scrollY;
        layers.forEach((layer) => {
          const speed = parseFloat(layer.dataset.speed || '0.3');
          layer.style.transform = `translate3d(0, ${-y * speed * 0.45}px, 0)`;
        });
      }, { passive: true });
    }
  }

  initParallax();

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !prefersReducedMotion) {
      cancelAnimationFrame(starRaf);
      renderStars();
    }
  });

  // ------------------------------------------------------------------------
  // 5. Epilogue Division Selector & Boarding Pass Form
  // ------------------------------------------------------------------------
  const roleButtons = document.querySelectorAll('.role-btn');
  const selectedDivEl = document.getElementById('selected-division');
  const manifestForm = document.getElementById('manifest-form');
  const manifestStatus = document.getElementById('manifest-status');
  let activeDivision = 'Cartographer';

  roleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDivision = btn.dataset.role || 'Cartographer';
      roleButtons.forEach((b) => b.classList.toggle('active', b === btn));
      if (selectedDivEl) selectedDivEl.textContent = activeDivision.toUpperCase();
    });
  });

  manifestForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('pioneer-name');
    const emailEl = document.getElementById('pioneer-email');
    const name = nameEl?.value.trim() || '';
    const email = emailEl?.value.trim() || '';

    if (name.length < 2) {
      manifestStatus.textContent = 'Please enter your pioneer name.';
      manifestStatus.classList.add('error');
      nameEl?.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      manifestStatus.textContent = 'Please provide a valid mission email address.';
      manifestStatus.classList.add('error');
      emailEl?.focus();
      return;
    }

    manifestStatus.classList.remove('error');
    const passCode = `HZ-${Math.floor(1000 + Math.random() * 9000)}`;
    manifestStatus.textContent = `BOARDING PASS [${passCode}] ISSUED FOR ${name.toUpperCase()} — ${activeDivision.toUpperCase()}.`;
    manifestForm.reset();
  });
})();
