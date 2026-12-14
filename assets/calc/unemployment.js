/* 실업급여(구직급여) 계산 — 2026년 1월 1일 이후 이직자 기준
   근거: 고용보험법 §46(구직급여일액), §50·별표1(소정급여일수), §45⑤·시행령 §68(상한),
        하한 = 최저임금 × 80% × 1일 소정근로시간(2026년 10,320원 기준 8시간 66,048원) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcUnemployment = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CAP_2026 = { baseDaily: 113500, daily: 68100, minDaily: 66048 };
  var CAP_2025 = { baseDaily: 110000, daily: 66000, minDaily: 64192 };

  // 소정급여일수 (고용보험법 별표1, 2019.10.1. 이후 이직자)
  function benefitDays(years, senior) {
    if (years < 1) return 120;
    if (years < 3) return senior ? 180 : 150;
    if (years < 5) return senior ? 210 : 180;
    if (years < 10) return senior ? 240 : 210;
    return senior ? 270 : 240;
  }

  function compute(o) {
    var wages3 = Math.max(0, Number(o.wages3) || 0);
    var days3 = Math.max(1, Number(o.periodDays) || 92);
    var years = Math.max(0, Number(o.years) || 0);
    var senior = !!o.senior;
    var hourPerDay = Math.max(1, Math.min(8, Number(o.hourPerDay) || 8));
    var cap = o.year === '2025' ? CAP_2025 : CAP_2026;

    var avgDaily = wages3 / days3;
    var baseDaily = Math.min(avgDaily, cap.baseDaily);
    var raw = baseDaily * 0.6;

    // 하한은 1일 소정근로시간에 비례 (8시간 미만은 최저임금×80%×시간)
    var minDaily = cap.minDaily / 8 * hourPerDay;
    var daily = Math.min(cap.daily, Math.max(minDaily, raw));
    daily = Math.floor(daily);

    var applied = daily >= cap.daily - 0.5 ? '상한' : (daily <= minDaily + 0.5 ? '하한' : '평균임금 60%');
    var days = benefitDays(years, senior);

    return {
      avgDaily: avgDaily,
      baseDaily: baseDaily,
      raw: raw,
      minDaily: minDaily,
      capDaily: cap.daily,
      daily: daily,
      applied: applied,
      days: days,
      total: daily * days,
      monthly: daily * 30,
      hourPerDay: hourPerDay,
      years: years,
      senior: senior
    };
  }

  return { compute: compute, benefitDays: benefitDays, CAP_2026: CAP_2026 };
});
