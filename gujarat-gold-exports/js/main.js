/**
 * ============================================================================
 * Gujarat Gold Exports — Main JavaScript
 * ============================================================================
 *
 * Premium B2B onion powder export website.
 * Pure vanilla ES6+ — no frameworks, no jQuery.
 *
 * Sections:
 *   1. Smooth Scroll Navigation
 *   2. Active Nav Highlighting (IntersectionObserver)
 *   3. Scroll Reveal Animations
 *   4. Stats Counter Animation
 *   5. Parallax Effect
 *   6. Mobile Navigation
 *   7. Product Tabs
 *   8. Traceability Batch Search
 *   9. Inquiry Form
 *  10. Initialization
 *
 * ============================================================================
 */

/* ──────────────────────────────────────────────────────────────────────────────
 * 0.  GLOBAL HELPERS & CONSTANTS
 * ────────────────────────────────────────────────────────────────────────────*/

/** Height of the sticky navigation bar in pixels — used for scroll offsets. */
const NAV_HEIGHT = 80;

/**
 * Detect user's motion preference so we can disable decorative animations
 * (parallax, counters, reveals) for users who prefer reduced motion.
 */
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

/**
 * Utility: format a number with locale‑aware comma separators.
 * e.g. 10000 → "10,000"
 *
 * @param {number} n
 * @returns {string}
 */
