// Pettotec site: screen switcher under the phone and the "page in Russian" hint.
// No analytics, no cookies; the hint's dismissal is kept in this browser only (localStorage).
document.documentElement.classList.add('js');

document.querySelectorAll('.stage').forEach(stage => {
  const imgs = stage.querySelectorAll('.phone img');
  const tabs = stage.querySelectorAll('.tabs [role="tab"]');
  tabs.forEach((tab, i) => tab.addEventListener('click', () => {
    tabs.forEach(t => t.setAttribute('aria-selected', String(t === tab)));
    imgs.forEach((img, j) => img.classList.toggle('on', j === i));
  }));
});

const hint = document.querySelector('.lang-hint');
if (hint) {
  const key = 'pettotec-lang-hint';
  const wantsRu = (navigator.languages || [navigator.language]).some(l => /^ru\b/i.test(l || ''));
  let dismissed = false;
  try { dismissed = localStorage.getItem(key) === 'off'; } catch (e) { /* storage blocked: show anyway */ }
  if (wantsRu && !dismissed) hint.hidden = false;
  hint.querySelector('button').addEventListener('click', () => {
    hint.hidden = true;
    try { localStorage.setItem(key, 'off'); } catch (e) { /* storage blocked */ }
  });
}
