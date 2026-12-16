/* 부가가치세 계산
   근거: 부가가치세법 제30조(세율 10%), 제37조(납부세액=매출세액-매입세액),
        제61조·시행령 제109조(간이과세 기준 직전연도 공급대가 1억 400만원 미만,
        부동산임대업·과세유흥장소는 4,800만원 미만), 제63조(간이과세 납부세액),
        시행령 제111조 제2항(업종별 부가가치율 15~40%), 제69조(공급대가
        4,800만원 미만 납부의무 면제), 국세청 부가가치세 안내.
   세액은 원 미만 절사(floor)로 계산한다. 신용카드 등 발행세액공제,
   의제매입세액공제, 대손세액공제 등 각종 공제는 포함하지 않는다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcVat = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RATE = 0.1;                 // 부가가치세율 10%
  var SIMPLIFIED_LIMIT = 104000000; // 간이과세 기준(직전연도 공급대가)
  var EXEMPT_LIMIT = 48000000;      // 간이과세 납부의무 면제 기준(해당 과세기간 공급대가)

  // 업종별 부가가치율(시행령 제111조 제2항)
  var VALUE_RATES = [
    { rate: 15, label: '소매업, 음식점업, 재생용 재료수집 및 판매업' },
    { rate: 20, label: '제조업, 농업·임업 및 어업, 소화물 전문 운송업' },
    { rate: 25, label: '숙박업' },
    { rate: 30, label: '건설업, 운수 및 창고업(소화물 전문 운송업 제외), 정보통신업' },
    { rate: 40, label: '금융 및 보험 관련 서비스업, 전문·과학 및 기술 서비스업(인물사진 및 행사용 영상촬영업 제외), 사업시설관리·사업지원 및 임대 서비스업, 부동산 관련 서비스업, 부동산임대업' },
    { rate: 30, label: '그 밖의 서비스업' }
  ];

  function nonNeg(v) {
    var n = Number(v);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function floorWon(v) { return Math.floor(v + 1e-9); }

  function compute(o) {
    o = o || {};
    var amount = nonNeg(o.amount);
    var mode = o.mode === 'total' ? 'total' : 'supply'; // supply=공급가액 기준, total=합계금액 기준
    var sales = nonNeg(o.sales);           // 일반과세: 과세기간 매출 공급가액 합계
    var purchase = nonNeg(o.purchase);     // 일반과세: 공제대상 매입 공급가액 합계
    var simplifiedSales = nonNeg(o.simplifiedSales);       // 간이과세: 연 공급대가 합계(부가세 포함)
    var simplifiedPurchase = nonNeg(o.simplifiedPurchase); // 간이과세: 세금계산서 등 수취 매입 공급대가 합계
    var valueRate = Number(o.valueRate);
    if (!isFinite(valueRate) || valueRate < 0 || valueRate > 100) valueRate = 15;

    /* 1) 공급가액 <-> 합계금액 역산 */
    var supply, vat, total;
    if (mode === 'total') {
      total = amount;
      vat = floorWon(total * 10 / 110); // 합계금액 x 10/110
      supply = total - vat;
    } else {
      supply = amount;
      vat = floorWon(supply * RATE);
      total = supply + vat;
    }

    /* 2) 일반과세 납부(환급)세액 = 매출세액 - 매입세액 */
    var salesVat = floorWon(sales * RATE);
    var purchaseVat = floorWon(purchase * RATE);
    var payable = salesVat - purchaseVat; // 양수 납부, 음수 환급

    /* 3) 간이과세 예상 납부세액
          = 공급대가 x 부가가치율 x 10% - 매입 공급대가 x 0.5% (환급 없음)
          해당 과세기간 공급대가 4,800만원 미만이면 납부의무 면제(신고는 필요) */
    var simplifiedGross = floorWon(simplifiedSales * (valueRate / 100) * RATE);
    var simplifiedCreditRaw = floorWon(simplifiedPurchase * 0.005);
    var simplifiedCredit = Math.min(simplifiedCreditRaw, simplifiedGross);
    var simplifiedExempt = simplifiedSales < EXEMPT_LIMIT;
    var simplifiedPayable = simplifiedExempt ? 0 : Math.max(0, simplifiedGross - simplifiedCredit);

    return {
      mode: mode,
      amount: amount,
      supply: supply,
      vat: vat,
      total: total,
      sales: sales,
      purchase: purchase,
      salesVat: salesVat,
      purchaseVat: purchaseVat,
      payable: payable,
      isRefund: payable < 0,
      simplifiedSales: simplifiedSales,
      simplifiedPurchase: simplifiedPurchase,
      valueRate: valueRate,
      effectiveRate: valueRate * RATE, // 공급대가 대비 세율(%) 예: 15% -> 1.5%
      simplifiedGross: simplifiedGross,
      simplifiedCredit: simplifiedCredit,
      simplifiedCreditRaw: simplifiedCreditRaw,
      simplifiedExempt: simplifiedExempt,
      simplifiedPayable: simplifiedPayable,
      simplifiedLimit: SIMPLIFIED_LIMIT,
      exemptLimit: EXEMPT_LIMIT,
      underSimplifiedLimit: simplifiedSales < SIMPLIFIED_LIMIT
    };
  }

  return { compute: compute, VALUE_RATES: VALUE_RATES, RATE: RATE };
});
