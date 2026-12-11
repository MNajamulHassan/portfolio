// Page interactions: theme, clock, nav, reveal, filters, skill meters, form, command menu.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const EMAIL = 'M.Najamulhassan99@gmail.com';
const root = document.documentElement;

// ---------- Toast ----------
const toastEl = $('#toast');
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => toastEl.classList.remove('show'), 2200);
}
async function copy(text, label = 'Copied') {
  try { await navigator.clipboard.writeText(text); toast(`${label} ✓`); }
  catch { toast('Copy failed. Select it manually.'); }
}

// ---------- Theme ----------
function toggleTheme() {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', root.dataset.theme);
  dispatchEvent(new Event('themechange'));
}
$('#theme').addEventListener('click', toggleTheme);

// ---------- Live clock (Pakistan time) ----------
const clock = $('#clock');
const tick = () => { clock.textContent = 'Rawalpindi ' + new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit' }); };
tick(); setInterval(tick, 10_000);

// ---------- Nav: solid bar on scroll, active section, mobile menu ----------
const bar = $('#bar'), nav = $('#nav'), menu = $('#menu');
addEventListener('scroll', () => bar.classList.toggle('solid', scrollY > 10), { passive: true });
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('a', nav).forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main > section').forEach(s => spy.observe(s));

// ---------- Reveal on scroll ----------
const rev = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); }
}), { threshold: 0.12 });
$$('.reveal').forEach(el => rev.observe(el));

// ---------- Skill meters (5 segments, fill in on view) ----------
$$('.meter i').forEach(i => { i.innerHTML = '<b></b>'.repeat(5); });
const meters = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  $$('.meter i', e.target).forEach((i, r) => $$('b', i).forEach((b, k) => setTimeout(() => b.classList.toggle('f', k < +i.dataset.level), r * 80 + k * 60)));
  meters.unobserve(e.target);
}), { threshold: 0.4 });
$$('.meter').forEach(m => meters.observe(m));

// ---------- Live GitHub stats (falls back silently offline) ----------
fetch('https://api.github.com/users/MNajamulHassan')
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(u => { $('#repos').textContent = u.public_repos; $('#followers').textContent = u.followers; })
  .catch(() => { $('#followers').textContent = '—'; });

// ---------- Project filters ----------
$$('.filters button').forEach(btn => btn.addEventListener('click', () => {
  const f = btn.dataset.f;
  $$('.filters button').forEach(b => { b.classList.toggle('on', b === btn); b.setAttribute('aria-pressed', b === btn); });
  $$('.case, .more li').forEach(el => { el.hidden = f !== 'all' && !el.dataset.tags.split(' ').includes(f); });
}));

// ---------- Copy buttons ----------
$$('.copy').forEach(b => b.addEventListener('click', () => copy(b.dataset.copy)));

// ---------- Contact form ----------
const form = $('#form');
const rules = {
  name: v => v.trim().length >= 2 || 'Please enter your name.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Please enter a valid email.',
  message: v => v.trim().length >= 10 || 'A few more words, please (10+ characters).',
};
function check(input) {
  const res = rules[input.name](input.value), ok = res === true;
  input.closest('.field').classList.toggle('bad', !ok);
  $('.err', input.closest('.field')).textContent = ok ? '' : res;
  input.setAttribute('aria-invalid', !ok);
  return ok;
}
$$('input, textarea', form).forEach(i => i.addEventListener('blur', () => i.value && check(i)));
form.addEventListener('submit', e => {
  e.preventDefault();
  const inputs = $$('input, textarea', form);
  const bad = inputs.filter(i => !check(i));
  if (bad.length) return bad[0].focus();
  const { name, email, message } = Object.fromEntries(new FormData(form));
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Hello from ' + name)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`;
  toast('Opening your email app…');
  form.reset();
});

// ---------- Command menu (⌘K / Ctrl+K) ----------
const cmd = $('#cmd'), cmdIn = $('#cmdIn'), cmdList = $('#cmdList');
const go = id => () => $(id).scrollIntoView();
const actions = [
  ['Go to Home', 'section', go('#home')],
  ['Go to About', 'section', go('#about')],
  ['Go to Skills', 'section', go('#skills')],
  ['Go to Projects', 'section', go('#work')],
  ['Go to Contact', 'section', go('#contact')],
  ['Copy email address', 'action', () => copy(EMAIL, 'Email copied')],
  ['Copy phone number', 'action', () => copy('+923330864702', 'Phone copied')],
  ['Toggle dark mode', 'action', toggleTheme],
  ['Open GitHub', 'link', () => open('https://github.com/MNajamulHassan', '_blank', 'noopener')],
  ['Open LinkedIn', 'link', () => $('#linkedin').click()],
  ['Maze Brawl source', 'project', () => open('https://github.com/MNajamulHassan/brawl-online', '_blank', 'noopener')],
  ['Nexus source', 'project', () => open('https://github.com/MNajamulHassan/nexus', '_blank', 'noopener')],
  ['LyricWall source', 'project', () => open('https://github.com/MNajamulHassan/lyricwall', '_blank', 'noopener')],
];
let shown = actions, sel = 0;
function drawCmd() {
  const q = cmdIn.value.trim().toLowerCase();
  shown = actions.filter(([label]) => label.toLowerCase().includes(q));
  sel = Math.min(sel, Math.max(0, shown.length - 1));
  cmdList.innerHTML = shown.length
    ? shown.map(([label, kind], i) => `<li role="option" id="c${i}" aria-selected="${i === sel}" data-i="${i}"><span>${label}</span><span class="mono">${kind}</span></li>`).join('')
    : '<li><span class="dim">No results</span></li>';
  cmdIn.setAttribute('aria-activedescendant', shown.length ? 'c' + sel : '');
  cmdList.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
}
function openCmd() { cmdIn.value = ''; sel = 0; drawCmd(); cmd.showModal(); cmdIn.focus(); }
function run(i) { const a = shown[i]; if (!a) return; cmd.close(); a[2](); }
$('#cmdOpen').addEventListener('click', openCmd);
cmdIn.addEventListener('input', () => { sel = 0; drawCmd(); });
cmdIn.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % shown.length; drawCmd(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % shown.length; drawCmd(); }
  else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
});
cmdList.addEventListener('click', e => { const li = e.target.closest('[data-i]'); if (li) run(+li.dataset.i); });
cmd.addEventListener('click', e => { if (e.target === cmd) cmd.close(); }); // click on backdrop
addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmd.open ? cmd.close() : openCmd(); }
  if (e.key === 'Escape') setMenu(false);
});

$('#year').textContent = new Date().getFullYear();

/* ---------- screenshot lightbox ---------- */
const lb = document.getElementById('lightbox');
if (lb) {
  document.querySelectorAll('.gallery [data-full]').forEach(b => b.addEventListener('click', () => {
    const img = lb.querySelector('img');
    img.src = b.dataset.full; img.alt = b.querySelector('img').alt;
    lb.showModal();
  }));
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('[data-close]')) lb.close(); });
}
