// Portfolio interactions: theme, nav, typing, reveal, counters, filters, form.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Theme toggle (remembered across visits)
const root = document.documentElement;
const themeBtn = $('#themeToggle');
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.setAttribute('aria-label', `Switch to ${t === 'dark' ? 'light' : 'dark'} theme`);
  localStorage.setItem('theme', t);
}
setTheme(localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

// Mobile menu
const menuBtn = $('#menuBtn');
const navLinks = $('#navLinks');
function toggleMenu(open = !navLinks.classList.contains('open')) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => toggleMenu());
$$('a', navLinks).forEach(a => a.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => e.key === 'Escape' && toggleMenu(false));

// Nav background, back-to-top button
const nav = $('#nav');
const toTop = $('#toTop');
addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', scrollY > 20);
  toTop.classList.toggle('show', scrollY > 600);
}, { passive: true });
toTop.addEventListener('click', () => scrollTo({ top: 0 }));

// Active nav link follows the section in view
const linkFor = id => $(`.nav-links a[href="#${id}"]`);
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    $$('.nav-links a').forEach(a => a.classList.remove('active'));
    linkFor(e.target.id)?.classList.add('active');
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => sectionObserver.observe(s));

// Typing effect for roles
const roles = ['software engineer', 'game developer', 'flutter developer', 'full-stack tinkerer'];
const typed = $('#typed');
if (!reduceMotion) {
  let r = 0, i = roles[0].length, deleting = true;
  (function tick() {
    const word = roles[r];
    i += deleting ? -1 : 1;
    typed.textContent = word.slice(0, i);
    let delay = deleting ? 45 : 90;
    if (!deleting && i === word.length) { deleting = true; delay = 1800; }
    else if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
    setTimeout(tick, delay);
  })();
}

// Reveal on scroll (also triggers skill bars)
const revealer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealer.unobserve(e.target); }
  });
}, { threshold: 0.15 });
$$('.reveal').forEach(el => revealer.observe(el));

// Count-up stats
const counter = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, start = performance.now(), dur = reduceMotion ? 0 : 1200;
    (function step(now) {
      const p = dur ? Math.min((now - start) / dur, 1) : 1;
      el.textContent = Math.round(to * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(step);
    })(start);
    counter.unobserve(el);
  });
});
$$('.counter').forEach(el => counter.observe(el));

// Project filters
$$('.filter').forEach(btn => btn.addEventListener('click', () => {
  $$('.filter').forEach(b => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-pressed', b === btn); });
  const f = btn.dataset.filter;
  $$('.project').forEach(p => p.classList.toggle('hidden', f !== 'all' && !p.dataset.tags.split(' ').includes(f)));
}));

// Toast + copy buttons
const toast = $('#toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}
$$('.copy').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); showToast('Copied to clipboard'); }
  catch { showToast('Copy failed: select and copy manually'); }
}));

// Contact form: validate, then open the visitor's email app
const form = $('#contactForm');
const rules = {
  name: v => v.trim().length >= 2 || 'Please enter your name.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Please enter a valid email address.',
  message: v => v.trim().length >= 10 || 'Message should be at least 10 characters.',
};
function check(input) {
  const res = rules[input.name](input.value);
  const field = input.closest('.field');
  field.classList.toggle('invalid', res !== true);
  $('.error', field).textContent = res === true ? '' : res;
  input.setAttribute('aria-invalid', res !== true);
  return res === true;
}
$$('input, textarea', form).forEach(i => i.addEventListener('blur', () => check(i)));
form.addEventListener('submit', e => {
  e.preventDefault();
  const inputs = $$('input, textarea', form);
  const ok = inputs.map(check).every(Boolean);
  if (!ok) { inputs.find(i => i.getAttribute('aria-invalid') === 'true').focus(); return; }
  const { name, email, message } = Object.fromEntries(new FormData(form));
  const body = `${message}\n\n— ${name} (${email})`;
  location.href = `mailto:M.Najamulhassan99@gmail.com?subject=${encodeURIComponent('Portfolio enquiry from ' + name)}&body=${encodeURIComponent(body)}`;
  showToast('Opening your email app…');
  form.reset();
});

$('#year').textContent = new Date().getFullYear();
