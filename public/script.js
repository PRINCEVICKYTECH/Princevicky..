// @ts-nocheck
/* ==========================================================================
   PrinceVicky Tech — Vanilla JavaScript Controller
   Handles: Header scroll, Mobile menu, Hero Video Carousel, Live Preview
   iframe scaling, Projects filter + modal, Testimonials, Journal modal,
   and Email-connected Inquiry Form (princevicky.official@gmail.com).
   ========================================================================== */

(function () {
  'use strict';

  const TARGET_EMAIL = 'princevicky.official@gmail.com';

  /* ---------------- Data ---------------- */
  const HERO_SLIDES = [
    {
      chapter: 'Web Engineering',
      deliverableNote: 'Frontend & Full-Stack Builds',
      title: 'Custom Web Applications & Fast Portals',
      description:
        'Clean semantic markup, responsive architecture, and production-ready web platforms engineered for speed and reliability.',
      durationSec: 8,
    },
    {
      chapter: 'UI & Architecture',
      deliverableNote: 'Responsive UI Systems',
      title: 'Wireframing, Structure & Responsive Systems',
      description:
        'Every website starts with clear information architecture and grid discipline before writing a single line of production code.',
      durationSec: 8,
    },
    {
      chapter: 'Client Delivery',
      deliverableNote: 'QA, Speed & Deployment',
      title: 'Cross-Device Testing & Production Launch',
      description:
        'Thorough browser testing, SEO optimization, and seamless cloud deployment so your business launches with confidence.',
      durationSec: 8,
    },
  ];

  const PROJECTS = [
    {
      id: 'ember-and-oak',
      title: 'Ember & Oak Hair Studio',
      category: 'Business Websites',
      year: '2026',
      client: 'Ember & Oak Hair Studio',
      deliverables: 'Custom Website · Service Menu · Online Appointment Booking',
      summary:
        'A sleek, editorial hair studio website showcasing cuts, colour, and treatments from three stylists with seamless online appointment booking.',
      outcome:
        'Published live on Vercel with responsive mobile and desktop booking.',
      liveUrl: 'https://emberoak-xi.vercel.app/',
    },
    {
      id: 'ace-learn',
      title: 'ACE LEARN — Nigerian Secondary Study Companion',
      category: 'Web Applications',
      year: '2026',
      client: 'ACE LEARN Education Platform',
      deliverables: 'Full Web App · JSS1–SS3 Curriculum · WAEC/NECO Practice',
      summary:
        'An educational web platform for Nigerian secondary school students providing NERDC-aligned study notes across JSS1–SS3 subjects alongside WAEC, NECO, and BECE practice.',
      outcome:
        'Live web application delivering structured study guides and exam prep.',
      liveUrl: 'https://acelearn-liard.vercel.app/',
    },
    {
      id: 'tacags-official',
      title: 'The Apostolic Church Assembly Grammar School (TACAGS)',
      category: 'Portals & CMS',
      year: '2026',
      client: 'TACAGS, Ogun State',
      deliverables: 'School Website · Online Admissions · Academics & Student Portal',
      summary:
        'Official school website and digital admissions hub for The Apostolic Church Assembly Grammar School in Ogun State, showcasing JSS 1–SSS 3 programmes, WAEC/NECO readiness, news, gallery, and portal login.',
      outcome:
        'Published live on Vercel with online admissions inquiries and student portal access.',
      liveUrl: 'https://tacagsofficial-one.vercel.app/',
    },
    {
      id: 'odilas-aluminium',
      title: 'Odilas Aluminum Technology',
      category: 'Business Websites',
      year: '2026',
      client: 'Odilas Aluminum Technology, Port Harcourt',
      deliverables: 'Business Website · Fabrication Catalogue · WhatsApp Quote Flow',
      summary:
        'A responsive showcase website for Odilas Aluminum Technology in Port Harcourt, highlighting custom-fabricated aluminium windows, doors, office partitions, shopfronts, railings, and roofing with instant WhatsApp quote requests.',
      outcome:
        'Published live on Netlify with mobile-ready browsing and direct WhatsApp lead capture.',
      liveUrl: 'https://odilas-aluminium.netlify.app/',
    },
    {
      id: 'university-portal',
      title: 'University Academic & Admissions Portal',
      category: 'Portals & CMS',
      year: '2025',
      client: 'Academic Administration Platform',
      deliverables: 'Information Architecture · Responsive Frontend · Portal UI',
      summary:
        'A structured web portal built to streamline admissions requirements, course directories, and student announcements across desktop and mobile.',
      outcome:
        'Cut navigation depth from five clicks to two for prospective applicants.',
      image: './assets/images/project_university_web_1796675198896.jpg',
      imageAlt:
        'Laptop displaying a blue and white university academic portal website',
    },
    {
      id: 'agency-saas-web',
      title: 'Corporate Web Engineering Showcase Platform',
      category: 'Business Websites',
      year: '2026',
      client: 'Enterprise Services Firm',
      deliverables: 'Custom React Build · Lead Capture Funnel · SEO Markup',
      summary:
        'A conversion-focused company website with interactive service walkthroughs, fast-loading media, and direct consultation scheduling.',
      outcome:
        'Achieved 98 Lighthouse performance score and doubled weekly inquiries.',
      image: './assets/images/video_slide_launch_1796675198282.jpg',
      imageAlt:
        'Web development team inspecting a live corporate website across desktop and tablet screens',
    },
    {
      id: 'studio-system-ui',
      title: 'Interactive Wireframe & Component System',
      category: 'Web Applications',
      year: '2025',
      client: 'Digital Product Team',
      deliverables: 'Design System · Modular Components · Documentation',
      summary:
        'A unified blue-and-white component library enabling rapid delivery of consistent web pages, forms, and responsive navigation layouts.',
      outcome:
        'Reduced frontend build time by 40% across subsequent client launches.',
      image: './assets/images/video_slide_design_1796675198485.jpg',
      imageAlt:
        'Laptop showing a crisp blue and white web interface beside paper wireframes',
    },
  ];

  const TESTIMONIALS = [
    {
      name: 'Tunde Bakare',
      role: 'Founder',
      organization: 'Bakare Ventures',
      projectType: 'Corporate Website & Lead Funnel',
      quote:
        'The new website PrinceVicky Tech built gave our company immediate credibility with corporate buyers. Pages load quickly on mobile and inquiries started coming in the very first week.',
    },
    {
      name: 'Mrs. Folake Ogundele',
      role: 'School Administrator',
      organization: 'Community Grammar School',
      projectType: 'School Information & Admissions Site',
      quote:
        'Dependable, structured, and responsive to every update. Parents can now find admissions dates, term calendars, and contact details in seconds from their phones.',
    },
    {
      name: 'Pastor Emmanuel Adebayo',
      role: 'Area Leadership',
      organization: 'TACN Area',
      projectType: 'Community Web Portal & Event Registration',
      quote:
        'PrinceVicky built a clean, easy-to-use event registration website that handled our regional gathering smoothly without confusing our older members.',
    },
    {
      name: 'Grace Olawale',
      role: 'Managing Director',
      organization: 'Olawale Commerce',
      projectType: 'Business Web Platform',
      quote:
        'Our old website felt slow and cluttered. After the rebuild, customers find our services effortlessly and reach us directly without friction.',
    },
  ];

  const ARTICLES = [
    {
      id: 'speed-wins-clients',
      category: 'Web Performance',
      title: 'Why Fast, Mobile-First Websites Win More Clients',
      excerpt:
        'Heavy scripts and slow pages cost businesses leads every day. Clear layout hierarchy and fast loading turn visitors into real inquiries.',
      date: '2026-06-14',
      readTime: '4 min read',
      paragraphs: [
        'Most prospective clients open your website for the first time on a mobile phone over cellular data. If a page takes more than three seconds to display its main headline and navigation, many visitors close the tab before seeing what you offer.',
        'At PrinceVicky Tech, performance is built into the layout from day one: preloaded imagery, clean stylesheets, semantic HTML, and zero bloated third-party widgets.',
        'When your website loads immediately and makes the next step obvious—whether requesting a quote or calling your team—trust follows naturally.',
      ],
    },
    {
      id: 'navigable-portals',
      category: 'UX Engineering',
      title: 'Structuring Business & School Portals Anyone Can Use',
      excerpt:
        'Good web architecture removes guesswork. How we organize menus, search filters, and forms so first-time visitors never feel lost.',
      date: '2026-05-22',
      readTime: '5 min read',
      paragraphs: [
        'A common mistake on company and institutional websites is burying critical information inside nested dropdown menus. Visitors rarely explore—they scan for the exact page they need.',
        'Before writing HTML or JavaScript components, we map out user journeys on paper: what does a new client need in the first ten seconds, and what proof convinces them to reach out?',
        'Keeping top-level navigation concise, separating filters cleanly, and pairing every claim with concrete project outcomes creates an experience that feels effortless.',
      ],
    },
    {
      id: 'wireframe-to-production',
      category: 'Engineering Process',
      title: 'From Wireframe to Live Deployment: Our Build Workflow',
      excerpt:
        'A transparent look at how we take a website from initial discovery and prototype through development and Vercel launch.',
      date: '2026-04-30',
      readTime: '6 min read',
      paragraphs: [
        'Every reliable website starts with a focused conversation about business goals, target audience, and the exact actions visitors should take.',
        'Next, we sketch the page structure and build a clean interactive prototype in HTML, CSS, and JavaScript so you can test the layout across desktop and mobile early in the process.',
        'Once approved, we optimize assets, connect contact and inquiry workflows, configure custom domains and SSL, and deploy to fast edge hosting so your site stays dependable year-round.',
      ],
    },
  ];

  /* ---------------- Helpers ---------------- */
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  /* ---------------- Copyright Year ---------------- */
  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------------- Sticky Header & Mobile Drawer ---------------- */
  const siteHeader = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const menuIconOpen = document.getElementById('menuIconOpen');
  const menuIconClose = document.getElementById('menuIconClose');

  function updateHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('scrolled', window.scrollY > 16);
  }
  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });

  function setMobileMenuOpen(open) {
    if (!mobileDrawer || !mobileMenuBtn || !menuIconOpen || !menuIconClose) {
      return;
    }
    mobileDrawer.classList.toggle('hidden', !open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenuBtn.setAttribute(
      'aria-label',
      open ? 'Close navigation menu' : 'Open navigation menu',
    );
    menuIconOpen.classList.toggle('hidden', open);
    menuIconClose.classList.toggle('hidden', !open);
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function () {
      const isCurrentlyOpen =
        mobileDrawer && !mobileDrawer.classList.contains('hidden');
      setMobileMenuOpen(!isCurrentlyOpen);
    });
  }

  document
    .querySelectorAll('.mobile-nav-link, .mobile-cta')
    .forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenuOpen(false);
      });
    });

  /* ---------------- Hero Video Carousel ---------------- */
  let carouselIndex = 0;
  let isCarouselPlaying = true;
  let carouselProgress = 0;
  let carouselTimer = null;

  const slideImages = document.querySelectorAll('.video-slide-img');
  const carouselPlayBtn = document.getElementById('carouselPlayBtn');
  const pauseIcon = document.getElementById('pauseIcon');
  const playIcon = document.getElementById('playIcon');
  const carouselPrevBtn = document.getElementById('carouselPrevBtn');
  const carouselNextBtn = document.getElementById('carouselNextBtn');
  const carouselKicker = document.getElementById('carouselKicker');
  const carouselTitle = document.getElementById('carouselTitle');
  const carouselDesc = document.getElementById('carouselDesc');
  const progressFills = document.querySelectorAll('.progress-fill');
  const chapterBtns = document.querySelectorAll('.chapter-btn');

  function renderCarouselUI() {
    const slide = HERO_SLIDES[carouselIndex];

    slideImages.forEach(function (img, idx) {
      const active = idx === carouselIndex;
      img.classList.toggle('active', active);
      img.classList.toggle('video-pan-active', active);
      img.classList.toggle('video-pan-paused', active && !isCarouselPlaying);
    });

    if (carouselKicker) carouselKicker.textContent = slide.deliverableNote;
    if (carouselTitle) carouselTitle.textContent = slide.title;
    if (carouselDesc) carouselDesc.textContent = slide.description;

    if (pauseIcon && playIcon && carouselPlayBtn) {
      pauseIcon.classList.toggle('hidden', !isCarouselPlaying);
      playIcon.classList.toggle('hidden', isCarouselPlaying);
      carouselPlayBtn.setAttribute(
        'aria-label',
        isCarouselPlaying ? 'Pause video carousel' : 'Play video carousel',
      );
    }

    progressFills.forEach(function (fill, idx) {
      if (idx < carouselIndex) {
        fill.style.width = '100%';
      } else if (idx === carouselIndex) {
        fill.style.width = Math.min(100, carouselProgress) + '%';
      } else {
        fill.style.width = '0%';
      }
    });

    chapterBtns.forEach(function (btn, idx) {
      const active = idx === carouselIndex;
      btn.classList.toggle('active', active);
      const statusSpan = btn.querySelector('.chapter-status');
      if (statusSpan) {
        statusSpan.textContent = active
          ? isCarouselPlaying
            ? 'Playing'
            : 'Paused'
          : 'View';
      }
    });
  }

  function goToSlide(index) {
    carouselIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    carouselProgress = 0;
    renderCarouselUI();
  }

  function startCarouselTimer() {
    if (carouselTimer) window.clearInterval(carouselTimer);
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (!isCarouselPlaying || reducedMotion) return;

    carouselTimer = window.setInterval(function () {
      const durationMs = HERO_SLIDES[carouselIndex].durationSec * 1000;
      carouselProgress += (100 / durationMs) * 100;
      if (carouselProgress >= 100) {
        goToSlide(carouselIndex + 1);
      } else {
        const activeFill = progressFills[carouselIndex];
        if (activeFill) {
          activeFill.style.width = Math.min(100, carouselProgress) + '%';
        }
      }
    }, 100);
  }

  if (carouselPlayBtn) {
    carouselPlayBtn.addEventListener('click', function () {
      isCarouselPlaying = !isCarouselPlaying;
      renderCarouselUI();
      startCarouselTimer();
    });
  }

  if (carouselPrevBtn) {
    carouselPrevBtn.addEventListener('click', function () {
      goToSlide(carouselIndex - 1);
      startCarouselTimer();
    });
  }

  if (carouselNextBtn) {
    carouselNextBtn.addEventListener('click', function () {
      goToSlide(carouselIndex + 1);
      startCarouselTimer();
    });
  }

  document
    .querySelectorAll('.progress-track-btn, .chapter-btn')
    .forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = Number(btn.getAttribute('data-index'));
        if (!Number.isNaN(idx)) {
          goToSlide(idx);
          startCarouselTimer();
        }
      });
    });

  renderCarouselUI();
  startCarouselTimer();

  /* ---------------- Projects Grid, Live Previews & Modal ---------------- */
  const projectsGrid = document.getElementById('projectsGrid');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectModal = document.getElementById('projectModal');
  const projectModalBody = document.getElementById('projectModalBody');
  const projectModalClose = document.getElementById('projectModalClose');
  let activeCategory = 'All';
  let previewObservers = [];

  function createLivePreviewMarkup(url, title, interactive) {
    const displayHost = url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    return `
      <div class="live-preview-shell">
        <div class="browser-bar">
          <div class="browser-dots"><span></span><span></span><span></span></div>
          <span class="browser-host">${escapeHtml(displayHost)}</span>
          <span class="browser-live-label">Live</span>
        </div>
        <div class="iframe-viewport">
          <div class="iframe-fallback">
            <span class="iframe-fallback-title">${escapeHtml(title)}</span>
            <span class="iframe-fallback-sub">Loading live preview...</span>
          </div>
          <iframe
            src="${escapeHtml(url)}"
            title="${escapeHtml(title)} live website preview"
            loading="eager"
            class="scaled-iframe ${interactive ? '' : 'non-interactive'}"
          ></iframe>
        </div>
      </div>
    `;
  }

  function wireIframeScaling(rootEl) {
    rootEl.querySelectorAll('.iframe-viewport').forEach(function (viewport) {
      const iframe = viewport.querySelector('.scaled-iframe');
      const fallback = viewport.querySelector('.iframe-fallback');
      if (!iframe) return;

      const updateScale = function () {
        const w = viewport.clientWidth;
        if (w > 0) {
          iframe.style.transform = 'scale(' + w / 1280 + ')';
        }
      };

      updateScale();
      if (typeof ResizeObserver === 'function') {
        const ro = new ResizeObserver(updateScale);
        ro.observe(viewport);
        previewObservers.push(ro);
      }

      iframe.addEventListener('load', function () {
        iframe.classList.add('loaded');
        if (fallback) fallback.classList.add('hidden');
      });
    });
  }

  function renderProjects(category) {
    if (!projectsGrid) return;
    previewObservers.forEach(function (ro) {
      ro.disconnect();
    });
    previewObservers = [];

    const filtered =
      category === 'All'
        ? PROJECTS
        : PROJECTS.filter(function (p) {
            return p.category === category;
          });

    projectsGrid.innerHTML = filtered
      .map(function (project) {
        const mediaHtml = project.liveUrl
          ? createLivePreviewMarkup(project.liveUrl, project.title, false)
          : `<img
              src="${escapeHtml(project.image)}"
              alt="${escapeHtml(project.imageAlt || project.title)}"
              loading="eager"
              decoding="sync"
              referrerpolicy="no-referrer"
              class="project-media-img"
            />`;

        const leftFooter = project.liveUrl
          ? `<a
              href="${escapeHtml(project.liveUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="text-action-link"
            >
              Visit Live Site
              <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>`
          : `<span class="project-deliverables">${escapeHtml(
              project.deliverables,
            )}</span>`;

        return `
          <article class="project-card">
            <div class="project-media">${mediaHtml}</div>
            <div class="project-body">
              <div>
                <div class="meta-line">
                  <span class="meta-accent">${escapeHtml(project.category)}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span class="mono-num">${escapeHtml(project.year)}</span>
                </div>
                <h3 class="project-title">${escapeHtml(project.title)}</h3>
                <p class="project-summary">${escapeHtml(project.summary)}</p>
              </div>
              <div class="project-footer">
                ${leftFooter}
                <button
                  type="button"
                  class="text-action-btn inspect-project-btn"
                  data-project-id="${escapeHtml(project.id)}"
                >
                  Preview
                  <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    wireIframeScaling(projectsGrid);
    bindProjectModalButtons();
  }

  function bindProjectModalButtons() {
    if (!projectsGrid) return;
    projectsGrid
      .querySelectorAll('.inspect-project-btn')
      .forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-project-id');
          const project = PROJECTS.find(function (p) {
            return p.id === id;
          });
          if (project) openProjectModal(project);
        });
      });
  }

  function openProjectModal(project) {
    if (!projectModal || !projectModalBody) return;

    const mediaHtml = project.liveUrl
      ? createLivePreviewMarkup(project.liveUrl, project.title, true)
      : `<img
          src="${escapeHtml(project.image)}"
          alt="${escapeHtml(project.imageAlt || project.title)}"
          loading="eager"
          referrerpolicy="no-referrer"
        />`;

    const visitBtn = project.liveUrl
      ? `<a
          href="${escapeHtml(project.liveUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="cv-btn cv-btn-primary"
        >
          Open Live Website
          <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>`
      : '';

    projectModalBody.innerHTML = `
      <div class="meta-line">
        <span class="meta-accent">${escapeHtml(project.category)}</span>
        <span aria-hidden="true">&middot;</span>
        <span class="mono-num">${escapeHtml(project.year)}</span>
        <span aria-hidden="true">&middot;</span>
        <span>${escapeHtml(project.client)}</span>
      </div>
      <h3 id="projectModalTitle" class="modal-title">${escapeHtml(
        project.title,
      )}</h3>
      <div class="modal-media">${mediaHtml}</div>
      <p class="modal-summary">${escapeHtml(project.summary)}</p>
      <div class="modal-details-grid">
        <div>
          <span class="modal-detail-label">Deliverables</span>
          <span class="modal-detail-value">${escapeHtml(
            project.deliverables,
          )}</span>
        </div>
        <div>
          <span class="modal-detail-label">Outcome</span>
          <span class="modal-detail-value">${escapeHtml(project.outcome)}</span>
        </div>
      </div>
      <div class="modal-actions">
        ${visitBtn}
        <button type="button" class="btn btn-secondary btn-md" id="projectModalDismiss">
          Close
        </button>
        <a href="#contact" class="btn btn-primary btn-md" id="projectModalContact">
          Build Something Similar
        </a>
      </div>
    `;

    projectModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    wireIframeScaling(projectModalBody);

    const dismissBtn = document.getElementById('projectModalDismiss');
    const contactBtn = document.getElementById('projectModalContact');
    if (dismissBtn) dismissBtn.addEventListener('click', closeModals);
    if (contactBtn) contactBtn.addEventListener('click', closeModals);
  }

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activeCategory = tab.getAttribute('data-category') || 'All';
      filterTabs.forEach(function (t) {
        const isCurrent = t === tab;
        t.classList.toggle('active', isCurrent);
        t.setAttribute('aria-selected', String(isCurrent));
      });
      renderProjects(activeCategory);
    });
  });

  if (projectsGrid && projectsGrid.children.length > 0) {
    wireIframeScaling(projectsGrid);
    bindProjectModalButtons();
  } else {
    renderProjects('All');
  }

  /* ---------------- Testimonial Slider ---------------- */
  let testimonialIdx = 0;
  const testimonialQuote = document.getElementById('testimonialQuote');
  const testimonialName = document.getElementById('testimonialName');
  const testimonialRole = document.getElementById('testimonialRole');
  const testimonialProject = document.getElementById('testimonialProject');
  const testimonialDots = document.getElementById('testimonialDots');
  const prevTestimonialBtn = document.getElementById('prevTestimonialBtn');
  const nextTestimonialBtn = document.getElementById('nextTestimonialBtn');

  function renderTestimonial() {
    const item = TESTIMONIALS[testimonialIdx];
    if (testimonialQuote) {
      testimonialQuote.textContent = '\u201C' + item.quote + '\u201D';
    }
    if (testimonialName) testimonialName.textContent = item.name;
    if (testimonialRole) {
      testimonialRole.textContent = item.role + ' \u00B7 ' + item.organization;
    }
    if (testimonialProject) {
      testimonialProject.textContent = item.projectType;
    }

    if (testimonialDots) {
      testimonialDots.innerHTML = TESTIMONIALS.map(function (t, idx) {
        return `<button
          type="button"
          class="testimonial-dot ${idx === testimonialIdx ? 'active' : ''}"
          data-t-index="${idx}"
          aria-label="View testimonial from ${escapeHtml(t.name)}"
        ></button>`;
      }).join('');

      testimonialDots
        .querySelectorAll('.testimonial-dot')
        .forEach(function (dot) {
          dot.addEventListener('click', function () {
            testimonialIdx = Number(dot.getAttribute('data-t-index'));
            renderTestimonial();
          });
        });
    }
  }

  if (prevTestimonialBtn) {
    prevTestimonialBtn.addEventListener('click', function () {
      testimonialIdx =
        (testimonialIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      renderTestimonial();
    });
  }

  if (nextTestimonialBtn) {
    nextTestimonialBtn.addEventListener('click', function () {
      testimonialIdx = (testimonialIdx + 1) % TESTIMONIALS.length;
      renderTestimonial();
    });
  }

  renderTestimonial();

  /* ---------------- Journal Section & Reader Modal ---------------- */
  const journalGrid = document.getElementById('journalGrid');
  const articleModal = document.getElementById('articleModal');
  const articleModalBody = document.getElementById('articleModalBody');
  const articleModalClose = document.getElementById('articleModalClose');

  if (journalGrid && journalGrid.children.length === 0) {
    journalGrid.innerHTML = ARTICLES.map(function (article, idx) {
      return `
        <article class="journal-card">
          <div>
            <div class="journal-card-top">
              <span class="meta-accent">${escapeHtml(article.category)}</span>
              <span class="mono-num">0${idx + 1}</span>
            </div>
            <h3 class="journal-title">${escapeHtml(article.title)}</h3>
            <p class="journal-excerpt">${escapeHtml(article.excerpt)}</p>
          </div>
          <div class="journal-footer">
            <div class="meta-line">
              <span>${escapeHtml(formatDate(article.date))}</span>
              <span aria-hidden="true">&middot;</span>
              <span>${escapeHtml(article.readTime)}</span>
            </div>
            <a
              href="./journal/${escapeHtml(article.id)}.html"
              class="text-action-link"
            >
              Read Essay
              <svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </article>
      `;
    }).join('');
  }

  function openArticleModal(article) {
    if (!articleModal || !articleModalBody) return;

    const paragraphsHtml = article.paragraphs
      .map(function (p) {
        return `<p>${escapeHtml(p)}</p>`;
      })
      .join('');

    articleModalBody.innerHTML = `
      <div class="meta-line">
        <span class="meta-accent">${escapeHtml(article.category)}</span>
        <span aria-hidden="true">&middot;</span>
        <span>${escapeHtml(formatDate(article.date))}</span>
        <span aria-hidden="true">&middot;</span>
        <span>${escapeHtml(article.readTime)}</span>
      </div>
      <h3 id="articleModalTitle" class="modal-title">${escapeHtml(
        article.title,
      )}</h3>
      <div class="article-body">${paragraphsHtml}</div>
    `;

    articleModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  /* ---------------- Shared Modal Close Handling ---------------- */
  function closeModals() {
    if (projectModal) projectModal.classList.add('hidden');
    if (articleModal) articleModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (projectModalClose) projectModalClose.addEventListener('click', closeModals);
  if (articleModalClose) articleModalClose.addEventListener('click', closeModals);

  [projectModal, articleModal].forEach(function (overlay) {
    if (!overlay) return;
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModals();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModals();
  });

  /* ---------------- Contact Form -> princevicky.official@gmail.com ---------------- */
  const contactForm = document.getElementById('contactForm');
  const contactName = document.getElementById('contactName');
  const contactEmail = document.getElementById('contactEmail');
  const contactSubject = document.getElementById('contactSubject');
  const contactMessage = document.getElementById('contactMessage');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const submitBtn = document.getElementById('submitBtn');
  const submitBtnText = document.getElementById('submitBtnText');
  const formFeedback = document.getElementById('formFeedback');

  function showError(el, message) {
    if (!el) return;
    if (message) {
      el.textContent = message;
      el.classList.remove('hidden');
    } else {
      el.textContent = '';
      el.classList.add('hidden');
    }
  }

  function buildMailtoHref(name, email, subject, message) {
    const cleanSubject = encodeURIComponent(
      subject.trim() || 'Website Project Inquiry from ' + name.trim(),
    );
    const cleanBody = encodeURIComponent(
      'Name: ' +
        name.trim() +
        '\nEmail: ' +
        email.trim() +
        '\n\nProject Details:\n' +
        message.trim(),
    );
    return (
      'mailto:' + TARGET_EMAIL + '?subject=' + cleanSubject + '&body=' + cleanBody
    );
  }

  [contactName, contactEmail, contactMessage].forEach(function (input, idx) {
    if (!input) return;
    const errEl = [nameError, emailError, messageError][idx];
    input.addEventListener('input', function () {
      showError(errEl, '');
    });
  });

  const contactHoney = document.getElementById('contactHoney');
  const formLoadedAt = Date.now();
  let lastSubmitAt = 0;

  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      // Spam check: honeypot + minimum human interaction window + cooldown
      if (contactHoney && contactHoney.value.trim() !== '') {
        contactForm.reset();
        return;
      }
      if (Date.now() - formLoadedAt < 1500) {
        return;
      }
      if (Date.now() - lastSubmitAt < 8000) {
        if (formFeedback) {
          formFeedback.className = 'form-feedback info';
          formFeedback.textContent =
            'Please wait a few seconds before sending another inquiry.';
        }
        return;
      }

      const nameVal = contactName ? contactName.value.trim() : '';
      const emailVal = contactEmail ? contactEmail.value.trim() : '';
      const subjectVal = contactSubject ? contactSubject.value.trim() : '';
      const messageVal = contactMessage ? contactMessage.value.trim() : '';

      let hasError = false;
      if (!nameVal) {
        showError(nameError, 'Please enter your full name.');
        hasError = true;
      } else {
        showError(nameError, '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        showError(emailError, 'Please enter a valid email address.');
        hasError = true;
      } else {
        showError(emailError, '');
      }

      if (!messageVal) {
        showError(
          messageError,
          'Please share a brief note about your website project.',
        );
        hasError = true;
      } else {
        showError(messageError, '');
      }

      if (hasError) return;

      const mailtoHref = buildMailtoHref(
        nameVal,
        emailVal,
        subjectVal,
        messageVal,
      );

      if (submitBtn) submitBtn.disabled = true;
      if (submitBtnText) submitBtnText.textContent = 'Sending Inquiry...';
      if (formFeedback) formFeedback.classList.add('hidden');
      lastSubmitAt = Date.now();

      try {
        const res = await fetch('https://formsubmit.co/ajax/' + TARGET_EMAIL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: nameVal,
            email: emailVal,
            _honey: '',
            _replyto: emailVal,
            _subject:
              subjectVal ||
              'New Website Inquiry from ' + nameVal + ' — PrinceVicky Tech',
            message: messageVal,
          }),
        });

        if (!res.ok) throw new Error('Request failed');

        if (formFeedback) {
          formFeedback.className = 'form-feedback success';
          formFeedback.innerHTML = `
            <span>Inquiry delivered to ${escapeHtml(TARGET_EMAIL)}.</span>
            <a href="${escapeHtml(mailtoHref)}">Open copy in email app</a>
          `;
        }
        contactForm.reset();
      } catch (err) {
        const link = document.createElement('a');
        link.href = mailtoHref;
        link.click();

        if (formFeedback) {
          formFeedback.className = 'form-feedback info';
          formFeedback.innerHTML = `
            <span>Ready to send via your email app to ${escapeHtml(
              TARGET_EMAIL,
            )}.</span>
            <a href="${escapeHtml(
              mailtoHref,
            )}">Click here if your email app didn't open</a>
          `;
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitBtnText) submitBtnText.textContent = 'Send Inquiry';
      }
    });
  }

  /* ---------------- Festive Promo Expiry & Marquee Clone ---------------- */
  const promoExpiresAt = new Date('2027-01-05T23:59:59Z').getTime();
  const isPromoActive = Date.now() <= promoExpiresAt;
  const flashBeltEl = document.getElementById('flashSaleBelt');
  const flashPosterEl = document.getElementById('flashPosterSection');
  const santaCornerEl = document.getElementById('santaCorner');

  if (!isPromoActive) {
    if (flashBeltEl) flashBeltEl.classList.add('hidden');
    if (flashPosterEl) flashPosterEl.classList.add('hidden');
    if (santaCornerEl) santaCornerEl.classList.add('hidden');
  } else {
    const beltTrack = document.getElementById('flashBeltTrack');
    const firstGroup = beltTrack ? beltTrack.querySelector('.flash-belt-group') : null;
    if (beltTrack && firstGroup) {
      const clone = firstGroup.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a').forEach(function (link) {
        link.setAttribute('tabindex', '-1');
      });
      beltTrack.appendChild(clone);
    }
  }

  /* ---------------- Falling Snowflakes Animation ---------------- */
  const snowCanvas = document.getElementById('snowCanvas');
  const reducedMotionQuery = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  );

  if (snowCanvas && isPromoActive && !reducedMotionQuery.matches) {
    const ctx = snowCanvas.getContext('2d');
    if (ctx) {
      let width = 0;
      let height = 0;
      let flakes = [];

      function createFlake(startTop) {
        return {
          x: Math.random() * width,
          y: startTop ? -18 - Math.random() * 50 : Math.random() * height,
          r: 3.6 + Math.random() * 4.4,
          speedY: 0.55 + Math.random() * 1.0,
          drift: (Math.random() - 0.5) * 0.4,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.008 + Math.random() * 0.015,
          rot: Math.random() * Math.PI,
          rotSpeed: (Math.random() - 0.5) * 0.014,
          alpha: 0.52 + Math.random() * 0.38,
        };
      }

      function setupSnow() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        snowCanvas.width = Math.floor(width * dpr);
        snowCanvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const targetCount = width < 640 ? 28 : width < 1024 ? 40 : 52;
        flakes = [];
        for (let i = 0; i < targetCount; i += 1) {
          flakes.push(createFlake(false));
        }
      }

      function drawSnowflakeCrystal(x, y, radius, rotation, alpha) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);

        // Soft outer halo so flakes stand out against dark blue backgrounds
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.95, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(219, 234, 254, ' + alpha * 0.32 + ')';
        ctx.fill();

        // Crisp 6-point icy-blue snowflake arms visible on both white and navy surfaces
        ctx.strokeStyle = 'rgba(96, 165, 250, ' + Math.min(0.92, alpha + 0.1) + ')';
        ctx.lineWidth = Math.max(1.1, radius * 0.18);
        ctx.lineCap = 'round';

        for (let arm = 0; arm < 3; arm += 1) {
          const angle = (arm * Math.PI) / 3;
          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          ctx.beginPath();
          ctx.moveTo(-cos * radius, -sin * radius);
          ctx.lineTo(cos * radius, sin * radius);
          ctx.stroke();
        }

        // Bright white center glint
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(1.4, radius * 0.34), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, ' + Math.min(1, alpha + 0.18) + ')';
        ctx.fill();

        ctx.restore();
      }

      function drawSnow() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < flakes.length; i += 1) {
          const f = flakes[i];
          f.swayPhase += f.swaySpeed;
          f.rot += f.rotSpeed;
          f.y += f.speedY;
          f.x += f.drift + Math.sin(f.swayPhase) * 0.42;

          if (f.y > height + 16) {
            flakes[i] = createFlake(true);
          } else if (f.x < -16) {
            f.x = width + 12;
          } else if (f.x > width + 16) {
            f.x = -12;
          }

          drawSnowflakeCrystal(f.x, f.y, f.r, f.rot, f.alpha);
        }
        window.requestAnimationFrame(drawSnow);
      }

      setupSnow();
      window.addEventListener('resize', setupSnow, { passive: true });
      window.requestAnimationFrame(drawSnow);
    }
  }
})();
