/* DSR·주택담보대출 한도 계산
   근거: 은행업감독규정 [별표6] 차주단위 DSR 은행 40%(총대출액 1억원 초과),
        제2금융권 감독규정 DSR 50%, 은행업감독업무시행세칙 [별표18] 부채산정방식
        (원금일시상환 주담대 연간 원금 = 대출총액 ÷ 대출기간, 최대 10년; 산정 만기 최대 40년),
        금융위원회 스트레스 DSR 3단계(2025.7.1.)·10.15 대책(2025.10.16. 수도권·규제지역
        주담대 스트레스 금리 하한 3.0%)·2027년 상반기 운영방안(2026.12.10. 지방 주담대
        2단계 유지). 스트레스 금리는 최종 가산금리(%p)를 입력받아 심사금리에 더한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcDsr = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // 대출 1원당 연간 원리금(DSR 산정 기준). ratePct는 연 이율(%).
  function annualPerWon(ratePct, months, method) {
    var i = ratePct / 100 / 12;
    if (method === 'bullet') {
      // 원금일시상환: 연간 원금 = 총액 ÷ 대출기간(최대 10년) + 연간 이자
      var years = Math.min(months / 12, 10);
      return 1 / years + ratePct / 100;
    }
    if (method === 'principal') {
      // 원금균등: 첫 12개월(기간이 짧으면 전 기간) 원리금 합계
      var m = Math.min(12, months);
      var princ = 1 / months;
      var balance = 1;
      var sum = 0;
      for (var k = 0; k < m; k++) {
        sum += princ + balance * i;
        balance -= princ;
      }
      return sum;
    }
    // 원리금균등
    var pmt = i === 0 ? 1 / months : i / (1 - Math.pow(1 + i, -months));
    return pmt * 12;
  }

  function monthlyActual(principal, ratePct, months, method) {
    var i = ratePct / 100 / 12;
    if (method === 'bullet') return principal * i; // 이자만
    if (method === 'principal') return principal / months + principal * i; // 첫 달
    return i === 0 ? principal / months
      : principal * i / (1 - Math.pow(1 + i, -months));
  }

  function compute(o) {
    o = o || {};
    var income = Math.max(0, Number(o.income) || 0);
    var existingAnnual = Math.max(0, Number(o.existingAnnual) || 0);
    var loanAmount = Math.max(0, Number(o.loanAmount) || 0);
    var rate = Math.max(0, Number(o.rate) || 0);
    var stressRate = Math.max(0, Number(o.stressRate) || 0);
    var years = Math.max(1, Number(o.years) || 0);
    var method = o.method === 'principal' ? 'principal'
      : (o.method === 'bullet' ? 'bullet' : 'equal');
    // 한도: lender 'nonbank'이면 50%, 그 외(은행) 40%. limitRate(%) 직접 지정도 허용.
    var limitRate = Number(o.limitRate);
    if (!isFinite(limitRate) || limitRate <= 0) {
      limitRate = o.lender === 'nonbank' ? 50 : 40;
    }

    // DSR 산정 만기는 최대 40년
    var dsrMonths = Math.round(Math.min(years, 40) * 12);
    var months = Math.round(years * 12);
    var reviewRate = rate + stressRate;

    var newAnnual = loanAmount * annualPerWon(rate, dsrMonths, method);
    var newAnnualStressed = loanAmount * annualPerWon(reviewRate, dsrMonths, method);
    var totalAnnual = existingAnnual + newAnnualStressed;
    var limitAnnual = income * limitRate / 100;

    var dsr = income > 0 ? totalAnnual / income * 100 : 0;
    var dsrNoStress = income > 0 ? (existingAnnual + newAnnual) / income * 100 : 0;

    var availableAnnual = Math.max(0, limitAnnual - existingAnnual);
    var unit = annualPerWon(reviewRate, dsrMonths, method);
    var maxLoan = unit > 0 ? Math.floor(availableAnnual / unit / 10000) * 10000 : 0;
    var unitNoStress = annualPerWon(rate, dsrMonths, method);
    var maxLoanNoStress = unitNoStress > 0
      ? Math.floor(availableAnnual / unitNoStress / 10000) * 10000 : 0;

    return {
      income: income,
      existingAnnual: existingAnnual,
      loanAmount: loanAmount,
      rate: rate,
      stressRate: stressRate,
      reviewRate: reviewRate,
      years: years,
      months: months,
      method: method,
      limitRate: limitRate,
      limitAnnual: Math.round(limitAnnual),
      newAnnual: Math.round(newAnnual),
      newAnnualStressed: Math.round(newAnnualStressed),
      totalAnnual: Math.round(totalAnnual),
      dsr: dsr,
      dsrNoStress: dsrNoStress,
      pass: income > 0 && dsr <= limitRate + 1e-9,
      headroomAnnual: Math.round(limitAnnual - totalAnnual),
      availableAnnual: Math.round(availableAnnual),
      maxLoan: maxLoan,
      maxLoanNoStress: maxLoanNoStress,
      monthly: Math.round(monthlyActual(loanAmount, rate, months, method))
    };
  }

  return { compute: compute };
});
