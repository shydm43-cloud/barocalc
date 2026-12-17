/* 국민연금 크레딧(군 복무·출산) — 2027년 1월 1일 시행 규정 기준
   근거
     · 「국민연금법」 제18조(군 복무기간에 대한 가입기간 추가 산입)
       - 제1항: 현역병·전환복무·상근예비역·사회복무요원이 노령연금 수급권을 취득한 때 복무기간을 가입기간에 추가 산입
       - 제2항: 그 기간이 공무원연금·사립학교교직원연금·별정우체국법 재직기간이나 군인연금 복무기간에
         산입되면 적용하지 않는다
       - 2026. 10. 20. 공포(법률 제22096호) 개정으로 제1항의 '12개월을 넘으면 12개월로 한다'는 상한과
         '병역의무 수행기간이 6개월 미만이면 제외' 단서가 삭제되어, 2027. 1. 1. 이후 복무를 마친 사람부터
         복무기간 전부가 산입된다(같은 법 부칙 제1조 단서·제2조).
       - 그 전: 2026. 1. 1.~12. 31. 복무를 마친 사람은 복무기간 중 12개월까지(6개월 미만은 제외),
         2025. 12. 31. 이전 복무를 마친 사람은 6개월(6개월 이상 복무 시).
     · 같은 법 제19조(출산에 대한 가입기간 추가 산입) — 2027. 1. 1. 시행판
       제1항 1호 자녀 1명 12개월 / 2호 자녀 2명 = 12개월 + 15개월 = 27개월 /
       3호 자녀 3명 이상 = 27개월 + (자녀 수 − 2) × 18개월
       제2항 부모가 모두 가입자(였던 자)면 합의에 따라 1명에게만, 합의가 없으면 균등 배분
       제3항 재원은 국가가 전부 또는 일부 부담
     · 같은 법 부칙(법률 제22096호, 2026. 10. 20.) 제3조 — 제19조제1항 개정규정은 2027. 1. 1. 이후
       둘째 자녀를 얻은 사람부터 적용. 다만 2025. 12. 31. 이전에 첫째 자녀를 얻은 사람이 2027. 1. 1. 이후
       둘째 자녀를 얻으면 2명 15개월, 3명 이상은 15개월 + (자녀 수 − 2) × 18개월.
     · 2026년 규정(2025. 4. 2. 개정, 2026. 1. 1. 시행) — 2명 이하는 자녀 1명당 12개월,
       3명 이상은 24개월 + (자녀 수 − 2) × 18개월. 2026. 1. 1. 이후 첫째를 얻은 사람부터 적용되며,
       그 전(2008~2025)에 첫째를 얻은 사람은 종전 규정(2명 12개월, 3명 이상 12개월 + 1명당 18개월,
       2007. 12. 31. 이전 자녀가 2명 이상이면 50개월 상한)을 따른다.
     · 같은 법 제51조(기본연금액)① — 기본연금액 = 1,000분의 1,290 × (A값 + B값).
       가입기간이 20년을 초과하면 초과 1년(1개월 = 1/12년)마다 그 금액의 1,000분의 50을 더한다.
       제51조①2호 나목 — 제18조(군 복무)로 추가 산입되는 가입기간의 기준소득월액은 A값의 2분의 1
       제51조①2호 다목 — 제19조(출산)로 추가 산입되는 가입기간의 기준소득월액은 A값 전액
       → 같은 12개월이라도 군 복무 크레딧이 출산 크레딧보다 연금을 덜 늘리는 이유가 여기에 있다.
     · 같은 법 제61조①·제63조① — 가입기간 10년 이상이면 노령연금. 10년 이상 20년 미만은
       기본연금액 × 1,000분의 500 + 10년 초과 1년(1개월 = 1/12년)마다 기본연금액 × 1,000분의 50
     · A값 3,193,511원(2025. 12.~2026. 11. 지급사유 발생자, 국민연금공단 안내)
     · 2027년 A값은 아직 고시 전이므로 2026년 A값으로 계산하고 화면에 '추정'으로 표시한다.
     · 교차검증: 보건복지부 보도자료(2026. 10. 1.)의 효과 예시와 같은 조건(가입 228개월·B값 = A값)에서
       군 복무 12개월 → 월 25,737원 증가(보도자료 25,740원), 18개월 → 38,588원(38,620원),
       출산 12개월 → 33,290원(34,330원, 보도자료는 B값을 A값과 같게 잡은 값)으로 오차 1% 안쪽. */