function formatNumber(n) {
  return n.toLocaleString('en-IN');
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 1.  SMOOTH SCROLL NAVIGATION
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * Every anchor link whose href begins with "#" will smoothly scroll to the
 * matching section. We subtract NAV_HEIGHT so the section isn't hidden
 * behind the sticky header.
 * ────────────────────────────────────────────────────────────────────────────*/

function initSmoothScroll() {
  /** Select all navigation links whose href targets an on‑page section. */
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');

      // Ignore bare "#" links (e.g. logo placeholder).
      if (targetId === '#') return;

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      e.preventDefault();

      // Calculate the scroll destination, accounting for the sticky nav.
      const topPosition =
        targetSection.getBoundingClientRect().top +
        window.scrollY -
        NAV_HEIGHT;

      window.scrollTo({
        top: topPosition,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  });
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 2.  ACTIVE NAV HIGHLIGHTING
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * An IntersectionObserver watches every <section> that has an `id`.
 * When a section enters the viewport (≥ 20 % visible) we toggle the
 * 'active' class on the corresponding nav link.
 * ────────────────────────────────────────────────────────────────────────────*/

function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('a[href^="#"]');

  if (sections.length === 0) return;

  /**
   * Build a map from section id → matching nav link for O(1) lookups.
   * @type {Map<string, HTMLAnchorElement>}
   */
  const linkMap = new Map();
  navLinks.forEach((link) => {
    const id = link.getAttribute('href')?.replace('#', '');
    if (id) linkMap.set(id, link);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = linkMap.get(entry.target.id);
        if (!link) return;

        if (entry.isIntersecting) {
          // Remove 'active' from every nav link first.
          navLinks.forEach((l) => l.classList.remove('active'));
          link.classList.add('active');
        }
      });
    },
    {
      // Negative top margin accounts for the sticky nav overlap.
      rootMargin: `-${NAV_HEIGHT}px 0px -40% 0px`,
      threshold: 0.2,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 3.  SCROLL REVEAL ANIMATIONS
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * Any element with the class `reveal` starts invisible (via CSS) and gains
 * the class `visible` when scrolled into view (threshold 15 %).
 *
 * Children that carry a `data-delay` attribute receive a staggered
 * transition‑delay (100 ms increments) for a cascade effect.
 * ────────────────────────────────────────────────────────────────────────────*/

function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length === 0) return;

  // If the user prefers reduced motion, reveal everything immediately.
  if (prefersReducedMotion) {
    revealElements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;

        // Apply staggered delays to children carrying data-delay.
        const staggerChildren = el.querySelectorAll('[data-delay]');
        staggerChildren.forEach((child) => {
          const delay = parseInt(child.dataset.delay, 10) || 0;
          child.style.transitionDelay = `${delay * 100}ms`;
        });

        el.classList.add('visible');

        // Once revealed we no longer need to observe this element.
        obs.unobserve(el);
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 4.  STATS COUNTER ANIMATION
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * Elements with class `stat-number` animate from 0 up to their
 * `data-target` value over ~2 seconds using requestAnimationFrame.
 *
 * Numbers are formatted with commas (e.g. 10,000). Each counter only
 * fires once.
 * ────────────────────────────────────────────────────────────────────────────*/

function initStatsCounter() {
  const counters = document.querySelectorAll('.stat-number');

  if (counters.length === 0) return;

  // If user prefers reduced motion, just set final values instantly.
  if (prefersReducedMotion) {
    counters.forEach((el) => {
      const target = parseInt(el.dataset.target, 10) || 0;
      el.textContent = formatNumber(target);
    });
    return;
  }

  /**
   * Animate a single counter element from 0 → target over `duration` ms.
   *
   * Uses an ease‑out curve (1 - (1 - t)^3) so the counting starts fast
   * and decelerates near the end, which feels satisfying.
   *
   * @param {HTMLElement} el
   */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10) || 0;
    const duration = 2000; // ~2 seconds
    let startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease‑out cubic for a natural deceleration.
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      el.textContent = formatNumber(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        // Ensure the final displayed value is exact.
        el.textContent = formatNumber(target);
      }
    }

    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        animateCounter(entry.target);
        obs.unobserve(entry.target); // Animate only once.
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 5.  PARALLAX EFFECT
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * Images with class `parallax-img` translate vertically at 30 % of the
 * scroll speed, creating a subtle depth effect.
 *
 * Uses `transform: translateY()` for GPU‑accelerated compositing and
 * requestAnimationFrame to batch with the browser's paint cycle.
 *
 * Disabled entirely when the user prefers reduced motion.
 * ────────────────────────────────────────────────────────────────────────────*/

function initParallax() {
  if (prefersReducedMotion) return;

  const parallaxImages = document.querySelectorAll('.parallax-img');

  if (parallaxImages.length === 0) return;

  /** Tracks whether a rAF frame has already been requested. */
  let ticking = false;

  function updateParallax() {
    const scrollY = window.scrollY;

    parallaxImages.forEach((img) => {
      // Calculate offset relative to the image's position in the document
      // so the effect is proportional regardless of where the element sits.
      const rect = img.getBoundingClientRect();
      const offsetFromCenter =
        rect.top + rect.height / 2 - window.innerHeight / 2;

      const translateY = offsetFromCenter * 0.3;
      img.style.transform = `translateY(${translateY}px)`;
    });

    ticking = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true }
  );

  // Run once on load so images aren't in the wrong position on page load.
  updateParallax();
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 6.  MOBILE NAVIGATION
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * A hamburger button (.nav-toggle) toggles the mobile drawer (.nav-mobile).
 * Both receive the `open` class. Body overflow is locked while the menu is
 * visible so the page behind doesn't scroll.
 *
 * The menu auto‑closes when:
 *   • A link inside it is clicked (smooth‑scroll takes over).
 *   • The user clicks/taps outside the menu panel.
 * ────────────────────────────────────────────────────────────────────────────*/

function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-mobile');

  if (!toggle || !menu) return;

  /** Open or close the mobile menu. */
  function setMenuOpen(open) {
    toggle.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';

    // Update ARIA for screen readers.
    toggle.setAttribute('aria-expanded', String(open));
  }

  // Toggle on hamburger click.
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.contains('open');
    setMenuOpen(!isOpen);
  });

  // Close when any menu link is clicked (user picked a section).
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // Close when clicking outside the menu panel.
  document.addEventListener('click', (e) => {
    if (!menu.classList.contains('open')) return;

    const clickedInsideMenu = menu.contains(e.target);
    const clickedToggle = toggle.contains(e.target);

    if (!clickedInsideMenu && !clickedToggle) {
      setMenuOpen(false);
    }
  });

  // Close on Escape key for keyboard accessibility.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      setMenuOpen(false);
      toggle.focus(); // Return focus to the toggle button.
    }
  });
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 7.  PRODUCT TABS
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * Tab buttons (.tab-btn) carry a `data-tab` value that matches a
 * corresponding panel (.tab-panel[data-tab]). Clicking a tab swaps the
 * active states instantly — no fade per the design spec.
 * ────────────────────────────────────────────────────────────────────────────*/

function initProductTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  if (tabButtons.length === 0) return;

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      // Deactivate all tabs and panels.
      tabButtons.forEach((b) => b.classList.remove('active'));
      tabPanels.forEach((p) => p.classList.remove('active'));

      // Activate the clicked tab and its matching panel.
      btn.classList.add('active');
      const panel = document.querySelector(
        `.tab-panel[data-tab="${targetTab}"]`
      );
      if (panel) panel.classList.add('active');
    });
  });
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 8.  TRACEABILITY BATCH SEARCH
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * Demo batch lookup system. The user enters a Batch ID and the app looks
 * it up in BATCH_DATA. If found, a rich results panel is rendered
 * dynamically; if not, an inline error is shown.
 * ────────────────────────────────────────────────────────────────────────────*/

/** ── 8a. Demo batch dataset ─────────────────────────────────────────────── */

const BATCH_DATA = {
  'GG-2023-B49': {
    status: 'Validated',
    farm: 'Mahuva Farms',
    location: 'Gujarat, India',
    coords: { lat: '21.09° N', lng: '71.76° E' },
    farmer: 'Ramesh Patel',
    crop: 'White Onion (Dehydrated)',
    soil: 'Alluvial Sandy Loam',
    timeline: [
      {
        date: 'Nov 2022',
        event: 'Sown',
        desc: 'Seeds planted in nutrient-rich alluvial soil following the monsoon season.',
        active: true,
      },
      {
        date: 'Mar 2023',
        event: 'Harvested',
        desc: 'Hand-harvested at peak maturity to ensure optimal pungency and solid content.',
      },
      {
        date: 'Mar 2023',
        event: 'Dehydrated',
        desc: 'Processed through continuous hot air drying tunnels within 24 hours of harvest.',
      },
      {
        date: 'Apr 2023',
        event: 'Lab Tested',
        desc: 'Cleared rigorous microbiological and physio-chemical analysis.',
        final: true,
      },
    ],
    certificates: [
      { name: 'Phytosanitary Certificate.pdf', size: '2.4 MB' },
      { name: 'FSSAI Grade AAA Report.pdf', size: '1.8 MB' },
    ],
  },

  'GGE-24-ON-W': {
    status: 'Validated',
    farm: 'Bhavnagar Estate',
    location: 'Gujarat, India',
    coords: { lat: '21.77° N', lng: '72.15° E' },
    farmer: 'Suresh Mehta',
    crop: 'White Onion (Powder)',
    soil: 'Black Cotton Soil',
    timeline: [
      {
        date: 'Oct 2023',
        event: 'Sown',
        desc: 'Planted in rich black cotton soil during the kharif season.',
        active: true,
      },
      {
        date: 'Feb 2024',
        event: 'Harvested',
        desc: 'Mechanically harvested with minimal damage to preserve quality.',
      },
      {
        date: 'Feb 2024',
        event: 'Dehydrated',
        desc: 'Solar-assisted tunnel drying for 18 hours.',
      },
      {
        date: 'Mar 2024',
        event: 'Lab Tested',
        desc: 'Passed ISO 22000 compliant laboratory analysis.',
        final: true,
      },
    ],
    certificates: [
      { name: 'Phytosanitary Certificate.pdf', size: '2.1 MB' },
      { name: 'ISO 22000 Compliance Report.pdf', size: '3.2 MB' },
      { name: 'Halal Certification.pdf', size: '1.1 MB' },
    ],
  },

  'GG-2024-A12': {
    status: 'Validated',
    farm: 'Rajkot Agri Co-op',
    location: 'Gujarat, India',
    coords: { lat: '22.30° N', lng: '70.80° E' },
    farmer: 'Dinesh Solanki',
    crop: 'White Onion (Flakes)',
    soil: 'Medium Black Soil',
    timeline: [
      {
        date: 'Sep 2023',
        event: 'Sown',
        desc: 'Premium seeds sown in medium black soil with drip irrigation.',
        active: true,
      },
      {
        date: 'Jan 2024',
        event: 'Harvested',
        desc: 'Hand-sorted and graded at harvest for maximum yield quality.',
      },
      {
        date: 'Jan 2024',
        event: 'Dehydrated',
        desc: 'Conveyor belt drying at 65°C for consistent flake thickness.',
      },
      {
        date: 'Feb 2024',
        event: 'Lab Tested',
        desc: 'Full microbiological panel — zero contamination detected.',
        final: true,
      },
    ],
    certificates: [
      { name: 'Phytosanitary Certificate.pdf', size: '2.0 MB' },
      { name: 'FSSAI Grade AAA Report.pdf', size: '1.6 MB' },
    ],
  },
};

