/* Portfolio Application — Hoặc Thơ Lệ */
(function () {
  'use strict';

  const ICONS = {
    leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    briefcase: '<rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    graduation: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    play: '<polygon points="6 3 20 12 6 21 6 3"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    zoomIn: '<circle cx="11" cy="11" r="8"/><line x1="21" x2="16.65" y1="21" y2="16.65"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    calendar: '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    pointer: '<path d="M9 9V4.5a1.5 1.5 0 0 1 3 0V12"/><path d="M12 11.5V10a1.5 1.5 0 0 1 3 0v2"/><path d="M15 11a1.5 1.5 0 0 1 3 0v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.24-1.76L4.5 16a1.5 1.5 0 0 1 2.12-2.12L9 16"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    megaphone: '<path d="m3 11 18-5v12L3 13v-2Z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    check: '<polyline points="20 6 9 17 4 12"/>'
  };

  const BLANK_IMG = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

  const svgIcon = (name, cls) => `<svg class="icon-svg ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.info}</svg>`;
  const isFileProtocol = window.location.protocol === 'file:';
  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = () => reduceMotionQuery.matches;

  function escAttr(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  function safeImgPath(rel) {
    if (!rel) return '';
    if (/^(https?:\/\/|data:)/.test(rel)) return rel;
    return rel.split('/').map(s => encodeURIComponent(s)).join('/');
  }

  function thumbImgPath(rel) {
    if (!rel || !rel.endsWith('.webp')) return safeImgPath(rel);
    return safeImgPath(rel.replace(/\.webp$/, '-sm.webp'));
  }

  /* ---------- Media helpers ---------- */
  function mediaThumb(m) {
    if (!m) return '';
    if (m.thumb) return safeImgPath(m.thumb);
    if (m.poster) return safeImgPath(m.poster);
    if (m.type === 'img') return safeImgPath(m.src);
    if (m.type === 'youtube') return `https://i.ytimg.com/vi/${m.id}/hqdefault.jpg`;
    if (m.type === 'drive') return `https://drive.google.com/thumbnail?id=${m.id}&sz=w800`;
    return '';
  }
  function mediaExternalUrl(m) {
    if (m.type === 'youtube') return `https://www.youtube.com/watch?v=${m.id}`;
    if (m.type === 'drive') return `https://drive.google.com/file/d/${m.id}/view`;
    return safeImgPath(m.src);
  }
  function mediaEmbedUrl(m) {
    if (m.type === 'youtube') return `https://www.youtube.com/embed/${m.id}?autoplay=1&rel=0`;
    if (m.type === 'drive') return `https://drive.google.com/file/d/${m.id}/preview`;
    return '';
  }
  function stageHtml(m, data) {
    if (!m) return '';
    const U = data.ui || {};
    if (m.type === 'img') {
      const zoomLbl = U.zoomImage || 'Phóng to ảnh';
      const cap = escAttr(m.caption || zoomLbl);
      return `<button type="button" class="stage-zoom-btn" aria-label="${escAttr(zoomLbl)}: ${cap}">
          <img class="stage-img" src="${safeImgPath(m.src)}" alt="${escAttr(m.caption || '')}" data-zoom="1" />
        </button>
        <div class="media-caption-bar"><span>${m.caption || ''}</span></div>`;
    }
    if (m.type === 'video') {
      return `<button type="button" class="media-facade" data-media-type="video" data-media-src="${safeImgPath(m.src)}" data-media-poster="${safeImgPath(m.poster || '')}" aria-label="${escAttr(data.modalLabels.playVideo + (m.caption ? ': ' + m.caption : ''))}">
          <span class="fallback-bg"></span>
          <img src="${mediaThumb(m)}" alt="${escAttr(m.caption || '')}" onerror="this.style.display='none'" />
          <span class="play-btn">${svgIcon('play')}</span>
        </button>
        <div class="media-caption-bar"><span>${svgIcon('play')} ${m.caption || data.modalLabels.playVideo}</span>
          <a href="${safeImgPath(m.src)}" target="_blank" rel="noopener noreferrer">${data.modalLabels.openNewTab} ↗</a></div>`;
    }
    return `<button type="button" class="media-facade" data-media-type="${m.type}" data-media-id="${m.id}" aria-label="${escAttr(data.modalLabels.playVideo)}">
        <span class="fallback-bg"></span>
        <img src="${mediaThumb(m)}" alt="${escAttr(m.caption || '')}" onerror="this.style.display='none'" />
        <span class="play-btn">${svgIcon('play')}</span>
      </button>
      <div class="media-caption-bar"><span>${svgIcon('play')} ${m.caption || data.modalLabels.playVideo}</span>
        <a href="${mediaExternalUrl(m)}" target="_blank" rel="noopener noreferrer">${data.modalLabels.openNewTab} ↗</a></div>`;
  }
  function bindFacades(root) {
    root.querySelectorAll('.media-facade').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.mediaType;
        const stage = btn.parentElement;
        if (type === 'video') {
          const src = btn.dataset.mediaSrc;
          const poster = btn.dataset.mediaPoster;
          stage.innerHTML = `<video class="stage-video" controls autoplay playsinline preload="metadata"${poster ? ` poster="${poster}"` : ''}><source src="${src}" type="video/mp4" /></video>`;
          return;
        }
        const m = { type, id: btn.dataset.mediaId };
        if (isFileProtocol) {
          window.open(mediaExternalUrl(m), '_blank', 'noopener');
          showToast(getData().modalLabels.localVideoNote);
          return;
        }
        stage.innerHTML = `<iframe src="${mediaEmbedUrl(m)}" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      });
    });
  }

  /* ---------- Focus & Inert helpers ---------- */
  function setBackgroundInert(flag) {
    ['siteHeader', 'mainContent', 'contact'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.inert = flag;
    });
  }
  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    const nodes = [...container.querySelectorAll(FOCUSABLE)].filter(el => el.offsetParent !== null && !el.closest('[inert]'));
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !container.contains(document.activeElement))) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ---------- State ---------- */
  let currentLang = 'vi';
  let activeFilter = 'all';
  let activeMatrixCell = { row: 0, col: 'ww4vn' };
  let modalState = { project: null, act: 0, media: 0, heroIdx: 0 };
  let heroTimer = null;
  let coverTimer = null;
  let lightboxList = [];
  let lightboxIdx = 0;
  let toastTimer = null;
  let lastModalTrigger = null;
  let lastLightboxTrigger = null;
  let lastEmailTrigger = null;

  function getData() {
    const all = window.PORTFOLIO_DATA || {};
    return all[currentLang] && all[currentLang].ready ? all[currentLang] : all.vi;
  }
  function findProject(id) { return getData().projects.find(p => p.id === id); }

  function showToast(msg) {
    const box = document.getElementById('toastBox');
    box.textContent = msg;
    box.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.remove('show'), 3600);
  }
  function hideToast() {
    clearTimeout(toastTimer);
    document.getElementById('toastBox').classList.remove('show');
  }

  /* ---------- Render: Header & Hero ---------- */
  function applyUiStrings(d) {
    const U = d.ui || {};
    if (U.pageTitle) document.title = U.pageTitle;
    const setText = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };
    const setAttr = (id, attr, val) => { const el = document.getElementById(id); if (el && val) el.setAttribute(attr, val); };
    setText('skipLink', U.skipLink);
    setAttr('brandMenuBtn', 'aria-label', U.openMenu);
    setAttr('brandMenuBtn', 'title', U.openMenu);
    setAttr('brandLink', 'aria-label', U.backToTop);
    setAttr('navLinks', 'aria-label', U.mainNav);
    setAttr('langSwitch', 'aria-label', U.langSwitch);
    setAttr('quickDrawer', 'aria-label', U.drawerAria);
    setText('quickDrawerTitle', U.drawerTitle);
    setAttr('drawerCloseBtn', 'aria-label', U.closeMenu);
    setAttr('filterBar', 'aria-label', U.filterProjects);
    setAttr('modalCloseBtn', 'aria-label', U.closeModal);
    setText('emailModalTitle', U.emailModalTitle);
    setAttr('emailModalClose', 'aria-label', U.closeEmailModal);
    setAttr('lightbox', 'aria-label', U.lightboxAria);
    setAttr('lightboxClose', 'aria-label', U.closeImage);
    setAttr('lightboxPrev', 'aria-label', U.prevImage);
    setAttr('lightboxNext', 'aria-label', U.nextImage);
  }

  function renderHeader(d) {
    applyUiStrings(d);
    document.getElementById('brandName').textContent = (d.profile.brandName || d.profile.name).toUpperCase();
    document.getElementById('brandMenuBtn').innerHTML = svgIcon('menu');
    document.getElementById('drawerCloseBtn').innerHTML = svgIcon('x');
    document.getElementById('modalCloseBtn').innerHTML = svgIcon('x');
    document.getElementById('emailModalClose').innerHTML = svgIcon('x');
    document.getElementById('lightboxClose').innerHTML = svgIcon('x');
    document.getElementById('lightboxPrev').innerHTML = svgIcon('chevronLeft');
    document.getElementById('lightboxNext').innerHTML = svgIcon('chevronRight');
    const nav = d.nav.map((n, i) => `<a href="${n.href}" data-section="${n.href.slice(1)}" class="${i === 0 ? 'active' : ''}"${i === 0 ? ' aria-current="location"' : ''}>${n.label}</a>`).join('');
    document.getElementById('navLinks').innerHTML = nav;
    const extra = d.drawerExtra ? `<a href="${d.drawerExtra.href}" data-section="${d.drawerExtra.href.slice(1)}">${d.drawerExtra.label}</a>` : '';
    document.getElementById('quickDrawerLinks').innerHTML = nav + extra;
  }

  function renderHero(d) {
    const U = d.ui || {};
    document.getElementById('heroEyebrow').innerHTML = `${svgIcon('leaf')}<span>${d.hero.eyebrow}</span>`;
    document.getElementById('heroTitle').innerHTML = d.hero.titleHtml;
    document.getElementById('heroBio').innerHTML = d.hero.bioParagraphs.map(p => `<p class="hero-lead">${p}</p>`).join('');
    document.getElementById('heroCta').innerHTML = `
      <a href="#projects" class="btn btn-primary">${svgIcon('layers')}<span>${d.hero.ctaPrimary}</span></a>
      <a href="${d.profile.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" title="${escAttr(d.hero.ctaLinkedinTitle || '')}">${svgIcon('linkedin')}<span>${d.hero.ctaLinkedin}</span></a>
      <button type="button" class="btn btn-subtle" data-open-email="1">${svgIcon('mail')}<span>${d.hero.ctaEmail}</span></button>`;
    const portrait = document.getElementById('heroPortrait');
    portrait.src = safeImgPath(d.profile.portrait);
    if (U.portraitAlt) portrait.alt = U.portraitAlt;
    document.getElementById('portraitName').textContent = d.profile.portraitDisplayName || d.profile.name;
    document.getElementById('portraitLocation').innerHTML = `${svgIcon('mapPin')}<span>${d.profile.location}</span>`;
    document.getElementById('openWorkBar').innerHTML = `
      <span class="open-work-status"><span class="status-dot"></span>${d.profile.openToWorkLabel}</span>
      ${d.profile.workModes.map(m => `<span class="work-mode-pill">${m}</span>`).join('')}`;
    document.getElementById('careerStrip').innerHTML = d.careerStats.map((s, i) => `
      <div class="career-card">
        <div class="career-head">
          <div class="icon-box ${i % 2 ? 'amber' : ''}">${svgIcon(s.icon)}</div>
          <div class="career-number">${s.number}<span class="unit">${s.unit}</span></div>
        </div>
        <div class="career-label">${s.label}</div>
        <p class="career-sub">${s.sub}</p>
      </div>`).join('');
  }

  /* ---------- Render: Journey (Method A — Compact 2-Lane Vertical Timeline) ---------- */
  function formatAxisPeriod(p) {
    return p.replace(/\s*–\s*/, '<br>– ');
  }

  function renderJourney(d) {
    const j = d.journey;
    document.getElementById('journeyKicker').innerHTML = `${svgIcon('compass')}<span>${j.kicker}</span>`;
    document.getElementById('journeyTitle').textContent = j.title;
    document.getElementById('journeyDesc').textContent = j.desc;
    document.getElementById('timelineLegend').innerHTML = `
      <span class="legend-item"><span class="legend-dot esg"></span>${j.legendEsg}</span>
      <span class="legend-item"><span class="legend-dot ops"></span>${j.legendOps}</span>`;

    document.getElementById('journeyLanes').innerHTML = j.items.map(it => {
      const isOps = it.track === 'ops';
      const linksHtml = it.links && it.links.length
        ? `<span class="lane-links-wrap">${it.linksPrefix ? `<span class="lane-links-prefix">${it.linksPrefix}</span>` : ''}${it.links.map(l =>
            `<button type="button" class="lane-more-btn" data-open-project="${l.projectId}">${l.label}${it.links.length === 1 ? ` ${svgIcon('arrowRight')}` : ''}</button>`
          ).join('')}</span>`
        : '';

      const card = `
        <article class="lane-card ${isOps ? 'ops' : 'esg'} ${it.current ? 'is-current' : ''}">
          <div class="lane-logo"><img src="${safeImgPath(it.logo)}" alt="Logo ${it.org}" loading="lazy" /></div>
          <div class="lane-content">
            <div class="lane-mobile-period">${it.period}</div>
            <h3 class="lane-org">${it.org}</h3>
            <div class="lane-role">${it.role}</div>
            <div class="lane-meta">
              ${it.current ? `<span class="current-pill">${j.currentLabel}</span>` : ''}
              <span class="worktype-pill">${it.workType}</span>
              ${linksHtml}
            </div>
          </div>
        </article>`;

      const axis = `
        <div class="lane-axis" aria-hidden="true">
          <span class="lane-dot ${isOps ? 'ops' : ''}"></span>
          <span class="lane-period">${formatAxisPeriod(it.period)}</span>
        </div>`;

      const spacer = '<div class="lane-spacer" aria-hidden="true"></div>';
      return `<div class="lane-row">${isOps ? spacer + axis + card : card + axis + spacer}</div>`;
    }).join('');
  }

  /* ---------- Render: Projects (Method B — 4 Featured + 4 Compact) ---------- */
  function renderFilterBar(d) {
    const bar = document.getElementById('filterBar');
    bar.innerHTML = d.projectsSection.filters.map(f => {
      const n = f.key === 'all' ? d.projects.length : d.projects.filter(p => p.categories.includes(f.key)).length;
      const on = activeFilter === f.key;
      return `<button type="button" class="filter-btn ${on ? 'active' : ''}" data-filter="${f.key}" aria-pressed="${on}">${f.label} (${n})</button>`;
    }).join('');
    bar.querySelectorAll('.filter-btn').forEach(b => b.addEventListener('click', () => {
      activeFilter = b.dataset.filter;
      renderFilterBar(d);
      renderProjectsGrid(d);
      const nextFocus = bar.querySelector(`.filter-btn[data-filter="${activeFilter}"]`);
      if (nextFocus) nextFocus.focus();
    }));
  }

  function fullProjectCardHtml(p, ps, ui) {
    const ops = p.primaryTrack === 'ops';
    const slides = p.coverSlides || [];
    const U = ui || {};
    const slidePick = escAttr(U.selectCover || 'Chọn ảnh bìa');
    const imgWord = U.imageWord || 'Ảnh';
    const pauseLbl = escAttr(U.pauseSlide || 'Tạm dừng chuyển ảnh');
    const pauseTitle = escAttr(U.toggleSlideTitle || 'Tạm dừng / Phát chuyển ảnh');
    return `
      <article class="project-card ${ops ? 'is-ops' : ''}" data-open-project="${p.id}" tabindex="0" role="button" aria-label="${escAttr(ps.viewCaseLabel + ': ' + p.title)}">
        <div class="slideshow" data-auto="1">
          ${slides.map((s, i) => i === 0
            ? `<img src="${thumbImgPath(s)}" alt="${escAttr(p.title)}" class="active" loading="lazy" />`
            : `<img src="${BLANK_IMG}" data-src="${thumbImgPath(s)}" alt="${escAttr(p.title)}" />`
          ).join('')}
          <div class="cover-badges">
            <span class="badge-cat ${ops ? 'ops' : ''}">${p.categoryLabel}</span>
            <span class="badge-time">${p.period}</span>
          </div>
          ${slides.length > 1 ? `
            <div class="slide-dots" role="group" aria-label="${slidePick}">${slides.map((_, i) => `<button type="button" class="slide-dot ${i === 0 ? 'active' : ''}" data-slide-to="${i}" aria-label="${escAttr(imgWord + ' ' + (i + 1))}" aria-pressed="${i === 0}"></button>`).join('')}</div>
            <button type="button" class="slide-pause-btn" data-slide-pause="1" aria-label="${pauseLbl}" aria-pressed="false" title="${pauseTitle}">${svgIcon('pause')}</button>` : ''}
        </div>
        <div class="project-body">
          <div class="project-org">${p.organization}</div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-summary">${p.summary}</p>
          <div class="key-stats">${p.keyStats.map(k => `<div class="key-stat"><strong>${k.value}</strong><span>${k.label}</span></div>`).join('')}</div>
          <div class="project-footer">
            <span class="activity-count">${svgIcon('image')} ${p.activities.length} ${ps.activitiesCountLabel}</span>
            <span class="view-case-btn">${ps.viewCaseLabel} ${svgIcon('arrowRight')}</span>
          </div>
        </div>
      </article>`;
  }

  function compactProjectCardHtml(p, ps) {
    const ops = p.primaryTrack === 'ops';
    const slides = p.coverSlides || [];
    const stats = (p.keyStats || []).slice(0, 2);
    return `
      <button type="button" class="compact-card ${ops ? 'is-ops' : ''}" data-open-project="${p.id}">
        <div class="compact-thumb slideshow" data-auto="1">
          ${slides.map((s, i) => i === 0
            ? `<img src="${thumbImgPath(s)}" alt="${escAttr(p.title)}" class="active" loading="lazy" />`
            : `<img src="${BLANK_IMG}" data-src="${thumbImgPath(s)}" alt="${escAttr(p.title)}" />`
          ).join('')}
          <span class="compact-tag">${p.categoryLabel}</span>
          ${slides.length > 1 ? `<div class="slide-dots" aria-hidden="true">${slides.map((_, i) => `<span class="slide-dot ${i === 0 ? 'active' : ''}"></span>`).join('')}</div>` : ''}
        </div>
        <div class="compact-body">
          <span class="compact-period">${p.period}</span>
          <span class="compact-title">${p.shortName}</span>
          <span class="compact-org">${p.title}</span>
          <div class="compact-stats">${stats.map(k => `<div class="compact-stat"><strong>${k.value}</strong><span>${k.label}</span></div>`).join('')}</div>
          <span class="compact-cta">${ps.viewCaseLabel} ${svgIcon('arrowRight')}</span>
        </div>
      </button>`;
  }

  function renderProjectsGrid(d) {
    const ps = d.projectsSection;
    const mount = document.getElementById('projectsMount');
    if (activeFilter === 'all' && ps.featuredIds && ps.featuredIds.length) {
      const feat = ps.featuredIds.map(id => d.projects.find(p => p.id === id)).filter(Boolean);
      const other = d.projects.filter(p => !ps.featuredIds.includes(p.id));
      mount.innerHTML = `
        <div class="projects-grid">${feat.map(p => fullProjectCardHtml(p, ps, d.ui)).join('')}</div>
        ${other.length ? `
          <div class="projects-other-head"><h3>${ps.otherTitle}</h3></div>
          <div class="projects-compact-grid">${other.map(p => compactProjectCardHtml(p, ps)).join('')}</div>` : ''}`;
    } else {
      const list = activeFilter === 'all' ? d.projects : d.projects.filter(p => p.categories.includes(activeFilter));
      mount.innerHTML = `<div class="projects-grid">${list.map(p => fullProjectCardHtml(p, ps, d.ui)).join('')}</div>`;
    }
    // Pre-hydrate 2nd slide gently after initial paint so first crossfade is instant and silky
    setTimeout(() => {
      mount.querySelectorAll('.slideshow').forEach(ss => {
        const imgs = ss.querySelectorAll('img');
        if (imgs[1]) hydrateImg(imgs[1]);
      });
    }, 1200);
  }

  function hydrateImg(img) {
    if (img && img.dataset && img.dataset.src) {
      img.src = img.dataset.src;
      delete img.dataset.src;
    }
  }

  function goToSlide(ss, nextIdx) {
    const imgs = ss.querySelectorAll('img');
    if (imgs.length < 2) return;
    const dots = ss.querySelectorAll('.slide-dot');
    let idx = [...imgs].findIndex(i => i.classList.contains('active'));
    if (idx < 0) idx = 0;
    if (nextIdx === idx) return;

    hydrateImg(imgs[nextIdx]);
    hydrateImg(imgs[(nextIdx + 1) % imgs.length]);

    imgs.forEach(im => im.classList.remove('is-prev', 'entering'));
    imgs[idx].classList.remove('active');
    imgs[idx].classList.add('is-prev');
    if (dots[idx]) {
      dots[idx].classList.remove('active');
      if (dots[idx].hasAttribute('aria-pressed')) dots[idx].setAttribute('aria-pressed', 'false');
    }

    // Trigger clean CSS keyframe crossfade on incoming image
    void imgs[nextIdx].offsetWidth;
    imgs[nextIdx].classList.add('active', 'entering');
    if (dots[nextIdx]) {
      dots[nextIdx].classList.add('active');
      if (dots[nextIdx].hasAttribute('aria-pressed')) dots[nextIdx].setAttribute('aria-pressed', 'true');
    }
  }

  function tickSlideshows() {
    document.querySelectorAll('.slideshow[data-auto="1"]').forEach(ss => {
      if (ss.dataset.paused === '1') return;
      if (ss.matches(':hover') || ss.closest('.project-card:focus-within, .compact-card:focus-within')) return;
      const imgs = ss.querySelectorAll('img');
      if (imgs.length < 2) return;
      let idx = [...imgs].findIndex(i => i.classList.contains('active'));
      if (idx < 0) idx = 0;
      goToSlide(ss, (idx + 1) % imgs.length);
    });
  }

  /* ---------- Render: Capabilities (4-Quadrant Map + Chevrons + N2 Matrix) ---------- */
  function renderCapabilities(d) {
    const c = d.capabilities;
    document.getElementById('capKicker').innerHTML = `${svgIcon('target')}<span>${c.kicker}</span>`;
    document.getElementById('capTitle').textContent = c.title;
    document.getElementById('capDesc').textContent = c.desc;

    // 6.4 4-Quadrant Map with 2-line center circle
    document.getElementById('compTitle').innerHTML = `${svgIcon('award')} ${c.competenciesTitle}`;
    document.getElementById('competencyMap').innerHTML = `
      <div class="quad-axis-top" aria-hidden="true">
        <span>← ${c.quadAxes.left}</span>
        <span class="quad-axis-pill">↑ ${c.quadAxes.top}</span>
        <span>${c.quadAxes.right} →</span>
      </div>
      <div class="quad-board">
        ${c.competencies.map(it => `
          <div class="quad-cell ${it.quad} ${it.tone}">
            <div class="quad-head">
              <div class="icon-box ${it.tone === 'amber' ? 'amber' : ''}">${svgIcon(it.icon)}</div>
              <h4>${it.title}</h4>
            </div>
            <p class="quad-line">${it.line}</p>
            <div class="kw-row">${it.keywords.map(k => `<span class="kw-pill">${k}</span>`).join('')}</div>
          </div>`).join('')}
        <div class="quad-hub">
          <span class="quad-hub-line">${c.quadCenterLine1}</span>
          <span class="quad-hub-line">${c.quadCenterLine2}</span>
        </div>
      </div>
      <div class="quad-axis-bottom" aria-hidden="true">
        <span></span>
        <span class="quad-axis-pill">↓ ${c.quadAxes.bottom}</span>
        <span></span>
      </div>`;

    // 6.5 Continuous Chevron Process (No Ví dụ; shared subgrid row alignment)
    document.getElementById('processTitle').innerHTML = `${svgIcon('layers')} ${c.processTitle}`;
    document.getElementById('processSub').textContent = c.processSub;
    document.getElementById('processFlow').innerHTML = c.processSteps.map((s, i) => `
      <div class="chev-step s${i + 1}">
        <div class="chev-head">
          <span class="chev-num">${i + 1}</span>
          <span class="chev-title">${s.title}</span>
        </div>
        <p class="chev-desc">${s.desc}</p>
        <div class="chev-tools">${s.tools.map(t => `<span class="step-tool">${t}</span>`).join('')}</div>
      </div>`).join('');

    // 6.6 N2 Partner Matrix
    document.getElementById('partnersTitle').innerHTML = `${svgIcon('users')} ${c.partnersTitle}`;
    document.getElementById('partnersSub').textContent = c.partnersSub;
    renderPartnerMatrix(d);
  }

  function renderPartnerMatrix(d) {
    const mx = d.capabilities.partnerMatrix;
    const U = d.ui || {};
    const naLabel = escAttr(U.notApplicable || 'Không áp dụng');
    const swipeHint = U.matrixSwipeHint || '← Vuốt ngang để xem đủ 5 dự án →';
    const rowsHtml = mx.rows.map((r, ri) => `
      <tr>
        <td>
          <div class="mx-group">
            <span class="icon-box ${r.tone}">${svgIcon(r.icon)}</span>
            <span>${r.group}</span>
          </div>
        </td>
        ${mx.columns.map(col => {
          const cell = r.cells[col.id];
          if (!cell) return `<td><span class="mx-empty" aria-label="${naLabel}">—</span></td>`;
          const on = activeMatrixCell.row === ri && activeMatrixCell.col === col.id;
          return `<td>
            <button type="button" class="mx-cell ${r.tone} ${on ? 'active' : ''}" data-mx-row="${ri}" data-mx-col="${col.id}" aria-pressed="${on}">${cell.short}</button>
          </td>`;
        }).join('')}
      </tr>`).join('');

    const curRow = mx.rows[activeMatrixCell.row] || mx.rows[0];
    const curCol = mx.columns.find(c => c.id === activeMatrixCell.col) || mx.columns[0];
    const curCell = curRow.cells[curCol.id];
    const curProj = findProject(curCol.id);

    document.getElementById('partnerMatrix').innerHTML = `
      <div class="matrix-swipe-hint" aria-hidden="true">${swipeHint}</div>
      <div class="matrix-scroll">
        <table class="partner-mx">
          <thead>
            <tr>
              <th>${mx.groupHeader}</th>
              ${mx.columns.map(col => `
                <th>
                  <button type="button" class="mx-col-btn" data-open-project="${col.id}" title="${d.projectsSection.viewCaseLabel}: ${col.label}">
                    <strong>${col.label}</strong>
                    <small>${col.sub}</small>
                  </button>
                </th>`).join('')}
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      <div class="matrix-detail" id="matrixDetail" aria-live="polite">
        ${curCell ? `
          <div class="matrix-detail-info">
            <div class="matrix-detail-meta">
              <span class="matrix-detail-badge">${curProj ? curProj.shortName : curCol.label}</span>
              <span class="matrix-detail-group">${curRow.group}</span>
            </div>
            <div class="matrix-detail-partners">${curCell.partners.map(pt => `<span class="matrix-partner-chip">${pt}</span>`).join('')}</div>
            <div class="matrix-detail-collab">${curCell.collab}</div>
          </div>
          <button type="button" class="btn btn-outline" data-open-project="${curCol.id}"><span>${d.projectsSection.viewCaseLabel}</span>${svgIcon('arrowRight')}</button>`
        : `<p class="matrix-detail-collab">${mx.detailHint}</p>`}
      </div>`;

    document.querySelectorAll('[data-mx-row]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeMatrixCell = { row: Number(btn.dataset.mxRow), col: btn.dataset.mxCol };
        renderPartnerMatrix(d);
        const nextFocus = document.querySelector(`.mx-cell[data-mx-row="${activeMatrixCell.row}"][data-mx-col="${activeMatrixCell.col}"]`);
        if (nextFocus) nextFocus.focus();
      });
    });
  }

  /* ---------- Render: Credentials, Languages & Grouped Tools ---------- */
  function renderCredentials(d) {
    const c = d.credentials;
    document.getElementById('credKicker').innerHTML = `${svgIcon('graduation')}<span>${c.kicker}</span>`;
    document.getElementById('credTitle').textContent = c.title;
    document.getElementById('credDesc').textContent = c.desc;
    const e = c.education;
    const a = c.award;
    const zoomHint = `<span class="zoom-hint">${svgIcon('zoomIn')} ${c.viewLabel}</span>`;

    document.getElementById('credTop').innerHTML = `
      <div class="feature-cred">
        <button type="button" class="feature-thumb" data-lightbox-src="${e.image}" data-lightbox-cap="${e.degree} — ${e.school}">
          <img src="${thumbImgPath(e.image)}" alt="${e.degree}" loading="lazy" />${zoomHint}
        </button>
        <div class="feature-body">
          <span class="feature-label">${e.label} • ${e.period}</span>
          <h4>${e.school}</h4>
          <div class="degree">${e.degree}</div>
          <span class="grade">${e.grade}</span>
          <p>${e.note}</p>
        </div>
      </div>
      <div class="feature-cred">
        <button type="button" class="feature-thumb" data-lightbox-src="${a.image}" data-lightbox-cap="${a.title}">
          <img src="${thumbImgPath(a.image)}" alt="${a.title}" loading="lazy" />${zoomHint}
        </button>
        <div class="feature-body">
          <span class="feature-label">${a.label}</span>
          <h4>${a.title}</h4>
          <p>${a.detail}</p>
        </div>
      </div>`;

    document.getElementById('certTitle').innerHTML = `${svgIcon('award')} ${c.certificatesTitle}`;
    document.getElementById('certGallery').innerHTML = c.certificates.map(ct => `
      <button type="button" class="cert-card" data-lightbox-src="${ct.image}" data-lightbox-cap="${ct.name} — ${ct.issuer} (${ct.date})">
        <div class="cert-thumb"><img src="${thumbImgPath(ct.image)}" alt="${ct.name}" loading="lazy" /><span class="cert-cat">${ct.category}</span></div>
        <div class="cert-info">
          <span class="cert-date">${ct.date}</span>
          <span class="cert-name">${ct.name}</span>
          <span class="cert-issuer">${ct.issuer}</span>
        </div>
      </button>`).join('');

    document.getElementById('langTitle').innerHTML = `${svgIcon('globe')} ${c.languagesTitle}`;
    document.getElementById('langList').innerHTML = c.languages.map(l => `
      <div class="lang-card">
        ${l.image
          ? `<button type="button" class="lang-thumb" data-lightbox-src="${l.image}" data-lightbox-cap="${l.name} — ${l.level}"><img src="${thumbImgPath(l.image)}" alt="${l.level}" loading="lazy" /></button>`
          : `<div class="lang-graphic"><img src="${safeImgPath(l.iconSvg)}" alt="${l.name}" loading="lazy" /></div>`}
        <div>
          <div class="lang-name">${l.name}</div>
          <div class="lang-level">${l.level}</div>
          <div class="lang-detail">${l.detail}</div>
        </div>
      </div>`).join('');

    // Grouped Office, Creative (Canva + CapCut) & AI tools
    const tg = c.toolsGrouped;
    document.getElementById('toolsTitle').innerHTML = `${svgIcon('layers')} ${c.toolsTitle}`;
    document.getElementById('toolGrid').innerHTML = `
      <div class="tools-row-office">
        ${tg.officeSuites.map(su => `
          <div class="tool-group-card">
            <div class="tool-group-head"><h4 class="tool-group-title">${su.name}</h4></div>
            <div class="suite-icons ${su.apps.length > 6 ? 'cols-5' : ''}">
              ${su.apps.map(ap => `
                <div class="suite-app">
                  <img src="${safeImgPath(ap.icon)}" alt="${escAttr(ap.name)}" loading="lazy" />
                  <span>${ap.name}</span>
                </div>`).join('')}
            </div>
          </div>`).join('')}
      </div>
      ${tg.creativeSuite ? `
      <div class="tools-row-creative">
        <div class="tool-group-card creative-bar">
          <div class="creative-tools-pair">
            ${tg.creativeSuite.tools.map(t => `
              <div class="creative-tool-item">
                <div class="creative-icon-wrap"><img src="${safeImgPath(t.icon)}" alt="${escAttr(t.name)}" loading="lazy" /></div>
                <span class="creative-tool-name">${t.name}</span>
              </div>`).join('')}
          </div>
          <div class="creative-notes">
            ${tg.creativeSuite.notes.map(line => `<p>${line}</p>`).join('')}
          </div>
        </div>
      </div>` : ''}
      <div class="tools-row-ai">
        ${tg.aiGroups.map((ag, idx) => `
          <div class="tool-group-card ai-card ${idx % 2 ? 'amber' : ''}">
            <div class="tool-group-head"><h4 class="tool-group-title">${ag.name}</h4></div>
            <div class="ai-tools-row">
              ${ag.tools.map(t => `
                <div class="ai-tool-chip">
                  <img src="${safeImgPath(t.icon)}" alt="${escAttr(t.name)}" loading="lazy" />
                  <span>${t.name}</span>
                </div>`).join('')}
            </div>
            <p class="tool-group-note">${ag.note}</p>
          </div>`).join('')}
      </div>`;
  }

  /* ---------- Render: Footer ---------- */
  function renderFooter(d) {
    const U = d.ui || {};
    const emailAria = escAttr((U.sendEmailPrefix || 'Gửi Email') + ' ' + d.profile.email);
    document.getElementById('footerHeading').textContent = d.footer.heading;
    document.getElementById('footerText').textContent = d.footer.text;
    document.getElementById('footerContacts').innerHTML = `
      <button type="button" class="contact-link" data-open-email="1" aria-label="${emailAria}">${svgIcon('mail')}<span>${d.profile.email}</span></button>
      <a class="contact-link" href="${d.profile.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn ${escAttr(d.footer.linkedinLabel)}">${svgIcon('linkedin')}<span>${d.footer.linkedinLabel}</span></a>
      <div class="contact-static">${svgIcon('mapPin')}<span>${d.profile.locationFull}</span></div>`;
    const takedownHtml = d.footer.takedownPrefix
      ? `<p class="footer-takedown">${d.footer.takedownPrefix}<button type="button" class="footer-takedown-link" data-open-email="1" aria-label="${emailAria}">${d.profile.email}</button>${d.footer.takedownSuffix || ''}</p>`
      : '';
    document.getElementById('footerBottom').innerHTML = `
      <div class="footer-bottom-meta">
        <span>© ${new Date().getFullYear()} ${d.profile.name}.</span>
        <span>${d.footer.privacyNote}</span>
      </div>
      ${takedownHtml}`;
  }

  /* ---------- Scroll-Spy Active Nav ---------- */
  let scrollSpyBound = false;
  function updateScrollSpy() {
    const sections = ['about', 'journey', 'projects', 'capabilities', 'credentials']
      .map(id => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;
    const y = window.scrollY + 130;
    let current = sections[0].id;
    for (const sec of sections) {
      if (sec.offsetTop <= y) current = sec.id;
    }
    document.querySelectorAll('#navLinks a, #quickDrawerLinks a').forEach(a => {
      const match = a.dataset.section === current;
      a.classList.toggle('active', match);
      if (match) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }

  function initScrollSpy() {
    if (!scrollSpyBound) {
      window.addEventListener('scroll', updateScrollSpy, { passive: true });
      scrollSpyBound = true;
    }
    updateScrollSpy();
  }

  function renderAll() {
    const d = getData();
    document.documentElement.lang = currentLang;
    renderHeader(d);
    renderHero(d);
    renderJourney(d);
    document.getElementById('projKicker').innerHTML = `${svgIcon('layers')}<span>${d.projectsSection.kicker}</span>`;
    document.getElementById('projTitle').textContent = d.projectsSection.title;
    renderFilterBar(d);
    renderProjectsGrid(d);
    renderCapabilities(d);
    renderCredentials(d);
    renderFooter(d);
  }

  /* ---------- Case Study Modal (CS-1 + Unified Top-Down Flow) ---------- */
  function renderRoleBlockHtml(p, L, ops) {
    const introHtml = p.roleIntro ? `<p class="role-intro">${p.roleIntro}</p>` : '';
    const phasesHtml = p.rolePhases && p.rolePhases.length
      ? `<div class="role-phases">${p.rolePhases.map(ph => `<span class="role-phase-pill"><strong>${ph.period}</strong><span>${ph.title}</span></span>`).join('')}</div>`
      : '';
    let contentHtml = '';
    if (p.roleGroups && p.roleGroups.length) {
      const colsCls = p.roleGroups.length === 3 ? ' cols-3' : '';
      contentHtml = `<div class="role-groups${colsCls}">${p.roleGroups.map(g => `
        <div class="role-group-card">
          <div class="role-group-head">${g.heading}</div>
          <ul class="role-group-list">${g.items.map(it => `<li>${svgIcon('checkCircle')}<span>${it}</span></li>`).join('')}</ul>
        </div>`).join('')}</div>`;
    } else if (p.responsibilities && p.responsibilities.length) {
      contentHtml = `<div class="role-grid">${p.responsibilities.map(r => `<div class="role-item">${svgIcon('checkCircle')}<span>${r}</span></div>`).join('')}</div>`;
    }
    return `
      <div class="role-block ${ops ? 'is-ops' : ''}">
        <h3>${svgIcon('briefcase')} ${L.role}</h3>
        ${introHtml}
        ${phasesHtml}
        ${contentHtml}
      </div>`;
  }

  function openProjectModal(id, triggerEl) {
    hideToast();
    const d = getData();
    const p = findProject(id);
    if (!p) return;
    if (!document.getElementById('caseModal').classList.contains('open')) {
      lastModalTrigger = triggerEl || document.activeElement;
    }
    modalState = { project: p, act: 0, media: 0, heroIdx: 0 };
    const idx = d.projects.indexOf(p);
    const prevP = d.projects[(idx - 1 + d.projects.length) % d.projects.length];
    const nextP = d.projects[(idx + 1) % d.projects.length];
    const L = d.modalLabels;
    const ops = p.primaryTrack === 'ops';

    const top = document.querySelector('.modal-topbar');
    top.classList.toggle('ops', ops);
    document.getElementById('modalTopMeta').innerHTML = `
      <span class="modal-pill">${p.categoryLabel}</span><span class="modal-pill">${p.period}</span><span>${p.shortName}</span>`;

    const hasRemoteVideo = (p.heroMedia && (p.heroMedia.type === 'youtube' || p.heroMedia.type === 'drive'))
      || p.activities.some(a => a.media.some(m => m.type === 'youtube' || m.type === 'drive'));
    const body = document.getElementById('modalBody');
    body.innerHTML = `
      <div class="cs-hero">
        <div>
          <div class="cs-org">${p.organizationHtml || p.organization}</div>
          <h2 class="cs-title${p.singleLineTitle ? ' single-line-desktop' : ''}" id="modalTitle">${p.title}</h2>
          <div class="cs-role">${p.role}</div>
          <div class="key-stats">${p.keyStats.map(k => `<div class="key-stat"><strong>${k.value}</strong><span>${k.label}</span></div>`).join('')}</div>
          <p class="cs-context"><strong>${L.context}:</strong> ${p.context}</p>
        </div>
        <div>
          <div class="media-stage" id="heroStage"></div>
          ${hasRemoteVideo && isFileProtocol ? `<p class="local-note">${svgIcon('info')}<span>${L.localVideoNote}</span></p>` : ''}
        </div>
      </div>

      ${renderRoleBlockHtml(p, L, ops)}

      <div class="activities-block">
        <div class="activities-head">
          <h3>${svgIcon('layers')} ${L.activities} <span class="count-badge">${p.activities.length}</span></h3>
          <span class="tap-hint">${svgIcon('pointer')} ${L.activitiesHint}</span>
        </div>
        <div class="activity-tiles" id="activityTiles"></div>
        <div id="activityDetail"></div>
      </div>`;

    renderHeroStage();
    renderActivityTiles();
    renderActivityDetail();

    document.getElementById('modalFooterNav').innerHTML = `
      <button type="button" class="btn btn-subtle" data-open-project="${prevP.id}">${svgIcon('arrowLeft')}<span>${prevP.shortName}</span></button>
      <button type="button" class="btn btn-primary" data-open-project="${nextP.id}"><span>${nextP.shortName}</span>${svgIcon('arrowRight')}</button>`;

    const modal = document.getElementById('caseModal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    setBackgroundInert(true);
    body.scrollTop = 0;
    requestAnimationFrame(() => { body.scrollTop = 0; });
    document.getElementById('modalCloseBtn').focus();
  }

  function normalizeHeroSlide(it, fallbackCaption) {
    if (typeof it === 'string') return { src: it, caption: fallbackCaption || '' };
    return { src: it.src, caption: it.caption || fallbackCaption || '' };
  }

  function renderHeroStage() {
    const d = getData();
    const p = modalState.project;
    const stage = document.getElementById('heroStage');
    clearInterval(heroTimer);
    const hm = p.heroMedia;
    if (!hm) return;
    const U = d.ui || {};
    const prevLbl = escAttr(U.prevImage || 'Ảnh trước');
    const nextLbl = escAttr(U.nextImage || 'Ảnh sau');
    if (hm.type === 'slides') {
      const items = hm.items.map(it => normalizeHeroSlide(it, hm.caption));
      const i = modalState.heroIdx % items.length;
      const cur = items[i];
      stage.innerHTML = `
        ${stageHtml({ type: 'img', src: cur.src, caption: cur.caption }, d)}
        ${items.length > 1 ? `
          <span class="stage-counter">${i + 1} / ${items.length}</span>
          <button type="button" class="stage-arrow prev" data-hero-step="-1" aria-label="${prevLbl}">${svgIcon('chevronLeft')}</button>
          <button type="button" class="stage-arrow next" data-hero-step="1" aria-label="${nextLbl}">${svgIcon('chevronRight')}</button>` : ''}`;
      stage.querySelectorAll('[data-hero-step]').forEach(b => b.addEventListener('click', () => {
        modalState.heroIdx = (modalState.heroIdx + Number(b.dataset.heroStep) + items.length) % items.length;
        renderHeroStage();
      }));
      const zoomBtn = stage.querySelector('.stage-zoom-btn');
      if (zoomBtn) {
        zoomBtn.addEventListener('click', () => openLightbox(items.map(s => ({ src: safeImgPath(s.src), caption: s.caption })), i, zoomBtn));
      }
      if (items.length > 1) {
        heroTimer = setInterval(() => {
          if (stage.matches(':hover') || stage.matches(':focus-within')) return;
          modalState.heroIdx = (modalState.heroIdx + 1) % items.length;
          renderHeroStage();
        }, 4500);
      }
    } else {
      stage.innerHTML = stageHtml(hm, d);
      bindFacades(stage);
    }
  }

  function renderActivityTiles() {
    const d = getData();
    const p = modalState.project;
    const wrap = document.getElementById('activityTiles');
    wrap.innerHTML = p.activities.map((a, i) => {
      const first = a.media[0];
      const st = a.stats && a.stats[0];
      const hasVideo = a.media.some(m => m.type !== 'img');
      return `
        <button type="button" class="activity-tile ${i === modalState.act ? 'active' : ''}" data-act="${i}" aria-pressed="${i === modalState.act}">
          <div class="tile-thumb">
            ${first ? `<img src="${mediaThumb(first)}" alt="${a.shortTitle}" loading="lazy" onerror="this.style.display='none'" />` : ''}
            <span class="tile-num">${String(i + 1).padStart(2, '0')}</span>
            <span class="tile-viewing">${d.modalLabels.viewing}</span>
            <span class="tile-media-count">${svgIcon(hasVideo ? 'play' : 'image')} ${a.media.length}</span>
          </div>
          <div class="tile-body">
            <span class="tile-title">${a.shortTitle}</span>
            <span class="tile-date">${a.date}</span>
            ${st ? `<span class="tile-stat"><strong>${st.value}</strong>${st.label}</span>` : ''}
          </div>
        </button>`;
    }).join('');
    wrap.querySelectorAll('.activity-tile').forEach(t => t.addEventListener('click', () => {
      modalState.act = Number(t.dataset.act);
      modalState.media = 0;
      renderActivityTiles();
      renderActivityDetail();
      document.getElementById('activityDetail').scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    }));
  }

  function renderActivityDetail() {
    const d = getData();
    const L = d.modalLabels;
    const p = modalState.project;
    const a = p.activities[modalState.act];
    const mi = Math.min(modalState.media, a.media.length - 1);
    const m = a.media[mi];
    const hasNext = modalState.act < p.activities.length - 1;
    const tableHtml = a.scheduleTable && a.scheduleTable.rows && a.scheduleTable.rows.length
      ? `<div class="ad-table-wrap">
          <table class="ad-schedule-table">
            <thead><tr>${a.scheduleTable.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${a.scheduleTable.rows.map(r => `<tr><td>${r.time}</td><td>${r.org}</td></tr>`).join('')}</tbody>
          </table>
        </div>`
      : '';
    const statsColsCls = a.stats && a.stats.length === 3 ? ' cols-3' : '';
    const U = d.ui || {};
    const prevLbl = escAttr(U.prevImage || 'Ảnh trước');
    const nextLbl = escAttr(U.nextImage || 'Ảnh sau');
    const imgWord = U.imageWord || 'Ảnh';
    const box = document.getElementById('activityDetail');
    box.innerHTML = `
      <div class="activity-detail">
        <div>
          <span class="ad-type">${String(modalState.act + 1).padStart(2, '0')} • ${a.type}</span>
          <h4 class="ad-title">${a.title}</h4>
          <div class="ad-date">${svgIcon('calendar')} ${a.date}</div>
          <p class="ad-desc">${a.desc}</p>
          ${a.stats && a.stats.length ? `<div class="ad-stats${statsColsCls}">${a.stats.map(s => `<div class="ad-stat"><strong>${s.value}</strong><span>${s.label}</span></div>`).join('')}</div>` : ''}
          ${a.links && a.links.length ? `<div class="ad-links">${a.links.map(l => `<a class="btn btn-subtle" href="${l.url}" target="_blank" rel="noopener noreferrer">${svgIcon('external')}<span>${l.label}</span></a>`).join('')}</div>` : ''}
          ${hasNext ? `<button type="button" class="btn btn-outline ad-next" id="nextActivityBtn">${L.nextActivity}: ${p.activities[modalState.act + 1].shortTitle} ${svgIcon('arrowRight')}</button>` : ''}
        </div>
        <div>
          <div class="media-stage" id="actStage">
            ${m ? stageHtml(m, d) : ''}
            ${a.media.length > 1 ? `
              <span class="stage-counter">${mi + 1} / ${a.media.length}</span>
              <button type="button" class="stage-arrow prev" data-media-step="-1" aria-label="${prevLbl}">${svgIcon('chevronLeft')}</button>
              <button type="button" class="stage-arrow next" data-media-step="1" aria-label="${nextLbl}">${svgIcon('chevronRight')}</button>` : ''}
          </div>
          ${a.media.length > 1 ? `<div class="thumb-strip">${a.media.map((x, k) => `
            <button type="button" class="thumb-btn ${k === mi ? 'active' : ''}" data-media="${k}" aria-label="${escAttr(x.caption || `${imgWord} ${k + 1}`)}">
              <img src="${mediaThumb(x)}" alt="" loading="lazy" onerror="this.style.display='none'" />
              ${x.type !== 'img' ? `<span class="mini-play">${svgIcon('play')}</span>` : ''}
            </button>`).join('')}</div>` : ''}
          ${tableHtml}
        </div>
      </div>`;

    const stage = document.getElementById('actStage');
    bindFacades(stage);
    const zoomBtn = stage.querySelector('.stage-zoom-btn');
    if (zoomBtn) {
      const imgs = a.media.filter(x => x.type === 'img');
      zoomBtn.addEventListener('click', () => openLightbox(imgs.map(x => ({ src: safeImgPath(x.src), caption: x.caption })), imgs.indexOf(m), zoomBtn));
    }
    stage.querySelectorAll('[data-media-step]').forEach(b => b.addEventListener('click', () => {
      modalState.media = (mi + Number(b.dataset.mediaStep) + a.media.length) % a.media.length;
      renderActivityDetail();
    }));
    box.querySelectorAll('.thumb-btn').forEach(b => b.addEventListener('click', () => {
      modalState.media = Number(b.dataset.media);
      renderActivityDetail();
    }));
    const nextBtn = document.getElementById('nextActivityBtn');
    if (nextBtn) nextBtn.addEventListener('click', () => {
      modalState.act += 1;
      modalState.media = 0;
      renderActivityTiles();
      renderActivityDetail();
    });
  }

  function closeProjectModal() {
    clearInterval(heroTimer);
    const modal = document.getElementById('caseModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    document.getElementById('modalBody').innerHTML = '';
    setBackgroundInert(false);
    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
      lastModalTrigger = null;
    }
  }

  /* ---------- Lightbox (with Focus Trap & Restore) ---------- */
  function openLightbox(list, idx, triggerEl) {
    lastLightboxTrigger = triggerEl || document.activeElement;
    lightboxList = list;
    lightboxIdx = Math.max(0, idx || 0);
    updateLightbox();
    const lb = document.getElementById('lightbox');
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    if (!document.getElementById('caseModal').classList.contains('open')) {
      setBackgroundInert(true);
    } else {
      document.getElementById('caseModal').inert = true;
    }
    document.getElementById('lightboxClose').focus();
  }
  function updateLightbox() {
    const it = lightboxList[lightboxIdx];
    if (!it) return;
    const img = document.getElementById('lightboxImg');
    img.src = it.src;
    img.alt = it.caption || '';
    document.getElementById('lightboxCaption').textContent = `${it.caption || ''}${lightboxList.length > 1 ? `  (${lightboxIdx + 1}/${lightboxList.length})` : ''}`;
    const multi = lightboxList.length > 1;
    document.getElementById('lightboxPrev').style.display = multi ? 'inline-flex' : 'none';
    document.getElementById('lightboxNext').style.display = multi ? 'inline-flex' : 'none';
  }
  function stepLightbox(n) {
    if (lightboxList.length < 2) return;
    lightboxIdx = (lightboxIdx + n + lightboxList.length) % lightboxList.length;
    updateLightbox();
  }
  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.getElementById('lightboxImg').src = BLANK_IMG;
    if (document.getElementById('caseModal').classList.contains('open')) {
      document.getElementById('caseModal').inert = false;
    } else {
      setBackgroundInert(false);
    }
    if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
      lastLightboxTrigger.focus();
      lastLightboxTrigger = null;
    }
  }

  /* ---------- Email Contact Dialog (Works even without OS default Mail client) ---------- */
  function copyTextSafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
  }

  function openEmailModal(triggerEl) {
    hideToast();
    lastEmailTrigger = triggerEl || document.activeElement;
    const d = getData();
    const U = d.ui || {};
    const email = d.profile.email;
    const subj = encodeURIComponent(U.emailSubject || `Trao đổi cơ hội hợp tác — ${d.profile.name}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subj}`;
    const mailtoUrl = `mailto:${email}?subject=${subj}`;

    const descHtml = U.emailModalDesc || `Chọn cách tiện nhất để gửi email cho <strong>${d.profile.name}</strong> (sao chép địa chỉ, mở trực tiếp Gmail trên trình duyệt, hoặc mở ứng dụng Mail trên máy).`;
    const copyLabel = U.copyLabel || 'Sao chép';
    const copiedLabel = U.copiedLabel || 'Đã sao chép';
    const copiedToast = (U.copiedToast || 'Đã sao chép địa chỉ {email}').replace('{email}', email);
    const openGmail = U.openGmail || 'Mở Gmail trên trình duyệt';
    const openMailApp = U.openMailApp || 'Mở ứng dụng Mail mặc định';

    const body = document.getElementById('emailModalBody');
    body.innerHTML = `
      <p class="email-dialog-desc">${descHtml}</p>
      <div class="email-address-box">
        <span class="email-address-text">${email}</span>
        <button type="button" class="email-copy-btn" id="copyEmailBtn">${svgIcon('copy')}<span>${copyLabel}</span></button>
      </div>
      <div class="email-actions">
        <a class="btn btn-primary" href="${gmailUrl}" target="_blank" rel="noopener noreferrer">${svgIcon('mail')}<span>${openGmail}</span>${svgIcon('external')}</a>
        <a class="btn btn-outline" href="${mailtoUrl}">${svgIcon('mail')}<span>${openMailApp}</span></a>
      </div>`;

    const copyBtn = document.getElementById('copyEmailBtn');
    copyBtn.addEventListener('click', () => {
      copyTextSafe(email).then(() => {
        copyBtn.classList.add('copied');
        copyBtn.innerHTML = `${svgIcon('check')}<span>${copiedLabel}</span>`;
        showToast(copiedToast);
      });
    });

    const modal = document.getElementById('emailModal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    setBackgroundInert(true);
    copyBtn.focus();
  }

  function closeEmailModal() {
    const modal = document.getElementById('emailModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    setBackgroundInert(false);
    if (lastEmailTrigger && typeof lastEmailTrigger.focus === 'function') {
      lastEmailTrigger.focus();
      lastEmailTrigger = null;
    }
  }

  /* ---------- Events ---------- */
  function syncLangButtons() {
    document.querySelectorAll('.lang-btn').forEach(b => {
      const active = b.dataset.lang === currentLang;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    let savedLang = null;
    try { savedLang = localStorage.getItem('portfolio_lang'); } catch (_) {}
    const initLang = (urlLang === 'en' || urlLang === 'vi') ? urlLang : savedLang;
    if (initLang && window.PORTFOLIO_DATA && window.PORTFOLIO_DATA[initLang] && window.PORTFOLIO_DATA[initLang].ready) {
      currentLang = initLang;
    }
    syncLangButtons();
    renderAll();
    initScrollSpy();

    coverTimer = setInterval(tickSlideshows, 3600);

    const caseMatch = window.location.hash.match(/^#case=([\w-]+)/);
    if (caseMatch) openProjectModal(caseMatch[1]);

    document.addEventListener('click', e => {
      const pauseBtn = e.target.closest('[data-slide-pause]');
      if (pauseBtn) {
        e.preventDefault();
        e.stopPropagation();
        const U = getData().ui || {};
        const ss = pauseBtn.closest('.slideshow');
        const paused = ss.dataset.paused !== '1';
        ss.dataset.paused = paused ? '1' : '0';
        pauseBtn.setAttribute('aria-pressed', String(paused));
        pauseBtn.setAttribute('aria-label', paused ? (U.resumeSlide || 'Tiếp tục chuyển ảnh') : (U.pauseSlide || 'Tạm dừng chuyển ảnh'));
        pauseBtn.innerHTML = svgIcon(paused ? 'play' : 'pause');
        return;
      }
      const dotBtn = e.target.closest('[data-slide-to]');
      if (dotBtn) {
        e.preventDefault();
        e.stopPropagation();
        const ss = dotBtn.closest('.slideshow');
        goToSlide(ss, Number(dotBtn.dataset.slideTo));
        return;
      }
      const emailTrigger = e.target.closest('[data-open-email]');
      if (emailTrigger) {
        e.preventDefault();
        openEmailModal(emailTrigger);
        return;
      }
      const trigger = e.target.closest('[data-open-project]');
      if (trigger) {
        e.preventDefault();
        openProjectModal(trigger.dataset.openProject, trigger);
        return;
      }
      const lb = e.target.closest('[data-lightbox-src]');
      if (lb) {
        openLightbox([{ src: safeImgPath(lb.dataset.lightboxSrc), caption: lb.dataset.lightboxCap }], 0, lb);
      }
    });

    document.addEventListener('keydown', e => {
      const card = e.target.closest && e.target.closest('.project-card');
      if (card && e.target === card && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        openProjectModal(card.dataset.openProject, card);
      }
    });

    // Language switch
    document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang === 'en' && !(window.PORTFOLIO_DATA.en && window.PORTFOLIO_DATA.en.ready)) {
        showToast('English version coming soon.');
        return;
      }
      if (lang === currentLang) return;
      currentLang = lang;
      try { localStorage.setItem('portfolio_lang', lang); } catch (_) {}
      syncLangButtons();
      renderAll();
      initScrollSpy();
      if (document.getElementById('caseModal').classList.contains('open') && modalState.project) {
        openProjectModal(modalState.project.id, lastModalTrigger);
      }
      if (document.getElementById('emailModal').classList.contains('open')) {
        openEmailModal(lastEmailTrigger);
      }
    }));

    // Mobile drawer (inert when closed + focus management)
    const drawer = document.getElementById('quickDrawer');
    const scrim = document.getElementById('drawerScrim');
    const menuBtn = document.getElementById('brandMenuBtn');
    const toggleDrawer = (open, restoreFocus) => {
      drawer.classList.toggle('open', open);
      drawer.inert = !open;
      scrim.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      if (open) {
        const firstLink = drawer.querySelector('a, button');
        if (firstLink) firstLink.focus();
      } else if (restoreFocus) {
        menuBtn.focus();
      }
    };
    menuBtn.addEventListener('click', () => toggleDrawer(!drawer.classList.contains('open'), false));
    document.getElementById('drawerCloseBtn').addEventListener('click', () => toggleDrawer(false, true));
    scrim.addEventListener('click', () => toggleDrawer(false, true));
    drawer.addEventListener('click', e => { if (e.target.tagName === 'A') toggleDrawer(false, false); });

    // Modal, Email Dialog & Lightbox listeners + global keyboard trap
    const modal = document.getElementById('caseModal');
    const emailModal = document.getElementById('emailModal');
    const lb = document.getElementById('lightbox');
    document.getElementById('modalCloseBtn').addEventListener('click', closeProjectModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeProjectModal(); });
    document.getElementById('emailModalClose').addEventListener('click', closeEmailModal);
    emailModal.addEventListener('click', e => { if (e.target === emailModal) closeEmailModal(); });
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightboxPrev').addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lightboxNext').addEventListener('click', () => stepLightbox(1));
    lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });

    document.addEventListener('keydown', e => {
      const lbOpen = lb.classList.contains('open');
      const emailOpen = emailModal.classList.contains('open');
      const modalOpen = modal.classList.contains('open');
      const drawerOpen = drawer.classList.contains('open');

      if (lbOpen) {
        trapFocus(lb, e);
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') stepLightbox(-1);
        else if (e.key === 'ArrowRight') stepLightbox(1);
        return;
      }
      if (emailOpen) {
        trapFocus(emailModal, e);
        if (e.key === 'Escape') closeEmailModal();
        return;
      }
      if (modalOpen) {
        trapFocus(modal, e);
        if (e.key === 'Escape') closeProjectModal();
        return;
      }
      if (drawerOpen) {
        trapFocus(drawer, e);
        if (e.key === 'Escape') toggleDrawer(false, true);
      }
    });
  });
})();
