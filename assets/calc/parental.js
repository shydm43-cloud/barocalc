/* 육아휴직급여 계산 (2026년 12월 기준)
   근거
   · 고용보험법 §70①: 육아휴직 30일 이상 부여 + 피보험 단위기간 180일 이상
   · 고용보험법 시행령 §95①: 1~3개월 통상임금 100%(상한 250만), 4~6개월 100%(상한 200만),
     7개월~종료일 80%(상한 160만), 하한 70만
   · 고용보험법 시행령 §95의3①: 같은 자녀, 출생 후 18개월이 될 때까지 부모가 모두 육아휴직하면
     첫 6개월 상한 250·250·300·350·400·450만(적용 개월 = 부모가 공통으로 사용한 기간, 최대 6개월),
     7개월째부터 80%(상한 160만), 하한 부모 각각 70만
   · 고용보험법 시행령 §95의3③: 한부모는 1~3개월 300만·4~6개월 200만·7개월~ 160만, 하한 70만
   · 고용보험법 시행령 §98: 사업주가 육아휴직을 이유로 준 금품 + 급여가 월 통상임금을 넘으면 초과분 감액
   · 2025.1.1. 이후 시작한 휴직분은 사후지급금(25%) 폐지 → 휴직 중 전액 지급
   · 소득세법 §12③마목: 육아휴직 급여는 비과세 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcParental = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var FLOOR = 700000;                 // 월 하한 70만원
  var LATE_RATE = 0.8;                // 7개월째부터 통상임금의 80%
  var LATE_CAP = 1600000;             // 7개월째부터 월 상한 160만원
  var MAX_MONTHS = 18;                // 기본 1년 + 6개월(부모 각 3개월 이상·한부모·장애아동 부모)

  // 개월차별 월 상한 (원)
  var CAP = {
    general: [2500000, 2500000, 2500000, 2000000, 2000000, 2000000],
    single: [3000000, 3000000, 3000000, 2000000, 2000000, 2000000],
    both: [2500000, 2500000, 3000000, 3500000, 4000000, 4500000]
  };

  function clampInt(v, lo, hi, fallback) {
    var n = Math.round(Number(v));
    if (!isFinite(n)) n = fallback;
    if (n < lo) n = lo;
    if (n > hi) n = hi;
    return n;
  }

  // 개월차별 표에 쓰는 설명 (적용 구간과 상한을 함께 보여 준다)
  function label(kind, m, cap) {
    var man = Math.round(cap / 10000);
    if (kind === 'special') return '부모 함께 특례 ' + m + '개월차 (상한 ' + man + '만원)';
    if (kind === 'first') return cap === 3000000 ? '한부모 1~3개월 (상한 300만원)' : '1~3개월 (상한 250만원)';
    if (kind === 'mid') return '4~6개월 (상한 200만원)';
    return '7개월 이후 (80%, 상한 160만원)';
  }

  // 개월차 m의 지급률·상한. common = 부모가 공통으로 사용한 개월(최대 6)
  function tier(type, m, common) {
    if (type === 'both' && m <= common) {
      return { rate: 1, cap: CAP.both[m - 1], kind: 'special' };
    }
    if (type === 'single' && m <= 3) {
      return { rate: 1, cap: CAP.single[m - 1], kind: 'first' };
    }
    if (m <= 3) return { rate: 1, cap: CAP.general[m - 1], kind: 'first' };
    if (m <= 6) return { rate: 1, cap: CAP.general[m - 1], kind: 'mid' };
    return { rate: LATE_RATE, cap: LATE_CAP, kind: 'late' };
  }

  function pay(wage, t) {
    var base = Math.floor(wage * t.rate);        // 통상임금 × 지급률
    var amount = base;
    var capped = false, floored = false;
    if (amount > t.cap) { amount = t.cap; capped = true; }
    if (amount < FLOOR) { amount = FLOOR; floored = true; }  // 하한은 상한보다 뒤에 적용(70만원 미만 보정)
    return { base: base, amount: Math.floor(amount), capped: capped, floored: floored };
  }

  function series(wage, months, type, common) {
    var rows = [], total = 0;
    var sum = { first: 0, mid: 0, late: 0, special: 0, r1: 0, r2: 0, r3: 0 };
    for (var m = 1; m <= months; m++) {
      var t = tier(type, m, common);
      var p = pay(wage, t);
      total += p.amount;
      sum[t.kind] += p.amount;
      if (m <= 3) sum.r1 += p.amount;
      else if (m <= 6) sum.r2 += p.amount;
      else sum.r3 += p.amount;
      rows.push({
        month: m,
        kind: t.kind,
        rate: t.rate,
        cap: t.cap,
        base: p.base,
        amount: p.amount,
        capped: p.capped,
        floored: p.floored,
        label: label(t.kind, m, t.cap)
      });
    }
    return { rows: rows, total: total, sum: sum, afterSpecial: total - sum.special };
  }

  /* o = { wage, months, type: general|both|single, partnerWage, partnerMonths, first: me|partner } */
  function compute(o) {
    o = o || {};
    var wage = Math.max(0, Math.floor(Number(o.wage) || 0));
    var months = clampInt(o.months, 1, MAX_MONTHS, 12);
    var type = (o.type === 'both' || o.type === 'single') ? o.type : 'general';
    var partnerWage = Math.max(0, Math.floor(Number(o.partnerWage) || 0));
    var partnerMonths = clampInt(o.partnerMonths, 1, MAX_MONTHS, 6);
    var first = o.first === 'partner' ? 'partner' : 'me';

    // 특례 적용 개월 = 부모가 공통으로 사용한 기간(최대 6개월)
    var common = type === 'both' ? Math.min(months, partnerMonths, 6) : 0;

    var mine = series(wage, months, type, common);
    var partner = null;
    if (type === 'both') partner = series(partnerWage, partnerMonths, 'both', common);

    // 먼저 쓴 부모는 일반 급여를 먼저 받고, 두 번째 부모가 신청할 때 차액을 추가로 받는다
    var topUp = 0, firstPaid = 0, firstFinal = 0, topUpTo = '';
    if (type === 'both' && common > 0) {
      var fw = first === 'me' ? wage : partnerWage;
      var fm = Math.min(common, first === 'me' ? months : partnerMonths);
      var paid = series(fw, fm, 'general', 0);
      var final = series(fw, fm, 'both', fm);
      firstPaid = paid.total;
      firstFinal = final.total;
      topUp = Math.max(0, final.total - paid.total);
      topUpTo = first === 'me' ? 'me' : 'partner';
    }

    // 같은 조건으로 일반 규정만 적용했을 때(비교용)
    var generalOnly = series(wage, months, 'general', 0);
    var partnerGeneral = type === 'both' ? series(partnerWage, partnerMonths, 'general', 0) : null;

    var household = mine.total + (partner ? partner.total : 0);
    var wageTotal = wage * months;
    return {
      wage: wage,
      months: months,
      type: type,
      common: common,
      rows: mine.rows,
      sum: mine.sum,
      afterSpecial: mine.afterSpecial,
      total: mine.total,
      average: Math.round(mine.total / months),
      replacement: wageTotal > 0 ? mine.total / wageTotal * 100 : 0,
      monthlyReplacement: wage > 0 ? Math.min(1, mine.average / wage) * 100 : 0,
      capHitMonths: mine.rows.filter(function (r) { return r.capped; }).length,
      floorHitMonths: mine.rows.filter(function (r) { return r.floored; }).length,

      partner: type === 'both' ? {
        wage: partnerWage,
        months: partnerMonths,
        rows: partner.rows,
        sum: partner.sum,
        total: partner.total,
        average: Math.round(partner.total / partnerMonths)
      } : null,

      household: household,
      topUp: topUp,
      topUpTo: topUpTo,
      firstPaid: firstPaid,
      firstFinal: firstFinal,
      first: first,

      generalTotal: generalOnly.total,
      extraVsGeneral: mine.total - generalOnly.total,
      householdGeneral: generalOnly.total + (partnerGeneral ? partnerGeneral.total : 0),
      householdExtraVsGeneral: household - (generalOnly.total + (partnerGeneral ? partnerGeneral.total : 0))
    };
  }

  return {
    compute: compute,
    FLOOR: FLOOR,
    MAX_MONTHS: MAX_MONTHS,
    CAP: CAP
  };
});
