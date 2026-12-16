/* 연말정산 환급액 예상
   근거: 소득세법 §47(근로소득공제, 한도 2,000만원), §50·§51(기본공제 1인 150만원·
        경로우대 100만원·장애인 200만원), §51의3(연금보험료공제 전액),
        §52①(건강·고용·장기요양보험료 특별소득공제 전액), §55(기본세율 6~45%),
        §59(근로소득세액공제), §59의2(자녀세액공제 25만/55만/셋째부터 40만),
        §59의3(연금계좌세액공제), §59의4⑨(표준세액공제 13만원),
        조세특례제한법 §95의2(월세 세액공제), §126의2(신용카드 등 소득공제)
   주의: 의료비·교육비·기부금·주택자금 등 모든 항목을 반영하지 않은 '예상' 계산이다.
        해당 항목은 otherTaxCredit(기타 세액공제 직접 입력)으로 보정할 수 있다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcYearEnd = factory();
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

  /* 근로소득공제 (소득세법 §47, 한도 2,000만원) */
  function earnedDeduction(gross) {
    var d;
    if (gross <= 5000000) d = gross * 0.70;
    else if (gross <= 15000000) d = 3500000 + (gross - 5000000) * 0.40;
    else if (gross <= 45000000) d = 7500000 + (gross - 15000000) * 0.15;
    else if (gross <= 100000000) d = 12000000 + (gross - 45000000) * 0.05;
    else d = 14750000 + (gross - 100000000) * 0.02;
    return Math.min(20000000, Math.round(d));
  }

  /* 근로소득세액공제 (소득세법 §59) */
  function earnedCredit(gross, calculatedTax) {
    var raw = calculatedTax <= 1300000
      ? calculatedTax * 0.55
      : 715000 + (calculatedTax - 1300000) * 0.30;
    var limit;
    if (gross <= 33000000) limit = 740000;
    else if (gross <= 70000000) limit = Math.max(660000, 740000 - (gross - 33000000) * 0.008);
    else if (gross <= 120000000) limit = Math.max(500000, 660000 - (gross - 70000000) * 0.5);
    else limit = Math.max(200000, 500000 - (gross - 120000000) * 0.5);
    return { credit: Math.min(raw, limit), limit: Math.round(limit) };
  }

  /* 자녀세액공제 (소득세법 §59의2①: 1명 25만, 2명 55만, 셋째부터 1명당 40만 추가) */
  function childCredit(children) {
    if (children <= 0) return 0;
    if (children === 1) return 250000;
    return 550000 + (children - 2) * 400000;
  }

  /* 신용카드 등 소득공제 (조세특례제한법 §126의2)
     - 총급여 25% 초과분만 공제, 최저사용금액은 공제율이 낮은 순서
       (신용카드 15% → 체크·현금영수증 30% → 문화체육 30% → 전통시장·대중교통 40%)로 차감
     - 기본한도: 총급여 7천만원 이하 300만(자녀 1명 350만, 2명 이상 400만),
                 초과 250만(275만, 300만) — 2026년 사용분부터 자녀 가산
     - 추가한도: 기본한도 초과분 중 전통시장·대중교통(7천만원 이하는 문화체육 포함)
                 공제분 합계까지, 7천만원 이하 300만 / 초과 200만 */
  function cardDeduction(o) {
    var threshold = o.gross * 0.25;
    var parts = [
      { amount: o.creditCard, rate: 0.15, extra: false },
      { amount: o.debitCash, rate: 0.30, extra: false },
      { amount: o.culture, rate: o.gross <= 70000000 ? 0.30 : 0.15, extra: o.gross <= 70000000 },
      { amount: o.marketTransit, rate: 0.40, extra: true }
    ];
    var remain = threshold, raw = 0, extraPart = 0, totalUse = 0;
    for (var i = 0; i < parts.length; i++) {
      totalUse += parts[i].amount;
      var used = Math.max(0, parts[i].amount - remain);
      remain = Math.max(0, remain - parts[i].amount);
      var d = used * parts[i].rate;
      raw += d;
      if (parts[i].extra) extraPart += d;
    }
    var low = o.gross <= 70000000;
    var baseLimit = low
      ? (o.cardChildren >= 2 ? 4000000 : o.cardChildren === 1 ? 3500000 : 3000000)
      : (o.cardChildren >= 2 ? 3000000 : o.cardChildren === 1 ? 2750000 : 2500000);
    var addLimit = low ? 3000000 : 2000000;
    var additional = Math.min(Math.max(0, raw - baseLimit), extraPart, addLimit);
    return {
      totalUse: totalUse,
      threshold: Math.round(threshold),
      raw: Math.round(raw),
      baseLimit: baseLimit,
      additional: Math.round(additional),
      deduction: Math.round(Math.min(raw, baseLimit) + additional)
    };
  }

  function compute(o) {
    o = o || {};
    var gross = num(o.gross);                       // 총급여액(비과세 제외)
    var prepaid = num(o.prepaid);                   // 기납부세액(소득세+지방소득세 합계)
    var family = cnt(o.family, 1);                  // 기본공제 대상자 수(본인 포함)
    var senior = cnt(o.senior);                     // 경로우대(70세 이상) 수
    var disabled = cnt(o.disabled);                 // 장애인 수
    var childCount = cnt(o.children);               // 자녀세액공제 대상 자녀 수
    var cardChildren = cnt(o.cardChildren);         // 신용카드 한도 가산 자녀 수(20세 이하)
    var pensionInsurance = num(o.pensionInsurance); // 국민연금 본인 납부액
    var healthInsurance = num(o.healthInsurance);   // 건강·장기요양·고용보험 본인 납부액
    var pensionSavings = num(o.pensionSavings);     // 연금저축 납입액
    var irp = num(o.irp);                           // IRP·DC 추가납입액
    var rent = num(o.rent);                         // 연 월세액
    var otherTaxCredit = num(o.otherTaxCredit);     // 의료·교육·기부 등 기타 세액공제(직접 입력)

    var earned = earnedDeduction(gross);
    var earnedIncome = Math.max(0, gross - earned);

    var personal = 1500000 * family + 1000000 * senior + 2000000 * disabled;
    var card = cardDeduction({
      gross: gross, creditCard: num(o.creditCard), debitCash: num(o.debitCash),
      culture: num(o.culture), marketTransit: num(o.marketTransit), cardChildren: cardChildren
    });

    var incomeDeductions = personal + pensionInsurance + healthInsurance + card.deduction;
    var base = floorUnit(Math.max(0, earnedIncome - incomeDeductions), 1000);
    var t = taxOf(base);
    var calculatedTax = Math.round(t.tax);

    var ec = earnedCredit(gross, calculatedTax);
    var child = childCredit(childCount);

    /* 연금계좌세액공제 (§59의3: 연금저축 600만, IRP 합산 900만 한도,
       총급여 5,500만원 이하 15%, 초과 12%) */
    var pensionEligible = Math.min(9000000, Math.min(6000000, pensionSavings) + irp);
    var pensionRate = gross <= 55000000 ? 0.15 : 0.12;
    var pensionCredit = Math.round(pensionEligible * pensionRate);

    /* 월세 세액공제 (조특법 §95의2: 총급여 8천만원 이하, 연 1,000만원 한도,
       총급여 5,500만원 이하 17%, 그 밖 15%. 무주택 세대주 등 요건은 입력자 확인 전제) */
    var rentRate = gross > 80000000 ? 0 : gross <= 55000000 ? 0.17 : 0.15;
    var rentCredit = Math.round(Math.min(10000000, rent) * rentRate);

    /* 표준세액공제 13만원 (§59의4⑨): 특별소득공제·특별세액공제·월세 공제를
       신청하지 않은 경우에만 적용되므로, 이 계산기에서는 건강보험료 공제·월세·
       기타 세액공제 입력이 모두 없을 때만 반영한다. */
    var standardCredit = (healthInsurance === 0 && rent === 0 && otherTaxCredit === 0) ? 130000 : 0;

    var credits = ec.credit + child + pensionCredit + rentCredit + otherTaxCredit + standardCredit;
    var incomeTax = Math.max(0, floorUnit(calculatedTax - credits, 10));
    var localTax = floorUnit(incomeTax * 0.1, 10);
    var settled = incomeTax + localTax;
    var refund = prepaid - settled; // 양수면 환급, 음수면 추가 납부

    return {
      gross: gross, prepaid: prepaid, family: family,
      earnedDeduction: earned, earnedIncome: earnedIncome,
      personalDeduction: personal,
      pensionInsurance: pensionInsurance, healthInsurance: healthInsurance,
      cardUse: card.totalUse, cardThreshold: card.threshold, cardRaw: card.raw,
      cardBaseLimit: card.baseLimit, cardAdditional: card.additional, cardDeduction: card.deduction,
      incomeDeductions: incomeDeductions,
      base: base, bracketRate: t.rate * 100, calculatedTax: calculatedTax,
      earnedCredit: Math.round(ec.credit), earnedCreditLimit: ec.limit,
      childCredit: child,
      pensionEligible: pensionEligible, pensionRate: pensionRate * 100, pensionCredit: pensionCredit,
      rentRate: rentRate * 100, rentCredit: rentCredit,
      otherTaxCredit: otherTaxCredit, standardCredit: standardCredit,
      totalCredits: Math.round(credits),
      incomeTax: incomeTax, localTax: localTax, settled: settled,
      refund: refund,
      effectiveRate: gross > 0 ? settled / gross * 100 : 0
    };
  }

  return { compute: compute, taxOf: taxOf, earnedDeduction: earnedDeduction, childCredit: childCredit };
});
