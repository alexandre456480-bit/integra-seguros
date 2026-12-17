// Navegação por capítulos: aprimoramento progressivo; âncoras funcionam sem JS.
(() => {
  const chapterNav = document.querySelector('.about-chapters');
  if (!chapterNav) return;
  const links = [...chapterNav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(item => item.section);
  if (!sections.length) return;
  const header = document.querySelector('.site-header');
  let pending = false;
  let current = null;
  function sync() {
    pending = false;
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    const sticky = getComputedStyle(chapterNav).position === 'sticky';
    const threshold = headerHeight + (sticky ? chapterNav.offsetHeight : 0) + 28;
    let active = null;
    for (const item of sections) {
      if (item.section.getBoundingClientRect().top <= threshold) active = item;
    }
    if (active === current) return;
    current = active;
    for (const item of sections) {
      if (item === active) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    }
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(sync);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  window.addEventListener('hashchange', schedule);
  window.addEventListener('load', schedule, { once: true });
  sync();
})();
