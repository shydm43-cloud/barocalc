/* 종합소득세 계산 (사업소득 중심 예상)
   근거: 소득세법 §50·§51(기본공제 1인 150만원·경로우대 100만원·장애인 200만원),
        §51의3(연금보험료공제 전액), §55(기본세율 6~45%),
        §59의2(자녀세액공제 25만/55만/셋째부터 40만),
        §59의3(연금계좌세액공제), §59의4⑨(표준세액공제 7만원, 성실사업자 12만원),
        지방세법 §103의13(개인 지방소득세는 소득세의 10%)
   주의: 다른 종합소득(이자·배당·근로·연금·기타), 세액감면, 가산세 등은
        반영하지 않은 예상 계산이다. 필요경비는 장부·경비율 중 입력값 기준. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcIncomeTax = factory();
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
  function num(v) { return Math.max(0, Number(v) || 0); }
  function cnt(v, min) { return Math.max(min || 0, Math.floor(Number(v) || 0)); }

  /* 자녀세액공제 (소득세법 §59의2①: 1명 25만, 2명 55만, 셋째부터 1명당 40만 추가) */
  function childCredit(children) {
    if (children <= 0) return 0;
    if (children === 1) return 250000;
    return 550000 + (children - 2) * 400000;
  }

  function compute(o) {
    o = o || {};
    var revenue = num(o.revenue);                   // 총수입금액
    var expenseInput = num(o.expense);              // 필요경비 직접 입력(0이면 경비율 사용)
    var expenseRate = Number(o.expenseRate);
    if (!isFinite(expenseRate)) expenseRate = 0;
    expenseRate = Math.max(0, Math.min(100, expenseRate));
    var family = cnt(o.family, 1);                  // 기본공제 대상자 수(본인 포함)
    var senior = cnt(o.senior);                     // 경로우대(70세 이상) 수
    var disabled = cnt(o.disabled);                 // 장애인 수
    var childCount = cnt(o.children);               // 자녀세액공제 대상 자녀 수
    var pension = num(o.pension);                   // 국민연금 등 공적연금 보험료 납부액
    var otherDeduction = num(o.otherDeduction);     // 노란우산공제 등 기타 소득공제(직접 입력)
    var pensionSavings = num(o.pensionSavings);     // 연금저축 납입액
    var irp = num(o.irp);                           // IRP·DC 추가납입액
    var otherTaxCredit = num(o.otherTaxCredit);     // 기부금 등 기타 세액공제(직접 입력)
    var prepaid = num(o.prepaid);                   // 기납부세액(원천징수·중간예납, 지방소득세 포함)
    var faithful = !!o.faithful && o.faithful !== '0'; // 성실사업자 여부

    var expense = expenseInput > 0 ? Math.min(revenue, expenseInput) : Math.round(revenue * expenseRate / 100);
    var incomeAmount = Math.max(0, revenue - expense); // 사업소득금액(종합소득금액으로 간주)

    var personal = 1500000 * family + 1000000 * senior + 2000000 * disabled;
    var incomeDeductions = personal + pension + otherDeduction;
    var base = floorUnit(Math.max(0, incomeAmount - incomeDeductions), 1000);
    var t = taxOf(base);
    var calculatedTax = Math.round(t.tax);

    var child = childCredit(childCount);

    /* 연금계좌세액공제 (§59의3: 연금저축 600만, IRP 합산 900만 한도,
       종합소득금액 4,500만원 이하 15%, 초과 12%) */
    var pensionEligible = Math.min(9000000, Math.min(6000000, pensionSavings) + irp);
    var pensionRate = incomeAmount <= 45000000 ? 0.15 : 0.12;
    var pensionCredit = Math.round(pensionEligible * pensionRate);

    /* 표준세액공제 (§59의4⑨: 근로소득 없는 종합소득자 7만원, 성실사업자 12만원) */
    var standardCredit = faithful ? 120000 : 70000;

    var credits = child + pensionCredit + otherTaxCredit + standardCredit;
    var incomeTax = Math.max(0, floorUnit(calculatedTax - credits, 10));
    var localTax = floorUnit(incomeTax * 0.1, 10);
    var settled = incomeTax + localTax;
    var refund = prepaid - settled; // 양수면 환급, 음수면 추가 납부

    return {
      revenue: revenue, expense: expense, expenseRate: expenseRate,
      expenseByRate: expenseInput <= 0,
      incomeAmount: incomeAmount, family: family,
      personalDeduction: personal, pension: pension, otherDeduction: otherDeduction,
      incomeDeductions: incomeDeductions,
      base: base, bracketRate: t.rate * 100, calculatedTax: calculatedTax,
      childCredit: child,
      pensionEligible: pensionEligible, pensionRate: pensionRate * 100, pensionCredit: pensionCredit,
      otherTaxCredit: otherTaxCredit, standardCredit: standardCredit, faithful: faithful,
      totalCredits: Math.round(credits),
      incomeTax: incomeTax, localTax: localTax, settled: settled,
      prepaid: prepaid, refund: refund,
      effectiveRate: revenue > 0 ? settled / revenue * 100 : 0,
      incomeEffectiveRate: incomeAmount > 0 ? settled / incomeAmount * 100 : 0
    };
  }

  return { compute: compute, taxOf: taxOf, childCredit: childCredit };
});
