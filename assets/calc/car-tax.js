/* 자동차세(비영업용 승용자동차, 연납 할인 포함) 추정
   근거: 지방세법 §127①1호(배기량 × 시시당 세액: 1,000cc 이하 80원,
        1,600cc 이하 140원, 1,600cc 초과 200원), §127①2호(차령 3년 이상
        각 기분세액 = A/2 - (A/2 × 5/100)(n-2), n은 12년 상한이라 경감 최대 50%),
        §127①3호·시행령 §123(전기·태양열·알코올 등 그 밖의 승용자동차
        비영업용 연 100,000원 정액, 차령 경감 대상 아님),
        §128①(6월·12월 기분별 부과) §128③(연납 공제) §128④(연세액 10만원 이하
        제1기분 일괄 부과 시 제2기분 세액 공제), 시행령 §125⑥(연납 이자율 5%),
        §150·§151①7호(지방교육세 = 자동차세액의 30%).
   연납 공제액 = 납부기한 다음 날부터 12월 31일까지 기간에 해당하는 세액 × 5%.
   1월은 연세액 × 334/365(윤년 335/366), 3월은 연세액 × 275/365(윤년 275/366),
   6월은 제2기분 세액, 9월은 제2기분 세액의 절반을 해당 세액으로 본다.
   세액은 기분·세목별로 10원 미만을 버려 합산한다. 차령은 제1·2기분이 같다고
   가정하며, 지자체 조례·감면·일할계산은 반영하지 않는다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcCarTax = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function floor10(v) { return Math.floor(v / 10 + 1e-9) * 10; }
  function isLeap(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }

  function ratePerCc(cc) {
    if (cc <= 1000) return 80;
    if (cc <= 1600) return 140;
    return 200;
  }

  function compute(o) {
    o = o || {};
    var cc = Math.max(0, Math.floor(Number(o.cc) || 0));
    var ageYears = Math.max(0, Math.floor(Number(o.ageYears) || 0));
    var electric = Number(o.electric) === 1 || o.electric === true;
    var payMonth = Math.floor(Number(o.payMonth) || 0); // 0=정기분, 1·3·6·9=연납 시기
    if ([0, 1, 3, 6, 9].indexOf(payMonth) < 0) payMonth = 0;
    var taxYear = Math.floor(Number(o.taxYear) || 2026);
    var leap = isLeap(taxYear);
    var yearDays = leap ? 366 : 365;

    var perCc = electric ? 0 : ratePerCc(cc);
    var baseAnnual = electric ? 100000 : cc * perCc; // 경감 전 연세액 A

    var reductionRate = 0;
    if (!electric && ageYears >= 3) {
      reductionRate = Math.min(50, (Math.min(ageYears, 12) - 2) * 5);
    }
    var annualTax = baseAnnual * (1 - reductionRate / 100); // 경감 후 연세액(본세)

    // 정기분(명목): 기분별 본세·지방교육세 10원 미만 절사 후 합산
    var halfTax = floor10(annualTax / 2);
    var halfEdu = floor10(halfTax * 0.3);
    var regularTax = halfTax * 2;
    var regularEdu = halfEdu * 2;
    var regularTotal = regularTax + regularEdu;

    var discount = 0;        // 연납(또는 10만원 이하 일괄 부과) 공제액, 본세 기준
    var discountBase = 0;    // 공제 대상 해당 세액
    var lumpSum = false;     // 연세액 10만원 이하 제1기분 일괄 부과
    if (payMonth === 1) {
      discountBase = annualTax * (leap ? 335 : 334) / yearDays;
    } else if (payMonth === 3) {
      discountBase = annualTax * 275 / yearDays;
    } else if (payMonth === 6) {
      discountBase = annualTax / 2;
    } else if (payMonth === 9) {
      discountBase = annualTax / 4;
    } else if (annualTax <= 100000) {
      lumpSum = true;
      discountBase = annualTax / 2; // 제2기분 세액
    }
    if (discountBase > 0) discount = discountBase * 0.05;

    var payTax, payEdu, total;
    if (payMonth === 0 && !lumpSum) {
      payTax = regularTax;
      payEdu = regularEdu;
      total = regularTotal;
    } else {
      payTax = floor10(annualTax - discount);
      payEdu = floor10(payTax * 0.3);
      total = payTax + payEdu;
      discount = Math.round(annualTax) - payTax; // 10원 절사까지 반영한 실제 차감액
    }

    return {
      cc: cc,
      ageYears: ageYears,
      electric: electric,
      payMonth: payMonth,
      taxYear: taxYear,
      perCc: perCc,
      baseAnnual: baseAnnual,
      reductionRate: reductionRate,
      reduction: Math.round(baseAnnual - annualTax),
      annualTax: Math.round(annualTax),
      regularTax: regularTax,
      regularEdu: regularEdu,
      regularTotal: regularTotal,
      halfTotal: halfTax + halfEdu,
      lumpSum: lumpSum,
      discount: Math.round(discount),
      discountRate: annualTax > 0 ? discount / annualTax * 100 : 0,
      payTax: payTax,
      payEdu: payEdu,
      total: total,
      saving: regularTotal - total
    };
  }

  return { compute: compute, ratePerCc: ratePerCc };
});
