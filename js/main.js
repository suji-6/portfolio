/* ==========================================================================
   V R Sujitha — Editorial Sage Portfolio Interactions & Effects
   ========================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

/* -------------------- Toast Notification -------------------- */
const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* -------------------- Ambient Champagne & Sage Motes Canvas -------------------- */
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas || prefersReducedMotion) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const mouse = { x: -9999, y: -9999 };
  const motes = [];
  const COUNT = 38;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    motes.length = 0;
    for (let i = 0; i < COUNT; i++) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: -Math.random() * 0.22 - 0.05,
        r: Math.random() * 2.2 + 0.9,
        gold: i % 2 === 0,
      });
    }
  }

  window.addEventListener('resize', () => {
    resize();
    seed();
  });

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  resize();
  seed();

  function frame() {
    ctx.clearRect(0, 0, width, height);

    // Warm silk light near cursor
    if (mouse.x > 0) {
      const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260);
      grad.addColorStop(0, 'rgba(182, 155, 116, 0.10)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    for (const m of motes) {
      m.x += m.vx;
      m.y += m.vy;

      if (m.y < -10) {
        m.y = height + 10;
        m.x = Math.random() * width;
      }
      if (m.x < -10) m.x = width + 10;
      if (m.x > width + 10) m.x = -10;

      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = m.gold ? 'rgba(182, 155, 116, 0.34)' : 'rgba(94, 104, 86, 0.24)';
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

/* -------------------- Editorial Cursor, Magnetic Buttons & 3D Arch Tilt -------------------- */
function initPointerEffects() {
  if (isTouchDevice || prefersReducedMotion) return;

  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const label = document.getElementById('cursor-label');

  if (dot && ring && label) {
    let rx = -100;
    let ry = -100;
    let tx = -100;
    let ty = -100;

    window.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      dot.style.left = `${tx}px`;
      dot.style.top = `${ty}px`;
    });

    const tick = () => {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        ring.classList.add('active');
        label.textContent = el.getAttribute('data-cursor') || '';
      });
      el.addEventListener('mouseleave', () => {
        ring.classList.remove('active');
        label.textContent = '';
      });
    });
  }

  // Magnetic pull
  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // 3D Arch Tilt
  const stage = document.getElementById('arch-tilt');
  const frame = stage?.querySelector('.arch-frame');
  if (stage && frame) {
    stage.addEventListener('mousemove', (e) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      frame.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    });
    stage.addEventListener('mouseleave', () => {
      frame.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }
}

/* -------------------- Scroll Reveals, Parallax, Rail & Active Spy -------------------- */
function initScrollEffects() {
  const progressBar = document.getElementById('scroll-progress');
  const rail = document.getElementById('process-rail');
  const railFill = document.getElementById('rail-fill');
  const parallaxEls = Array.from(document.querySelectorAll('.parallax-el'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const revealTargets = document.querySelectorAll('.reveal, .reveal-clip');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.getAttribute('data-delay') || 0);
            setTimeout(() => entry.target.classList.add('visible'), delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('visible'));
  }

  function onScroll() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;

    // Horizontal Process Rail Fill
    if (rail && railFill) {
      const rect = rail.getBoundingClientRect();
      const trigger = window.innerHeight * 0.78;
      const progress = Math.min(100, Math.max(0, ((trigger - rect.top) / (rect.height + 160)) * 100));
      railFill.style.width = `${progress}%`;
    }

    // Subtle Scroll Parallax
    if (!prefersReducedMotion) {
      for (const el of parallaxEls) {
        const speed = parseFloat(el.getAttribute('data-speed') || '0.08');
        const offset = window.scrollY * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
    }

    // Active nav link
    let currentId = 'hero';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 160) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('active', target === currentId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* -------------------- Filters (Tools & Certifications) -------------------- */
function initFilters() {
  function bindFilter(btnSelector, itemSelector, btnAttr, itemAttr) {
    const btns = document.querySelectorAll(btnSelector);
    const items = document.querySelectorAll(itemSelector);
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute(btnAttr);
        btns.forEach((b) => b.classList.toggle('active', b === btn));
        items.forEach((item) => {
          const cat = item.getAttribute(itemAttr);
          item.classList.toggle('hidden-item', val !== 'all' && cat !== val);
        });
      });
    });
  }

  bindFilter('[data-tool-filter]', '#medallion-grid .medallion-item', 'data-tool-filter', 'data-tool-cat');
  bindFilter('[data-cert-filter]', '#cert-grid .cert-ed-card', 'data-cert-filter', 'data-cert-cat');
}

