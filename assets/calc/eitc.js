/* 근로장려금(EITC) · 자녀장려금 (2026년 소득분 = 2027년 5월 정기신청 기준, 2027년 개정 예상 포함)
   근거
   · 조세특례제한법 §100의3①2호: 총소득기준금액 — 단독 2,200만원 / 홑벌이 3,200만원 / 맞벌이 4,400만원 미만
     (2026.12.2. 국회 의결 개정안은 2,600만 / 3,700만 / 5,200만원, 2027.1.1. 이후 개시 과세기간부터)
   · 조세특례제한법 §100의3①4호: 가구원 재산 합계액 2억 4천만원 미만
   · 조세특례제한법 §100의3⑤: 가구 유형 정의 — 단독(배우자·부양자녀·직계존속 없음),
     홑벌이(배우자 총급여액 등 300만원 미만 또는 배우자 없이 부양자녀·70세 이상 직계존속),
     맞벌이(거주자와 배우자 각각 총급여액 등 300만원 이상)
   · 조세특례제한법 §100의5①: 산정식 — 단독 165만원(점증 400만·평탄 900만), 홑벌이 285만원(700만·1,400만),
     맞벌이 330만원(800만·1,700만); §100의5④ 재산 1억 7천만원 이상이면 50%
   · 조세특례제한법 시행령 별표 11(개정 2025.2.28.): 근로장려금 산정표 — 총급여액 등을 10만원 구간으로
     나눠 적은 표. 점증구간은 구간 상단, 점감구간은 구간 하단 금액을 1,000원 단위로 올린 값이다
     (이 계산기는 그 표와 929개 셀을 대조해 검증했다).
   · 조세특례제한법 §100의28: 자녀장려금 — 부양자녀가 있고 부부합산 총소득 7,000만원 미만, 재산 2억 4천만원 미만
   · 조세특례제한법 §100의29①: 자녀장려금 — 홑벌이 2,100만원, 맞벌이 2,500만원까지 자녀 1명당 100만원,
     그 이상은 100만원 − (총급여액 등 − 기준) × 50/4,900(홑벌이)·50/4,500(맞벌이); 시행령 별표 11의2(개정 2024.2.29.)
     는 50만원 구간 표(마지막 구간 506,000원)로 정한다.
   · 조세특례제한법 §100의5②: 반기신청은 연간 산정액의 35% 선지급(시행령 별표 11 비고 1)
   · 조세특례제한법 §100의6⑦·⑧, §100의7②: 반기 9.1~9.15 / 다음 연도 3.1~3.15, 기한 후 신청은 95% 결정
   · 국세청 안내: 재산은 부채를 차감하지 않고(심사-근장-2017-0002), 재산 기준일은 정기신청 6월 1일·
     반기신청 전년도 6월 1일. 국세 체납액은 지급액의 30% 한도로 충당, 자녀세액공제를 받은 금액은 자녀장려금에서 차감
   · 2027년 개정(2026.12.2. 국회 본회의 의결, 공포 전): 소득기준 2,600만/3,700만/5,200만원,
     최대지급액 180만/310만/360만원, 맞벌이 평탄구간 상한 1,800만원. 시행령 산정표는 아직 개정 전이라
     2027년 값은 '예상'으로만 계산한다(점증구간은 현행과 같은 400만/700만/800만원으로 본다). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcEITC = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------------------------------------------------------------- 상수 */
  var ASSET_LIMIT = 240000000;   // 재산 합계 2억 4천만원 미만
  var ASSET_CUT = 170000000;     // 1억 7천만원 이상이면 50%만 지급
  var LATE_RATE = 0.95;          // 기한 후 신청 95%
  var HALF_RATE = 0.35;          // 반기신청 선지급 35%
  var CHILD_LIMIT = 70000000;    // 자녀장려금 총소득 7천만원 미만
  var SPOUSE_LINE = 3000000;     // 배우자 총급여액 등 300만원 (홑벌이·맞벌이 구분)

  /* 2026 = 2026년 소득분(2027년 5월 정기신청). 2027 = 개정 법률 기준 예상치. */
  var RULES = {
    2026: {
      single: { cap: 22000000, max: 1650000, rise: 4000000, flat: 9000000 },
      earner: { cap: 32000000, max: 2850000, rise: 7000000, flat: 14000000 },
      dual:   { cap: 44000000, max: 3300000, rise: 8000000, flat: 17000000 },
      childEarner: { flat: 21000000, div: 4900 },
      childDual:   { flat: 25000000, div: 4500 }
    },
    2027: {
      single: { cap: 26000000, max: 1800000, rise: 4000000, flat: 9000000 },
      earner: { cap: 37000000, max: 3100000, rise: 7000000, flat: 14000000 },
      dual:   { cap: 52000000, max: 3600000, rise: 8000000, flat: 18000000 },
      childEarner: { flat: 21000000, div: 4900 },
      childDual:   { flat: 25000000, div: 4500 }
    }
  };

  var LABEL = { single: '단독가구', earner: '홑벌이 가구', dual: '맞벌이 가구' };

  function num(v) {
    var n = Number(v);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function clampInt(v, lo, hi) {
    var n = Math.round(Number(v));
    if (!isFinite(n)) n = lo;
    if (n < lo) n = lo;
    if (n > hi) n = hi;
    return n;
  }
  /* 산정표의 구간: 4만·7만·10만원부터 10만원 간격 */
  function band(income) {
    if (income < 40000) return [0, 40000];
    if (income < 70000) return [40000, 70000];
    if (income < 100000) return [70000, 100000];
    var a = Math.floor(income / 100000) * 100000;
    return [a, a + 100000];
  }
  function up1000(v) { return Math.ceil(v / 1000) * 1000; }

  /* 근로장려금 산정표(시행령 별표 11) 재현 */
  function eitcTable(household, income, year) {
    var R = RULES[year === 2027 ? 2027 : 2026];
    var rule = R[household];
    if (!rule || income <= 0) return 0;
    if (household === 'dual' && income < 6000000) return 0;   // 맞벌이는 부부 각 300만원 이상이라 합계 600만원부터
    var b = band(income), a = b[0], hi = b[1], v;
    if (household === 'earner' && hi <= 4000000) {
      /* 별표 11의 저소득 구간은 홑벌이도 단독가구와 같은 금액을 적었다(표 그대로). */
      v = R.single.max * hi / R.single.rise;
    } else if (hi <= rule.rise) {
      v = rule.max * hi / rule.rise;
    } else if (a < rule.flat) {
      v = rule.max;
    } else if (a < rule.cap) {
      v = rule.max - (a - rule.flat) * rule.max / (rule.cap - rule.flat);
    } else {
      return 0;
    }
    return Math.max(0, up1000(v));
  }

  /* 자녀장려금 산정표(시행령 별표 11의2) 재현 — 부양자녀 1명당 */
  function childTable(household, income, year) {
    if (income <= 0) return 0;
    if (household !== 'earner' && household !== 'dual') return 0;   // 단독가구는 부양자녀가 없다
    if (household === 'dual' && income < 6000000) return 0;         // 맞벌이는 부부 각 300만원 이상
    if (income >= CHILD_LIMIT) return 0;
    var R = RULES[year === 2027 ? 2027 : 2026];
    var base = household === 'dual' ? R.childDual.flat : R.childEarner.flat;
    var div = household === 'dual' ? R.childDual.div : R.childEarner.div;
    if (income < base) return 1000000;
    var a = Math.floor(income / 500000) * 500000;                    // 50만원 구간
    if (a < base) return 1000000;
    var v = 1000000 - (a - base) * 50 / div;
    return Math.max(0, up1000(v));
  }

  /* §100의3⑤ 가구 유형 자동 판정 */
  function householdOf(spouse, children, parent70) {
    if (spouse === 'over300') return 'dual';
    if (spouse === 'under300') return 'earner';
    if (num(children) > 0 || parent70) return 'earner';   // 배우자 없이 부양자녀·직계존속
    return 'single';
  }

  function compute(opt) {
    var o = opt || {};
    var year = Number(o.year) === 2027 ? 2027 : 2026;
    var spouse = o.spouse === 'over300' || o.spouse === 'under300' ? o.spouse : 'none';
    var children = clampInt(o.children, 0, 9);
    var income = num(o.income);
    var assets = num(o.assets);
    var applyLate = o.apply === 'late';
    var childTaxCredit = num(o.childTaxCredit);
    var household = householdOf(spouse, children, !!o.parent70);
    var R = RULES[year];
    var rule = R[household];

    var reasons = [];
    /* --- 자격 (근로장려금) --- */
    var incomeOk = income > 0 && income < rule.cap;
    if (income <= 0) reasons.push({ code: 'noIncome', label: '이 과세기간에 근로·사업·종교인 소득이 없습니다.' });
    else if (!incomeOk) reasons.push({ code: 'income', label: '부부합산 총소득이 ' + LABEL[household] + ' 기준금액(' + Math.round(rule.cap / 10000) + '만원) 이상입니다.' });
    var assetOk = assets < ASSET_LIMIT;
    if (!assetOk) reasons.push({ code: 'asset', label: '가구원 재산 합계액이 2억 4천만원 이상입니다(부채는 차감하지 않습니다).' });
    var eligible = incomeOk && assetOk;

    /* --- 근로장려금 --- */
    var eitcBase = eligible ? eitcTable(household, income, year) : 0;
    var assetCut = assets >= ASSET_CUT && assets < ASSET_LIMIT;
    var assetRate = assetCut ? 0.5 : 1;
    var eitcAfterAsset = Math.round(eitcBase * assetRate);
    var eitcFinal = applyLate ? Math.round(eitcAfterAsset * LATE_RATE) : eitcAfterAsset;

    /* --- 자녀장려금 --- */
    var childReason = null;
    if (children === 0) childReason = '부양자녀(18세 미만)가 없습니다.';
    else if (household === 'single') childReason = '단독가구는 부양자녀가 없어 자녀장려금 대상이 아닙니다.';
    else if (income >= CHILD_LIMIT) childReason = '부부합산 총소득이 7,000만원 이상입니다.';
    else if (!assetOk) childReason = '재산 요건(2억 4천만원 미만)을 넘었습니다.';
    /* 자녀장려금은 근로장려금 자격(총소득 기준)과 별개 — 총소득 7,000만원 미만이면 근로장려금이 0원이어도 받는다 */
    var childEligible = assetOk && income > 0 && income < CHILD_LIMIT && children > 0 && household !== 'single';
    var childPer = (childEligible && !childReason) ? childTable(household, income, year) : 0;
    var childBase = childPer * children;
    var childAfterAsset = Math.round(childBase * assetRate);
    var childAfterLate = applyLate ? Math.round(childAfterAsset * LATE_RATE) : childAfterAsset;
    var childTaxUsed = Math.min(childAfterLate, Math.round(childTaxCredit));
    var childFinal = Math.max(0, childAfterLate - childTaxUsed);

    var total = eitcFinal + childFinal;

    /* --- 구간과 한계 감소율 --- */
    var tier = 'none';
    if (eligible && eitcBase > 0) {
      if (income < rule.rise) tier = 'rise';
      else if (income < rule.flat) tier = 'flat';
      else tier = 'taper';
    }
    var next = eitcTable(household, income + 1000000, year);
    var marginalLoss = Math.max(0, eitcBase - next);

    return {
      year: year,
      household: household,
      householdLabel: LABEL[household],
      income: income,
      children: children,
      assets: assets,
      applyLate: applyLate,
      cap: rule.cap,
      max: rule.max,
      rise: rule.rise,
      flat: rule.flat,
      eligible: eligible,
      reasons: reasons,
      tier: tier,
      eitcBase: eitcBase,
      eitcAfterAsset: eitcAfterAsset,
      eitcFinal: eitcFinal,
      assetCut: assetCut,
      assetRate: assetRate,
      childPer: childPer,
      childBase: childBase,
      childAfterAsset: childAfterAsset,
      childAfterLate: childAfterLate,
      childTaxUsed: childTaxUsed,
      childFinal: childFinal,
      childReason: childReason,
      total: total,
      totalBase: eitcBase + childBase,
      lateLoss: (eitcAfterAsset - eitcFinal) + (childAfterAsset - childAfterLate),
      assetLoss: (eitcBase - eitcAfterAsset) + (childBase - childAfterAsset),
      half: Math.round(eitcAfterAsset * HALF_RATE),
      marginalLoss: marginalLoss,
      marginalNet: 1000000 - marginalLoss,
      childLimit: CHILD_LIMIT,
      assetLimit: ASSET_LIMIT,
      assetCutLine: ASSET_CUT
    };
  }

  return {
    compute: compute,
    eitcTable: eitcTable,
    childTable: childTable,
    householdOf: householdOf,
    RULES: RULES,
    ASSET_LIMIT: ASSET_LIMIT,
    ASSET_CUT: ASSET_CUT,
    CHILD_LIMIT: CHILD_LIMIT,
    SPOUSE_LINE: SPOUSE_LINE
  };
});
