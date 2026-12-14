/* 주택 취득세 계산
   근거: 지방세법 §11①8호(1%·계산식·3%), §13의2(다주택 중과 8%·12%), §151①1호(지방교육세),
        농어촌특별세법 §5①(0.2%·중과 0.6%·1.0%), §4(85㎡ 이하 비과세),
        지방세특례제한법 §36의3(생애최초 감면 200만·300만원, 2028.12.31.까지) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcAcquisition = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function generalRate(price) {
    if (price <= 0) return 0;
    if (price <= 600000000) return 0.01;
    if (price <= 900000000) {
      // (취득가액 × 2/3억원 − 3) ÷ 100, 소수점 다섯째자리에서 반올림해 넷째자리까지
      var pct = price / 100000000 * 2 / 3 - 3;
      return Math.round(pct * 10000) / 10000 / 100;
    }
    return 0.03;
  }

  function floorUnit(v, u) { return Math.floor(v / u + 1e-9) * u; }

  function compute(o) {
    var price = Math.max(0, Number(o.price) || 0);
    var houses = Math.max(1, Math.floor(Number(o.houses) || 1));
    var adjusted = !!o.adjusted;
    var temporary2 = !!o.temporary2;
    var over85 = !!o.over85;
    var firstHome = !!o.firstHome;

    var kind = 'general';
    if (!temporary2) {
      if (houses === 2 && adjusted) kind = 'mid8';
      else if (houses === 3 && !adjusted) kind = 'mid8';
      else if (houses >= 3) kind = 'high12';
      else if (houses >= 4) kind = 'high12';
    }
    var rate = kind === 'mid8' ? 0.08 : (kind === 'high12' ? 0.12 : generalRate(price));

    var acquisition = floorUnit(price * rate, 10);
    var edu = kind === 'general' ? floorUnit(acquisition * 0.1, 10) : floorUnit(price * 0.004, 10);
    var farmRate = kind === 'general' ? 0.002 : (kind === 'mid8' ? 0.006 : 0.01);
    var farm = over85 ? floorUnit(price * farmRate, 10) : 0;

    // 생애최초 감면 (12억원 이하, 1주택, 최대 200만원 / 소형·저가 300만원은 별도 요건)
    var reduction = 0;
    if (firstHome && kind === 'general' && houses === 1 && price <= 1200000000) {
      reduction = Math.min(2000000, acquisition);
    }
    var farmOnReduction = reduction > 0 && over85 ? floorUnit(reduction * 0.2 * farmRate / 0.002, 10) : 0;

    var acquisitionFinal = acquisition - reduction;
    var total = acquisitionFinal + edu + farm + farmOnReduction;

    return {
      price: price,
      kind: kind,
      rate: rate,
      ratePct: rate * 100,
      acquisition: acquisition,
      acquisitionFinal: acquisitionFinal,
      edu: edu,
      farm: farm,
      farmOnReduction: farmOnReduction,
      reduction: reduction,
      total: total,
      totalRate: price > 0 ? total / price * 100 : 0,
      houses: houses,
      adjusted: adjusted,
      temporary2: temporary2,
      over85: over85,
      firstHome: firstHome
    };
  }

  return { compute: compute, generalRate: generalRate };
});