/* -------------------- Rotating Highlights in Olive Band -------------------- */
function initQuoteCarousel() {
  const textEl = document.getElementById('quote-text');
  const authorEl = document.getElementById('quote-author');
  const dots = Array.from(document.querySelectorAll('.q-dot'));
  if (!textEl || !authorEl || dots.length === 0) return;

  const slides = [
    {
      text: 'Focused on applying Computer Science fundamentals, Flutter mobile architecture, and clean UI/UX principles to build practical, user-friendly technology solutions.',
      author: '— V R SUJITHA • MCA CANDIDATE, AMRITAPURI',
    },
    {
      text: 'Presented Voltcare at Tech Stall — a clean electricity monitoring application engineered with Flutter, Dart, and Firebase backend integration.',
      author: '— VOLTCARE SHOWCASE • DEC 2025 – FEB 2026',
    },
    {
      text: 'Continuously expanding technical depth across mobile app development, Python programming, web designing, and cybersecurity fundamentals.',
      author: '— KERALA, INDIA • OPEN TO COLLABORATIONS',
    },
  ];

  let idx = 0;
  function show(nextIdx) {
    idx = nextIdx;
    textEl.textContent = slides[idx].text;
    authorEl.textContent = slides[idx].author;
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      show(Number(dot.getAttribute('data-quote') || 0));
    });
  });

  if (!prefersReducedMotion) {
    setInterval(() => show((idx + 1) % slides.length), 6500);
  }
}

/* -------------------- Modals & Interactive Voltcare Simulator -------------------- */
function initModalsAndVoltcare() {
  const vcModal = document.getElementById('voltcare-modal');
  const openVcBtns = [
    document.getElementById('open-voltcare-sim'),
    document.getElementById('card-sim-trigger'),
  ];
  const closeVcBtn = document.getElementById('close-voltcare-modal');

  const contactModal = document.getElementById('contact-modal');
  const openContactBtn = document.getElementById('open-contact-modal');
  const closeContactBtn = document.getElementById('close-contact-modal');

  const certModal = document.getElementById('cert-modal');
  const closeCertBtn = document.getElementById('close-cert-modal');
  const certTitleEl = document.getElementById('cert-modal-title');
  const certMetaEl = document.getElementById('cert-modal-meta');
  const certStageEl = document.getElementById('cert-modal-stage');
  const certOpenLink = document.getElementById('cert-open-link');
  const certDownloadLink = document.getElementById('cert-download-link');

  function toggleModal(modal, state) {
    if (!modal) return;
    modal.classList.toggle('open', state);
    modal.setAttribute('aria-hidden', String(!state));
  }

  openVcBtns.forEach((b) => b?.addEventListener('click', () => toggleModal(vcModal, true)));
  closeVcBtn?.addEventListener('click', () => toggleModal(vcModal, false));
  vcModal?.addEventListener('click', (e) => {
    if (e.target === vcModal) toggleModal(vcModal, false);
  });

  openContactBtn?.addEventListener('click', () => toggleModal(contactModal, true));
  closeContactBtn?.addEventListener('click', () => toggleModal(contactModal, false));
  contactModal?.addEventListener('click', (e) => {
    if (e.target === contactModal) toggleModal(contactModal, false);
  });

  document.querySelectorAll('#cert-grid .cert-ed-card').forEach((card) => {
    card.addEventListener('click', () => {
      const type = card.getAttribute('data-cert-type');
      const src = card.getAttribute('data-cert-src') || '';
      const title = card.getAttribute('data-cert-title') || 'Certificate';
      const meta = card.getAttribute('data-cert-meta') || 'VERIFIED CREDENTIAL';

      if (certTitleEl) certTitleEl.textContent = title;
      if (certMetaEl) certMetaEl.textContent = meta;
      if (certOpenLink) certOpenLink.setAttribute('href', src);
      if (certDownloadLink) certDownloadLink.setAttribute('href', src);

      if (certStageEl) {
        certStageEl.innerHTML = '';
        if (type === 'pdf') {
          const frame = document.createElement('iframe');
          frame.className = 'cert-pdf-frame';
          frame.src = `${src}#toolbar=0&navpanes=0`;
          frame.title = title;
          certStageEl.appendChild(frame);
        } else {
          const img = document.createElement('img');
          img.className = 'cert-modal-img';
          img.src = src;
          img.alt = title;
          certStageEl.appendChild(img);
        }
      }
      toggleModal(certModal, true);
    });
  });

  closeCertBtn?.addEventListener('click', () => {
    toggleModal(certModal, false);
    if (certStageEl) certStageEl.innerHTML = '';
  });
  certModal?.addEventListener('click', (e) => {
    if (e.target === certModal) {
      toggleModal(certModal, false);
      if (certStageEl) certStageEl.innerHTML = '';
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleModal(vcModal, false);
      toggleModal(contactModal, false);
      toggleModal(certModal, false);
      if (certStageEl) certStageEl.innerHTML = '';
    }
  });

  // Voltcare tabs & live load calculation
  const tabs = document.querySelectorAll('.vc-tab');
  const panels = {
    monitor: document.getElementById('vc-panel-monitor'),
    telemetry: document.getElementById('vc-panel-telemetry'),
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-vc-tab');
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      Object.entries(panels).forEach(([k, p]) => p?.classList.toggle('active', k === target));
    });
  });

  const devices = Array.from(document.querySelectorAll('.vc-device'));
  const kwEl = document.getElementById('vc-kw');
  const costEl = document.getElementById('vc-cost');
  const dailyKwhEl = document.getElementById('vc-daily-kwh');
  const badgeEl = document.getElementById('vc-efficiency-badge');
  const linePath = document.getElementById('vc-line');
  const areaPath = document.getElementById('vc-area');
  const logFeed = document.getElementById('vc-log-feed');

  function appendLog(tag, text) {
    if (!logFeed) return;
    const item = document.createElement('div');
    item.className = 'vc-log-item';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    item.innerHTML = `<span class="log-tag">${tag}</span><span>[${time}] ${text}</span>`;
    logFeed.prepend(item);
    while (logFeed.children.length > 8) {
      logFeed.lastElementChild?.remove();
    }
  }

  function updateSparkline(loadKw) {
    if (!linePath || !areaPath) return;
    const base = Math.max(0.15, loadKw);
    const multipliers = [0.55, 0.72, 0.64, 0.92, 1.05, 0.88, 1.12, 0.96, 1.0];
    const maxScale = 3.8;
    const points = multipliers.map((m, idx) => {
      const x = (idx / (multipliers.length - 1)) * 260;
      const val = Math.min(maxScale, base * m);
      const y = 58 - (val / maxScale) * 48;
      return [x.toFixed(1), y.toFixed(1)];
    });
    const dLine = points.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt[0]} ${pt[1]}`).join(' ');
    linePath.setAttribute('d', dLine);
    areaPath.setAttribute('d', `${dLine} L 260 64 L 0 64 Z`);
  }

  function recalc() {
    let totalKw = 0;
    devices.forEach((dev) => {
      if (dev.classList.contains('active')) {
        totalKw += parseFloat(dev.getAttribute('data-kw') || '0');
      }
    });
    const dailyKwh = totalKw * 8;
    const estCost = Math.round(dailyKwh * 6.5);

    if (kwEl) kwEl.textContent = totalKw.toFixed(2);
    if (dailyKwhEl) dailyKwhEl.textContent = `${dailyKwh.toFixed(1)} kWh/day`;
    if (costEl) costEl.textContent = `₹${estCost}`;

    if (badgeEl) {
      const high = totalKw > 2.4;
      badgeEl.textContent = high ? 'High Load' : 'Optimal';
      badgeEl.classList.toggle('high', high);
    }
    updateSparkline(totalKw);
  }

  devices.forEach((dev) => {
    dev.addEventListener('click', () => {
      const active = !dev.classList.contains('active');
      dev.classList.toggle('active', active);
      const name = dev.getAttribute('data-name') || 'Device';
      const kw = dev.getAttribute('data-kw') || '0';
      appendLog(active ? 'ON' : 'OFF', `${name} (${kw} kW) synced to Firebase`);
      recalc();
    });
  });

  recalc();
}

/* -------------------- Copy, Mobile Menu & Contact Composer -------------------- */
async function copyText(text, label = 'Text') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard`);
  } catch {
    const temp = document.createElement('textarea');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    temp.remove();
    showToast(`${label} copied to clipboard`);
  }
}