/** ── 8b. DOM references (cached once during init) ───────────────────────── */

let batchInput, queryBtn, traceSearch, traceResults, traceError;

/** ── 8c. Render helpers ─────────────────────────────────────────────────── */

/**
 * Build the timeline HTML for a batch.
 *
 * Each node is a vertical‑line‑connected step with date, event name,
 * description, and optional status badges (active / final).
 *
 * @param {Array} timeline — array of timeline step objects
 * @returns {string} HTML string
 */
function buildTimelineHTML(timeline) {
  return timeline
    .map((step, i) => {
      // Determine which CSS modifier class to apply.
      let nodeClass = 'timeline-node';
      if (step.active) nodeClass += ' timeline-node--active';
      if (step.final) nodeClass += ' timeline-node--final';

      return `
        <div class="${nodeClass}">
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-content">
            <span class="timeline-date">${step.date}</span>
            <h4 class="timeline-event">${step.event}</h4>
            <p class="timeline-desc">${step.desc}</p>
          </div>
        </div>`;
    })
    .join('');
}

/**
 * Build the certificate list HTML.
 *
 * Each certificate is rendered as a clickable row with a document icon,
 * filename, and file size. In this demo the links are inert (#).
 *
 * @param {Array} certificates — array of { name, size }
 * @returns {string} HTML string
 */
function buildCertificatesHTML(certificates) {
  return certificates
    .map(
      (cert) => `
        <a href="#" class="cert-link" onclick="event.preventDefault()">
          <span class="cert-icon" aria-hidden="true">📄</span>
          <span class="cert-name">${cert.name}</span>
          <span class="cert-size">${cert.size}</span>
        </a>`
    )
    .join('');
}

/**
 * Render the full results panel for a matched batch.
 *
 * Dynamically constructs all result sections: validation badge, farm
 * profile, producer metadata, journey timeline, and certificates.
 *
 * @param {string} batchId — the batch code entered by the user
 * @param {Object} data   — the matching record from BATCH_DATA
 */
function renderBatchResults(batchId, data) {
  traceResults.innerHTML = `
    <!-- Validation header -->
    <div class="trace-header">
      <div class="trace-header__badge">
        <span class="badge badge--success">${data.status}</span>
      </div>
      <h3 class="trace-header__title">Batch <strong>${batchId}</strong></h3>
      <p class="trace-header__subtitle">
        Full provenance record verified on the Gujarat Gold Exports ledger.
      </p>
    </div>

    <!-- Farm profile card -->
    <div class="trace-farm">
      <div class="trace-farm__img-wrap">
        <img
          src="assets/hero-farm.png"
          alt="Aerial view of ${data.farm}"
          class="trace-farm__img"
          loading="lazy"
        />
      </div>
      <div class="trace-farm__info">
        <h4 class="trace-farm__name">${data.farm}</h4>
        <p class="trace-farm__location">
          <span aria-hidden="true">📍</span> ${data.location}
        </p>
        <p class="trace-farm__coords">
          ${data.coords.lat}, ${data.coords.lng}
        </p>
      </div>
    </div>

    <!-- Producer metadata table -->
    <div class="trace-meta">
      <table class="trace-table">
        <tbody>
          <tr>
            <th scope="row">Producer</th>
            <td>${data.farmer}</td>
          </tr>
          <tr>
            <th scope="row">Crop Variety</th>
            <td>${data.crop}</td>
          </tr>
          <tr>
            <th scope="row">Soil Type</th>
            <td>${data.soil}</td>
          </tr>
          <tr>
            <th scope="row">Origin</th>
            <td>${data.location}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Journey timeline -->
    <div class="trace-timeline">
      <h4 class="trace-timeline__heading">Crop Journey</h4>
      <div class="timeline">
        ${buildTimelineHTML(data.timeline)}
      </div>
    </div>

    <!-- Certificates -->
    <div class="trace-certs">
      <h4 class="trace-certs__heading">Certificates &amp; Reports</h4>
      <div class="cert-list">
        ${buildCertificatesHTML(data.certificates)}
      </div>
    </div>

    <!-- Search again button -->
    <div class="trace-actions">
      <button
        type="button"
        class="btn btn--outline"
        id="trace-reset-btn"
        aria-label="Search for another batch"
      >
        ← SEARCH AGAIN
      </button>
    </div>
  `;

  // Show results, hide the search panel.
  traceSearch.style.display = 'none';
  traceResults.style.display = '';
  traceError.style.display = 'none';

  // Wire up the "Search Again" button to reset the view.
  document
    .getElementById('trace-reset-btn')
    .addEventListener('click', resetTraceSearch);
}

