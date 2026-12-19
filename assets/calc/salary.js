/* 연봉 실수령액 계산 — 2026년 / 2027년 예정 기준
   근거: 소득세법 §47(근로소득공제) §55(세율) §59(근로소득세액공제),
        소득세법 시행령 별표2(근로소득 간이세액표, 2026.2.27. 개정),
        4대사회보험 정보연계센터 2026년 요율, 2027년 요율(확정·예정 구분) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcSalary = factory();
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

  var RATES = {
    2026: { pension: 0.0475, health: 0.03595, ltc: 0.1314, employ: 0.009, label: '2026년' },
    2027: { pension: 0.05, health: 0.03595, ltc: 0.1390, employ: 0.010, label: '2027년(예정)' }
  };

  var PENSION_MIN = 410000;
  var PENSION_MAX = 6590000;

  function earnedDeduction(total) {
    if (total <= 5000000) return total * 0.7;
    if (total <= 15000000) return 3500000 + (total - 5000000) * 0.4;
    if (total <= 45000000) return 7500000 + (total - 15000000) * 0.15;
    if (total <= 100000000) return 12000000 + (total - 45000000) * 0.05;
    return Math.min(20000000, 14750000 + (total - 100000000) * 0.02);
  }

  // 간이세액표의 '특별소득공제 및 특별세액공제 중 일부' 계산식 (별표2 제1호)
  function partialDeduction(total, family) {
    var base = family >= 3 ? 5000000 : (family === 2 ? 3600000 : 3100000);
    var pct;
    if (family >= 3) {
      if (total <= 30000000) return base + total * 0.07;
      if (total <= 45000000) return base + total * 0.07 - (total - 30000000) * 0.05;
      if (total <= 70000000) return base + total * 0.05;
      if (total <= 120000000) return base + total * 0.03;
      return base;
    }
    if (total <= 30000000) return base + total * 0.04;
    if (total <= 45000000) return base + total * 0.04 - (total - 30000000) * 0.05;
    if (total <= 70000000) return base + total * 0.015;
    if (total <= 120000000) return base + total * 0.005;
    return base;
  }

  function calcTax(base) {
    for (var i = 0; i < BRACKETS.length; i++) {
      if (base <= BRACKETS[i].upTo) {
        return { tax: Math.max(0, base * BRACKETS[i].rate - BRACKETS[i].cut), rate: BRACKETS[i].rate, cut: BRACKETS[i].cut };
      }
    }
    return { tax: 0, rate: 0, cut: 0 };
  }

  // 근로소득세액공제 (소득세법 §59) + 총급여별 한도
  // §59② 3호: 7천만원 초과 1억 2천만원 이하 = 66만원 - (총급여-7천만원)×1/2 (최소 50만원)
  // §59② 4호: 1억 2천만원 초과 = 50만원 - (총급여-1억 2천만원)×1/2 (최소 20만원)
  // 조문 계수는 그대로 1/2(=0.5)이며, 7,032만원 초과 시 50만원·1억 2,060만원 초과 시 20만원이 된다.
  function earnedTaxCredit(tax, total) {
    var raw = tax <= 1300000 ? tax * 0.55 : 715000 + (tax - 1300000) * 0.3;
    var cap;
    if (total <= 33000000) cap = 740000;
    else if (total <= 70000000) cap = Math.max(660000, 740000 - (total - 33000000) * 0.008);
    else if (total <= 120000000) cap = Math.max(500000, 660000 - (total - 70000000) * 0.5);
    else cap = Math.max(200000, 500000 - (total - 120000000) * 0.5);
    return Math.max(0, Math.min(raw, cap));
  }

  function childMonthly(children) {
    if (children <= 0) return 0;
    if (children === 1) return 20830;
    if (children === 2) return 45830;
    return 45830 + (children - 2) * 33330;
  }

  function floorUnit(v, unit) { return Math.floor(v / unit + 1e-9) * unit; }

  function compute(o) {
    var year = o.year === 2027 || o.year === '2027' ? 2027 : 2026;
    var r = RATES[year];
    var annual = Math.max(0, Number(o.annual) || 0);
    var family = Math.max(1, Math.floor(Number(o.family) || 1));
    var children = Math.max(0, Math.floor(Number(o.children) || 0));
    var meal = Math.min(200000, Math.max(0, Number(o.meal) || 0)); // 식대 비과세 한도 월 20만원

    var monthlyGross = annual / 12;
    var taxable = Math.max(0, monthlyGross - meal);

    // 국민연금 (기준소득월액 상·하한 41만~659만, 2026.7~2027.6 적용)
    var pensionBase = Math.min(PENSION_MAX, Math.max(PENSION_MIN, Math.floor(taxable / 1000) * 1000));
    var pension = floorUnit(pensionBase * r.pension, 10);
    var health = floorUnit(taxable * r.health, 10);
    var ltc = floorUnit(health * r.ltc, 10);
    var employ = floorUnit(taxable * r.employ, 10);
    var insurance = pension + health + ltc + employ;

    // 소득세 (연간 기준으로 계산한 뒤 12로 나눠 월 원천징수액 산출)
    var totalAnnual = taxable * 12;
    var eDed = earnedDeduction(totalAnnual);
    var eIncome = Math.max(0, totalAnnual - eDed);
    var basic = 1500000 * family;
    var pensionYear = pension * 12;
    var partial = partialDeduction(totalAnnual, family);
    var base = Math.max(0, eIncome - basic - pensionYear - partial);
    base = floorUnit(base, 1000);
    var t = calcTax(base);
    var credit = earnedTaxCredit(t.tax, totalAnnual);
    var annualTax = Math.max(0, t.tax - credit);
    var monthlyTax = floorUnit(annualTax / 12, 10);
    var monthlyTaxAfterChild = Math.max(0, monthlyTax - childMonthly(children));
    var incomeTax = floorUnit(monthlyTaxAfterChild, 10);
    var localTax = floorUnit(incomeTax * 0.1, 10);

    var totalDeduction = insurance + incomeTax + localTax;
    var net = monthlyGross - totalDeduction;

    return {
      year: year,
      rateLabel: r.label,
      monthlyGross: monthlyGross,
      meal: meal,
      taxable: taxable,
      pension: pension,
      health: health,
      ltc: ltc,
      employ: employ,
      insurance: insurance,
      insuranceRate: taxable > 0 ? insurance / taxable * 100 : 0,
      annualTax: annualTax,
      incomeTax: incomeTax,
      localTax: localTax,
      taxTotal: incomeTax + localTax,
      totalDeduction: totalDeduction,
      net: net,
      netAnnual: net * 12,
      deductionRate: monthlyGross > 0 ? totalDeduction / monthlyGross * 100 : 0,
      effectiveTaxRate: totalAnnual > 0 ? (annualTax + annualTax * 0.1) / totalAnnual * 100 : 0,
      base: base,
      marginalRate: t.rate * 100,
      monthlyTaxBeforeChild: monthlyTax,
      childDeduction: childMonthly(children),
      pensionBase: pensionBase
    };
  }

  return {
    compute: compute,
    earnedDeduction: earnedDeduction,
    partialDeduction: partialDeduction,
    earnedTaxCredit: earnedTaxCredit,
    childMonthly: childMonthly,
    calcTax: calcTax,
    RATES: RATES
  };
});
