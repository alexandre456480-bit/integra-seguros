const servicesMenu = document.querySelector('.services-menu');
const mobileToggle = document.querySelector('.mobile-nav-toggle');

if (servicesMenu && mobileToggle) {
  const servicesTrigger = servicesMenu.querySelector('summary');
  const header = mobileToggle.closest('header');
  const nav = document.getElementById(mobileToggle.getAttribute('aria-controls'));
  const mobile = matchMedia('(max-width: 700px)');

  function setMobileMenu(open) {
    header.dataset.mobileMenu = open ? 'open' : 'closed';
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute('aria-label', open ? 'Fechar navegação' : 'Abrir navegação');
    if (!open) servicesMenu.open = false;
  }

  setMobileMenu(false);
  mobileToggle.addEventListener('click', () => setMobileMenu(header.dataset.mobileMenu !== 'open'));
  mobile.addEventListener('change', () => setMobileMenu(false));

  document.addEventListener('click', event => {
    const navigationLink = event.target.closest('a');
    if (!servicesMenu.contains(event.target) || event.target.closest('.services-menu-list a')) {
      servicesMenu.open = false;
    }
    if (header.dataset.mobileMenu === 'open' &&
        (!header.contains(event.target) || nav.contains(navigationLink))) {
      const focusWasInMenu = nav.contains(document.activeElement);
      setMobileMenu(false);
      if (navigationLink && focusWasInMenu) mobileToggle.focus();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (servicesMenu.open) {
      servicesMenu.open = false;
      servicesTrigger.focus();
    } else if (header.dataset.mobileMenu === 'open') {
      setMobileMenu(false);
      mobileToggle.focus();
    }
  });
}
