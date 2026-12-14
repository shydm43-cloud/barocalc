/* 4대보험료 계산 — 2026년 요율 / 2027년 예정 요율
   근거: 4대사회보험 정보연계센터(2026년 기준), 국민연금법 부칙(2026~2033 단계 인상),
        건강보험정책심의위원회 2026.9.8 의결, 장기요양위원회 2026.10.30 의결,
        고용보험법 시행령(실업급여 1.8%), 2027년 인상안은 입법예고 단계 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcInsurance = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PENSION_MIN = 410000;
  var PENSION_MAX = 6590000;

  var RATES = {
    2026: {
      pension: 0.0475, health: 0.03595, ltc: 0.1314, employ: 0.009,
      label: '2026년', ltcLabel: '건강보험료의 13.14%', employLabel: '1.8%(각 0.9%)'
    },
    2027: {
      pension: 0.05, health: 0.03595, ltc: 0.1390, employ: 0.010,
      label: '2027년(예정)', ltcLabel: '건강보험료의 13.90%', employLabel: '2.0% 예정(각 1.0%)'
    }
  };

  // 고용안정·직업능력개발사업 요율 (사업주 전액, 고용산재보험료징수법 시행령 §12)
  var STABILITY = { under150: 0.0025, priority: 0.0045, mid: 0.0065, large: 0.0085 };

  function floorUnit(v, unit) { return Math.floor(v / unit + 1e-9) * unit; }

  function compute(o) {
    var year = o.year === 2027 || o.year === '2027' ? 2027 : 2026;
    var r = RATES[year];
    var monthly = Math.max(0, Number(o.monthly) || 0);
    var size = o.size || 'under150';
    var industrial = Number(o.industrial);
    if (!isFinite(industrial)) industrial = 1.47;

    var pensionBase = Math.min(PENSION_MAX, Math.max(PENSION_MIN, Math.floor(monthly / 1000) * 1000));

    var e = {}, c = {};
    e.pension = floorUnit(pensionBase * r.pension, 10);
    c.pension = e.pension;

    e.health = floorUnit(monthly * r.health, 10);
    c.health = e.health;

    e.ltc = floorUnit(e.health * r.ltc, 10);
    c.ltc = e.ltc;

    e.employ = floorUnit(monthly * r.employ, 10);
    c.employ = floorUnit(monthly * (r.employ + STABILITY[size]), 10);

    c.industrial = floorUnit(monthly * industrial / 100, 10);
    c.wageClaim = floorUnit(monthly * 0.0009, 10);          // 임금채권보장기금 0.09% (2026년 인상)
    c.asbestos = floorUnit(monthly * 0.000006, 10);          // 석면피해구제 0.006%

    var empTotal = e.pension + e.health + e.ltc + e.employ;
    var compTotal = c.pension + c.health + c.ltc + c.employ + c.industrial + c.wageClaim + c.asbestos;

    return {
      year: year, rateLabel: r.label,
      monthly: monthly,
      pensionBase: pensionBase,
      employee: e, employer: c,
      employeeTotal: empTotal,
      employerTotal: compTotal,
      total: empTotal + compTotal,
      employeeRate: monthly > 0 ? empTotal / monthly * 100 : 0,
      employerRate: monthly > 0 ? compTotal / monthly * 100 : 0,
      totalRate: monthly > 0 ? (empTotal + compTotal) / monthly * 100 : 0,
      ltcLabel: r.ltcLabel, employLabel: r.employLabel
    };
  }

  return { compute: compute, RATES: RATES, STABILITY: STABILITY };
});
