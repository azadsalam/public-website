// Phone menu
const btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
btn.addEventListener('click', () => btn.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); btn.setAttribute('aria-expanded', false); }));

// "Show more" for any list with data-limit
document.querySelectorAll('[data-limit]').forEach(list => {
  const n = +list.dataset.limit, items = [...list.children];
  if (items.length <= n) return;
  items.slice(n).forEach(i => i.classList.add('is-hidden'));
  const b = document.createElement('button');
  b.className = 'show-more';
  const label = () => b.textContent = list.classList.contains('expanded') ? 'Show less' : `Show all ${items.length}`;
  label();
  b.onclick = () => { list.classList.toggle('expanded'); items.slice(n).forEach(i => i.classList.toggle('is-hidden')); label(); };
  list.after(b);
});

// "more" on clamped descriptions
document.querySelectorAll('.entry').forEach(e => {
  const p = e.querySelector('.clamp'), b = e.querySelector('.more-link');
  if (p && b) b.onclick = () => { p.classList.toggle('open'); b.textContent = p.classList.contains('open') ? 'less' : 'more'; };
});

// Old one-page links such as index.html#teaching now live on their own pages
const moved = { research:'research', experience:'experience', awards:'about', projects:'projects', teaching:'teaching', 'teaching-material':'teaching', 'students-projects':'teaching', leadership:'about', 'academic-projects':'projects', contact:'about' };
const old = location.hash.slice(1);
if (document.body.classList.contains('home') && moved[old]) location.replace(moved[old] + '.html#' + old);
