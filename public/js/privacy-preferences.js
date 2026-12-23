const key = 'integra-privacy';
const version = 1;
let choice = readChoice();

function readChoice() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.version === version && typeof saved.maps === 'boolean') return saved.maps;
  } catch { /* Keep the default when storage is unavailable. */ }
  return null;
}

function setChoice(maps) {
  choice = maps;
  try {
    localStorage.setItem(key, JSON.stringify({ version, maps }));
  } catch { /* The choice still applies to the current page. */ }
  render();
}

const maps = document.querySelectorAll('[data-map-src]');
const preference = document.querySelector('[data-map-preference]');

function render() {
  for (const map of maps) {
    if (choice !== true) map.querySelector('iframe')?.remove();
    const active = Boolean(map.querySelector('iframe'));
    const button = map.querySelector('button');
    button.textContent = active ? 'Desativar mapa' : 'Carregar mapa do Google';
    button.setAttribute('aria-expanded', String(active));
  }
  if (preference) {
    const option = preference.querySelector('input');
    option.checked = choice === true;
    preference.querySelector('[role="status"]').textContent = choice === null
      ? 'Nenhuma preferência registrada.'
      : choice ? 'Mapa permitido quando você solicitar.' : 'Mapa bloqueado até uma nova solicitação.';
  }
}

for (const map of maps) {
  const button = map.querySelector('button');
  button.hidden = false;
  button.addEventListener('click', () => {
    if (map.querySelector('iframe')) {
      setChoice(false);
      return;
    }
    setChoice(true);
    const iframe = document.createElement('iframe');
    iframe.title = 'Localização da Íntegra Seguros no Google Maps';
    iframe.referrerPolicy = 'no-referrer';
    iframe.allowFullscreen = true;
    iframe.src = map.dataset.mapSrc;
    map.querySelector('.map-content').append(iframe);
    render();
  });
}

if (preference) {
  preference.hidden = false;
  preference.querySelector('[data-allow]').addEventListener('click', () => setChoice(true));
  preference.querySelector('[data-reject]').addEventListener('click', () => setChoice(false));
  preference.querySelector('[data-save]').addEventListener('click', () => setChoice(preference.querySelector('input').checked));
}

addEventListener('storage', event => {
  if (event.key === key || event.key === null) {
    choice = readChoice();
    render();
  }
});
render();
