/* 주택 양도소득세 계산 (일반세율·1세대1주택 비과세)
   근거: 소득세법 §89①3호(1세대1주택 비과세, 고가주택 12억원 초과분 과세),
        시행령 §154(2년 보유, 취득 당시 조정대상지역이면 2년 거주)·§160(12억 초과 안분),
        §95② 장기보유특별공제 표1(연 2%, 최대 30%)·표2(보유·거주 각 연 4%, 최대 80%),
        시행령 §159의4(표2는 1세대1주택·거주 2년 이상), §103 기본공제 연 250만원,
        §55① 기본세율 6~45%, §104① 주택 1년 미만 70%·1년 이상 2년 미만 60%,
        지방세법 개인지방소득세 = 양도소득세의 10%.
   미반영: 조정대상지역 다주택 중과(+20%p/+30%p, 장기보유특별공제 배제),
        분양권·조합원입주권, 미등기, 비사업용토지, 감면·특례, 공동명의 안분. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcCapitalGains = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var BRACKETS = [
    { upTo: 14000000, rate: 0.06, cut: 0 },
    { upTo: 50000000, rate: 0.15, cut: 1260000 },
    { upTo: 88000000, rate: 0.24, cut: 5760000 },
    { upTo: 150000000, rate: 0.35, cut: 15440000 },
    { upTo: 300000000, rate: 0.38, cut: 19940000 },
    { upTo: 500000000, rate: 0.40, cut: 25940000 },
    { upTo: 1000000000, rate: 0.42, cut: 35940000 },
    { upTo: Infinity, rate: 0.45, cut: 65940000 }
  ];
  var HIGH_PRICE = 1200000000; // 12억원
  var BASIC_DEDUCTION = 2500000; // 250만원

  function basicTax(base) {
    for (var i = 0; i < BRACKETS.length; i++) {
      if (base <= BRACKETS[i].upTo) {
        return {
          tax: Math.max(0, base * BRACKETS[i].rate - BRACKETS[i].cut),
          rate: BRACKETS[i].rate * 100
        };
    }
    }
    return { tax: 0, rate: 0 };
  }

  // 표1: 보유 3년 이상, 연 2%, 최대 30% (15년)
  function table1Rate(holdingYears) {
    var y = Math.floor(holdingYears);
    if (y < 3) return 0;
    return Math.min(30, y * 2);
  }
  // 표2: 보유·거주 각 연 4%, 각 최대 40%. 거주 2년 이상 3년 미만은 8%.
  function table2Rate(holdingYears, residenceYears) {
    var h = Math.floor(holdingYears);
    var r = Math.floor(residenceYears);
    if (h < 3 || r < 2) return 0;
    return Math.min(40, h * 4) + Math.min(40, r * 4);
  }

  function floor10(v) { return Math.floor(v / 10 + 1e-9) * 10; }

  function compute(o) {
    o = o || {};
    var salePrice = Math.max(0, Number(o.salePrice) || 0);
    var acquisitionPrice = Math.max(0, Number(o.acquisitionPrice) || 0);
    var expenses = Math.max(0, Number(o.expenses) || 0);
    var holdingYears = Math.max(0, Number(o.holdingYears) || 0);
    var residenceYears = Math.max(0, Number(o.residenceYears) || 0);
    var oneHouse = o.oneHouse === true || o.oneHouse === 'yes' || o.oneHouse === 1;

    var gain = salePrice - acquisitionPrice - expenses;

    // 비과세 요건: 1세대1주택 + 2년 이상 보유(거주 요건 해당 여부는 입력에서 전제)
    var exemptEligible = oneHouse && holdingYears >= 2;
    var exempt = exemptEligible && salePrice <= HIGH_PRICE;

    var taxableGain = gain;
    if (exempt) taxableGain = 0;
    else if (exemptEligible && salePrice > HIGH_PRICE) {
      taxableGain = gain * (salePrice - HIGH_PRICE) / salePrice;
    }
    taxableGain = Math.max(0, taxableGain);

    // 장기보유특별공제: 표2(1세대1주택·거주 2년 이상) 또는 표1
    var useTable2 = oneHouse && residenceYears >= 2 && holdingYears >= 3;
    var deductionRate = exempt ? 0
      : (useTable2 ? table2Rate(holdingYears, residenceYears)
                   : table1Rate(holdingYears));
    var longTermDeduction = Math.round(taxableGain * deductionRate / 100);

    var incomeAmount = Math.max(0, Math.round(taxableGain) - longTermDeduction);
    var basicDeduction = exempt ? 0 : Math.min(BASIC_DEDUCTION, incomeAmount);
    var taxBase = Math.max(0, incomeAmount - basicDeduction);

    var basic = basicTax(taxBase);
    var tax = basic.tax;
    var appliedRate = basic.rate;
    var rateType = 'basic';
    if (!exempt && holdingYears < 2 && taxBase > 0) {
      // 주택 단기세율과 기본세율 중 큰 금액 (§104: 둘 이상 해당 시 가장 높은 세율)
      var flatRate = holdingYears < 1 ? 70 : 60;
      var flatTax = taxBase * flatRate / 100;
      if (flatTax >= tax) {
        tax = flatTax;
        appliedRate = flatRate;
        rateType = holdingYears < 1 ? 'under1' : 'under2';
      }
    }

    var incomeTax = exempt ? 0 : floor10(tax);
    var localTax = floor10(incomeTax * 0.1);

    return {
      salePrice: salePrice,
      acquisitionPrice: acquisitionPrice,
      expenses: expenses,
      holdingYears: holdingYears,
      residenceYears: residenceYears,
      oneHouse: oneHouse,
      gain: gain,
      exempt: exempt,
      exemptEligible: exemptEligible,
      highPrice: exemptEligible && salePrice > HIGH_PRICE,
      taxableGain: Math.round(taxableGain),
      deductionTable: useTable2 && deductionRate > 0 ? 2 : (deductionRate > 0 ? 1 : 0),
      deductionRate: deductionRate,
      longTermDeduction: longTermDeduction,
      incomeAmount: incomeAmount,
      basicDeduction: basicDeduction,
      taxBase: taxBase,
      appliedRate: appliedRate,
      rateType: rateType,
      incomeTax: incomeTax,
      localTax: localTax,
      totalTax: incomeTax + localTax
    };
  }

  return { compute: compute };
});
