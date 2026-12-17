const aboutSteps = document.querySelector('.about-steps');

const stepsObserver = new IntersectionObserver(([entry], observer) => {
  if (entry.isIntersecting) {
    aboutSteps.classList.add('is-visible');
    observer.disconnect();
  }
}, { threshold: 0.25 });
stepsObserver.observe(aboutSteps);