/**
 * Reset the traceability panel back to the initial search state.
 * Clears the input, hides results and errors.
 */
function resetTraceSearch() {
  traceSearch.style.display = '';
  traceResults.style.display = 'none';
  traceError.style.display = 'none';
  traceResults.innerHTML = '';
  batchInput.value = '';
  batchInput.focus();
}

/**
 * Core lookup handler — reads the input, normalises it, and either
 * renders results or shows the error state.
 */
function handleBatchSearch() {
  const rawValue = batchInput.value.trim();

  // Normalise: uppercase so lookups are case-insensitive.
  const query = rawValue.toUpperCase();

  if (!query) {
    // Flash the input to indicate it can't be empty.
    batchInput.focus();
    return;
  }

  // Attempt a case-insensitive match against all keys.
  const matchedKey = Object.keys(BATCH_DATA).find(
    (key) => key.toUpperCase() === query
  );

  if (matchedKey) {
    renderBatchResults(matchedKey, BATCH_DATA[matchedKey]);
  } else {
    // Show the error message, keep the search panel visible.
    traceError.textContent =
      'Batch not found. Please verify the code on your manifest.';
    traceError.style.display = '';
  }
}

/** ── 8d. Initialisation wiring ──────────────────────────────────────────── */

function initTraceability() {
  batchInput = document.getElementById('batch-input');
  queryBtn = document.getElementById('batch-query-btn');
  traceSearch = document.getElementById('trace-search');
  traceResults = document.getElementById('trace-results');
  traceError = document.getElementById('trace-error');

  // Bail silently if the required DOM elements aren't present (e.g. the
  // traceability section was removed from the page).
  if (!batchInput || !queryBtn || !traceSearch || !traceResults || !traceError) {
    return;
  }

  // Hide results and error on load.
  traceResults.style.display = 'none';
  traceError.style.display = 'none';

  // Button click triggers search.
  queryBtn.addEventListener('click', handleBatchSearch);

  // Allow pressing Enter inside the input field.
  batchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleBatchSearch();
    }
  });

  // Clear the error message when the user starts typing a new query.
  batchInput.addEventListener('input', () => {
    traceError.style.display = 'none';
  });
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 9a. DEMO BATCH BUTTONS
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * Quick-fill buttons beneath the trace search input that pre-populate and
 * auto-search for a demo batch code.
 * ────────────────────────────────────────────────────────────────────────────*/

function initDemoBatchButtons() {
  const demoBtns = document.querySelectorAll('.demo-batch-btn');
  if (demoBtns.length === 0) return;

  demoBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const batchId = btn.dataset.batch;
      if (!batchInput) return;
      batchInput.value = batchId;
      handleBatchSearch();
    });
  });
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 9b. PRODUCT THUMBNAIL SWITCHER
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * Thumbnails (.product-thumb) swap the main product image when clicked.
 * ────────────────────────────────────────────────────────────────────────────*/

