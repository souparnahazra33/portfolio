/* Portfolio interactions: vanilla JS only */
document.documentElement.classList.add('js');

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const toTop = document.getElementById('toTop');
const links = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');

/* --- Mobile menu --- */
function setMenu(open) {
  navMenu.classList.toggle('open', open);
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
}
hamburger.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* --- Scroll state: sticky shadow, active link, scroll-to-top --- */
function onScroll() {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 10);
  toTop.classList.toggle('show', y > 500);
  let current = 'home';
  sections.forEach(s => { if (y >= s.offsetTop - 120) current = s.id; });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* --- Scroll reveal + skill bars --- */
const revealEls = document.querySelectorAll('.reveal');
function fillBar(el) {
  const bar = el.querySelector('.bar i');
  if (bar) bar.style.width = el.dataset.level + '%';
}
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('visible');
      fillBar(en.target);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => { el.classList.add('visible'); fillBar(el); });
}

/* --- Contact form validation (no backend: opens the visitor's email app) --- */
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
const rules = {
  name:    v => v.trim().length >= 2 || 'Enter your full name.',
  email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email address.',
  subject: v => v.trim().length >= 3 || 'Enter a subject (at least 3 characters).',
  message: v => v.trim().length >= 10 || 'Write a message of at least 10 characters.'
};
function check(input) {
  const res = rules[input.name](input.value);
  const field = input.closest('.field');
  field.classList.toggle('invalid', res !== true);
  field.querySelector('.err').textContent = res === true ? '' : res;
  return res === true;
}
form.querySelectorAll('input,textarea').forEach(i => i.addEventListener('blur', () => check(i)));
form.addEventListener('submit', e => {
  e.preventDefault();
  statusEl.textContent = '';
  const ok = [...form.querySelectorAll('input,textarea')].map(check).every(Boolean);
  if (!ok) { statusEl.textContent = 'Fix the highlighted fields and try again.'; return; }
  const d = new FormData(form);
  const body = encodeURIComponent(d.get('message') + '\n\nFrom: ' + d.get('name') + ' (' + d.get('email') + ')');
  statusEl.textContent = 'This site has no mail server, so your email app will open with the message filled in.';
  window.location.href = 'mailto:souparnahazra33@gmail.com?subject=' + encodeURIComponent(d.get('subject')) + '&body=' + body;
});

/* --- Hero: soft violet glow follows the pointer --- */
const heroEl = document.getElementById('home');
const glow = document.getElementById('glow');
heroEl.addEventListener('pointermove', e => {
  const r = heroEl.getBoundingClientRect();
  glow.style.left = (e.clientX - r.left) + 'px';
  glow.style.top = (e.clientY - r.top) + 'px';
});
