const serviceHeader = document.querySelector('.site-header');
const serviceHero = document.querySelector('.hero');

const heroObserver = new IntersectionObserver(([entry]) => {
  serviceHeader.classList.toggle('is-scrolled', !entry.isIntersecting);
}, { rootMargin: '-72px 0px 0px 0px' });

heroObserver.observe(serviceHero);
