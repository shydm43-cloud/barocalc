/* 연금저축·IRP 세액공제 계산 (2026년 귀속)
   근거: 소득세법 제59조의3(연금계좌 세액공제).
        연금저축계좌 납입액은 연 600만원 한도, 퇴직연금계좌(IRP·DC 추가납입)를
        합산하면 연 900만원 한도까지 공제대상이다.
        공제율은 총급여액 5,500만원 이하(종합소득금액 4,500만원 이하 포함) 15%,
        초과하면 12%이며, 지방소득세(소득세의 10%) 절감분까지 합치면
        각각 16.5%·13.2%이다.
   세액공제액은 원 미만 절사(floor)로 계산한다. 실제 연말정산에서는
   결정세액 한도, 다른 세액공제와의 순서 등에 따라 환급액이 달라질 수 있다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcPensionTaxCredit = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PENSION_LIMIT = 6000000;    // 연금저축 단독 공제 한도(연)
  var COMBINED_LIMIT = 9000000;   // 연금저축+IRP·DC 합산 공제 한도(연)
  var SALARY_THRESHOLD = 55000000; // 총급여액 기준(5,500만원 이하 15%)

  function nonNeg(v) {
    var n = Number(v);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function floorWon(v) { return Math.floor(v + 1e-9); }

  function compute(o) {
    o = o || {};
    var totalSalary = nonNeg(o.totalSalary);       // 총급여액(연)
    var pensionSavings = nonNeg(o.pensionSavings); // 연금저축 납입액(연)
    var irp = nonNeg(o.irp);                       // IRP·DC 추가납입액(연)

    /* 1) 공제율: 총급여 5,500만원 이하 15%(지방 포함 16.5%), 초과 12%(13.2%) */
    var highRate = totalSalary <= SALARY_THRESHOLD;
    var rate = highRate ? 0.15 : 0.12;
    var rateWithLocal = highRate ? 0.165 : 0.132;

    /* 2) 공제대상액: 연금저축은 600만원, 합산은 900만원 한도 */
    var pensionEligible = Math.min(pensionSavings, PENSION_LIMIT);
    var eligible = Math.min(pensionEligible + irp, COMBINED_LIMIT);
    var irpEligible = eligible - pensionEligible;
    var totalPaid = pensionSavings + irp;
    var ineligible = totalPaid - eligible; // 한도 초과로 공제받지 못하는 납입액
    var pensionOverLimit = Math.max(0, pensionSavings - PENSION_LIMIT);

    /* 3) 세액공제액 */
    var credit = floorWon(eligible * rate);                    // 소득세분
    var creditWithLocal = floorWon(eligible * rateWithLocal);  // 지방소득세 포함
    var localCredit = creditWithLocal - credit;
    var maxCreditWithLocal = floorWon(COMBINED_LIMIT * rateWithLocal);

    /* 4) 한도까지 남은 납입액과, 채웠을 때 늘어나는 공제액 */
    var remainingToLimit = COMBINED_LIMIT - eligible;
    var additionalCredit = floorWon(COMBINED_LIMIT * rate) - credit;
    var additionalCreditWithLocal = maxCreditWithLocal - creditWithLocal;

    return {
      totalSalary: totalSalary,
      pensionSavings: pensionSavings,
      irp: irp,
      totalPaid: totalPaid,
      highRate: highRate,
      rate: rate,
      rateWithLocal: rateWithLocal,
      pensionEligible: pensionEligible,
      irpEligible: irpEligible,
      eligible: eligible,
      ineligible: ineligible,
      pensionOverLimit: pensionOverLimit,
      credit: credit,
      localCredit: localCredit,
      creditWithLocal: creditWithLocal,
      maxCreditWithLocal: maxCreditWithLocal,
      remainingToLimit: remainingToLimit,
      additionalCredit: additionalCredit,
      additionalCreditWithLocal: additionalCreditWithLocal,
      pensionLimit: PENSION_LIMIT,
      combinedLimit: COMBINED_LIMIT,
      salaryThreshold: SALARY_THRESHOLD
    };
  }

  return { compute: compute, PENSION_LIMIT: PENSION_LIMIT, COMBINED_LIMIT: COMBINED_LIMIT, SALARY_THRESHOLD: SALARY_THRESHOLD };
});
