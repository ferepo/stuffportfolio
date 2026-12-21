/* ============================================================
   FERNANDO MARTÍNEZ — PORTFOLIO INTERACTIONS
   ============================================================ */

/**
 * Easy Configuration
 * Replace youtubeEmbedUrl with any YouTube video URL or embed ID
 * to update the featured Dopelguengar project.
 * Optionally add contactEmail to enable the "Open in Email App" button.
 */
const PORTFOLIO_CONFIG = {
  youtubeEmbedUrl: 'https://youtu.be/jQ7xm5oI3WE?si=E_u6Lu6AxQ_nTZk1',
  contactEmail: '', // e.g. 'hello@yourdomain.com'
};

/**
 * Video collections powering the Theater Lightbox modal.
 * Every src matches the exact local file inside Assets/.
 */
const VIDEO_COLLECTIONS = {
  ai: {
    label: '01 · AI Video Production',
    items: [
      { src: 'Assets/Ia1.mp4', title: 'AI Promotional Cut 01', meta: 'Assets/Ia1.mp4 · 00:13 · 4K' },
      { src: 'Assets/Ia2.mp4', title: 'AI Promotional Cut 02', meta: 'Assets/Ia2.mp4 · 00:12 · 2K' },
      { src: 'Assets/Ia3.mp4', title: 'AI Promotional Cut 03', meta: 'Assets/Ia3.mp4 · 00:10 · 2K' },
    ],
  },
  podcast: {
    label: '02 · Podcast Content Repurposing',
    items: [
      { src: 'Assets/pod1.mp4', title: 'Podcast Clip 01', meta: 'Assets/pod1.mp4 · 00:18' },
      { src: 'Assets/pod2.mp4', title: 'Podcast Clip 02', meta: 'Assets/pod2.mp4 · 00:12' },
      { src: 'Assets/pod3.mp4', title: 'Podcast Clip 03', meta: 'Assets/pod3.mp4 · 00:27' },
    ],
  },
  education: {
    label: '03 · AI Tools & Educational Content',
    items: [
      { src: 'Assets/mark1.mp4', title: 'AI Workflow Tutorial 01', meta: 'Assets/mark1.mp4 · 00:49' },
      { src: 'Assets/mark2.mp4', title: 'AI Workflow Tutorial 02', meta: 'Assets/mark2.mp4 · 00:27' },
      { src: 'Assets/mark3.mp4', title: 'AI Workflow Tutorial 03', meta: 'Assets/mark3.mp4 · 00:23' },
      { src: 'Assets/mark4.mp4', title: 'AI Workflow Tutorial 04', meta: 'Assets/mark4.mp4 · 00:44' },
    ],
  },
};

/* Helpers */
function extractYouTubeId(input) {
  if (!input) return '';
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      return url.pathname.replace(/^\//, '').split('/')[0];
    }
    if (url.pathname.startsWith('/embed/')) {
      return url.pathname.split('/embed/')[1].split('/')[0];
    }
    if (url.searchParams.has('v')) {
      return url.searchParams.get('v');
    }
  } catch {
    // Not a valid URL
  }
  return '';
}

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return null;
  const total = Math.round(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

document.addEventListener('DOMContentLoaded', () => {
  initYouTubeEmbed();
  initHeaderAndScroll();
  initMobileMenu();
  initRevealAnimations();
  initInlineVideos();
  initVideoModal();
  initContactModal();

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

/* ------------------------------------------------------------
   1. Featured YouTube Embed Config
   ------------------------------------------------------------ */
function initYouTubeEmbed() {
  const iframe = document.getElementById('dopelguengar-embed');
  const externalLink = document.getElementById('dopelguengar-external');
  if (!iframe) return;

  const videoId = extractYouTubeId(PORTFOLIO_CONFIG.youtubeEmbedUrl);
  if (!videoId) return;

  const targetSrc = `https://www.youtube.com/embed/${videoId}`;
  if (iframe.getAttribute('src') !== targetSrc) {
    iframe.setAttribute('src', targetSrc);
  }
  if (externalLink) {
    externalLink.setAttribute('href', `https://youtu.be/${videoId}`);
  }
}

/* ------------------------------------------------------------
   2. Header Scroll State, Progress Line & Active Section Spy
   ------------------------------------------------------------ */
function initHeaderAndScroll() {
  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function updateScroll() {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 24);
    }

    if (progress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
      progress.style.width = `${(ratio * 100).toFixed(2)}%`;
    }
  }

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.section === id);
          });
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

