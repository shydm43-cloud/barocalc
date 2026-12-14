/* 예금·적금 이자 계산 (단리·월복리, 세후)
   근거: 소득세법 §129①1호(이자소득 14%), 지방세법 §103의13(소득세의 10% → 1.4%),
        농어촌특별세법 §5(세금우대 9% + 농특세 0.5% = 9.5%),
        조세특례제한법 §88의2(비과세종합저축 5천만원, 2028.12.31.까지) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcSavings = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var TAX = {
    general: { label: '일반과세 15.4%', rate: 15.4 },
    prefer: { label: '세금우대 9.5%', rate: 9.5 },
    coop2026: { label: '조합예탁금 5.9%(2026년 가입)', rate: 5.9 },
    none: { label: '비과세 0%', rate: 0 }
  };

  function floorUnit(v, u) { return Math.floor(v / u + 1e-9) * u; }

  function taxOf(interest, type) {
    if (type === 'none' || interest <= 0) return { income: 0, local: 0, total: 0 };
    if (type === 'general') {
      var income = floorUnit(interest * 0.14, 10);
      var local = floorUnit(income * 0.1, 10);
      return { income: income, local: local, total: income + local };
    }
    if (type === 'prefer') {
      var inc = floorUnit(interest * 0.09, 10);
      var farm = floorUnit(interest * 0.005, 10);
      return { income: inc, local: farm, total: inc + farm };
    }
    if (type === 'coop2026') {
      var inc2 = floorUnit(interest * 0.05, 10);
      var farm2 = floorUnit(interest * 0.009, 10);
      return { income: inc2, local: farm2, total: inc2 + farm2 };
    }
    return { income: 0, local: 0, total: 0 };
  }

  function compute(o) {
    var mode = o.mode === 'installment' ? 'installment' : 'deposit';
    var rate = Math.max(0, Number(o.rate) || 0) / 100;
    var months = Math.max(1, Math.floor(Number(o.months) || 12));
    var compound = !!o.compound;
    var taxType = TAX[o.tax] ? o.tax : 'general';

    var principal = 0;
    var interest = 0;
    var monthly = 0;

    if (mode === 'deposit') {
      principal = Math.max(0, Number(o.principal) || 0);
      if (compound) {
        var i = rate / 12;
        interest = i === 0 ? 0 : principal * (Math.pow(1 + i, months) - 1);
      } else {
        interest = principal * rate * months / 12;
      }
    } else {
      monthly = Math.max(0, Number(o.monthly) || 0);
      principal = monthly * months;
      var im = rate / 12;
      if (compound) {
        for (var k = 1; k <= months; k++) {
          var remain = months - k + 1;
          interest += monthly * (Math.pow(1 + im, remain) - 1);
        }
      } else {
        interest = monthly * im * months * (months + 1) / 2;
      }
    }

    interest = Math.floor(interest);
    var tax = taxOf(interest, taxType);
    var netInterest = interest - tax.total;

    return {
      mode: mode,
      principal: principal,
      monthly: monthly,
      months: months,
      rate: rate * 100,
      compound: compound,
      taxType: taxType,
      taxLabel: TAX[taxType].label,
      interest: interest,
      tax: tax,
      netInterest: netInterest,
      maturity: principal + netInterest,
      effectiveRate: principal > 0 ? netInterest / principal * (12 / months) * 100 : 0,
      simpleRate: mode === 'installment' ? (rate * 100) * (months + 1) / (2 * months) : rate * 100
    };
  }

  return { compute: compute, TAX: TAX, taxOf: taxOf };
});
