window.SolarisCalculator = (() => {
  'use strict';

  function parseBrazilianNumber(value) {
    const clean = String(value).trim().replace(/^R\$\s*/, '');
    if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d+)?$/.test(clean)) return NaN;
    return Number(clean.replaceAll('.', '').replace(',', '.'));
  }

  function estimateSolar({ bill, tariff, percent, investment = null }) {
    if (![bill, tariff, percent].every(Number.isFinite) || bill <= 0 || tariff <= 0 ||
        percent < 0 || percent > 100 ||
        (investment !== null && (!Number.isFinite(investment) || investment < 0))) return null;

    const monthly = bill * (percent / 100);
    const result = {
      consumption: bill / tariff,
      monthly,
      annual: monthly * 12,
      remaining: bill - monthly,
      payback: investment !== null && monthly > 0 ? investment / monthly : null
    };
    return Object.values(result).every(value => value === null || Number.isFinite(value)) ? result : null;
  }

  return Object.freeze({ parseBrazilianNumber, estimateSolar });
})();
