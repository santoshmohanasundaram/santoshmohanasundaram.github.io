// Santosh Mohanasundaram — Portfolio interactions
document.documentElement.classList.add('js');

// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Nav: background on scroll + mobile menu ----------
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('nav-menu');

const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 20);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
};
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// ---------- Reveal on scroll ----------
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-in'));
}

// ---------- Project filters ----------
const filterBtns = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.projects .card');
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    projectCards.forEach((card) => {
      const cats = (card.dataset.cat || '').split(' ');
      const show = f === 'all' || cats.includes(f);
      card.classList.toggle('is-hidden', !show);
      if (show) card.classList.add('is-in');
    });
  });
});

// ---------- Hero: rotating wireframe icosahedron ----------
(() => {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Icosahedron geometry
  const t = (1 + Math.sqrt(5)) / 2;
  const verts = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];
  const edges = [];
  for (let i = 0; i < verts.length; i++) {
    for (let j = i + 1; j < verts.length; j++) {
      const d = Math.hypot(verts[i][0] - verts[j][0], verts[i][1] - verts[j][1], verts[i][2] - verts[j][2]);
      if (Math.abs(d - 2) < 0.01) edges.push([i, j]);
    }
  }

  // Floating particles
  const particles = Array.from({ length: 60 }, () => ({
    x: Math.random(), y: Math.random(), z: Math.random() * 0.8 + 0.2, s: Math.random() * 0.0004 + 0.0001,
  }));

  let w = 0, h = 0, dpr = 1;
  let mx = 0, my = 0, tmx = 0, tmy = 0;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    tmx = (e.clientX / window.innerWidth - 0.5) * 2;
    tmy = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  const rotate = ([x, y, z], ax, ay) => {
    const cy = Math.cos(ay), sy = Math.sin(ay);
    const cx = Math.cos(ax), sx = Math.sin(ax);
    const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
    const y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
    return [x1, y1, z2];
  };

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);

  const draw = (time) => {
    if (visible) {
      ctx.clearRect(0, 0, w, h);
      mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;

      // particles
      particles.forEach((p) => {
        if (!reduceMotion) p.y -= p.s;
        if (p.y < 0) p.y = 1;
        ctx.fillStyle = `rgba(94, 240, 255, ${0.12 + p.z * 0.35})`;
        ctx.fillRect(p.x * w + mx * 10 * p.z, p.y * h + my * 10 * p.z, 1.4 * p.z + 0.4, 1.4 * p.z + 0.4);
      });

      // icosahedron
      const wide = w > 900;
      const cxp = wide ? w * 0.76 : w * 0.5;
      const cyp = wide ? h * 0.45 : h * 0.3;
      const scale = wide ? Math.min(w, h) * 0.17 : Math.min(w, h) * 0.2;
      const tt = reduceMotion ? 0 : time * 0.00018;
      const ax = tt * 0.8 + my * 0.3;
      const ay = tt + mx * 0.4;

      const pts = verts.map((v) => {
        const [x, y, z] = rotate(v, ax, ay);
        const persp = 4 / (4 + z);
        return [cxp + x * scale * persp, cyp + y * scale * persp, z];
      });

      ctx.globalAlpha = wide ? 1 : 0.35;
      ctx.lineWidth = 1.2;
      edges.forEach(([a, b]) => {
        const depth = (pts[a][2] + pts[b][2]) / 2; // -t..t
        const alpha = 0.15 + (1 - (depth + t) / (2 * t)) * 0.65;
        const g = ctx.createLinearGradient(pts[a][0], pts[a][1], pts[b][0], pts[b][1]);
        g.addColorStop(0, `rgba(94, 240, 255, ${alpha})`);
        g.addColorStop(1, `rgba(139, 123, 255, ${alpha})`);
        ctx.strokeStyle = g;
        ctx.beginPath();
        ctx.moveTo(pts[a][0], pts[a][1]);
        ctx.lineTo(pts[b][0], pts[b][1]);
        ctx.stroke();
      });
      pts.forEach(([x, y, z]) => {
        const r = 2.4 - z * 0.5;
        ctx.fillStyle = 'rgba(232, 237, 244, 0.9)';
        ctx.beginPath(); ctx.arc(x, y, Math.max(r, 1), 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }
    if (!reduceMotion) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
})();
