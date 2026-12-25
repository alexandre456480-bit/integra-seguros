const serviceHeader = document.querySelector('.site-header');
const serviceHero = document.querySelector('.hero, .institutional .intro');
const aboutHeroEnd = document.querySelector('.about-hero-end');

if (serviceHeader && (aboutHeroEnd || serviceHero)) {
  const heroObserver = new IntersectionObserver(([entry]) => {
    serviceHeader.classList.toggle('is-scrolled', !entry.isIntersecting);
  }, { rootMargin: '-72px 0px 0px 0px' });
  heroObserver.observe(aboutHeroEnd || serviceHero);
}
