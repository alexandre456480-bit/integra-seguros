import { audiences, topics, whatsappMessage } from './contact-config.js';

const form = document.querySelector('#iniciar-contato');
const cards = [...document.querySelectorAll('[data-audience]')];
const topic = form.elements.assunto;
const phone = form.elements.telefone;
const review = document.querySelector('#revisar-mensagem');
const previousTopics = new Map();
let audience = 'pessoas';

function clearError(field) {
  field.removeAttribute('aria-invalid');
  document.getElementById(field.id + '-erro').textContent = '';
}

function hideReview() {
  review.hidden = true;
  review.querySelector('a').removeAttribute('href');
  review.querySelector('pre').textContent = '';
}

function selectAudience(value, initialTopic) {
  const oldTopic = topic.value;
  previousTopics.set(audience, oldTopic);
  audience = value;
  const profile = audiences[value];
  const business = value === 'empresas';
  cards.forEach(card => card.setAttribute('aria-pressed', String(card.dataset.audience === value)));
  document.querySelector('#perfil-atual').textContent = profile.label;
  for (const group of form.querySelectorAll('[data-context]')) {
    group.hidden = (group.dataset.context === 'empresa') !== business;
    for (const field of group.querySelectorAll('input, textarea')) {
      field.disabled = group.hidden;
      clearError(field);
    }
  }
  form.querySelector('label[for="nome"]').textContent = business ? 'Nome do responsável' : 'Nome completo';
  topic.replaceChildren(new Option('Selecione um assunto', ''), ...profile.topics.map(key => new Option(topics[key], key)));
  const preferred = initialTopic || previousTopics.get(value) || oldTopic;
  topic.value = profile.topics.includes(preferred) ? preferred : '';
  clearError(topic);
  hideReview();
}

function formatPhone() {
  const digits = phone.value.replace(/\D/g, '');
  if (phone.value.startsWith('+') || ![10, 11].includes(digits.length)) return;
  phone.value = '(' + digits.slice(0, 2) + ') ' + digits.slice(2, -4) + '-' + digits.slice(-4);
}

function validate(field) {
  const value = field.value.trim();
  if (field.required && !value) return field === topic ? 'Selecione o assunto de interesse.' : 'Preencha este campo.';
  if (field.validity.typeMismatch) return 'Informe um e-mail válido, como nome@dominio.com.br.';
  if (field === phone && !/^(?:\+55\s*)?(?:[\d\s().-]+)$/.test(value)) return 'Informe um telefone brasileiro com DDD.';
  if (field === phone && ![10, 11].includes(value.replace(/^\+55/, '').replace(/\D/g, '').length)) return 'Informe um telefone com DDD e 10 ou 11 dígitos.';
  return '';
}

cards.forEach(card => card.addEventListener('click', () => selectAudience(card.dataset.audience)));
phone.addEventListener('blur', formatPhone);
form.addEventListener('input', event => {
  if (event.target.hasAttribute('aria-invalid')) clearError(event.target);
  hideReview();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  hideReview();
  const fields = [...form.querySelectorAll('input, select, textarea')].filter(field => !field.disabled);
  let firstInvalid;
  for (const field of fields) {
    const error = validate(field);
    clearError(field);
    if (!error) continue;
    field.setAttribute('aria-invalid', 'true');
    document.getElementById(field.id + '-erro').textContent = error;
    firstInvalid ??= field;
  }
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const data = new FormData(form);
  const lines = [
    'Olá! Gostaria de conversar com a equipe da Íntegra Seguros.',
    'Nome: ' + data.get('nome').trim(),
    'Assunto: ' + topics[data.get('assunto')]
  ];
  for (const [name, label] of [['empresa', 'Empresa'], ['cargo', 'Cargo'], ['descricao', 'Contexto']]) {
    const detail = data.get(name)?.trim();
    if (detail) lines.push(label + ': ' + detail);
  }
  const message = lines.join('\n');
  review.querySelector('pre').textContent = message;
  review.querySelector('a').href = whatsappMessage(message);
  review.hidden = false;
  review.focus();
});

const requested = new URLSearchParams(location.search).get('assunto');
const preferred = {
  'seguros-para-medicos': 'medicos',
  'seguro-de-vida-coletivo': 'empresas',
  'protecao-equipes': 'empresas',
  'outras-empresariais': 'empresas'
};
selectAudience(Object.hasOwn(preferred, requested) ? preferred[requested] : 'pessoas', requested);
form.hidden = false;
cards.forEach(card => { card.disabled = false; });
