/* 전월세 전환율·월세 환산
   근거: 주택임대차보호법 제7조의2(월차임 전환 시 산정률의 제한),
        같은 법 시행령 제9조(연 10%와 한국은행 기준금리+연 2% 중 낮은 비율이 상한).
        기준금리 기본값 3.25%는 2026-11-26 금융통화위원회 결정 기준(확인일 2026-12-16). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcRentConversion = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function num(v, dflt) {
    var n = Number(v);
    return isFinite(n) ? n : dflt;
  }

  // 법정 상한 = min(연 10%, 기준금리 + 연 2%)
  function legalCapRate(baseRate) {
    var b = Math.max(0, num(baseRate, 3.25));
    return Math.min(10, b + 2);
  }

  function compute(o) {
    o = o || {};
    var deposit = Math.max(0, num(o.deposit, 0));           // 월세 보증금
    var monthlyRent = Math.max(0, num(o.monthlyRent, 0));   // 월세
    var baseRate = Math.max(0, num(o.baseRate, 3.25));      // 한국은행 기준금리(%)
    var capRate = legalCapRate(baseRate);
    var rate = num(o.rate, NaN);                            // 적용 전환율(%/년)
    if (!isFinite(rate) || rate <= 0) rate = capRate;
    var jeonse = Math.max(0, num(o.jeonse, 0));             // 전세 보증금(전환 전)
    var targetDeposit = Math.max(0, num(o.targetDeposit, 0)); // 전환 후 남길 보증금

    // 1) 보증금+월세 → 전세 환산액 = 보증금 + 월세×12 ÷ 전환율
    var annualRent = monthlyRent * 12;
    var rentAsDeposit = Math.round(annualRent / (rate / 100));
    var jeonseEquivalent = deposit + rentAsDeposit;

    // 2) 전세 → 보증금+월세: 월세 = (전세금 − 남길 보증금) × 전환율 ÷ 12
    var converted = Math.max(0, jeonse - targetDeposit);
    var monthlyFromJeonse = Math.round(converted * (rate / 100) / 12);
    var maxMonthlyLegal = Math.round(converted * (capRate / 100) / 12);

    return {
      deposit: deposit,
      monthlyRent: monthlyRent,
      annualRent: annualRent,
      baseRate: baseRate,
      capRate: capRate,
      rate: rate,
      overCap: rate > capRate + 1e-9,
      rentAsDeposit: rentAsDeposit,
      jeonseEquivalent: jeonseEquivalent,
      jeonse: jeonse,
      targetDeposit: Math.min(targetDeposit, jeonse || targetDeposit),
      converted: converted,
      monthlyFromJeonse: monthlyFromJeonse,
      annualFromJeonse: monthlyFromJeonse * 12,
      maxMonthlyLegal: maxMonthlyLegal,
      excessMonthly: Math.max(0, monthlyFromJeonse - maxMonthlyLegal)
    };
  }

  return { compute: compute, legalCapRate: legalCapRate };
});
