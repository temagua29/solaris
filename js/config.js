'use strict';
window.SOLARIS_CONFIG = Object.freeze({
  whatsapp: '', // Número comercial com código do país, DDD e número. Ex.: 55 + DDD + número.
  email: '',
  socialLinks: [], // Objetos com label e url HTTPS.
  defaults: Object.freeze({ bill: 650, tariff: 0.95, percent: 65, type: 'Residencial' }),
  states: 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ')
});
