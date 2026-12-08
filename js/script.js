'use strict';

const config = window.SOLARIS_CONFIG;
const { parseBrazilianNumber, estimateSolar } = window.SolarisCalculator;
const get = id => document.getElementById(id);
const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const decimal = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });
const editable = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const tariffFormat = new Intl.NumberFormat('pt-BR', {
  style: 'currency', currency: 'BRL', maximumFractionDigits: 6
});
const simulation = get('simulation');
const quote = get('quote');
const sim = simulation.elements;
const lead = quote.elements;
const menu = get('menu');
const navigation = get('navigation');
const messageDialog = get('message-dialog');
const whatsappNumber = config.whatsapp.replace(/\D/g, '');
const hasRecipient = /^[1-9]\d{7,14}$/.test(whatsappNumber);

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));

for (const uf of config.states) lead.state.add(new Option(uf, uf));
document.querySelectorAll('[data-segment]').forEach(link => {
  link.addEventListener('click', () => { lead.type.value = link.dataset.segment; });
});

function openMessage(message) {
  get('message-text').value = message;
  get('copy-status').textContent = '';
  get('message-note').textContent = hasRecipient
    ? 'Confira seus dados antes de abrir a conversa.'
    : 'Modo demonstração. O WhatsApp permite escolher um destinatário para a mensagem.';
  get('whatsapp-link').href = 'https://wa.me/' + (hasRecipient ? whatsappNumber : '') +
    '?text=' + encodeURIComponent(message);
  messageDialog.showModal();
}
get('copy-message').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(get('message-text').value);
    get('copy-status').textContent = 'Mensagem copiada.';
  } catch {
    get('message-text').focus();
    get('message-text').select();
    get('copy-status').textContent = 'Texto selecionado. Use o comando de copiar do seu dispositivo.';
  }
});
get('privacy-open').addEventListener('click', () => get('privacy').showModal());

function paybackLabel(value) {
  return value === null ? '—' : decimal.format(value) + ' meses';
}

function updateSimulation() {
  const bill = parseBrazilianNumber(sim.bill.value);
  const tariff = parseBrazilianNumber(sim.tariff.value);
  const percent = Number(sim.percent.value);
  const investment = sim.investment.value.trim() ? parseBrazilianNumber(sim.investment.value) : null;
  const result = estimateSolar({ bill, tariff, percent, investment });
  const fields = [
    [sim.bill, Number.isFinite(bill) && bill > 0],
    [sim.tariff, Number.isFinite(tariff) && tariff > 0],
    [sim.investment, investment === null || (Number.isFinite(investment) && investment >= 0)]
  ];
  fields.forEach(([field, valid]) => field.setAttribute('aria-invalid', String(!valid)));
  get('reduction').value = percent + '%';
  const error = get('sim-error');
  error.hidden = Boolean(result);
  error.textContent = result ? '' : 'Informe uma conta e uma tarifa positivas. Use vírgula para decimais e um investimento igual ou maior que zero.';
  get('monthly').textContent = result ? money.format(result.monthly) : '—';
  get('annual').textContent = result ? money.format(result.annual) : '—';
  get('consumption').textContent = result ? decimal.format(result.consumption) + ' kWh' : '—';
  get('payback').textContent = result ? paybackLabel(result.payback) : '—';
  get('current').textContent = result ? money.format(bill) : '—';
  get('future').textContent = result ? money.format(result.remaining) : '—';
  get('bar-current').setAttribute('width', result ? 400 : 0);
  get('bar-future').setAttribute('width', result ? 400 * (1 - percent / 100) : 0);
  get('send-simulation').disabled = !result;
  return result && { ...result, bill, tariff, percent, investment, type: sim.type.value };
}

sim.bill.value = editable.format(config.defaults.bill);
sim.tariff.value = String(config.defaults.tariff).replace('.', ',');
sim.percent.value = config.defaults.percent;
sim.type.value = config.defaults.type;
simulation.addEventListener('input', updateSimulation);
simulation.addEventListener('submit', event => event.preventDefault());
updateSimulation();
get('send-simulation').addEventListener('click', () => {
  const data = updateSimulation();
  if (!data) return;
  openMessage([
    'Olá! Gostaria de avaliar meu projeto com a Solaris Energia.', '',
    'Simulação ilustrativa',
    'Tipo de imóvel: ' + data.type,
    'Conta atual: ' + money.format(data.bill),
    'Tarifa: ' + tariffFormat.format(data.tariff) + '/kWh',
    'Redução estimada: ' + data.percent + '%',
    'Consumo mensal aproximado: ' + decimal.format(data.consumption) + ' kWh',
    'Despesa mensal estimada: ' + money.format(data.remaining),
    'Economia mensal: ' + money.format(data.monthly),
    'Economia anual: ' + money.format(data.annual),
    'Investimento: ' + (data.investment === null ? 'Não informado' : money.format(data.investment)),
    'Retorno simples: ' + paybackLabel(data.payback)
  ].join('\n'));
});

quote.addEventListener('input', event => {
  if (event.target.setCustomValidity) event.target.setCustomValidity('');
});
quote.addEventListener('submit', event => {
  event.preventDefault();
  const phone = lead.phone.value.trim();
  const digits = phone.replace(/\D/g, '');
  const local = digits.length >= 12 && digits.startsWith('55') ? digits.slice(2) : digits;
  const bill = parseBrazilianNumber(lead.bill.value);
  lead.name.setCustomValidity(lead.name.value.trim().length >= 2 ? '' : 'Informe seu nome.');
  lead.city.setCustomValidity(lead.city.value.trim().length >= 2 ? '' : 'Informe sua cidade.');
  lead.phone.setCustomValidity(/^\+?[\d ()-]+$/.test(phone) && /^[1-9]\d(?:9\d{8}|[2-5]\d{7})$/.test(local)
    ? '' : 'Informe um telefone brasileiro com DDD.');
  lead.bill.setCustomValidity(Number.isFinite(bill) && bill > 0 ? '' : 'Informe um valor positivo em reais.');
  if (!quote.reportValidity()) return;
  openMessage([
    'Olá! Gostaria de solicitar um orçamento à Solaris Energia.', '',
    'Nome: ' + lead.name.value.trim(),
    'WhatsApp: +55 ' + local,
    'Cidade/UF: ' + lead.city.value.trim() + '/' + lead.state.value,
    'Tipo de imóvel: ' + lead.type.value,
    'Conta média mensal: ' + money.format(bill),
    'Observações: ' + (lead.notes.value.trim() || 'Não informadas'),
    'Autorizo o contato sobre esta solicitação.'
  ].join('\n'));
});

const contacts = [];
if (hasRecipient) contacts.push(['WhatsApp', 'https://wa.me/' + whatsappNumber]);
if (config.email) contacts.push([config.email, 'mailto:' + config.email]);
for (const social of config.socialLinks) {
  if (/^https:\/\//i.test(social.url)) contacts.push([social.label, social.url]);
}
if (contacts.length) {
  get('contacts').replaceChildren(...contacts.map(([label, href]) => {
    const anchor = document.createElement('a');
    anchor.textContent = label;
    anchor.href = href;
    return anchor;
  }));
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.photo-card, .benefits article, .timeline li, .gallery figure').forEach(element => {
    observer.observe(element);
  });
}
