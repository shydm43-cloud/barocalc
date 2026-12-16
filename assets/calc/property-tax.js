/* 주택 재산세 추정 (2026년도 납세의무 성립분 기준)
   근거: 지방세법 제110조(과세표준)·제111조(표준세율)·제111조의2(1세대 1주택 특례세율,
        공시가격 9억원 이하, 2026-12-28까지 성립한 납세의무에 적용)·제112조(도시지역분 0.14%)·
        제114조(과세기준일 6월 1일)·제115조(주택 7월·9월 절반씩, 연세액 20만원 이하 조례로 7월 일괄 가능)·
        제151조 제1항 제6호(지방교육세: 도시지역분 제외 재산세액의 20%),
        지방세법 시행령 제109조 제1항 제2호(공정시장가액비율 주택 60%,
        2026년도 1세대 1주택은 시가표준액 3억원 이하 43%·6억원 이하 44%·초과 45%).
   세부담상한(제122조)·과세표준상한·감면·조례 가감은 제외한 추정이다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcPropertyTax = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var STANDARD = [ // 지방세법 제111조 제1항 제3호 나목
    { upTo: 60000000, rate: 0.001, base: 0, from: 0 },
    { upTo: 150000000, rate: 0.0015, base: 60000, from: 60000000 },
    { upTo: 300000000, rate: 0.0025, base: 195000, from: 150000000 },
    { upTo: Infinity, rate: 0.004, base: 570000, from: 300000000 }
  ];
  var SPECIAL = [ // 지방세법 제111조의2 (공시가격 9억원 이하 1세대 1주택)
    { upTo: 60000000, rate: 0.0005, base: 0, from: 0 },
    { upTo: 150000000, rate: 0.001, base: 30000, from: 60000000 },
    { upTo: 300000000, rate: 0.002, base: 120000, from: 150000000 },
    { upTo: Infinity, rate: 0.0035, base: 420000, from: 300000000 }
  ];

  function floor10(v) { return Math.floor(v / 10 + 1e-9) * 10; }

  // 2026년도 자동 공정시장가액비율(%)
  function autoFairRate(price, oneHouse) {
    if (!oneHouse) return 60;
    if (price <= 300000000) return 43;
    if (price <= 600000000) return 44;
    return 45;
  }

  function taxOf(base, special) {
    var table = special ? SPECIAL : STANDARD;
    for (var i = 0; i < table.length; i++) {
      if (base <= table[i].upTo) {
        return { tax: table[i].base + (base - table[i].from) * table[i].rate, rate: table[i].rate * 100 };
      }
    }
    return { tax: 0, rate: 0 };
  }

  function compute(o) {
    o = o || {};
    var price = Math.max(0, Number(o.price) || 0); // 공시가격(시가표준액)
    var oneHouse = o.oneHouse === true || Number(o.oneHouse) === 1;
    var urban = !(o.urban === false || Number(o.urban) === 0 && o.urban !== undefined && o.urban !== null && o.urban !== '');
    if (o.urban === undefined || o.urban === null || o.urban === '') urban = true;

    var fairRate = Number(o.fairRate);
    var fairRateAuto = !(isFinite(fairRate) && fairRate > 0);
    if (fairRateAuto) fairRate = autoFairRate(price, oneHouse);
    fairRate = Math.max(0, Math.min(100, fairRate));

    var base = Math.round(price * fairRate / 100); // 과세표준
    var specialApplied = oneHouse && price <= 900000000 && price > 0;
    var t = taxOf(base, specialApplied);
    var tax = floor10(Math.max(0, t.tax));                       // 재산세 본세
    var urbanTax = urban ? floor10(base * 0.0014) : 0;           // 도시지역분 0.14%
    var educationTax = floor10(tax * 0.2);                       // 지방교육세 본세의 20%
    var total = tax + urbanTax + educationTax;
    var july = floor10(total / 2);
    var september = total - july;

    return {
      price: price,
      oneHouse: oneHouse,
      urban: urban,
      fairRate: fairRate,
      fairRateAuto: fairRateAuto,
      base: base,
      specialApplied: specialApplied,
      bracketRate: t.rate,
      tax: tax,
      urbanTax: urbanTax,
      educationTax: educationTax,
      total: total,
      july: july,
      september: september,
      // 연세액(본세+도시지역분) 20만원 이하면 조례로 7월 일괄 부과 가능
      lumpSumPossible: (tax + urbanTax) > 0 && (tax + urbanTax) <= 200000,
      effectiveRate: price > 0 ? total / price * 100 : 0
    };
  }

  return { compute: compute, autoFairRate: autoFairRate, taxOf: taxOf };
});
