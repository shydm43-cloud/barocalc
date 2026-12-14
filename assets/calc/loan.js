/* 대출 상환 계산 — 원리금균등 / 원금균등 / 만기일시
   표준 상환 공식(월 복리, 매월 말 납입) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcLoan = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function compute(o) {
    var principal = Math.max(0, Number(o.principal) || 0);
    var rate = Math.max(0, Number(o.rate) || 0);
    var months = Math.max(1, Math.floor(Number(o.months) || 0));
    var method = o.method === 'principal' ? 'principal' : (o.method === 'bullet' ? 'bullet' : 'equal');
    var i = rate / 100 / 12;

    var schedule = [];
    var totalInterest = 0;
    var balance = principal;
    var pay = 0;

    if (method === 'equal') {
      pay = i === 0 ? principal / months : principal * i / (1 - Math.pow(1 + i, -months));
      for (var n = 1; n <= months; n++) {
        var interest = Math.round(balance * i);
        var princ = Math.round(pay) - interest;
        if (n === months) { princ = balance; }
        if (princ > balance) princ = balance;
        balance -= princ;
        totalInterest += interest;
        schedule.push({ n: n, pay: princ + interest, principal: princ, interest: interest, balance: balance });
      }
    } else if (method === 'principal') {
      var fixedPrincipal = Math.round(principal / months);
      for (var m = 1; m <= months; m++) {
        var int2 = Math.round(balance * i);
        var p2 = m === months ? balance : fixedPrincipal;
        if (p2 > balance) p2 = balance;
        balance -= p2;
        totalInterest += int2;
        schedule.push({ n: m, pay: p2 + int2, principal: p2, interest: int2, balance: balance });
      }
    } else {
      for (var k = 1; k <= months; k++) {
        var int3 = Math.round(principal * i);
        var p3 = k === months ? principal : 0;
        totalInterest += int3;
        schedule.push({ n: k, pay: p3 + int3, principal: p3, interest: int3, balance: k === months ? 0 : principal });
      }
    }

    var totalPay = 0;
    for (var s = 0; s < schedule.length; s++) totalPay += schedule[s].pay;

    return {
      principal: principal,
      rate: rate,
      months: months,
      years: months / 12,
      method: method,
      monthlyFirst: schedule.length ? schedule[0].pay : 0,
      monthlyLast: schedule.length ? schedule[schedule.length - 1].pay : 0,
      monthlyEqual: method === 'equal' ? Math.round(pay) : null,
      totalInterest: totalInterest,
      totalPay: totalPay,
      schedule: schedule
    };
  }

  return { compute: compute };
});
