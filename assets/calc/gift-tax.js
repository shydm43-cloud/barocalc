/* 증여세 계산
   근거: 상속세 및 증여세법 제47조(증여일 전 10년 이내 동일인 증여 합산),
        제53조(증여재산공제: 배우자 6억원, 직계존속→성년 5천만원·미성년 2천만원,
        직계비속 5천만원, 기타친족 1천만원), 제53조의2(혼인·출산 증여재산공제
        1억원, 직계존속 증여에 한함), 제55조(과세표준 50만원 미만 과세최저한),
        제56조·제26조(세율 10~50%, 누진공제), 제58조(기납부세액공제),
        제69조(신고세액공제 3%), 국세청 증여세 안내.
   세액은 원 미만 절사(floor)로 계산한다. 세대생략 할증(제57조), 감정평가
   수수료 공제, 부담부증여·재산 평가액 산정은 포함하지 않는다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcGiftTax = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MINIMUM_TAX_BASE = 500000;      // 과세최저한(제55조 제2항): 과세표준 50만원 미만 비과세
  var MARRIAGE_DEDUCTION = 100000000; // 혼인·출산 증여재산공제(제53조의2)
  var FILING_CREDIT_RATE = 0.03;      // 신고세액공제 3%(제69조)

  // 관계별 증여재산공제(제53조, 10년 합산 기준)
  var RELATIONS = {
    spouse:                { label: '배우자', deduction: 600000000, ascendant: false },
    linealAscendantAdult:  { label: '직계존속(부모·조부모 등) → 성년 자녀', deduction: 50000000, ascendant: true },
    linealAscendantMinor:  { label: '직계존속(부모·조부모 등) → 미성년 자녀', deduction: 20000000, ascendant: true },
    linealDescendant:      { label: '직계비속(자녀·손자녀 등) → 부모', deduction: 50000000, ascendant: false },
    otherRelative:         { label: '기타 친족(4촌 이내 혈족·3촌 이내 인척)', deduction: 10000000, ascendant: false },
    other:                 { label: '그 밖의 사람(친족 아님)', deduction: 0, ascendant: false }
  };

  // 세율 구간(제56조 → 제26조): 과세표준 상한, 세율, 누진공제
  var BRACKETS = [
    { limit: 100000000, rate: 0.10, progressive: 0 },
    { limit: 500000000, rate: 0.20, progressive: 10000000 },
    { limit: 1000000000, rate: 0.30, progressive: 60000000 },
    { limit: 3000000000, rate: 0.40, progressive: 160000000 },
    { limit: Infinity, rate: 0.50, progressive: 460000000 }
  ];

  function nonNeg(v) {
    var n = Number(v);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function floorWon(v) { return Math.floor(v + 1e-9); }
  function truthy(v) { return v === true || v === 'true' || v === 1 || v === '1' || v === 'on'; }

  function compute(o) {
    o = o || {};
    var amount = nonNeg(o.amount);               // 이번 증여금액
    var priorAmount = nonNeg(o.priorAmount);     // 10년 이내 같은 관계 기증여액
    var priorTaxPaid = nonNeg(o.priorTaxPaid);   // 기납부 증여세액
    var relation = RELATIONS[o.relation] ? o.relation : 'other';
    var rel = RELATIONS[relation];
    var marriageChecked = truthy(o.marriageChildbirth);
    var timelyFiling = truthy(o.timelyFiling);

    /* 1) 공제: 관계별 공제 + 혼인·출산 공제(직계존속 증여 시에만) */
    var deduction = rel.deduction;
    var marriageDeduction = (marriageChecked && rel.ascendant) ? MARRIAGE_DEDUCTION : 0;
    var marriageIgnored = marriageChecked && !rel.ascendant;

    /* 2) 과세표준 = 이번 + 기증여 − 공제 − 혼인·출산 공제 (0 미만은 0) */
    var totalGift = amount + priorAmount;
    var taxBase = Math.max(0, totalGift - deduction - marriageDeduction);

    /* 3) 산출세액: 과세표준 50만원 미만이면 과세최저한으로 0 */
    var belowMinimum = taxBase < MINIMUM_TAX_BASE;
    var bracket = BRACKETS[BRACKETS.length - 1];
    for (var i = 0; i < BRACKETS.length; i++) {
      if (taxBase <= BRACKETS[i].limit) { bracket = BRACKETS[i]; break; }
    }
    var grossTax = belowMinimum ? 0 : Math.max(0, floorWon(taxBase * bracket.rate - bracket.progressive));

    /* 4) 기납부세액 차감 후 신고세액공제 3% */
    var afterPriorTax = Math.max(0, grossTax - priorTaxPaid);
    var filingCredit = timelyFiling ? floorWon(afterPriorTax * FILING_CREDIT_RATE) : 0;
    var payable = afterPriorTax - filingCredit;

    return {
      amount: amount,
      priorAmount: priorAmount,
      totalGift: totalGift,
      relation: relation,
      relationLabel: rel.label,
      deduction: deduction,
      marriageChecked: marriageChecked,
      marriageDeduction: marriageDeduction,
      marriageIgnored: marriageIgnored,
      taxBase: taxBase,
      belowMinimum: belowMinimum,
      rate: bracket.rate,
      progressiveDeduction: bracket.progressive,
      grossTax: grossTax,
      priorTaxPaid: priorTaxPaid,
      afterPriorTax: afterPriorTax,
      timelyFiling: timelyFiling,
      filingCredit: filingCredit,
      payable: payable,
      effectiveRate: amount > 0 ? (payable / amount) * 100 : 0,
      minimumTaxBase: MINIMUM_TAX_BASE
    };
  }

  return { compute: compute, RELATIONS: RELATIONS, BRACKETS: BRACKETS, MINIMUM_TAX_BASE: MINIMUM_TAX_BASE };
});
