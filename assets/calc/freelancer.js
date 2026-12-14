/* 프리랜서 3.3% 원천징수·환급 추정
   근거: 소득세법 §129①3호(사업소득 3%), 지방세법 §103의13(소득세의 10%),
        시행령 §143(단순·기준경비율), §208⑤(7,500만원 기준), §55(기본세율),
        §59의4⑨(표준세액공제 7만원), 국세청 2025년 귀속 경비율 고시(2026.3.30. 시행) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcFreelancer = factory();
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

  function taxOf(base) {
    for (var i = 0; i < BRACKETS.length; i++) {
      if (base <= BRACKETS[i].upTo) return { tax: Math.max(0, base * BRACKETS[i].rate - BRACKETS[i].cut), rate: BRACKETS[i].rate };
    }
    return { tax: 0, rate: 0 };
  }

  function floorUnit(v, u) { return Math.floor(v / u + 1e-9) * u; }

  function compute(o) {
    var income = Math.max(0, Number(o.income) || 0);
    var baseRate = Math.max(0, Math.min(100, Number(o.baseRate)));
    if (!isFinite(baseRate)) baseRate = 64.1;
    var overRate = Math.max(0, Math.min(100, Number(o.overRate)));
    if (!isFinite(overRate)) overRate = 49.7;
    var family = Math.max(1, Math.floor(Number(o.family) || 1));
    var pension = Math.max(0, Number(o.pension) || 0);

    var over = Math.max(0, income - 40000000);
    var expense = Math.round(income * baseRate / 100);
    if (over > 0) expense = Math.round(40000000 * baseRate / 100 + over * overRate / 100);
    var businessIncome = Math.max(0, income - expense);

    var base = Math.max(0, businessIncome - 1500000 * family - pension);
    base = floorUnit(base, 1000);
    var t = taxOf(base);
    var standardCredit = 70000;
    var incomeTax = Math.max(0, floorUnit(t.tax - standardCredit, 10));
    var localTax = floorUnit(incomeTax * 0.1, 10);

    var withTaxIncome = floorUnit(income * 0.03, 1);
    var withTaxLocal = floorUnit(income * 0.003, 1);
    var withheld = withTaxIncome + withTaxLocal;

    var settled = incomeTax + localTax;
    var diff = withheld - settled; // 양수면 환급, 음수면 추가 납부

    return {
      income: income,
      baseRate: baseRate,
      overRate: overRate,
      expense: expense,
      businessIncome: businessIncome,
      base: base,
      bracketRate: t.rate * 100,
      incomeTax: incomeTax,
      localTax: localTax,
      settled: settled,
      withTaxIncome: withTaxIncome,
      withTaxLocal: withTaxLocal,
      withheld: withheld,
      refund: diff,
      refundRate: income > 0 ? diff / income * 100 : 0,
      effectiveRate: income > 0 ? settled / income * 100 : 0,
      simpleEligible: income < 75000000
    };
  }

  return { compute: compute, taxOf: taxOf };
});