/* ------------------------------------------------------------
   3. Mobile Navigation Drawer
   ------------------------------------------------------------ */
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-nav');
  if (!toggle || !drawer) return;

  function setMenuOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) setMenuOpen(false);
  });
}

/* ------------------------------------------------------------
   4. Subtle Scroll Reveal Animations
   ------------------------------------------------------------ */
function initRevealAnimations() {
  const items = Array.from(document.querySelectorAll('.reveal'));
  if (items.length === 0) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* ------------------------------------------------------------
   5. Inline Video Cards (Single Active Player + Frame Previews)
   ------------------------------------------------------------ */
const allInlineVideos = [];

function pauseAllInlineVideos(exceptVideo = null) {
  allInlineVideos.forEach((video) => {
    if (video !== exceptVideo && !video.paused) {
      video.pause();
    }
  });
}

function initInlineVideos() {
  const cards = Array.from(document.querySelectorAll('.video-card'));

  cards.forEach((card) => {
    const video = card.querySelector('video');
    const overlay = card.querySelector('.video-overlay');
    const frame = card.querySelector('.video-frame');
    const badge = card.querySelector('.duration-badge');
    if (!video || !frame) return;

    allInlineVideos.push(video);
    let previewSeekDone = false;
    let userStarted = false;

    // Seek briefly into the video so browsers paint a crisp real frame preview
    video.addEventListener('loadedmetadata', () => {
      const formatted = formatDuration(video.duration);
      if (formatted && badge) badge.textContent = formatted;

      if (!previewSeekDone && !userStarted && video.duration > 0.6) {
        previewSeekDone = true;
        try {
          video.currentTime = Math.min(0.6, video.duration * 0.12);
        } catch {
          // Ignore seek errors on constrained streams
        }
      }
    });

    function startPlayback() {
      pauseAllInlineVideos(video);
      if (!userStarted) {
        userStarted = true;
        try {
          video.currentTime = 0;
        } catch {
          // Ignore
        }
      }
      card.classList.add('has-started');
      video.setAttribute('controls', '');
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Playback blocked or failed; keep native controls accessible
        });
      }
    }

    if (overlay) {
      overlay.addEventListener('click', (event) => {
        event.stopPropagation();
        startPlayback();
      });
    }

    video.addEventListener('play', () => {
      pauseAllInlineVideos(video);
      userStarted = true;
      card.classList.add('is-playing', 'has-started');
      video.setAttribute('controls', '');
    });

    video.addEventListener('pause', () => {
      card.classList.remove('is-playing');
    });

    video.addEventListener('ended', () => {
      card.classList.remove('is-playing');
    });

    video.addEventListener('error', () => {
      if (frame.querySelector('.video-error')) return;
      const errBox = document.createElement('div');
      errBox.className = 'video-error';
      errBox.innerHTML = `<strong>Video unavailable</strong><span class="mono">${video.getAttribute('src') || ''}</span>`;
      frame.appendChild(errBox);
    });
  });
}

/* ------------------------------------------------------------
   6. Theater / Cinema Lightbox Modal
   ------------------------------------------------------------ */
