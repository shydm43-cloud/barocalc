/* 국민연금 노령연금 예상 수령액 추정
   근거: 국민연금법 제51조(기본연금액), 제52조(부양가족연금액),
        제61조(노령·조기노령연금), 제62조(연기연금), 국민연금공단
        '연금급여 - 급여의 산정'·'노령연금의 종류' 안내.
   - 기본연금액(연) = 비례상수 x (A값 + B값) x (1 + 0.05 x n / 12)
     n = 가입기간 20년(240개월) 초과 월수. 2026년 이후 가입기간의
     비례상수는 1.29(소득대체율 43%, 40년 가입 기준).
   - 노령연금액(연) = 기본연금액 x 가입기간별 지급률 + 부양가족연금액
     지급률: 가입 10년 50%, 10년 초과 1개월마다 5/12% 가산, 20년 100%.
   - A값 기본값 3,193,511원은 2025.12~2026.11 지급사유 발생자에게
     적용되는 값(국민연금공단 안내)이며 수정할 수 있다.
   - 조기수령: 1개월마다 0.5%(연 6%) 감액, 최대 60개월.
     연기수령: 1개월마다 0.6%(연 7.2%) 가산, 최대 60개월.
     조정은 부양가족연금액을 제외한 연금액에 적용한다.
   - 부양가족연금액(2026년 기준): 배우자 연 306,630원,
     자녀·부모 1인당 연 204,360원. 요건 충족 여부는 별도 확인 필요.
   주의: 실제 연금액은 가입기간별 비례상수(2026년 이전 기간은 더 낮음),
   기준소득월액 재평가, 수급 시점의 A값, 물가연동 등으로 달라진다.
   이 계산은 입력한 비례상수를 전 가입기간에 적용한 '예상'이다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcNationalPension = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DEFAULT_A = 3193511;      // 2025.12~2026.11 지급사유 발생자 적용 A값
  var DEFAULT_CONSTANT = 1.29;  // 2026년 이후 가입기간 비례상수(소득대체율 43%)
  var SPOUSE_ANNUAL = 306630;   // 2026년 부양가족연금액(배우자)
  var DEPENDENT_ANNUAL = 204360; // 2026년 부양가족연금액(자녀·부모 1인당)
  var MIN_MONTHS = 120;         // 노령연금 최소 가입기간 10년

  function nonNeg(v) {
    var n = Number(v);
    return isFinite(n) && n > 0 ? n : 0;
  }

  function compute(o) {
    o = o || {};
    var months = Math.floor(nonNeg(o.months));
    if (months > 600) months = 600;
    var bValue = nonNeg(o.bValue); // 본인 가입기간 평균 기준소득월액(재평가 가정)
    var aValue = o.aValue == null || o.aValue === '' ? DEFAULT_A : nonNeg(o.aValue);
    var constant = Number(o.constant);
    if (!isFinite(constant) || constant <= 0 || constant > 3) constant = DEFAULT_CONSTANT;
    var adjustMonths = Math.round(Number(o.adjustMonths) || 0); // 음수 조기, 양수 연기
    if (adjustMonths < -60) adjustMonths = -60;
    if (adjustMonths > 60) adjustMonths = 60;
    var spouse = o.spouse === true || o.spouse === 1 || o.spouse === '1' || o.spouse === 'yes';
    var dependents = Math.floor(nonNeg(o.dependents));
    if (dependents > 10) dependents = 10;

    var eligible = months >= MIN_MONTHS;
    var overMonths = Math.max(0, months - 240); // 20년 초과 월수 n
    var overFactor = 1 + 0.05 * overMonths / 12;
    var paymentRate = !eligible ? 0
      : months >= 240 ? 1
      : 0.5 + (months - MIN_MONTHS) * (0.05 / 12);

    var basicAnnual = constant * (aValue + bValue) * overFactor; // 기본연금액(연)
    var pensionAnnualBeforeAdjust = eligible ? basicAnnual * paymentRate : 0;

    var adjustFactor = adjustMonths < 0
      ? 1 - 0.005 * Math.abs(adjustMonths)   // 조기: 월 0.5% 감액
      : 1 + 0.006 * adjustMonths;            // 연기: 월 0.6% 가산
    var pensionAnnual = pensionAnnualBeforeAdjust * adjustFactor;

    var familyAnnual = eligible
      ? (spouse ? SPOUSE_ANNUAL : 0) + dependents * DEPENDENT_ANNUAL
      : 0;

    var annualTotal = pensionAnnual + familyAnnual;
    var monthlyPension = Math.round(pensionAnnual / 12);
    var monthlyFamily = Math.round(familyAnnual / 12);
    var monthlyTotal = monthlyPension + monthlyFamily; // 표시 항목 합계와 일치

    return {
      months: months,
      years: Math.floor(months / 12),
      remainMonths: months % 12,
      eligible: eligible,
      shortMonths: Math.max(0, MIN_MONTHS - months),
      aValue: aValue,
      bValue: bValue,
      constant: constant,
      overMonths: overMonths,
      overFactor: overFactor,
      paymentRate: paymentRate,               // 0~1
      basicAnnual: Math.round(basicAnnual),
      basicMonthly: Math.round(basicAnnual / 12),
      pensionAnnualBeforeAdjust: Math.round(pensionAnnualBeforeAdjust),
      monthlyBeforeAdjust: Math.round(pensionAnnualBeforeAdjust / 12),
      adjustMonths: adjustMonths,
      adjustFactor: adjustFactor,
      adjustRate: (adjustFactor - 1) * 100,   // % (음수 감액)
      monthlyPension: monthlyPension,
      spouse: spouse,
      dependents: dependents,
      familyAnnual: familyAnnual,
      monthlyFamily: monthlyFamily,
      monthlyTotal: monthlyTotal,
      annualTotal: Math.round(annualTotal),
      replacementRate: bValue > 0 ? monthlyPension / bValue * 100 : 0,
      replacementRateWithFamily: bValue > 0 ? monthlyTotal / bValue * 100 : 0
    };
  }

  return {
    compute: compute,
    DEFAULT_A: DEFAULT_A,
    DEFAULT_CONSTANT: DEFAULT_CONSTANT,
    SPOUSE_ANNUAL: SPOUSE_ANNUAL,
    DEPENDENT_ANNUAL: DEPENDENT_ANNUAL
  };
});