function initContactAndNav() {
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.getAttribute('data-copy') || '', btn.getAttribute('data-label') || 'Value');
    });
  });

  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  menuBtn?.addEventListener('click', () => {
    const open = drawer?.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(Boolean(open)));
    drawer?.setAttribute('aria-hidden', String(!open));
  });
  drawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      drawer.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  const form = document.getElementById('contact-form');
  const copyComposedBtn = document.getElementById('copy-composed-btn');

  function getFields() {
    return {
      name: document.getElementById('msg-name')?.value.trim() || '',
      subject: document.getElementById('msg-subject')?.value.trim() || '',
      body: document.getElementById('msg-body')?.value.trim() || '',
    };
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const { name, subject, body } = getFields();
    const fullBody = `Hi Sujitha,\n\n${body}\n\nBest regards,\n${name}`;
    window.location.href = `mailto:sujivr2004@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
    showToast('Opening your email client...');
  });

  copyComposedBtn?.addEventListener('click', () => {
    const { name, subject, body } = getFields();
    if (!subject && !body) {
      showToast('Enter a subject or message first');
      return;
    }
    const formatted = `To: sujivr2004@gmail.com\nSubject: ${subject}\n\nHi Sujitha,\n\n${body}\n\nBest regards,\n${name || 'Visitor'}`;
    copyText(formatted, 'Message');
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* -------------------- Bootstrap -------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initAmbientCanvas();
  initPointerEffects();
  initScrollEffects();
  initFilters();
  initQuoteCarousel();
  initModalsAndVoltcare();
  initContactAndNav();
});
