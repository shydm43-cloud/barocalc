/* 육아기 근로시간 단축급여 — 2026년 기준 (월급 + 단축급여 + 감액)
   근거
     · 「고용보험법」 제73조의2① — 육아기 근로시간 단축을 30일(출산전후휴가 기간과 중복되는 기간은 제외) 이상
       실시한 피보험자 중 단축 시작일 이전 피보험 단위기간 합산 180일 이상인 사람에게 지급
     · 같은 조 ② — 단축 시작일 이후 1개월부터 단축 종료일 이후 12개월 이내에 신청
     · 「고용보험법 시행령」 제104조의2② (2025. 12. 23. 개정, 대통령령 제35934호, 2026. 1. 1. 시행)
       [매주 최초 10시간 단축분] = 단축 개시일 기준 월 통상임금(상한 250만원·하한 50만원)
                                   × 10(주당 단축시간이 10시간 미만이면 실제 단축시간) ÷ 단축 전 소정근로시간
       [나머지 근로시간 단축분] = 월 통상임금의 80%(상한 160만원·하한 50만원)
                                 × (단축 전 소정근로시간 − 단축 후 소정근로시간 − 10) ÷ 단축 전 소정근로시간
       단서 — 지급대상 기간이 1개월을 채우지 못하면 위 금액 ÷ 그 달의 일수 × 그 달에 단축을 사용한 일수
     · 같은 영 부칙(제35934호) 제3조 — 시행 전에 단축을 시작했더라도 2026. 1. 1. 이후 남은 단축기간에 새 상한 적용
     · 같은 영 제104조의4 — 사업주에게서 받은 금품(임금 + 단축을 이유로 지급받은 금품)과 단축급여의 합이
       기준 월 통상임금(단축 시작일의 직전 월 기준, 인상 시 인상일 전후 구분)을 넘으면 초과분을 급여에서 뺀다
     · 2025년 상한 — 최초 10시간 220만원 / 나머지 150만원 (대통령령 제35934호로 인상 전)
     · 「남녀고용평등과 일·가정 양립 지원에 관한 법률」 제19조의2①(만 12세 이하 또는 초등학교 6학년 이하 자녀),
       ③(단축 후 주 15시간 이상 35시간 이하), ④(기간 1년 이내 + 육아휴직 기간 중 미사용 기간의 2배)
     · 같은 법 제19조의3①(근로시간에 비례한 적용 외 불리한 처우 금지), 제19조의4②(분할 시 1회 1개월 이상)
     · 「고용보험법 시행규칙」 제116조② — 매월 단위 신청, 해당 월분은 다음 달 말일까지
     · 「소득세법」 제12조③마목 — 육아기 근로시간 단축 급여 비과세
     2027년 상한 인상은 2026-12-16 기준 확정되지 않았다. */
