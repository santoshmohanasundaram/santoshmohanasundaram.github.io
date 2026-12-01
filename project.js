// Builds a project page from window.PROJECTS (projects.js).
// URL: project.html?p=<slug>, e.g. project.html?p=atm
(function () {
  var projects = window.PROJECTS || [];
  var main = document.getElementById('main');
  var slug = new URLSearchParams(location.search).get('p');
  var index = projects.findIndex(function (p) { return p.slug === slug; });
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var ICON_PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>';
  var ICON_EXPAND = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var ICON_MUTED = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor"/><path d="M11 6l4 4M15 6l-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  var ICON_SOUND = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6h2.5L8 3v10L4.5 10H2z" fill="currentColor"/><path d="M10.5 5.5a3.5 3.5 0 0 1 0 5M12.5 3.5a6.3 6.3 0 0 1 0 9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';

  if (index < 0) {
    document.title = 'Project not found — Santosh Mohanasundaram';
    main.innerHTML =
      '<div class="container pj-missing">' +
        '<p class="kicker">404</p>' +
        '<h1>That project doesn\'t exist</h1>' +
        '<p class="muted">The link may be mistyped. Every project is listed on the home page.</p>' +
        '<p><a class="btn" href="index.html#projects">See all projects</a></p>' +
      '</div>';
    return;
  }

  var p = projects[index];
  var prev = projects[(index - 1 + projects.length) % projects.length];
  var next = projects[(index + 1) % projects.length];
  document.title = p.title + ' — Santosh Mohanasundaram';
  var desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', p.short);

  // The first video plays in the hero; everything else goes in the gallery.
  var heroVideo = null;
  for (var k = 0; k < p.media.length; k++) { if (p.media[k].type === 'video') { heroVideo = p.media[k]; break; } }
  var viewer = heroVideo ? [heroVideo].concat(p.media.filter(function (m) { return m !== heroVideo; })) : p.media.slice();
  var gallery = viewer.slice(heroVideo ? 1 : 0);

  // ---------- Hero ----------
  var facts = [
    ['Role', p.role],
    ['Timeline', p.period],
    [p.org ? 'With' : 'Where', p.org || p.place],
    ['Built with', p.tags.slice(0, 4).join(' · ')]
  ];

  var stage =
    '<figure class="pj-stage' + (heroVideo ? ' has-video' : '') + '" id="pj-stage">' +
      '<img class="pj-stage__cover" src="' + esc(p.cover) + '" alt="' + esc(p.coverAlt) + '" style="view-transition-name: cover-' + esc(p.slug) + '">' +
      (heroVideo
        ? '<video class="pj-stage__video" id="pj-hero-video" muted loop playsinline preload="auto"' + (reduceMotion ? '' : ' autoplay') + ' aria-label="' + esc(heroVideo.caption) + '"><source src="' + esc(heroVideo.src) + '" type="video/mp4"></video>'
        : '') +
      '<div class="pj-stage__ui">' +
        (heroVideo && heroVideo.audio
          ? '<button class="pj-chip pj-sound" id="pj-sound" type="button" aria-pressed="false">' + ICON_MUTED + '<span>Sound on</span></button>'
          : heroVideo
            ? '<span class="pj-chip"><span class="pj-live" aria-hidden="true"></span>Demo clip</span>'
            : '<span></span>') +
        (viewer.length
          ? '<button class="pj-chip" type="button" data-open="0">' + ICON_EXPAND + (heroVideo ? 'Watch full screen' : 'View photos') + '</button>'
          : '') +
      '</div>' +
    '</figure>';

  var hero =
    '<section class="pj-hero">' +
      '<div class="container">' +
        '<nav class="pj-crumbs" aria-label="Breadcrumb">' +
          '<a class="pj-back" href="index.html#' + (p.section === 'work' ? 'work' : 'projects') + '">← ' + (p.section === 'work' ? 'Selected work' : 'All projects') + '</a>' +
          '<span class="sep" aria-hidden="true">/</span><span>' + esc(p.meta.split(' · ').pop()) + '</span>' +
        '</nav>' +
        '<div class="pj-head">' +
          '<div><p class="kicker">' + esc(p.meta) + '</p>' +
            (p.status ? '<p class="card__status pj-status"><span class="card__status-dot" aria-hidden="true"></span>' + esc(p.status) + '</p>' : '') +
            '<h1>' + esc(p.title) + '</h1></div>' +
          '<div><p class="lead">' + esc(p.summary) + '</p>' +
            '<ul class="tags">' + p.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
        '</div>' +
        stage +
        '<dl class="pj-facts">' + facts.map(function (f) {
          return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
        }).join('') + '</dl>' +
      '</div>' +
    '</section>';

  // ---------- Body ----------
  var highlights = p.highlights.length
    ? '<div class="pj-highlights">' + p.highlights.map(function (h) {
        return '<div class="pj-hl reveal"><strong>' + esc(h[0]) + '</strong><span>' + esc(h[1]) + '</span></div>';
      }).join('') + '</div>'
    : '';

  var sections = p.sections.map(function (s) {
    var inner = (s.body || []).map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
      (s.bullets ? '<ul>' + s.bullets.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' : '');
    return '<section class="pj-sec reveal"><h2>' + esc(s.title) + '</h2><div>' + inner + '</div></section>';
  }).join('');

  if (p.specs.length) {
    sections += '<section class="pj-sec reveal"><h2>Specifications</h2><dl class="pj-specs">' +
      p.specs.map(function (s) { return '<div><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd></div>'; }).join('') +
      '</dl></section>';
  }

  var galleryHtml = '';
  if (gallery.length) {
    var vids = gallery.filter(function (m) { return m.type === 'video'; }).length;
    var pics = gallery.length - vids;
    var count = [vids ? vids + ' video' + (vids > 1 ? 's' : '') : '', pics ? pics + ' photo' + (pics > 1 ? 's' : '') : ''].filter(Boolean).join(' · ');
    galleryHtml =
      '<section class="pj-gallery-wrap">' +
        '<div class="pj-gallery-head reveal"><h2>Gallery</h2><span>' + count + '</span></div>' +
        '<div class="pj-gallery">' + gallery.map(function (m, gi) {
          var vi = gi + (heroVideo ? 1 : 0);
          var tall = m.h > m.w * 1.1 ? ' pj-item--tall' : '';
          var media = m.type === 'video'
            ? '<video muted loop playsinline preload="none" poster="' + esc(m.poster) + '" width="' + m.w + '" height="' + m.h + '" data-autoplay><source src="' + esc(m.src) + '" type="video/mp4"></video>' +
              '<span class="pj-chip">' + ICON_PLAY + (m.audio ? 'Video · sound' : 'Video') + '</span>'
            : '<img src="' + esc(m.src) + '" alt="' + esc(m.alt || m.caption) + '" width="' + m.w + '" height="' + m.h + '" loading="lazy" decoding="async">';
          return '<figure class="pj-item reveal' + tall + '">' +
            '<button class="pj-item__btn" type="button" data-open="' + vi + '" aria-label="Open: ' + esc(m.caption) + '">' + media +
              '<span class="pj-chip pj-zoom">' + ICON_EXPAND + 'Expand</span></button>' +
            '<figcaption>' + esc(m.caption) + '</figcaption></figure>';
        }).join('') + '</div>' +
      '</section>';
  }

  function navCard(q, label, cls) {
    return '<a class="' + cls + '" href="project.html?p=' + esc(q.slug) + '">' +
      '<img src="' + esc(q.cover) + '" alt="" loading="lazy" style="view-transition-name: cover-' + esc(q.slug) + '">' +
      '<p class="kicker">' + label + '</p><h3>' + esc(q.title) + '</h3></a>';
  }
  var nav = projects.length > 1
    ? '<nav class="pj-next" aria-label="More projects">' +
        navCard(prev, '← Previous', 'pj-next--prev') +
        navCard(next, 'Next →', 'pj-next--next') +
      '</nav>'
    : '';

  main.innerHTML = hero +
    '<div class="pj-body"><div class="container">' + highlights + sections + galleryHtml + nav + '</div></div>';

  // ---------- Hero video ----------
  var stageEl = document.getElementById('pj-stage');
  var heroEl = document.getElementById('pj-hero-video');
  if (heroEl) {
    heroEl.addEventListener('playing', function () { stageEl.classList.add('is-playing'); });
    // Browsers only autoplay muted video, so sound is opt-in with this button.
    var soundBtn = document.getElementById('pj-sound');
    if (soundBtn) {
      soundBtn.addEventListener('click', function () {
        heroEl.muted = !heroEl.muted;
        if (!heroEl.muted) { heroEl.play().catch(function () {}); }
        soundBtn.setAttribute('aria-pressed', String(!heroEl.muted));
        soundBtn.innerHTML = (heroEl.muted ? ICON_MUTED : ICON_SOUND) + '<span>' + (heroEl.muted ? 'Sound on' : 'Sound off') + '</span>';
      });
    }
    if (!reduceMotion) { var pr = heroEl.play(); if (pr && pr.catch) pr.catch(function () {}); }
    // Pause the hero clip when it scrolls out of view to save battery.
    if ('IntersectionObserver' in window && !reduceMotion) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { heroEl.play().catch(function () {}); } else { heroEl.pause(); } });
      }, { threshold: 0.2 }).observe(heroEl);
    }
  }

  // Gallery clips play silently while on screen.
  var clips = main.querySelectorAll('video[data-autoplay]');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var clipIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(function () {}); } else { v.pause(); }
      });
    }, { threshold: 0.35 });
    clips.forEach(function (v) { clipIO.observe(v); });
  }

  // ---------- Lightbox ----------
  var lb = document.getElementById('lightbox');
  var lbMedia = document.getElementById('lb-media');
  var lbCap = document.getElementById('lb-cap');
  var lbCount = document.getElementById('lb-count');
  var lbPrev = document.getElementById('lb-prev');
  var lbNext = document.getElementById('lb-next');
  var current = 0;

  function show(i) {
    current = (i + viewer.length) % viewer.length;
    var m = viewer[current];
    lbMedia.innerHTML = m.type === 'video'
      // Opened by a click, so the browser lets it play with sound.
      ? '<video controls autoplay playsinline' + (m.audio ? '' : ' muted') + ' poster="' + esc(m.poster) + '"><source src="' + esc(m.src) + '" type="video/mp4"></video>'
      : '<img src="' + esc(m.src) + '" alt="' + esc(m.alt || m.caption) + '">';
    lbCap.textContent = m.caption;
    lbCount.textContent = viewer.length > 1 ? (current + 1) + ' / ' + viewer.length : '';
    lbPrev.hidden = lbNext.hidden = viewer.length < 2;
  }
  function open(i) {
    if (!lb || typeof lb.showModal !== 'function') { window.open(viewer[i].src, '_blank'); return; }
    if (heroEl) heroEl.pause();
    show(i);
    lb.showModal();
  }
  function close() { lb.close(); }

  main.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open]');
    if (t) { e.preventDefault(); open(Number(t.getAttribute('data-open'))); }
  });
  if (lb) {
    document.getElementById('lb-close').addEventListener('click', close);
    lbPrev.addEventListener('click', function () { show(current - 1); });
    lbNext.addEventListener('click', function () { show(current + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === lbMedia) close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
    lb.addEventListener('close', function () {
      lbMedia.innerHTML = '';
      if (heroEl && !reduceMotion) heroEl.play().catch(function () {});
    });
  }
})();
