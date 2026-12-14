/* 퇴직금·퇴직소득세 계산
   근거: 근로자퇴직급여 보장법 §8, 근로기준법 §2②(평균임금·통상임금), 시행령 §2(평균임금 산정)
        퇴직금 = 1일 평균임금 × 30 × 재직일수 ÷ 365
        소득세법 §48(퇴직소득공제·환산급여), §55(기본세율), 국세청 퇴직소득세 계산방법 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcSeverance = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var BRACKETS = [
    { upTo: 14000000, rate: 0.06, cut: 0 },
    { upTo: 50000000, rate: 0.15, cut: 1260000 },
    { upTo: 88000000, rate: 0.24, cut: 5760000 },
    { upTo: 150000000, rate: 0.35, cut: 15440000 },
    { upTo: 300000000, rate: 0.38, cut: 19940000 },
    { upTo: 500000000, rate: 0.40, cut: 25940000 },
    { upTo: 1000000000, rate: 0.42, cut: 35940000 },
    { upTo: Infinity, rate: 0.45, cut: 65940000 }
  ];

  function serviceDeduction(years) {
    if (years <= 5) return years * 1000000;
    if (years <= 10) return 5000000 + (years - 5) * 2000000;
    if (years <= 20) return 15000000 + (years - 10) * 2500000;
    return 40000000 + (years - 20) * 3000000;
  }

  function convertedDeduction(converted) {
    if (converted <= 8000000) return converted;
    if (converted <= 70000000) return 8000000 + (converted - 8000000) * 0.6;
    if (converted <= 100000000) return 45200000 + (converted - 70000000) * 0.55;
    if (converted <= 300000000) return 61700000 + (converted - 100000000) * 0.45;
    return 151700000 + (converted - 300000000) * 0.35;
  }

  function taxOf(severancePay, years) {
    var usedYears = Math.max(1, Math.ceil(years)); // 1년 미만은 1년으로
    var sDed = serviceDeduction(usedYears);
    var converted = Math.max(0, (severancePay - sDed) * 12 / usedYears);
    var cDed = Math.min(converted, convertedDeduction(converted));
    var base = Math.max(0, converted - cDed);
    var bracket = BRACKETS[BRACKETS.length - 1];
    for (var i = 0; i < BRACKETS.length; i++) {
      if (base <= BRACKETS[i].upTo) { bracket = BRACKETS[i]; break; }
    }
    var convertedTax = Math.max(0, base * bracket.rate - bracket.cut);
    var tax = Math.floor(convertedTax / 12 * usedYears / 10) * 10;
    var local = Math.floor(tax * 0.1 / 10) * 10;
    return {
      serviceYears: usedYears,
      serviceDeduction: sDed,
      convertedPay: converted,
      convertedDeduction: cDed,
      base: base,
      convertedTax: convertedTax,
      tax: tax,
      localTax: local,
      total: tax + local,
      bracketRate: bracket.rate * 100
    };
  }

  function daysBetween(a, b) {
    var d1 = new Date(a + 'T00:00:00'), d2 = new Date(b + 'T00:00:00');
    if (isNaN(d1) || isNaN(d2)) return 0;
    return Math.round((d2 - d1) / 86400000);
  }

  function compute(o) {
    // endDate = 마지막 근무일의 다음 날(퇴직일)
    var days = daysBetween(o.startDate, o.endDate);
    var months = Math.max(1, Number(o.periodDays) || 92);
    var wages3 = Math.max(0, Number(o.wages3) || 0);
    var bonus = Math.max(0, Number(o.bonus) || 0);
    var leavePay = Math.max(0, Number(o.leavePay) || 0);
    var ordinary = Math.max(0, Number(o.ordinaryDaily) || 0);
    var weeklyHours = Number(o.weeklyHours);
    if (!isFinite(weeklyHours)) weeklyHours = 40;

    var eligible = days >= 365 && weeklyHours >= 15;
    var totalWages = wages3 + bonus * 3 / 12 + leavePay * 3 / 12;
    var avgDaily = months > 0 ? totalWages / months : 0;
    var avgUsed = ordinary > avgDaily ? ordinary : avgDaily;
    var avgDiff = ordinary > 0 && ordinary > avgDaily;

    var pay = eligible ? Math.floor(avgUsed * 30 * days / 365) : 0;
    var years = days / 365;
    var taxInfo = pay > 0 ? taxOf(pay, years) : taxOf(0, Math.max(1, years));

    return {
      days: days,
      years: years,
      eligible: eligible,
      weeklyHours: weeklyHours,
      totalWages: totalWages,
      avgDaily: avgDaily,
      avgUsed: avgUsed,
      usedOrdinary: avgDiff,
      severance: pay,
      net: pay - taxInfo.total,
      tax: taxInfo
    };
  }

  return {
    compute: compute,
    serviceDeduction: serviceDeduction,
    convertedDeduction: convertedDeduction,
    taxOf: taxOf
  };
});
