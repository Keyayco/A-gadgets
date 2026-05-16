// Year
document.getElementById('yr').textContent = new Date().getFullYear();

// Mouse-reactive light + parallax
const hero = document.querySelector('[data-mouse]');
if (hero) {
  const parallax = hero.querySelector('[data-parallax]');
  hero.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    hero.style.setProperty('--lx', (e.clientX - r.left) + 'px');
    hero.style.setProperty('--ly', (e.clientY - r.top) + 'px');
    if (parallax) parallax.style.transform = `translate(${x * 30}px, calc(-50% + ${y * 30}px))`;
  });
}

// Intersection reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 6) * 80 + 'ms';
  io.observe(el);
});

// Smooth nav active link (lightweight)
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {}));
