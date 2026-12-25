export const whatsapp = 'https://wa.me/5562991699595';
export const whatsappMessage = message => whatsapp + '?text=' + encodeURIComponent(message);

export const audiences = {
  pessoas: {
    label: 'Pessoas e famílias',
    topics: ['seguro-de-vida', 'protecao-de-renda', 'seguros-para-medicos', 'revisao', 'outras']
  },
  medicos: {
    label: 'Médicos e profissionais da saúde',
    topics: ['seguros-para-medicos', 'protecao-de-renda', 'seguro-de-vida', 'revisao', 'outras']
  },
  empresas: {
    label: 'Clínicas e empresas',
    topics: ['seguro-de-vida-coletivo', 'protecao-equipes', 'outras-empresariais']
  }
};

export const topics = {
  'seguro-de-vida': 'Seguro de vida',
  'protecao-de-renda': 'Proteção de renda',
  'seguros-para-medicos': 'Seguros para médicos',
  revisao: 'Revisão de seguro existente',
  outras: 'Outras informações',
  'seguro-de-vida-coletivo': 'Seguro de vida coletivo',
  'protecao-equipes': 'Proteção para equipes',
  'outras-empresariais': 'Outras necessidades empresariais'
};
