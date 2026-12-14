// Dents de l'engrenage en filigrane
const teeth = document.getElementById('teeth');
if (teeth) {
  const z = 24, rIn = 78, rOut = 90, cx = 110, cy = 110;
  let d = '';
  for (let i = 0; i < z; i++) {
    const a = (i / z) * Math.PI * 2, w = Math.PI / z * 0.55;
    const p = (r, t) => `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
    d += `M${p(rIn, a - w)} L${p(rOut, a - w * 0.6)} L${p(rOut, a + w * 0.6)} L${p(rIn, a + w)} `;
  }
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  teeth.appendChild(path);
  const base = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  base.setAttribute('cx', cx); base.setAttribute('cy', cy); base.setAttribute('r', rIn);
  teeth.appendChild(base);
}

// Menu mobile
const toggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
toggle.addEventListener('click', () => {
  const open = sidebar.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
sidebar.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener('click', () => {
    sidebar.classList.remove('open');
    toggle.setAttribute('aria-expanded', false);
  })
);

// Lien actif selon la section visible
const links = [...document.querySelectorAll('.nav-list a')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(s => observer.observe(s));