function initProductThumbnails() {
  const thumbnails = document.querySelectorAll('.product-thumb');
  const mainImg = document.getElementById('product-img-main');

  if (thumbnails.length === 0 || !mainImg) return;

  thumbnails.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      // Update active state.
      thumbnails.forEach((t) => t.classList.remove('active'));
      thumb.classList.add('active');

      // Swap main image source.
      const newSrc = thumb.dataset.src;
      if (newSrc) mainImg.src = newSrc;
    });
  });
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 9c. INQUIRY FORM VALIDATION & SUBMISSION
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * Validates required fields (company, contact, email, volume) and shows
 * inline error styling. On success, hides the form and displays a
 * confirmation message.
 * ────────────────────────────────────────────────────────────────────────────*/

function initInquiryForm() {
  const form = document.getElementById('inquiry-form');
  const successMsg = document.getElementById('form-success');

  if (!form || !successMsg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Clear previous field errors.
    form.querySelectorAll('.field-error').forEach((el) => {
      el.classList.remove('field-error');
    });

    // Validate required fields.
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');

    requiredFields.forEach((field) => {
      if (!field.value.trim()) {
        field.classList.add('field-error');
        isValid = false;
      }
    });

    // Basic email format check.
    const emailField = document.getElementById('email');
    if (emailField && emailField.value.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailField.value.trim())) {
        emailField.classList.add('field-error');
        isValid = false;
      }
    }

    if (!isValid) return;

    // Simulate submission (in production this would POST to a server).
    const submitBtn = document.getElementById('inquiry-submit');
    if (submitBtn) {
      submitBtn.textContent = 'SUBMITTING...';
      submitBtn.disabled = true;
    }

    setTimeout(() => {
      form.style.display = 'none';
      successMsg.style.display = 'block';
      if (submitBtn) {
        submitBtn.textContent = 'SUBMIT INQUIRY';
        submitBtn.disabled = false;
      }
    }, 800);
  });
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 9d. FORM RESET BUTTON
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * The success state includes a "Submit Another Inquiry" button that resets
 * the form back to its original state.
 * ────────────────────────────────────────────────────────────────────────────*/

function initFormReset() {
  const resetBtn = document.getElementById('form-reset-btn');
  const form = document.getElementById('inquiry-form');
  const successMsg = document.getElementById('form-success');

  if (!resetBtn || !form || !successMsg) return;

  resetBtn.addEventListener('click', () => {
    form.style.display = '';
    form.reset();
    successMsg.style.display = 'none';
    // Clear any lingering error states.
    form.querySelectorAll('.field-error').forEach((el) => {
      el.classList.remove('field-error');
    });
  });
}

/* ──────────────────────────────────────────────────────────────────────────────
 * 10. INITIALIZATION
 * ──────────────────────────────────────────────────────────────────────────────
 *
 * All modules are bootstrapped once the DOM is fully parsed.
 * Order matters slightly: smooth scroll should be ready before the
 * mobile nav wires up link clicks, and parallax runs its initial
 * position calculation last.
 * ────────────────────────────────────────────────────────────────────────────*/

document.addEventListener('DOMContentLoaded', () => {
  // Log a friendly console banner for developers inspecting the site.
  console.log(
    '%c Gujarat Gold Exports %c v1.0 ',
    'background: #C05A3B; color: #fff; padding: 4px 8px; font-weight: bold;',
    'background: #2D241E; color: #fff; padding: 4px 8px;'
  );

  // ── IntersectionObserver-based modules ──────────────────────────────────
  initScrollReveal();
  initActiveNav();
  initStatsCounter();

  // ── Scroll & motion ─────────────────────────────────────────────────────
  initSmoothScroll();
  initParallax();

  // ── UI components ───────────────────────────────────────────────────────
  initMobileNav();
  initProductTabs();
  initProductThumbnails();
  initTraceability();
  initDemoBatchButtons();
  initInquiryForm();
  initFormReset();

  // ── Reduced‑motion notice ───────────────────────────────────────────────
  if (prefersReducedMotion) {
    console.info(
      'ℹ️  prefers-reduced-motion detected — parallax, counters, and scroll reveals are disabled or instant.'
    );
  }
});