var CalcNPCredit = (function () {
  'use strict';

  var RULES = {
    year: 2027,
    aValue: 3193511,     // 2026년 A값(2025.12~2026.11 지급사유 발생자)
    constA: 1.29,        // 제51조① 본문 1,000분의 1,290
    bonus: 0.05,         // 20년 초과 1년당 1,000분의 50
    baseRate: 0.5,       // 10년 이상 20년 미만: 기본연금액의 1,000분의 500
    stepRate: 0.05,      // 10년 초과 1년당 1,000분의 50
    minMonths: 120,      // 노령연금 수급 최소 가입기간 10년
    fullMonths: 240,     // 20년
    milDeemed: 0.5,      // 제51조①2호 나목 — 군 복무 크레딧 소득 = A값의 1/2
    birthDeemed: 1.0,    // 제51조①2호 다목 — 출산 크레딧 소득 = A값
    service: { army: 18, navy: 20, air: 21 },  // 육군·해병대 18, 해군 20, 공군·사회복무요원 21개월
    oldBirthCap: 50,     // 2007. 12. 31. 이전 자녀가 2명 이상일 때 2008년 이후 자녀 1명당 18개월, 상한 50
    pensionAge: [[1952, 60], [1956, 61], [1960, 62], [1964, 63], [1968, 64], [9999, 65]]
  };

  function num(v) {
    var n = Number(v);
    return isFinite(n) ? n : 0;
  }

  function pensionAgeOf(birthYear) {
    var y = num(birthYear);
    if (!y) y = 1969;
    for (var i = 0; i < RULES.pensionAge.length; i++) {
      if (y <= RULES.pensionAge[i][0]) return RULES.pensionAge[i][1];
    }
    return 65;
  }

  /* 군 복무 크레딧 — 전역(복무를 마친) 시점에 따라 규칙이 다르다. */
  function military(input) {
    var kind = input.service || 'none';
    var excluded = !!input.serviceExcluded;      // 직역연금에 산입된 기간
    var end = input.serviceEnd || 'after2027';
    if (kind === 'none') return { credit: 0, months: 0, rule: 'none', note: '군 복무 없음' };
    var months = kind === 'custom' ? Math.round(num(input.serviceMonths)) : RULES.service[kind] || 0;
    if (months < 0) months = 0;
    if (months > 60) months = 60;
    if (excluded) {
      return { credit: 0, months: months, rule: 'excluded',
               note: '복무기간이 공무원연금·사학연금·군인연금에 산입되어 국민연금 크레딧 대상이 아닙니다(제18조②)' };
    }
    if (months === 0) return { credit: 0, months: 0, rule: 'none', note: '복무기간을 입력하세요' };
    if (end === 'before2025') {
      return { credit: months >= 6 ? 6 : 0, months: months, rule: 'before2025',
               note: '2025. 12. 31. 이전에 복무를 마친 사람은 6개월만 인정됩니다' };
    }
    if (end === 'y2026') {
      return { credit: months >= 6 ? Math.min(months, 12) : 0, months: months, rule: 'y2026',
               note: '2026년에 복무를 마친 사람은 복무기간 중 12개월까지(6개월 미만은 제외)입니다' };
    }
    return { credit: months, months: months, rule: 'after2027',
             note: '2027. 1. 1. 이후 복무를 마치면 복무기간 전부가 인정됩니다(상한·6개월 단서 폐지)' };
  }

  /* 출산 크레딧 — 자녀 수와 첫째·둘째를 얻은 시기 조합 */
  function birth(input) {
    var n = Math.round(num(input.children));
    if (n < 0) n = 0;
    if (n > 8) n = 8;
    var first = input.firstBorn || 'after2026';   // before2026 = 2025.12.31 이전
    var second = input.secondBorn || 'after2027'; // after2027 = 2027.1.1 이후 둘째
    var total = 0, rule = '', note = '';
    if (n === 0) return { total: 0, own: 0, spouse: 0, rule: 'none', note: '자녀 없음' };

    if (first === 'after2026') {
      if (n === 1) {
        total = 12; rule = 'new1';
        note = '2026. 1. 1. 이후 첫째 — 1명 12개월(제19조①1호)';
      } else if (second === 'after2027') {
        total = n === 2 ? 27 : 27 + 18 * (n - 2); rule = 'new2';
        note = '2027. 1. 1. 이후 둘째 — 첫째 12개월 + 둘째 15개월' + (n > 2 ? ' + 셋째부터 1명당 18개월' : '') + '(제19조①2·3호)';
      } else {
        total = n === 2 ? 24 : 24 + 18 * (n - 2); rule = 'y2026';
        note = '둘째를 2026년에 얻어 자녀 1명당 12개월 규정이 적용됩니다(2026년 규정)';
      }
    } else {
      if (n === 1) {
        total = 0; rule = 'old1';
        note = '2008~2025년에 첫째를 얻고 자녀가 1명이면 출산 크레딧이 없습니다(종전 규정은 자녀 2명 이상부터)';
      } else if (second === 'after2027') {
        total = 15 + 18 * (n - 2); rule = 'exception';
        note = '2025. 12. 31. 이전 첫째 + 2027. 1. 1. 이후 둘째 — 둘째 15개월부터 시작합니다(부칙 제3조 단서)';
      } else {
        total = 12 + 18 * (n - 2); rule = 'old2';
        note = '종전 규정 — 자녀 2명 12개월, 셋째부터 1명당 18개월';
        if (n >= 4) {
          total = Math.min(total, RULES.oldBirthCap);
          note += ' (2007. 12. 31. 이전 자녀가 2명 이상이면 50개월 상한)';
        }
      }
    }
    var share = input.share || 'all';
    var own, spouse;
    if (share === 'half') { own = Math.floor(total / 2); spouse = total - own; }
    else if (share === 'spouse') { own = 0; spouse = total; }
    else { own = total; spouse = 0; }
    return { total: total, own: own, spouse: spouse, rule: rule, note: note };
  }

  /* 노령연금 월액 — 제51조 기본연금액 + 제63조 지급률 (B값은 재평가된 값으로 입력받는다) */
  function pension(months, paidMonths, avgIncome, milCredit, birthCredit) {
    var a = RULES.aValue;
    var paid = Math.max(0, num(paidMonths));
    var total = Math.max(0, num(months));
    var deemed = a * RULES.milDeemed * milCredit + a * RULES.birthDeemed * birthCredit;
    var sum = num(avgIncome) * paid + deemed;       // 기준소득월액 합계
    var avg = total > 0 ? sum / total : num(avgIncome);
    var base = RULES.constA * (a + avg);
    if (total > RULES.fullMonths) base = base * (1 + RULES.bonus * (total - RULES.fullMonths) / 12);
    var annual;
    if (total >= RULES.fullMonths) annual = base;
    else if (total >= RULES.minMonths) annual = base * (RULES.baseRate + RULES.stepRate * (total - RULES.minMonths) / 12);
    else annual = 0;
    return {
      totalMonths: total,
      avg: avg,
      baseAnnual: base,
      annual: annual,
      monthly: annual > 0 ? Math.floor(annual / 12) : 0,
      eligible: total >= RULES.minMonths
    };
  }

  /* 2026년 규정으로 같은 조건을 계산했을 때 (개정 효과 비교용) */
  function credit2026(input, mil) {
    var milCredit = 0;
    if (mil.rule !== 'none' && mil.rule !== 'excluded') {
      milCredit = mil.months >= 6 ? Math.min(mil.months, 12) : 0;
    }
    var b = birth(input);
    var n = Math.round(num(input.children));
    var first = input.firstBorn || 'after2026';
    var totalOld = 0;
    if (n > 0) {
      if (first === 'after2026') {
        totalOld = n === 1 ? 12 : n === 2 ? 24 : 24 + 18 * (n - 2);
      } else {
        totalOld = n === 1 ? 0 : Math.min(12 + 18 * (n - 2), n >= 4 ? RULES.oldBirthCap : 999);
      }
    }
    var share = input.share || 'all';
    var ownOld = share === 'half' ? Math.floor(totalOld / 2) : share === 'spouse' ? 0 : totalOld;
    return { milCredit: milCredit, birthCredit: ownOld, monthDiff: (mil.credit + b.own) - (milCredit + ownOld) };
  }

  function compute(input) {
    input = input || {};
    var paid = Math.round(num(input.paidMonths));
    if (paid < 0) paid = 0;
    if (paid > 600) paid = 600;
    var avgIncome = num(input.avgIncome);
    if (avgIncome < 0) avgIncome = 0;

    var mil = military(input);
    var b = birth(input);
    var own = mil.credit + b.own;
    var monthsAfter = paid + own;
    var age = pensionAgeOf(input.birthYear);

    var before = pension(paid, paid, avgIncome, 0, 0);
    var after = pension(monthsAfter, paid, avgIncome, mil.credit, b.own);
    var c26 = credit2026(input, mil);
    var months2026 = paid + c26.milCredit + c26.birthCredit;
    var p26 = pension(months2026, paid, avgIncome, c26.milCredit, c26.birthCredit);

    var checks = [];
    checks.push({
      code: 'mil', label: '군 복무 크레딧',
      detail: mil.credit > 0 ? mil.months + '개월 복무 → ' + mil.credit + '개월 인정' : mil.note,
      ok: mil.credit > 0
    });
    checks.push({
      code: 'birth', label: '출산 크레딧',
      detail: b.total > 0 ? '자녀 ' + Math.round(num(input.children)) + '명 → 가구 ' + b.total + '개월 중 본인 ' + b.own + '개월' : b.note,
      ok: b.total > 0
    });
    checks.push({
      code: 'ten', label: '10년(120개월) 수급 요건',
      detail: before.totalMonths + '개월 → ' + after.totalMonths + '개월',
      ok: after.eligible
    });

    var warnings = [];
    if (paid < 120 && monthsAfter >= 120) {
      warnings.push({ label: '크레딧이 수급권을 만듭니다',
        detail: '납부한 기간만으로는 ' + paid + '개월이라 노령연금을 받을 수 없지만, 크레딧 ' + own +
                '개월이 더해져 10년을 채워 연금을 받게 됩니다(제18조①·제19조① 괄호).' });
    } else if (!after.eligible) {
      warnings.push({ label: '10년을 채우지 못합니다',
        detail: '크레딧을 더해도 ' + after.totalMonths + '개월입니다. 노령연금 대신 반환일시금을 받게 되므로, ' +
                '임의가입·추납으로 120개월을 채우는 방법을 함께 보세요.' });
    }
    if (b.total > 0 && (input.share || 'all') === 'spouse') {
      warnings.push({ label: '배우자에게 몰아준 경우',
        detail: '본인 가입기간에는 출산 크레딧이 더해지지 않습니다(제19조②). 배우자가 비가입자라면 본인 몫으로 바꿔야 합니다.' });
    }
    if (b.total > 0 && (input.share || 'all') === 'half' && b.total % 2 === 1) {
      warnings.push({ label: '홀수 개월 배분', detail: '합의가 없으면 균등 배분하므로 본인 몫은 내림한 ' + b.own + '개월로 표시했습니다. 실제 배분은 공단 확인이 필요합니다.' });
    }
    if (!mil.credit && mil.rule === 'y2026') {
      warnings.push({ label: '2027년 이후 전역이면 달라집니다',
        detail: '같은 복무기간이라도 2027. 1. 1. 이후 복무를 마치면 상한 없이 전부 인정됩니다.' });
    }

    return {
      year: RULES.year,
      aValue: RULES.aValue,
      pensionAge: age,
      paidMonths: paid,
      credit: { mil: mil.credit, birth: b.own, total: own },
      birth: b,
      military: mil,
      monthsBefore: paid,
      monthsAfter: monthsAfter,
      eligibleBefore: before.eligible,
      eligibleAfter: after.eligible,
      penBefore: before,
      penAfter: after,
      diffMonthly: after.monthly - before.monthly,
      cmp2026: { months: months2026, monthly: p26.monthly, milCredit: c26.milCredit,
                 birthCredit: c26.birthCredit, monthDiff: monthsAfter - months2026,
                 diffMonthly: after.monthly - p26.monthly },
      checks: checks,
      warnings: warnings,
      notes: [
        'A값은 2026년 값(3,193,511원)으로 계산한 추정치입니다. 2027년 A값이 고시되면 금액이 달라집니다.',
        'B값(가입기간 평균 기준소득월액)은 재평가가 끝난 값으로 입력해야 하며, 실제 연금액은 공단 예상연금 조회로 확인하세요.'
      ]
    };
  }

  return { compute: compute, RULES: RULES, pensionAgeOf: pensionAgeOf };
})();
