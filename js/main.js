/* ==========================================================================
   HK // Celestial Portfolio Runtime (Pure Vanilla JS, Zero Dependencies)
   ========================================================================== */

(() => {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = reducedMotionQuery.matches;

  const PROJECTS = {
    'heart-disease': {
      title: 'Heart Disease Prediction System',
      badge: 'AI & ML • 2026',
      image: 'assets/projects/heart-disease-ml.svg',
      alt: 'Heart Disease Prediction System ECG waveform and CatBoost ROC artwork',
      summary:
        'A predictive healthcare analytics pipeline built in Python to assess cardiovascular risk from clinical patient indicators using gradient-boosted decision trees.',
      highlights: [
        'Performed clinical dataset cleaning, outlier handling, and domain-driven feature engineering with Pandas and NumPy.',
        'Trained and tuned a CatBoost classifier alongside Scikit-learn baseline models for comparative ROC-AUC and accuracy evaluation.',
        'Validated model generalization using confusion matrices, precision/recall tradeoffs, and structured classification reports.'
      ],
      tech: ['Python', 'CatBoost', 'Pandas', 'NumPy', 'Scikit-learn']
    },
    kalaconnect: {
      title: 'KalaConnect',
      badge: 'Full-Stack • 2026',
      image: 'assets/projects/kalaconnect.svg',
      alt: 'KalaConnect 3D artisan mandala and hybrid architecture artwork',
      summary:
        'An AI-assisted digital ecosystem designed to preserve traditional Indian craftsmanship and connect rural artisans to global buyers through interactive 3D storytelling.',
      highlights: [
        'Engineered immersive 3D craft showcases using React 19, Three.js, and React Three Fiber with smooth scroll choreography.',
        'Implemented multilingual localization with i18next and automatic browser language detection for regional accessibility.',
        'Integrated hybrid persistence and authentication spanning Firebase services and MongoDB data models.'
      ],
      tech: ['React 19', 'Three.js', 'Firebase', 'MongoDB', 'i18next', 'Recharts']
    },
    anganwadi: {
      title: 'Smart Anganwadi Nutrition System',
      badge: 'Data & Auth • 2026',
      image: 'assets/projects/anganwadi-nutrition.svg',
      alt: 'Smart Anganwadi Nutrition Management dashboard and growth curve artwork',
      summary:
        'A secure worker-support web platform enabling Anganwadi staff to track child anthropometric measurements, manage follow-up queues, and explore national survey benchmarks.',
      highlights: [
        'Enforced strict Worker and Admin authorization at the database layer via Supabase Row Level Security (RLS) policies.',
        'Built plausibility validators for weight (0.5–45 kg), height (25–150 cm), and MUAC entries without silently altering raw survey values.',
        'Implemented an interactive national trends explorer covering 997 historical nutrition survey rows across 157 countries.'
      ],
      tech: ['Python', 'Streamlit', 'Supabase RLS', 'Pandas', 'SQL']
    },
    'srm-pc': {
      title: 'SRM PC Factory Website',
      badge: 'Commerce • 2026',
      image: 'assets/projects/srm-pc-factory.svg',
      alt: 'SRM PC Factory custom hardware rig and Razorpay checkout artwork',
      summary:
        'A responsive business web application for a custom PC building studio, engineered for fast build inquiries, online checkout, and mobile-first browsing.',
      highlights: [
        'Crafted a clean, conversion-oriented responsive storefront using React.js, Bootstrap, and utility styling.',
        'Integrated the Razorpay payment gateway for seamless advance booking and component order settlement.',
        'Added direct WhatsApp consultation workflows for real-time custom rig configuration support.'
      ],
      tech: ['React.js', 'Bootstrap', 'Tailwind CSS', 'Razorpay', 'JavaScript']
    },
    'court-case': {
      title: 'Court Case Tracking System',
      badge: 'Java & SQL • 2026',
      image: 'assets/projects/court-case-tracker.svg',
      alt: 'Court Case Tracking System relational database schema and JDBC terminal artwork',
      summary:
        'A modular Java console management system for coordinating court dockets, advocate assignments, and client records backed by a normalized MySQL database.',
      highlights: [
        'Architected relational schemas linking cases, lawyers, and clients with foreign-key integrity in MySQL.',
        'Implemented parameterized JDBC CRUD workflows using PreparedStatement to guard against SQL injection.',
        'Leveraged Java Collections and OOP abstractions for deterministic in-memory docket sorting and lookup.'
      ],
      tech: ['Java', 'JDBC', 'MySQL', 'OOP', 'Java Collections']
    },
    feedbackhub: {
      title: 'FeedbackHub',
      badge: 'Full-Stack • 2026',
      image: 'assets/projects/feedbackhub.svg',
      alt: 'FeedbackHub telemetry waveform and admin analytics console artwork',
      summary:
        'A full-stack feedback collection and triage platform uniting a responsive React + Bootstrap client with RESTful API endpoints for real-time review tracking.',
      highlights: [
        'Structured reusable React router views and form workflows backed by Axios HTTP client integration.',
        'Built clean status tracking and category filtering for rapid administrative review and resolution.',
        'Designed responsive Bootstrap layouts verified across mobile, tablet, and desktop breakpoints.'
      ],
      tech: ['React', 'Bootstrap', 'Axios', 'React Router', 'Express']
    }
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.setAttribute('aria-hidden', 'false');
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 2800);
  }

  function updateMotionLabel() {
    const label = document.getElementById('motion-status');
    if (label) {
      label.textContent = prefersReducedMotion ? 'MOTION: REDUCED' : 'MOTION: FULL';
    }
  }

  /* ------------------------------------------------------------------------
     1. Cinematic Preloader
     ------------------------------------------------------------------------ */
  function initLoader() {
    const loader = document.getElementById('loader');
    const ring = document.getElementById('loader-ring-progress');
    const statusEl = document.getElementById('loader-status');
    const percentEl = document.getElementById('loader-percent');
    const skipBtn = document.getElementById('loader-skip');

    if (!loader) {
      document.body.classList.remove('is-loading');
      return;
    }

    const circumference = 2 * Math.PI * 68;
    let finished = false;

    const finishLoader = () => {
      if (finished) return;
      finished = true;
      if (ring) ring.style.strokeDashoffset = '0';
      if (percentEl) percentEl.textContent = '100%';
      if (statusEl) statusEl.textContent = 'ORBIT LOCKED';
      loader.classList.add('is-done');
      loader.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-loading');
    };

    if (skipBtn) {
      skipBtn.addEventListener('click', finishLoader);
    }

    if (prefersReducedMotion) {
      finishLoader();
      return;
    }

    const phases = [
      { threshold: 0, text: 'CALIBRATING EPHEMERIS' },
      { threshold: 34, text: 'IGNITING STARFIELD' },
      { threshold: 68, text: 'ALIGNING HK ORBITS' },
      { threshold: 95, text: 'SYSTEM NOMINAL' }
    ];

    const duration = 1350;
    const startTime = performance.now();

    const step = (now) => {
      if (finished) return;
      const elapsed = now - startTime;
      const linear = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - linear, 3);
      const pct = Math.round(eased * 100);

      if (ring) {
        ring.style.strokeDashoffset = String(circumference * (1 - eased));
      }
      if (percentEl) {
        percentEl.textContent = `${pct}%`;
      }
      if (statusEl) {
        for (let i = phases.length - 1; i >= 0; i -= 1) {
          if (pct >= phases[i].threshold) {
            statusEl.textContent = phases[i].text;
            break;
          }
        }
      }

      if (linear < 1) {
        requestAnimationFrame(step);
      } else {
        window.setTimeout(finishLoader, 160);
      }
    };

    requestAnimationFrame(step);
    // Safety fallback in case timer/RAF is throttled in background tab
    window.setTimeout(finishLoader, 2400);
  }

  /* ------------------------------------------------------------------------
     2. Celestial Canvas (Multi-plane Starfield + Shooting Stars)
     ------------------------------------------------------------------------ */
  function initCelestialCanvas() {
    const canvas = document.getElementById('celestial-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = [];
    let meteors = [];
    let rafId = null;
    let lastTime = performance.now();
    let meteorCooldown = 1.1;

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };

    const palette = [
      'rgba(247, 244, 235, 1)',
      'rgba(247, 216, 139, 1)',
      'rgba(108, 229, 232, 1)',
      'rgba(186, 204, 255, 1)'
    ];

    function buildStars() {
      const area = width * height;
      const count = Math.max(70, Math.min(220, Math.floor(area / 7500)));
      stars = [];
      for (let i = 0; i < count; i += 1) {
        const depth = Math.random();
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.45 + depth * 1.45,
          depth,
          baseAlpha: 0.25 + depth * 0.65,
          twinkleSpeed: 0.8 + Math.random() * 2.2,
          twinklePhase: Math.random() * Math.PI * 2,
          color: palette[i % palette.length],
          glint: depth > 0.88
        });
      }
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
      if (prefersReducedMotion) {
        renderFrame(performance.now(), 0);
      }
    }

    function spawnMeteor() {
      const fromTopEdge = Math.random() > 0.25;
      const startX = fromTopEdge ? width * (0.15 + Math.random() * 0.8) : width * 0.95;
      const startY = fromTopEdge ? -20 : height * (0.08 + Math.random() * 0.35);
      const angle = (Math.PI * (128 + Math.random() * 22)) / 180; // Down-left cosmic trajectory
      const speed = 520 + Math.random() * 340;
      const length = 95 + Math.random() * 90;

      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length,
        life: 0,
        maxLife: 0.65 + Math.random() * 0.45,
        warm: Math.random() > 0.45
      });
    }

    function renderFrame(now, dt) {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        pointer.x += (pointer.targetX - pointer.x) * 0.05;
        pointer.y += (pointer.targetY - pointer.y) * 0.05;
      }

      const scrollShift = (window.scrollY || 0) * 0.06;
      const timeSec = now * 0.001;

      // Render stars
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const parallaxX = pointer.x * (8 + s.depth * 18);
        const parallaxY = pointer.y * (8 + s.depth * 18) - scrollShift * (0.2 + s.depth * 0.65);

        let drawX = (s.x + parallaxX) % width;
        let drawY = (s.y + parallaxY) % height;
        if (drawX < 0) drawX += width;
        if (drawY < 0) drawY += height;

        const twinkle = prefersReducedMotion
          ? 1
          : 0.68 + 0.32 * Math.sin(timeSec * s.twinkleSpeed + s.twinklePhase);
        const alpha = Math.max(0.12, Math.min(1, s.baseAlpha * twinkle));

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(drawX, drawY, s.radius, 0, Math.PI * 2);
        ctx.fill();

        if (s.glint) {
          ctx.globalAlpha = alpha * 0.42;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(drawX - 5, drawY);
          ctx.lineTo(drawX + 5, drawY);
          ctx.moveTo(drawX, drawY - 5);
          ctx.lineTo(drawX, drawY + 5);
          ctx.stroke();
        }
      }

      // Update and render shooting stars
      if (!prefersReducedMotion) {
        meteorCooldown -= dt;
        if (meteorCooldown <= 0 && meteors.length < 2) {
          spawnMeteor();
          meteorCooldown = 2.4 + Math.random() * 2.6;
        }

        for (let i = meteors.length - 1; i >= 0; i -= 1) {
          const m = meteors[i];
          m.life += dt;
          m.x += m.vx * dt;
          m.y += m.vy * dt;

          const progress = m.life / m.maxLife;
          if (progress >= 1 || m.x < -160 || m.y > height + 160) {
            meteors.splice(i, 1);
            continue;
          }

          const opacity = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
          const speedMag = Math.hypot(m.vx, m.vy) || 1;
          const tailX = m.x - (m.vx / speedMag) * m.length;
          const tailY = m.y - (m.vy / speedMag) * m.length;

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, m.warm ? `rgba(255, 244, 214, ${opacity})` : `rgba(220, 252, 255, ${opacity})`);
          grad.addColorStop(0.35, m.warm ? `rgba(212, 168, 83, ${opacity * 0.65})` : `rgba(108, 229, 232, ${opacity * 0.65})`);
          grad.addColorStop(1, 'rgba(5, 8, 17, 0)');

          ctx.globalAlpha = 1;
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.1;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 1.9, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        meteors = [];
      }

      ctx.globalAlpha = 1;
    }

    function loop(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
      lastTime = now;
      renderFrame(now, dt);
      if (!prefersReducedMotion && !document.hidden) {
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    }

    function startLoop() {
      if (prefersReducedMotion) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        renderFrame(performance.now(), 0);
        return;
      }
      if (!rafId && !document.hidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    }

    window.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType !== 'mouse' || prefersReducedMotion) return;
        pointer.targetX = (e.clientX / Math.max(1, width) - 0.5) * 2;
        pointer.targetY = (e.clientY / Math.max(1, height) - 0.5) * 2;
      },
      { passive: true }
    );

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        startLoop();
      }
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    });

    reducedMotionQuery.addEventListener('change', (e) => {
      prefersReducedMotion = e.matches;
      updateMotionLabel();
      startLoop();
    });

    resize();
    startLoop();
  }

  /* ------------------------------------------------------------------------
     3. Planet & Orbital Interaction
     ------------------------------------------------------------------------ */
  function initOrrery() {
    const stage = document.getElementById('orrery-stage');
    const titleEl = document.getElementById('orbital-readout-title');
    const detailEl = document.getElementById('orbital-readout-detail');
    const nodes = document.querySelectorAll('.orbital-node');
    if (!stage || !titleEl || !detailEl || !nodes.length) return;

    const selectNode = (node) => {
      nodes.forEach((n) => n.classList.remove('is-selected'));
      node.classList.add('is-selected');
      titleEl.textContent = `ORBIT // ${node.dataset.orbitTitle || 'SYSTEM'}`;
      detailEl.textContent = node.dataset.orbitDetail || '';
    };

    nodes.forEach((node) => {
      node.addEventListener('click', () => selectNode(node));
      node.addEventListener('mouseenter', () => selectNode(node));
      node.addEventListener('focus', () => selectNode(node));
    });
  }

  /* ------------------------------------------------------------------------
     4. Navigation, Mobile Drawer, Scroll Progress & Scroll-Spy
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const progressBar = document.getElementById('scroll-progress-bar');
    const navToggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const drawerClose = document.getElementById('drawer-close');
    const desktopLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
    const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav__link'));
    const sections = Array.from(document.querySelectorAll('section[data-observe-section]'));

    let lastFocused = null;

    const setDrawerOpen = (open) => {
      if (!drawer || !navToggle) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      navToggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('drawer-open', open);

      if (open) {
        lastFocused = document.activeElement;
        if (drawerClose) drawerClose.focus();
      } else if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    };

    if (navToggle) {
      navToggle.addEventListener('click', () => {
        const isOpen = drawer && drawer.classList.contains('is-open');
        setDrawerOpen(!isOpen);
      });
    }

    document.querySelectorAll('[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', () => setDrawerOpen(false));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });

    const updateActiveNav = (activeId) => {
      desktopLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.section === activeId);
      });
      mobileLinks.forEach((link) => {
        link.classList.toggle('is-active', link.dataset.section === activeId);
      });
    };

    let scrollTicking = false;
    const onScroll = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY || 0;
        if (header) {
          header.classList.toggle('is-scrolled', scrollY > 24);
        }
        if (progressBar) {
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));
          progressBar.style.transform = `scaleX(${ratio})`;
        }

        // Deterministic scroll-spy
        const probeY = scrollY + window.innerHeight * 0.35;
        let currentId = sections[0]?.id || 'hero';
        for (let i = 0; i < sections.length; i += 1) {
          if (sections[i].offsetTop <= probeY) {
            currentId = sections[i].id;
          }
        }
        updateActiveNav(currentId);
        scrollTicking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     5. Section & Card Reveal Transitions
     ------------------------------------------------------------------------ */
  function initReveals() {
    const items = Array.from(document.querySelectorAll('.reveal'));
    if (!items.length) return;

    const revealVisible = () => {
      const vh = window.innerHeight || 800;
      items.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.96) {
          el.classList.add('is-visible');
        }
      });
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    items.forEach((el) => observer.observe(el));
    revealVisible();
    window.addEventListener('scroll', revealVisible, { passive: true });
  }

  /* ------------------------------------------------------------------------
     6. Project Filtering & Architecture Modal
     ------------------------------------------------------------------------ */
  function initProjects() {
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const cards = Array.from(document.querySelectorAll('.project-card'));
    const modal = document.getElementById('project-modal');
    const modalImg = document.getElementById('modal-img');
    const modalBadge = document.getElementById('modal-badge');
    const modalTitle = document.getElementById('modal-title');
    const modalSummary = document.getElementById('modal-summary');
    const modalHighlights = document.getElementById('modal-highlights');
    const modalTech = document.getElementById('modal-tech');
    const modalClose = document.getElementById('modal-close');

    let lastTrigger = null;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        cards.forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.hidden = !match;
          if (match) {
            card.classList.add('is-visible');
          }
        });
      });
    });

    const openModal = (projectId, triggerEl) => {
      const data = PROJECTS[projectId];
      if (!data || !modal) return;
      lastTrigger = triggerEl || document.activeElement;

      if (modalImg) {
        modalImg.src = data.image;
        modalImg.alt = data.alt;
      }
      if (modalBadge) modalBadge.textContent = data.badge;
      if (modalTitle) modalTitle.textContent = data.title;
      if (modalSummary) modalSummary.textContent = data.summary;

      if (modalHighlights) {
        modalHighlights.innerHTML = '';
        data.highlights.forEach((text) => {
          const li = document.createElement('li');
          li.textContent = text;
          modalHighlights.appendChild(li);
        });
      }

      if (modalTech) {
        modalTech.innerHTML = '';
        data.tech.forEach((t) => {
          const li = document.createElement('li');
          li.textContent = t;
          modalTech.appendChild(li);
        });
      }

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      if (modalClose) modalClose.focus();
    };

    const closeModal = () => {
      if (!modal || !modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    };

    cards.forEach((card) => {
      card.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-open-project]');
        const id = btn ? btn.dataset.openProject : card.dataset.projectId;
        if (id) openModal(id, btn || card);
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Clipboard Copy & Contact Form Validation
     ------------------------------------------------------------------------ */
  function initContact() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.dataset.copy;
        if (!value) return;

        let copied = false;
        if (navigator.clipboard && window.isSecureContext) {
          try {
            await navigator.clipboard.writeText(value);
            copied = true;
          } catch {
            copied = false;
          }
        }

        if (!copied) {
          const area = document.createElement('textarea');
          area.value = value;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          try {
            copied = document.execCommand('copy');
          } catch {
            copied = false;
          }
          document.body.removeChild(area);
        }

        showToast(copied ? `Copied: ${value}` : `Direct contact: ${value}`);
      });
    });

    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const topicInput = document.getElementById('contact-topic');
    const msgInput = document.getElementById('contact-message');
    const errName = document.getElementById('error-name');
    const errEmail = document.getElementById('error-email');
    const errMsg = document.getElementById('error-message');
    const feedback = document.getElementById('form-feedback');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const nameVal = (nameInput?.value || '').trim();
      const emailVal = (emailInput?.value || '').trim();
      const msgVal = (msgInput?.value || '').trim();

      if (errName) errName.textContent = '';
      if (errEmail) errEmail.textContent = '';
      if (errMsg) errMsg.textContent = '';
      if (feedback) feedback.textContent = '';

      if (nameVal.length < 2) {
        if (errName) errName.textContent = 'Please enter your name (at least 2 characters).';
        valid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        if (errEmail) errEmail.textContent = 'Please enter a valid email address.';
        valid = false;
      }

      if (msgVal.length < 10) {
        if (errMsg) errMsg.textContent = 'Please share a brief message (at least 10 characters).';
        valid = false;
      }

      if (!valid) {
        showToast('Please check the highlighted form fields.');
        return;
      }

      const subject = encodeURIComponent(`[HK Portfolio] ${topicInput?.value || 'Inquiry'} from ${nameVal}`);
      const body = encodeURIComponent(`From: ${nameVal} (${emailVal})\nTopic: ${topicInput?.value || ''}\n\n${msgVal}`);
      const mailtoHref = `mailto:hemanthkumarkumaravel@gmail.com?subject=${subject}&body=${body}`;

      if (feedback) {
        feedback.innerHTML = `Transmission prepared for <strong>${nameVal}</strong>. <a href="${mailtoHref}" style="color: var(--cyan); text-decoration: underline;">Open in your mail client &rarr;</a>`;
      }

      showToast('Transmission validated and ready!');
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    updateMotionLabel();
    initLoader();
    initCelestialCanvas();
    initOrrery();
    initNavigation();
    initReveals();
    initProjects();
    initContact();
  });
})();
