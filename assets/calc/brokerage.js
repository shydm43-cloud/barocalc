/* 부동산 중개보수(복비) 상한 계산
   근거: 공인중개사법 §32, 시행규칙 §20·별표1(주택 중개보수 상한요율, 2021.10.19. 신설, 2026.8.28. 시행본에도 유지)
        월세 거래금액 = 보증금 + 월세 × 100 (5천만원 미만이면 월세 × 70) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcBrokerage = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var SALE = [
    { from: 0, to: 50000000, rate: 0.6, cap: 250000 },
    { from: 50000000, to: 200000000, rate: 0.5, cap: 800000 },
    { from: 200000000, to: 900000000, rate: 0.4, cap: null },
    { from: 900000000, to: 1200000000, rate: 0.5, cap: null },
    { from: 1200000000, to: 1500000000, rate: 0.6, cap: null },
    { from: 1500000000, to: Infinity, rate: 0.7, cap: null }
  ];
  var LEASE = [
    { from: 0, to: 50000000, rate: 0.5, cap: 200000 },
    { from: 50000000, to: 100000000, rate: 0.4, cap: 300000 },
    { from: 100000000, to: 600000000, rate: 0.3, cap: null },
    { from: 600000000, to: 1200000000, rate: 0.4, cap: null },
    { from: 1200000000, to: 1500000000, rate: 0.5, cap: null },
    { from: 1500000000, to: Infinity, rate: 0.6, cap: null }
  ];

  function tierOf(table, amount) {
    for (var i = 0; i < table.length; i++) {
      if (amount >= table[i].from && amount < table[i].to) return table[i];
    }
    return table[table.length - 1];
  }

  function compute(o) {
    var type = o.type === 'lease' ? 'lease' : 'sale';
    var price = Math.max(0, Number(o.price) || 0);
    var deposit = Math.max(0, Number(o.deposit) || 0);
    var monthly = Math.max(0, Number(o.monthly) || 0);

    var amount = price;
    var converted = false;
    var convertedBy70 = false;
    if (type === 'lease' && monthly > 0) {
      converted = true;
      amount = deposit + monthly * 100;
      if (amount < 50000000) {
        amount = deposit + monthly * 70;
        convertedBy70 = true;
      }
    } else if (type === 'lease') {
      amount = deposit;
    }

    var table = type === 'lease' ? LEASE : SALE;
    var tier = tierOf(table, amount);
    var rawCap = amount * tier.rate / 100;
    var capAmount = tier.cap ? Math.min(rawCap, tier.cap) : rawCap;
    var limit = Math.floor(capAmount);

    var custom = Number(o.customRate);
    var rate = tier.rate;
    var overLimit = false;
    if (isFinite(custom) && custom > 0) {
      if (custom > tier.rate) { overLimit = true; rate = tier.rate; }
      else rate = custom;
    }
    var feeRaw = amount * rate / 100;
    if (tier.cap) feeRaw = Math.min(feeRaw, tier.cap);
    var fee = Math.floor(feeRaw);
    var vat = o.vat ? Math.floor(fee * 0.1) : 0;

    return {
      type: type,
      amount: amount,
      converted: converted,
      convertedBy70: convertedBy70,
      rate: rate,
      tierRate: tier.rate,
      tierCap: tier.cap,
      limit: limit,
      fee: fee,
      vat: vat,
      total: fee + vat,
      overLimit: overLimit,
      perSide: '중개의뢰인 쌍방이 각각 부담'
    };
  }

  return { compute: compute, SALE: SALE, LEASE: LEASE };
});
