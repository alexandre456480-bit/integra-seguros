const toc = document.querySelector('[data-policy-toc]');
if (toc) {
  const compact = matchMedia('(max-width: 700px)');
  const update = () => { toc.open = !compact.matches; };
  update();
  compact.addEventListener('change', update);
}
