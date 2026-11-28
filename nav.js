// Top bar: shadow/border on scroll, and an underline that slides to the section being read
(() => {
  const nav = document.getElementById('nav');
  const list = nav.querySelector('[data-spy]');
  // only in-page links take part (links to other pages are skipped)
  const links = [...list.querySelectorAll('a[href^="#"]')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href')).closest('section'));
  const ink = list.appendChild(document.createElement('span'));
  ink.className = 'nav-ink';
  ink.setAttribute('aria-hidden', 'true');

  function update() {
    nav.classList.toggle('scrolled', scrollY > 8);
    let current = -1;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) current = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
    links.forEach((a, i) => a.classList.toggle('active', i === current));

    const link = links[current];
    if (!link) { ink.classList.remove('show'); return; }
    // when it first appears, place it directly under the link instead of sliding in from the edge
    if (!ink.classList.contains('show')) {
      ink.style.transition = 'none';
      move(link);
      ink.offsetWidth;
      ink.style.transition = '';
      ink.classList.add('show');
    } else move(link);
  }
  function move(link) {
    ink.style.width = link.offsetWidth + 'px';
    ink.style.transform = `translateX(${link.offsetLeft}px)`;
  }

  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  document.fonts.ready.then(update);
  update();
})();