var CalcReducedHours = (function () {
  'use strict';

  var RULES = {
    year: 2026,
    bandHours: 10,                        // 최초 10시간 단축분 / 나머지
    band1: { rate: 1, cap: 2500000, floor: 500000 },   // 2026년 상한·하한
    band2: { rate: 0.8, cap: 1600000, floor: 500000 },
    prev: { band1Cap: 2200000, band2Cap: 1500000 },    // 2025년 상한
    beforeMin: 15, beforeMax: 40,         // 근로기준법 제50조(주 40시간)
    afterMin: 15, afterMax: 35,           // 남녀고용평등법 제19조의2③
    baseMonths: 12,                       // 기본 1년
    maxMonths: 36,                        // 1년 + 미사용 육아휴직 기간(1년)의 2배
    parentalAnnual: 12,
    childAgeMax: 12
  };

  function num(v) {
    var n = typeof v === 'number' ? v : parseFloat(String(v == null ? '' : v).replace(/[^0-9.\-]/g, ''));
    return isFinite(n) ? n : 0;
  }

  function comma(n) {
    var neg = n < 0;
    var s = Math.round(Math.abs(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + s;
  }

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  // 원 미만 버림 (계산 편의 — 시행령에 끝수 처리 규정은 없다)
  function floorWon(v) { return Math.floor(v + 1e-9); }

  /* 단축 전·후 주 소정근로시간과 월 통상임금으로 산식 급여를 구한다.
     cap1·cap2 를 바꾸면 2025년 상한과 비교할 수 있다. */
  function bandCalc(wage, before, after, cap1, cap2) {
    var reduced = Math.max(0, before - after);
    var h1 = Math.min(reduced, RULES.bandHours);
    var h2 = Math.max(0, reduced - RULES.bandHours);

    var rawBase1 = wage;                                   // 월 통상임금 100%
    var rawBase2 = wage * RULES.band2.rate;                // 월 통상임금의 80%
    var base1 = clamp(rawBase1, RULES.band1.floor, cap1);
    var base2 = clamp(rawBase2, RULES.band2.floor, cap2);

    var raw1 = before > 0 ? floorWon(base1 * h1 / before) : 0;
    var raw2 = before > 0 ? floorWon(base2 * h2 / before) : 0;

    return {
      reduced: reduced,
      h1: h1, h2: h2,
      base1: base1, base2: base2,
      raw1: raw1, raw2: raw2, raw: raw1 + raw2,
      cap1Applied: rawBase1 > cap1,
      cap2Applied: rawBase2 > cap2,
      floor1Applied: rawBase1 < RULES.band1.floor,
      floor2Applied: rawBase2 < RULES.band2.floor
    };
  }

  // 화면의 시간별 표에서 쓰는 간단 조회
  function benefitOf(wage, before, after) {
    return bandCalc(Math.max(0, num(wage)), num(before), num(after),
      RULES.band1.cap, RULES.band2.cap);
  }

  function compute(input) {
    var o = input || {};
    var wage = Math.max(0, num(o.wage));
    var before = o.before === undefined ? 40 : num(o.before);
    var after = o.after === undefined ? 30 : num(o.after);
    var companyExtra = Math.max(0, num(o.companyExtra));
    var months = o.months === undefined ? 12 : Math.max(0, num(o.months));
    var parentalMonths = clamp(Math.round(num(o.parentalMonths)), 0, RULES.parentalAnnual);
    var childOk = o.childOk === undefined ? true : !!o.childOk;
    var insured180 = o.insured180 === undefined ? true : !!o.insured180;
    var service6 = o.service6 === undefined ? true : !!o.service6;

    // 1) 산식 급여 (2026년 / 비교용 2025년)
    var cur = bandCalc(wage, before, after, RULES.band1.cap, RULES.band2.cap);
    var old = bandCalc(wage, before, after, RULES.prev.band1Cap, RULES.prev.band2Cap);
    var diff2026 = cur.raw - old.raw;

    // 2) 회사 월급 (근로시간 비례 — 남녀고용평등법 제19조의3①) + 회사 추가 지급금
    var companyWage = (before > 0 && after > 0 && after < before)
      ? floorWon(wage * after / before) : 0;
    var companyTotal = companyWage + companyExtra;

    // 3) 감액 (시행령 제104조의4)
    var combined = companyTotal + cur.raw;
    var excess = Math.max(0, combined - wage);
    var reduction = Math.min(excess, cur.raw);
    var monthlyBenefit = cur.raw - reduction;
    var monthlyTotal = companyTotal + monthlyBenefit;
    var diff = monthlyTotal - wage;
    var keepRate = wage > 0 ? monthlyTotal / wage : 0;

    // 4) 사용 기간 (1년 + 쓰지 않은 육아휴직 기간의 2배)
    var maxMonths = RULES.baseMonths + (RULES.parentalAnnual - parentalMonths) * 2;
    var periodMonths = Math.min(months, maxMonths);
    var periodBenefit = monthlyBenefit * periodMonths;
    var periodTotal = monthlyTotal * periodMonths;
    var periodDiff = periodTotal - wage * periodMonths;

    // 5) 요건 판정
    var reasons = [];
    var notes = [];
    var hoursOk = before >= RULES.beforeMin && before <= RULES.beforeMax &&
                  after >= RULES.afterMin && after <= RULES.afterMax &&
                  after < before;

    if (!childOk) {
      reasons.push({
        code: 'child',
        label: '대상 자녀 요건',
        detail: '만 12세 이하 또는 초등학교 6학년 이하 자녀(입양 자녀 포함)를 양육할 때 신청할 수 있습니다'
                + ' (남녀고용평등법 제19조의2①).'
      });
    }
    if (!hoursOk) {
      var hDetail;
      if (before < RULES.beforeMin || before > RULES.beforeMax) {
        hDetail = '단축 전 주 소정근로시간은 15~40시간 범위여야 합니다(입력 ' + before + '시간).';
      } else if (after < RULES.afterMin) {
        hDetail = '단축 후 근로시간은 주 15시간 이상이어야 합니다(입력 ' + after + '시간, 남녀고용평등법 제19조의2③).';
      } else if (after > RULES.afterMax) {
        hDetail = '단축 후 근로시간은 주 35시간을 넘을 수 없습니다(입력 ' + after + '시간, 남녀고용평등법 제19조의2③).';
      } else {
        hDetail = '단축 후 시간(' + after + '시간)이 단축 전 시간(' + before + '시간)보다 짧아야 합니다.';
      }
      reasons.push({ code: 'hours', label: '근로시간 요건', detail: hDetail });
    }
    if (!insured180) {
      reasons.push({
        code: 'insured',
        label: '피보험 단위기간 180일 미만',
        detail: '단축을 시작한 날 이전 고용보험 피보험 단위기간이 합산 180일 이상이어야 급여를 받습니다'
                + ' (고용보험법 제73조의2①).'
      });
    }
    var days30 = months >= 1;
    if (!days30) {
      reasons.push({
        code: 'days30',
        label: '단축 기간 30일 미만',
        detail: '육아기 근로시간 단축을 30일 이상 실시해야 급여가 지급됩니다. 출산전후휴가 기간과 겹치는 기간은'
                + ' 빼고 셉니다(고용보험법 제73조의2①).'
      });
    }
    var periodOver = months > maxMonths;
    if (periodOver) {
      reasons.push({
        code: 'period',
        label: '최대 사용기간 초과',
        detail: '같은 자녀로 쓴 육아휴직 ' + parentalMonths + '개월을 빼면 단축은 최대 ' + maxMonths
                + '개월까지입니다(1년 + 쓰지 않은 육아휴직 기간의 2배, 남녀고용평등법 제19조의2④). '
                + '입력한 ' + months + '개월 중 ' + maxMonths + '개월만 급여 대상입니다.'
      });
    }

    // 6) 참고 문구
    if (reduction > 0) {
      notes.push('회사에서 받는 금품(월급 ' + comma(companyWage) + '원 + 추가 지급금 ' + comma(companyExtra)
        + '원)과 단축급여 ' + comma(cur.raw) + '원을 합하면 ' + comma(combined) + '원으로 기준 월 통상임금 '
        + comma(wage) + '원을 ' + comma(excess) + '원 넘습니다. 초과분을 급여에서 빼고 지급합니다(시행령 제104조의4).');
    }
    if (diff2026 > 0) {
      notes.push('같은 조건을 2025년 상한(최초 10시간 220만원·나머지 150만원)으로 계산하면 월 ' + comma(old.raw)
        + '원입니다. 2026년 상한 인상으로 월 ' + comma(diff2026) + '원 늘었습니다(대통령령 제35934호, 2026.1.1. 시행).');
    }
    if (cur.cap1Applied) {
      notes.push('월 통상임금이 최초 10시간 구간 기준금액 상한(250만원)을 넘어 250만원으로 맞춰 계산했습니다. '
        + '상한은 받는 금액이 아니라 곱하기 전 기준금액에 걸립니다.');
    }
    if (cur.cap2Applied && cur.h2 > 0) {
      notes.push('나머지 구간은 월 통상임금의 80%(' + comma(Math.floor(wage * 0.8)) + '원)가 상한 160만원을 넘어 '
        + '160만원으로 맞춰 계산했습니다.');
    }
    if (parentalMonths >= RULES.parentalAnnual) {
      notes.push('같은 자녀로 육아휴직을 12개월 다 쓰면 가산 기간이 없어 단축 기간은 12개월까지입니다.');
    }
    notes.push('월 통상임금은 단축 개시일 기준으로 보고, 단축 기간 중 임금 인상이 없으며 회사 월급이 통상임금에 '
      + '비례해 줄어든다고 가정했습니다. 원 미만은 버립니다.');

    var checks = [
      { code: 'child', label: '대상 자녀', detail: '만 12세 이하 또는 초등학교 6학년 이하', ok: childOk },
      { code: 'hours', label: '단축 후 근로시간',
        detail: '주 ' + after + '시간 (15~35시간, 단축 전 ' + before + '시간)', ok: hoursOk },
      { code: 'period', label: '사용 기간',
        detail: months + '개월 · 최대 ' + maxMonths + '개월', ok: days30 && !periodOver },
      { code: 'insured', label: '피보험 단위기간', detail: '단축 시작일 이전 180일 이상', ok: insured180 },
      { code: 'service', label: '회사 계속근로',
        detail: '6개월 이상 (미만이면 회사가 허용하지 않을 수 있음)', ok: service6 }
    ];

    return {
      year: RULES.year,
      wage: wage, before: before, after: after, reducedHours: Math.max(0, before - after),
      months: months, parentalMonths: parentalMonths, maxMonths: maxMonths, periodMonths: periodMonths,
      hours1: cur.h1, hours2: cur.h2,
      base1: cur.base1, base2: cur.base2,
      cap1Applied: cur.cap1Applied, cap2Applied: cur.cap2Applied,
      floor1Applied: cur.floor1Applied, floor2Applied: cur.floor2Applied,
      raw1: cur.raw1, raw2: cur.raw2, raw: cur.raw,
      prev: old,
      diff2026: diff2026,
      companyWage: companyWage, companyExtra: companyExtra, companyTotal: companyTotal,
      combined: combined, excess: excess, reduction: reduction,
      monthlyBenefit: monthlyBenefit, monthlyTotal: monthlyTotal,
      diff: diff, keepRate: keepRate,
      periodBenefit: periodBenefit, periodTotal: periodTotal, periodDiff: periodDiff,
      verdict: reasons.length === 0 ? 'pass' : 'fail',
      reasons: reasons, notes: notes, checks: checks,
      limits: {
        band1Cap: RULES.band1.cap, band2Cap: RULES.band2.cap,
        band1Floor: RULES.band1.floor, band2Floor: RULES.band2.floor,
        prevBand1Cap: RULES.prev.band1Cap, prevBand2Cap: RULES.prev.band2Cap,
        afterMin: RULES.afterMin, afterMax: RULES.afterMax, maxMonths: RULES.maxMonths
      }
    };
  }

  return {
    compute: compute,
    benefitOf: benefitOf,
    RULES: RULES
  };
})();
