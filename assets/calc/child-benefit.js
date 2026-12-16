/* 부모급여·아동수당 계산 (2026년 기준)
   근거: 보건복지부 부모급여·아동수당 안내, 복지로.
        부모급여는 0~11개월 월 100만원, 12~23개월 월 50만원이며
        어린이집 이용 시 보육료(0세 58만 4천원, 1세 51만 5천원)를 차감한
        차액만 현금으로 지급한다(1세는 보육료가 부모급여보다 커 현금 0원).
        아동수당은 2026년 만 9세 미만(108개월 미만)까지 부모급여와 중복
        지급되며, 지역별로 수도권 월 10만원, 비수도권 10만 5천원,
        인구감소지역 우대 11만원, 특별 12만원이다.
   남은 개월·총액은 이번 달을 포함하고, 현재 단가와 어린이집 이용 여부가
   그대로 유지된다고 가정한 값이다. 실제 지급액은 신청 시점·자격 확인에
   따라 달라질 수 있다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcChildBenefit = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PARENTAL_UNDER_1 = 1000000;  // 부모급여 0~11개월
  var PARENTAL_1_YEAR = 500000;    // 부모급여 12~23개월
  var CHILDCARE_FEE_0 = 584000;    // 어린이집 보육료 0세(차감액)
  var CHILDCARE_FEE_1 = 515000;    // 어린이집 보육료 1세(차감액)
  var PARENTAL_MONTHS = 24;        // 부모급여 지급 개월(0~23개월)
  var CHILD_ALLOWANCE_MONTHS = 108; // 아동수당 지급 개월(만 9세 미만)

  // 지역별 아동수당 월 지급액(2026년)
  var REGIONS = {
    capital:        { label: '수도권', amount: 100000 },
    nonCapital:     { label: '비수도권', amount: 105000 },
    declinePreferred: { label: '인구감소지역 우대', amount: 110000 },
    declineSpecial: { label: '인구감소지역 특별', amount: 120000 }
  };

  function truthy(v) { return v === true || v === 'true' || v === 1 || v === '1' || v === 'on'; }

  // 개월 수 기준 부모급여(차감 전)와 보육료
  function parentalAt(month) {
    if (month < 0 || month >= PARENTAL_MONTHS) return { gross: 0, fee: 0 };
    if (month <= 11) return { gross: PARENTAL_UNDER_1, fee: CHILDCARE_FEE_0 };
    return { gross: PARENTAL_1_YEAR, fee: CHILDCARE_FEE_1 };
  }

  function compute(o) {
    o = o || {};
    var ageRaw = Number(o.ageMonths);
    var ageMonths = isFinite(ageRaw) && ageRaw > 0 ? Math.floor(ageRaw) : 0;
    var region = REGIONS[o.region] ? o.region : 'capital';
    var regionAmount = REGIONS[region].amount;
    var daycare = truthy(o.daycare);

    /* 1) 이번 달 부모급여 현금: 어린이집 이용 시 보육료 차감(0원 미만은 0) */
    var cur = parentalAt(ageMonths);
    var childcareFee = daycare ? cur.fee : 0;
    var parentalCash = Math.max(0, cur.gross - childcareFee);

    /* 2) 이번 달 아동수당: 108개월 미만이면 지역별 금액(부모급여와 중복) */
    var childAllowance = ageMonths < CHILD_ALLOWANCE_MONTHS ? regionAmount : 0;
    var monthlyTotal = parentalCash + childAllowance;

    /* 3) 남은 개월·총액: 이번 달 포함, 현재 단가·이용 여부 유지 가정 */
    var parentalRemainingMonths = Math.max(0, PARENTAL_MONTHS - ageMonths);
    var parentalRemainingTotal = 0;
    for (var m = ageMonths; m < PARENTAL_MONTHS; m++) {
      var p = parentalAt(m);
      parentalRemainingTotal += Math.max(0, p.gross - (daycare ? p.fee : 0));
    }
    var childRemainingMonths = Math.max(0, CHILD_ALLOWANCE_MONTHS - ageMonths);
    var childRemainingTotal = childRemainingMonths * regionAmount;

    return {
      ageMonths: ageMonths,
      region: region,
      regionLabel: REGIONS[region].label,
      regionAmount: regionAmount,
      daycare: daycare,
      parentalGross: cur.gross,
      childcareFee: childcareFee,
      parentalCash: parentalCash,
      childAllowance: childAllowance,
      monthlyTotal: monthlyTotal,
      parentalRemainingMonths: parentalRemainingMonths,
      parentalRemainingTotal: parentalRemainingTotal,
      childRemainingMonths: childRemainingMonths,
      childRemainingTotal: childRemainingTotal,
      combinedRemainingTotal: parentalRemainingTotal + childRemainingTotal
    };
  }

  return { compute: compute, REGIONS: REGIONS, PARENTAL_MONTHS: PARENTAL_MONTHS, CHILD_ALLOWANCE_MONTHS: CHILD_ALLOWANCE_MONTHS };
});
