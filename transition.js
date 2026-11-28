// Screen transition between home and the guide: a blue circle with the Neary logo covers the page,
// then opens up on the next one. Load this in <head> so the cover is in place before the page paints.
(() => {
  const KEY = 'neary-transition';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const veil = document.createElement('div');
  veil.className = 'veil';
  veil.setAttribute('aria-hidden', 'true');
  veil.innerHTML = '<div class="veil-in"><img src="Neary-logo.svg" alt=""><span class="veil-dots"><i></i><i></i><i></i></span></div>';
  document.documentElement.appendChild(veil);

  // storage can be unavailable (private mode etc.); the transition then only plays on the way out
  const flag = {
    set() { try { sessionStorage.setItem(KEY, '1'); } catch (e) {} },
    take() {
      try { const v = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); return v === '1'; }
      catch (e) { return false; }
    }
  };

  // arriving: start fully covered, then reveal
  if (flag.take()) {
    veil.classList.add('covered');
    addEventListener('DOMContentLoaded', () => setTimeout(() => veil.classList.replace('covered', 'leaving'), 350));
  }
  veil.addEventListener('transitionend', e => {
    if (e.target === veil && veil.classList.contains('leaving')) veil.className = 'veil';
  });

  // leaving: cover from the clicked point, then navigate
  addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    const samePage = url.pathname === location.pathname;
    if (samePage || !/(index|guide)\.html$|\/$/.test(url.pathname) || url.protocol !== location.protocol || url.host !== location.host) return;
    e.preventDefault();
    veil.style.setProperty('--x', (e.clientX || innerWidth / 2) + 'px');
    veil.style.setProperty('--y', (e.clientY || innerHeight / 2) + 'px');
    veil.className = 'veil entering';
    flag.set();
    setTimeout(() => { location.href = url.href; }, 650);
  });

  // coming back with the browser's back button restores the old page as it was, so clear the cover
  addEventListener('pageshow', e => { if (e.persisted) { veil.className = 'veil'; flag.take(); } });
})();
