/* 주휴수당·알바 급여 계산
   근거: 근로기준법 §55①(주휴일), §18③(4주 평균 15시간 미만 제외), 시행령 §30①(개근)
        주휴시간 = min(주 소정근로시간, 40) ÷ 40 × 8 (하루 8시간 상한)
        2025.8.14. 대법원 2022다291153: 주 소정근로일 5일 미만도 소정근로시간÷5 방식 → 같은 값 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcWeekly = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var WEEKS_PER_MONTH = 365 / 7 / 12; // 4.3452…

  function compute(o) {
    var wage = Math.max(0, Number(o.wage) || 0);
    var hours = Math.max(0, Number(o.hours) || 0);
    var overtime = Math.max(0, Number(o.overtime) || 0);
    var attended = o.attended !== false;
    var over5 = o.over5 !== false;      // 5인 이상 사업장이면 연장 가산 1.5배
    var eligible = hours >= 15 && attended;

    var holidayHours = eligible ? Math.min(hours, 40) / 40 * 8 : 0;
    var holidayPay = Math.floor(holidayHours * wage);
    var basePay = Math.floor(hours * wage);
    var overtimeRate = over5 ? 1.5 : 1;
    var overtimePay = Math.floor(overtime * wage * overtimeRate);
    var weekTotal = basePay + holidayPay + overtimePay;
    var monthly = Math.floor(weekTotal * WEEKS_PER_MONTH);
    var monthly209 = Math.floor(wage * 209); // 주 40시간·주휴 포함 월 환산(209시간)

    return {
      eligible: eligible,
      holidayHours: holidayHours,
      holidayPay: holidayPay,
      basePay: basePay,
      overtimePay: overtimePay,
      overtimeRate: overtimeRate,
      weekTotal: weekTotal,
      monthly: monthly,
      monthly209: monthly209,
      effectiveWage: hours > 0 ? holidayPay / hours + wage : wage, // 주휴 포함 실질 시급
      annualHolidayPay: Math.floor(holidayPay * WEEKS_PER_MONTH * 12)
    };
  }

  return { compute: compute, WEEKS_PER_MONTH: WEEKS_PER_MONTH };
});