function initVideoModal() {
  const modal = document.getElementById('video-modal');
  const modalVideo = document.getElementById('modal-video');
  const collectionEl = document.getElementById('modal-video-collection');
  const titleEl = document.getElementById('modal-video-title');
  const fileEl = document.getElementById('modal-video-file');
  const counterEl = document.getElementById('modal-video-counter');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');

  if (!modal || !modalVideo) return;

  let activeCollectionKey = null;
  let activeIndex = 0;
  let lastFocused = null;

  function renderModalItem(resumeTime = 0) {
    const collection = VIDEO_COLLECTIONS[activeCollectionKey];
    if (!collection) return;
    const item = collection.items[activeIndex];
    if (!item) return;

    collectionEl.textContent = collection.label;
    titleEl.textContent = item.title;
    fileEl.textContent = item.meta;
    counterEl.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(collection.items.length).padStart(2, '0')}`;

    modalVideo.pause();
    modalVideo.src = item.src;
    modalVideo.load();

    modalVideo.onloadedmetadata = () => {
      if (resumeTime > 0 && resumeTime < modalVideo.duration) {
        try {
          modalVideo.currentTime = resumeTime;
        } catch {
          // Ignore
        }
      }
      const p = modalVideo.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };
  }

  function openModal(collectionKey, index, cardVideo) {
    if (!VIDEO_COLLECTIONS[collectionKey]) return;
    lastFocused = document.activeElement;
    activeCollectionKey = collectionKey;
    activeIndex = index;

    let resumeTime = 0;
    if (cardVideo && !cardVideo.paused && cardVideo.currentTime > 0) {
      resumeTime = cardVideo.currentTime;
    }
    pauseAllInlineVideos();

    renderModalItem(resumeTime);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modalVideo.pause();
    modalVideo.removeAttribute('src');
    modalVideo.load();
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function stepModal(delta) {
    const collection = VIDEO_COLLECTIONS[activeCollectionKey];
    if (!collection) return;
    activeIndex = (activeIndex + delta + collection.items.length) % collection.items.length;
    renderModalItem(0);
  }

  document.querySelectorAll('.video-card').forEach((card) => {
    const expandBtn = card.querySelector('.expand-btn');
    const cardVideo = card.querySelector('video');
    if (!expandBtn) return;

    expandBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const collectionKey = card.dataset.collection;
      const index = Number(card.dataset.index || 0);
      openModal(collectionKey, index, cardVideo);
    });
  });

  modal.querySelectorAll('[data-close-modal="video-modal"]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  if (prevBtn) prevBtn.addEventListener('click', () => stepModal(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => stepModal(1));

  document.addEventListener('keydown', (event) => {
    if (!modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') stepModal(-1);
    if (event.key === 'ArrowRight') stepModal(1);
    if (event.key === ' ' && document.activeElement !== modalVideo) {
      event.preventDefault();
      if (modalVideo.paused) modalVideo.play().catch(() => {});
      else modalVideo.pause();
    }
  });
}

/* ------------------------------------------------------------
   7. Contact Inquiry Modal (Brief Builder & Optional Mailto)
   ------------------------------------------------------------ */
function initContactModal() {
  const modal = document.getElementById('contact-modal');
  const openBtn = document.getElementById('open-contact-btn');
  const form = document.getElementById('contact-form');
  const mailtoBtn = document.getElementById('mailto-inquiry-btn');
  const statusEl = document.getElementById('form-status');

  if (!modal || !openBtn || !form) return;

  let lastFocused = null;

  function openModal() {
    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const nameInput = document.getElementById('inquiry-name');
    if (nameInput) nameInput.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  openBtn.addEventListener('click', openModal);

  modal.querySelectorAll('[data-close-modal="contact-modal"]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Enable direct mailto action if configured in PORTFOLIO_CONFIG
  if (PORTFOLIO_CONFIG.contactEmail && mailtoBtn) {
    mailtoBtn.hidden = false;
    const syncMailto = () => {
      const name = document.getElementById('inquiry-name').value.trim();
      const type = document.getElementById('inquiry-type').value;
      const message = document.getElementById('inquiry-message').value.trim();
      const subject = encodeURIComponent(`Project Inquiry: ${type}${name ? ` — ${name}` : ''}`);
      const body = encodeURIComponent(
        `Hi Fernando,\n\nName: ${name || '-'}\nProject Focus: ${type}\n\n${message}\n`
      );
      mailtoBtn.href = `mailto:${PORTFOLIO_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
    };
    form.addEventListener('input', syncMailto);
    syncMailto();
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const name = document.getElementById('inquiry-name').value.trim();
    const type = document.getElementById('inquiry-type').value;
    const message = document.getElementById('inquiry-message').value.trim();

    const brief = [
      `Hi Fernando,`,
      ``,
      `Name: ${name}`,
      `Project Focus: ${type}`,
      ``,
      message,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(brief);
      statusEl.textContent = 'Project brief copied to clipboard — ready to paste and send.';
    } catch {
      statusEl.textContent = 'Select and copy your message above (clipboard access unavailable).';
    }
  });
}
