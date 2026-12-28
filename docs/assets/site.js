// Pettotec site: closes the phone menu after a choice, on Esc and on a tap outside.
// Everything else works without scripts, except the hint about
// the Russian page (its script is in index.html). No analytics, no cookies.
const menu = document.querySelector('.menu');
if (menu) {
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { menu.open = false; }));
  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !menu.open) return;
    menu.open = false;
    menu.querySelector('summary').focus();
  });
}
