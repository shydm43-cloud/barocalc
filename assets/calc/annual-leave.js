/* 연차수당(연차유급휴가 미사용수당) 추정
   근거: 근로기준법 §60①(1년 80% 이상 출근 시 15일) §60②(1년 미만·80% 미만은
        1개월 개근 시 1일) §60④(3년 이상, 최초 1년 초과 매 2년 1일 가산, 총 25일 한도)
        §60⑤(휴가 기간 임금은 취업규칙 등에서 정하는 통상임금 또는 평균임금),
        근로기준법 시행령 §6(통상임금 시간급 환산), 고용노동부 안내
        (별도 규정이 없으면 통상임금, 월급 ÷ 209시간 = 시간급, 주 40시간 기준).
   세후는 소득세 한계세율 선택값 + 지방소득세(소득세의 10%, 지방세법 §103의13)만
   반영한 참고값이다. 실제 원천징수는 간이세액표, 최종 세액은 연말정산으로 정해지고
   4대보험료는 별도로 빠질 수 있다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcAnnualLeave = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // 법정 연차 발생 일수 (80% 이상 출근·개근 전제)
  function entitledDays(serviceYears, serviceMonths) {
    var years = Math.max(0, Math.floor(Number(serviceYears) || 0));
    if (years < 1) {
      var months = Math.max(0, Math.floor(Number(serviceMonths) || 0));
      return Math.min(11, months);
    }
    return Math.min(25, 15 + Math.floor((years - 1) / 2));
  }

  function compute(o) {
    o = o || {};
    var monthlyWage = Math.max(0, Number(o.monthlyWage) || 0);
    var dailyWageInput = Math.max(0, Number(o.dailyWage) || 0);
    var unusedDays = Math.max(0, Number(o.unusedDays) || 0);
    var monthlyHours = Number(o.monthlyHours);
    if (!isFinite(monthlyHours) || monthlyHours <= 0) monthlyHours = 209;
    var dailyHours = Number(o.dailyHours);
    if (!isFinite(dailyHours) || dailyHours <= 0) dailyHours = 8;
    var taxRate = Number(o.taxRate);
    if (!isFinite(taxRate) || taxRate < 0) taxRate = 0;
    if (taxRate > 100) taxRate = 100;

    var hourlyWage = monthlyWage > 0 ? monthlyWage / monthlyHours : 0;
    var dailyWage = dailyWageInput > 0
      ? Math.round(dailyWageInput)
      : Math.round(hourlyWage * dailyHours);

    var gross = Math.round(dailyWage * unusedDays);
    var incomeTax = Math.round(gross * taxRate / 100);
    var localTax = Math.round(incomeTax * 0.1);
    var net = gross - incomeTax - localTax;

    return {
      monthlyWage: monthlyWage,
      dailyWageInput: dailyWageInput,
      unusedDays: unusedDays,
      monthlyHours: monthlyHours,
      dailyHours: dailyHours,
      hourlyWage: Math.round(hourlyWage),
      dailyWage: dailyWage,
      gross: gross,
      taxRate: taxRate,
      incomeTax: incomeTax,
      localTax: localTax,
      deduction: incomeTax + localTax,
      net: net,
      entitledDays: entitledDays(o.serviceYears, o.serviceMonths)
    };
  }

  return { compute: compute, entitledDays: entitledDays };
});
