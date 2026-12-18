/* 예술인 고용보험 계산기 — 2026년 기준 (보험료·구직급여·출산전후급여)
   근거
     · 「고용보험법」[법률 제21699호, 시행 2026. 11. 27.] 제77조의2(예술인 적용 —
       65세 이후 신규 계약·월평균소득 50만원 미만·15세 미만 제외), 제77조의3(예술인 구직급여 —
       24개월 중 9개월, 예술인 3개월, 기초일액 = 1년간 보수총액 ÷ 산정일수, 60%, 상한 68,100원,
       대기기간 7일/소득감소 4주, 단기예술인 요건), 제77조의4(출산전후급여등),
       제50조·별표 1(소정급여일수 120~270일)
     · 「고용보험법 시행령」[대통령령 제36588호, 시행 2026. 9. 18.]
       제104조의5①(예술인 범위)·②(월평균소득 50만원, 둘 이상 계약 합산)·③(합산 신청 —
       합계액이 50만원 이상이 되는 날이 속하는 달의 다음 달 15일까지),
       제104조의8①(소득감소 — 직전 3개월 소득이 전년 동기보다 20% 이상 감소 또는 월평균이 전년보다
       적으면서 전년 월평균보다 20% 이상 적은 달이 5개월 이상)·②(혼합이력 산정식:
       예술인/9 + 근로자/180 + 노무제공자/12 ≥ 1)·④(상한 68,100원 — 2025. 12. 23. 개정)·
       ⑤(대기기간: 소득감소 4주, 그 밖 2주)·⑥(단기예술인 피보험기간 — 월 11일 이상 1개월,
       10일 이하 합산일수 ÷ 22)·⑦(실업인정 중 소득 감액),
       제104조의9①(출산전후급여 — 가입 중: 출산 전까지 3개월, 상실 후: 18개월 중 3개월,
       노무제공 안 함, 출산일부터 12개월 이내 신청)·②(지급기간 — 출산 90·미숙아 100·다태아 120일,
       유산·사산 10·30·60·90일)·③(월평균보수, 상·하한 고시)
     · 「고용보험 및 산업재해보상보험의 보험료징수 등에 관한 법률」 제48조의2(예술인 보험료),
       같은 법 시행령 제3조③(기준보수 적용 — 단기예술인·소득합산 예술인 제외),
       제19조의6(예술인 고용보험료 산정 — 보수총액이 월단위 기준보수 합계보다 적으면 하한)
     · 「예술인의 기준보수 및 보수액에서 제외하는 필요경비 고시」[고용노동부고시 제2024-93호,
       2025. 1. 1. 시행] — 기준보수 월 800,000원, 필요경비 25%
     · 「예술인 및 노무제공자에 대한 고용보험료의 상한액 고시」[고용노동부고시 제2025-118호,
       2026. 1. 1. 시행] — 예술인 월 499,190원·연 5,990,280원(부과 기준).
       예술인·사업주 반반(각 0.8%) 부담 후 원 단위 절사한 실제 납부 상한은 월 499,180원·연 5,990,160원
     · 「예술인 출산전후급여등 상한액 및 하한액 고시」[고용노동부고시 제2025-125호,
       2026. 1. 1. 시행] — 상한 매 30일 220만원(90일 660만원·미숙아 100일 7,333,330원·
       다태아 120일 880만원), 하한 매 30일 60만원(90일 180만원)
     · 보험료율 1.6%(예술인 0.8% + 사업주 0.8%) — 2022. 7. 1. 이후 현행. 고용안정·직업능력개발
       부담금은 예술인에게 적용되지 않는다.
   주의
     · 일반예술인의 월별보험료는 2024년 1월분부터 월 단위로 산정한다(월 중 취득·상실 일할계산 폐지).
     · 2027년 고시(보험료·출산전후급여 상한)는 2026-12-19 기준 공표 전이므로 2026년 값만 계산한다.
*/
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcArtist = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    expenseRate: 0.25,          // 기준경비율 25% (고시 제2024-93호)
    rate: 0.016,                // 예술인 고용보험료율 1.6%
    sideRate: 0.008,            // 예술인·사업주 각 0.8%
    incomeMin: 500000,          // 일반예술인 월평균소득 가입 기준 50만원
    basePay: 800000,            // 월단위 기준보수 80만원
    baseDaily: 800000 / 30,     // 일단위 기준보수(구직급여 기초일액 하한) = 26,666.67원
    capMonthly: 499190,         // 월 보험료 상한(부과 기준, 고시 제2025-118호)
    capAnnual: 5990280,         // 연 보험료 상한(부과 기준)
    capMonthlyPay: 499180,      // 반분 원단위 절사 후 실제 납부 월 상한
    capAnnualPay: 5990160,      // 반분 원단위 절사 후 실제 납부 연 상한
    uiCapDaily: 68100,          // 예술인 구직급여일액 상한 (시행령 제104조의8④)
    uiFloorDaily: 16000,        // 예술인 구직급여일액 하한 (기준보수 60%)
    uiCapBase: 113500,          // 기초일액 상한(근로자 임금일액 상한)
    uiWindow: 24,               // 기준기간 24개월
    uiMonths: 9,                // 피보험단위기간 9개월 이상
    uiArtistMonths: 3,          // 예술인 피보험자격 3개월 이상
    uiWait: 7,                  // 대기기간 7일
    uiWaitDrop: 28,             // 소득감소 이직 대기기간 4주
    birthUpper: 2200000,        // 출산전후급여등 상한 (매 30일)
    birthLower: 600000,         // 출산전후급여등 하한 (매 30일)
    birthIncomeMin: 500000,     // 지급기간 중 노무제공 소득 허용 하한(30일)
    birthIncomeMax: 1500000,    // 지급기간 중 노무제공 소득 허용 상한(30일)
    birthSelfLimit: 1500000     // 자영업 소득 허용(30일)
  };

  var BIRTH_TYPES = {
    single: { days: 90, group: 'birth', label: '출산 · 단태아 (90일)' },
    premature: { days: 100, group: 'birth', label: '출산 · 미숙아 (100일)' },
    multiple: { days: 120, group: 'birth', label: '출산 · 다태아 (120일)' },
    loss1: { days: 10, group: 'loss', label: '유산·사산 · 임신 15주 이내 (10일)' },
    loss2: { days: 30, group: 'loss', label: '유산·사산 · 임신 16~21주 (30일)' },
    loss3: { days: 60, group: 'loss', label: '유산·사산 · 임신 22~27주 (60일)' },
    loss4: { days: 90, group: 'loss', label: '유산·사산 · 임신 28주 이상 (90일)' }
  };

  function num(v) {
    var n = Number(v);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function floor10(v) { return Math.floor(v / 10 + 1e-9) * 10; }
  function round(v, d) {
    var p = Math.pow(10, d == null ? 2 : d);
    return Math.round(v * p) / p;
  }
  function comma(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function addMonths12(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (!m) return '';
    var y = +m[1], mo = +m[2] - 1 + 12, d = +m[3];
    var first = new Date(y, mo, 1);
    var last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    var dt = new Date(first.getFullYear(), first.getMonth(), Math.min(d, last));
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return dt.getFullYear() + '-' + p(dt.getMonth() + 1) + '-' + p(dt.getDate());
  }

  // 소정급여일수 — 고용보험법 §50·별표 1 (예술인도 같은 표를 준용, 법 §77조의3⑦)
  function benefitDays(months, senior) {
    var years = (Number(months) || 0) / 12;
    if (years < 1) return 120;
    if (years < 3) return senior ? 180 : 150;
    if (years < 5) return senior ? 210 : 180;
    if (years < 10) return senior ? 240 : 210;
    return senior ? 270 : 240;
  }

  // ---------------------------------------------------------------- 보험료
  function insurance(o) {
    o = o || {};
    var type = o.type === 'short' ? 'short' : 'general';
    var multi = type === 'general' && !!o.multi;
    var age65 = !!o.age65;
    var under15 = !!o.under15;
    var fee = num(o.fee);
    var months = num(o.months);
    var days = num(o.days);
    var fee2 = num(o.fee2);
    var months2 = num(o.months2);
    var periodType = o.periodType === 'days' ? 'days' : 'months';

    var monthlyIncome = 0, income2 = 0, contractMonths = 0;
    if (type === 'general') {
      if (periodType === 'days') {
        monthlyIncome = days > 0 ? fee / days * 30 : 0;
        contractMonths = days > 0 ? days / 30 : months;
      } else {
        monthlyIncome = months > 0 ? fee / months : 0;
        contractMonths = months;
      }
      if (multi) {
        income2 = months2 > 0 ? fee2 / months2 : 0;
        monthlyIncome += income2;
      }
    } else {
      monthlyIncome = days > 0 ? fee / days * 30 : (months > 0 ? fee / months : 0);
      contractMonths = 0;
    }

    var res = {
      type: type,
      typeName: type === 'short' ? '단기예술인' : '일반예술인',
      multi: multi,
      age65: age65,
      under15: under15,
      fee: fee, fee2: fee2, months: months, months2: months2, days: days, periodType: periodType,
      monthlyIncome: monthlyIncome,
      income2: income2,
      contractMonths: contractMonths,
      expense: 0,
      payRaw: 0,
      appliedPay: 0,
      baseApplied: false,
      eligible: false,
      reasons: [],
      notes: [],
      monthlyBillRaw: 0,
      capApplied: false,
      monthlyBill: 0,
      perSide: 0,
      monthlyPayTotal: 0,
      annualSide: 0,
      annualTotal: 0,
      capIncome: Math.ceil(RULES.capMonthly / RULES.rate - 1e-9),
      settlement: null
    };

    if (age65) {
      res.reasons.push('65세 이후에 체결한 문화예술용역 계약(65세 전부터 피보험자격을 유지하던 경우는 제외)은 고용보험이 적용되지 않습니다(법 제77조의2②1호).');
    } else if (under15) {
      res.reasons.push('만 15세 미만 예술인은 원칙적으로 적용 제외입니다. 본인이 원하면 고용보험에 임의가입할 수 있습니다(법 제77조의2②3호).');
    } else if (type === 'general') {
      if (monthlyIncome < RULES.incomeMin) {
        if (multi) {
          res.reasons.push('두 계약의 월평균소득 합계 ' + comma(monthlyIncome) + '원이 50만원 미만이라 소득합산으로도 가입 기준에 못 미칩니다(시행령 제104조의5②).');
        } else {
          res.reasons.push('월평균소득 ' + comma(monthlyIncome) + '원이 50만원 미만이라 적용 대상이 아닙니다. 같은 기간에 다른 문화예술용역 계약이 있어 합산액이 50만원 이상이면 "둘 이상 계약 합산 신청"을 체크하세요(시행령 제104조의5②2호).');
        }
      } else {
        res.eligible = true;
      }
    } else {
      // 단기예술인 — 소득 제한 없음 (법 §77조의2②2호 단서)
      res.eligible = true;
    }

    res.expense = monthlyIncome * RULES.expenseRate;
    if (type === 'general') {
      res.payRaw = monthlyIncome * (1 - RULES.expenseRate);
      if (res.eligible) {
        res.baseApplied = !multi && res.payRaw < RULES.basePay - 1e-9;
        res.appliedPay = res.baseApplied ? RULES.basePay : res.payRaw;
      }
    } else {
      res.payRaw = fee * (1 - RULES.expenseRate);   // 계약 전체 보수액
      res.appliedPay = res.payRaw;                   // 단기예술인은 기준보수 미적용
    }

    if (res.eligible && res.appliedPay > 0) {
      var raw = res.appliedPay * RULES.rate;
      res.monthlyBillRaw = raw;
      res.capApplied = raw >= RULES.capMonthly - 1e-9;
      res.monthlyBill = Math.min(Math.floor(raw + 1e-9), RULES.capMonthly);
      res.perSide = floor10(res.monthlyBill / 2);
      res.monthlyPayTotal = res.perSide * 2;
      if (type === 'general') {
        res.annualSide = Math.min(res.perSide * 12, RULES.capAnnualPay / 2);
        res.annualTotal = res.annualSide * 2;
      }
    }

    if (res.baseApplied) {
      res.notes.push('필요경비 25%를 뺀 월평균보수(' + comma(res.payRaw) + '원)가 기준보수 80만원보다 낮아, 기준보수 80만원으로 보험료를 부과합니다(고시 제2024-93호).');
    }
    if (multi && res.eligible) {
      res.notes.push('둘 이상 계약의 소득을 합산해 가입한 예술인은 기준보수(80만원)를 적용하지 않고 실제 보수로 보험료를 계산합니다(시행령 제3조③2호).');
    }
    if (type === 'short' && res.eligible) {
      res.notes.push('단기예술인은 소득 제한이 없고, 월별 보험료를 부과할 때는 기준보수(80만원)를 적용하지 않습니다. 다만 연간 보수총액 신고로 정산할 때 보수총액이 기준보수 합계보다 적으면 하한액으로 정산됩니다(시행령 제19조의6).');
    }
    if (res.capApplied) {
      res.notes.push('보험료가 상한에 걸렸습니다. 부과 상한은 월 499,190원(연 5,990,280원)이고, 예술인·사업주가 반씩 나눈 뒤 원 단위를 절사하면 실제 납부 상한은 월 499,180원(연 5,990,160원)입니다(고시 제2025-118호).');
    }

    // 단기예술인 연간 정산(보수총액 신고) — 선택 입력
    if (type === 'short') {
      var yp = num(o.yearPay), ym = num(o.yearMonths);
      if (yp > 0 && ym > 0) {
        var minimum = RULES.basePay * ym;
        var applied = Math.max(yp, minimum);
        var extra = applied - yp;
        var extraBill = Math.floor(extra * RULES.rate + 1e-9);
        res.settlement = {
          yearPay: yp, yearMonths: ym, minimum: minimum, applied: applied,
          extra: extra, extraBill: extraBill, extraSide: floor10(extraBill / 2),
          appliedBase: yp < minimum
        };
      }
    }
    return res;
  }

  // ---------------------------------------------------------------- 구직급여
  function unemployment(o) {
    o = o || {};
    var g = num(o.artistMonths);
    var sf = num(o.shortFullMonths);
    var sd = num(o.shortRestDays);
    var w = num(o.workerDays);
    var l = num(o.laborMonths);

    var artistMonths = g + sf + sd / 22;
    var weighted = artistMonths / RULES.uiMonths + w / 180 + l / 12;
    var mixed = w > 0 || l > 0;
    var monthsAll = artistMonths + w / 30 + l;
    var meets9 = weighted >= 1 - 1e-9;
    var meets3 = artistMonths >= RULES.uiArtistMonths - 1e-9;

    var reason = o.leaveReason === 'income_drop' ? 'income_drop'
      : (o.leaveReason === 'voluntary' ? 'voluntary' : 'contract_end');
    var income3 = num(o.income3);
    var incomePrev = num(o.incomePrev);
    var dropRate = incomePrev > 0 ? (incomePrev - income3) / incomePrev : 0;
    var dropOk = incomePrev > 0 && (incomePrev - income3) >= incomePrev * 0.2 - 1e-6;
    var leaveOk = reason === 'contract_end' ? true : (reason === 'income_drop' ? dropOk : false);
    var waiting = reason === 'income_drop' ? RULES.uiWaitDrop : RULES.uiWait;

    var shortFinal = !!o.shortFinal;
    var recentDays = num(o.shortRecentDays);
    var consecutive14 = !!o.shortConsecutive14;
    var shortOk = !shortFinal || (recentDays < 10 || consecutive14);

    var annualPay = num(o.annualPay);
    var payDays = Math.max(1, num(o.payDays));
    var baseRaw = annualPay / payDays;
    var baseFloorApplies = (o.type !== 'short') && !o.multi;
    var baseFloor = baseFloorApplies ? RULES.baseDaily : 0;
    var baseDaily = Math.max(baseRaw, baseFloor);
    var rawDaily = baseDaily * 0.6;
    var daily = Math.floor(clamp(rawDaily, RULES.uiFloorDaily, RULES.uiCapDaily) + 1e-9);
    var applied = rawDaily >= RULES.uiCapDaily - 1e-9 ? '상한'
      : (rawDaily <= RULES.uiFloorDaily + 1e-9 ? '하한' : '기초일액 60%');

    var senior = !!o.senior;
    var days = benefitDays(monthsAll, senior);
    var eligible = meets9 && meets3 && leaveOk && shortOk;

    var checks = [
      {
        key: 'months9',
        label: '이직 전 24개월 피보험단위기간 9개월 이상',
        ok: meets9,
        detail: '환산 ' + round(weighted, 2) + '개월분 (예술인 ' + round(artistMonths, 2) + '개월÷9 + 근로자 ' +
          comma(w) + '일÷180 + 노무제공자 ' + comma(l) + '개월÷12)'
      },
      {
        key: 'artist3',
        label: '24개월 중 예술인 피보험자격 3개월 이상',
        ok: meets3,
        detail: '예술인 피보험단위기간 ' + round(artistMonths, 2) + '개월 (일반 ' + round(g, 2) +
          ' + 단기 11일 이상 ' + round(sf, 2) + '개월 + 단기 10일 이하 ' + round(sd, 2) + '일÷22)'
      },
      {
        key: 'leave',
        label: '이직 사유 (수급 제한 사유 아님)',
        ok: leaveOk,
        detail: reason === 'contract_end'
          ? '계약 기간 만료·사업주 사정으로 이직'
          : (reason === 'income_drop'
            ? '소득감소 이직 — 전년 동기 3개월 대비 ' + round(dropRate * 100, 1) + '% 감소' + (dropOk ? ' (20% 이상)' : ' (20% 미달)')
            : '본인 사정으로 이직 — 수급 제한 사유')
      }
    ];
    if (shortFinal) {
      checks.push({
        key: 'short',
        label: '단기예술인 실업 요건',
        ok: shortOk,
        detail: '신청일 전 1개월 노무제공일 ' + comma(recentDays) + '일(10일 미만이어야 함)' +
          (consecutive14 ? ' / 신청일 전 14일 연속 무노무' : '')
      });
    }

    var reasons = [];
    if (!meets9) {
      reasons.push('이직 전 24개월 피보험단위기간이 9개월에 못 미칩니다(환산 ' + round(weighted, 2) + '개월분).' +
        (mixed ? ' 혼합이력은 예술인 월÷9 + 근로자 일÷180 + 노무제공자 월÷12로 합산합니다.' : ''));
    }
    if (!meets3) reasons.push('예술인 피보험자격 유지기간이 3개월에 못 미칩니다(' + round(artistMonths, 2) + '개월).');
    if (!leaveOk) {
      reasons.push(reason === 'income_drop'
        ? '소득감소 폭이 20%에 못 미쳐 수급 제한 사유(자발적 이직)에 해당합니다.'
        : '본인 사정으로 이직한 경우에는 구직급여를 받을 수 없습니다(법 제58조 준용).');
    }
    if (!shortOk) reasons.push('단기예술인은 신청일 전 1개월 노무제공일이 10일 미만이거나 신청일 전 14일간 연속 노무제공이 없어야 합니다(법 제77조의3①6호).');

    return {
      artistMonths: artistMonths,
      generalMonths: g,
      shortFullMonths: sf,
      shortRestDays: sd,
      workerDays: w,
      laborMonths: l,
      weighted: weighted,
      mixed: mixed,
      monthsAll: monthsAll,
      meets9: meets9,
      meets3: meets3,
      reason: reason,
      income3: income3,
      incomePrev: incomePrev,
      dropRate: dropRate,
      dropOk: dropOk,
      leaveOk: leaveOk,
      waitingDays: waiting,
      shortFinal: shortFinal,
      shortOk: shortOk,
      recentDays: recentDays,
      consecutive14: consecutive14,
      eligible: eligible,
      annualPay: annualPay,
      payDays: payDays,
      baseRaw: baseRaw,
      baseFloorApplies: baseFloorApplies,
      baseFloor: baseFloor,
      baseDaily: baseDaily,
      rawDaily: rawDaily,
      daily: daily,
      applied: applied,
      capDaily: RULES.uiCapDaily,
      floorDaily: RULES.uiFloorDaily,
      senior: senior,
      days: days,
      total: eligible ? daily * days : 0,
      checks: checks,
      reasons: reasons
    };
  }

  // ---------------------------------------------------------------- 출산전후급여
  function birth(o) {
    o = o || {};
    var status = o.birthStatus === 'lost' ? 'lost' : 'insured';
    var months = num(o.birthMonths);
    var btype = BIRTH_TYPES[o.birthType] ? o.birthType : 'single';
    var info = BIRTH_TYPES[btype];
    var pay = num(o.birthPay);
    var appliedMonthly = clamp(pay, RULES.birthLower, RULES.birthUpper);
    var clampType = pay > RULES.birthUpper ? 'upper' : (pay < RULES.birthLower ? 'lower' : 'none');

    var full = Math.floor(info.days / 30);
    var rem = info.days % 30;
    var amount = full * appliedMonthly + (rem ? floor10(appliedMonthly / 30 * rem) : 0);

    var monthsOk = months >= RULES.uiArtistMonths - 1e-9;
    var noWorkOk = o.birthNoWork !== false;
    var onTimeOk = o.birthOnTime !== false;
    var eligible = monthsOk && noWorkOk && onTimeOk;

    var incomeLimit = clamp(pay * 15 / 40, RULES.birthIncomeMin, RULES.birthIncomeMax);
    var deadline = addMonths12(o.birthDate);

    var reasons = [];
    if (!monthsOk) {
      reasons.push(status === 'lost'
        ? '출산(유산·사산)일 현재 피보험자가 아니면 출산 전 18개월 동안 예술인 피보험단위기간이 3개월 이상이어야 합니다(시행령 제104조의9①1호나목).'
        : '출산(유산·사산)일 현재 피보험자이면 출산 전까지 예술인 피보험단위기간이 3개월 이상이어야 합니다(시행령 제104조의9①1호가목).');
    }
    if (!noWorkOk) reasons.push('출산전후급여 지급기간에 노무제공을 하지 않아야 합니다. 소득이 허용금액 미만이면 노무제공을 하지 않은 것으로 봅니다(시행령 제104조의9①2호).');
    if (!onTimeOk) reasons.push('출산(유산·사산)일부터 12개월 이내에 신청해야 합니다(시행령 제104조의9①3호).');

    return {
      status: status,
      statusName: status === 'lost' ? '출산일 현재 피보험자 아님(상실)' : '출산일 현재 피보험자(가입 중)',
      birthType: btype,
      birthTypeName: info.label,
      group: info.group,
      days: info.days,
      birthMonths: months,
      monthsOk: monthsOk,
      noWorkOk: noWorkOk,
      onTimeOk: onTimeOk,
      eligible: eligible,
      birthPay: pay,
      appliedMonthly: appliedMonthly,
      clampType: clampType,
      dailyAmount: appliedMonthly / 30,
      amount: eligible ? amount : 0,
      fullAmount: amount,
      incomeLimit: incomeLimit,
      selfLimit: RULES.birthSelfLimit,
      birthDate: String(o.birthDate || ''),
      deadline: deadline,
      reasons: reasons
    };
  }

  function compute(o) {
    o = o || {};
    var ins = insurance(o);
    var un = unemployment(o);
    var b = birth(o);
    var warnings = [];
    if (ins.type === 'general' && ins.eligible && !ins.multi && ins.monthlyIncome > 0 && ins.monthlyIncome < RULES.incomeMin) {
      warnings.push({ label: '소득 기준', detail: '월평균소득 50만원 미만입니다.' });
    }
    if (ins.capApplied) {
      warnings.push({ label: '보험료 상한', detail: '월 보험료가 상한(부과 499,190원)에 걸렸습니다.' });
    }
    if (un.eligible && un.applied === '하한') {
      warnings.push({ label: '구직급여 하한', detail: '구직급여일액이 하한 16,000원으로 계산됩니다.' });
    }
    if (b.eligible && b.clampType === 'upper') {
      warnings.push({ label: '출산전후급여 상한', detail: '월평균보수가 상한(월 220만원)을 넘어 상한으로 계산됩니다.' });
    }
    if (b.eligible && b.clampType === 'lower') {
      warnings.push({ label: '출산전후급여 하한', detail: '월평균보수가 하한(월 60만원)보다 낮아 하한으로 계산됩니다.' });
    }
    return {
      year: RULES.year,
      rules: RULES,
      insurance: ins,
      unemployment: un,
      birth: b,
      warnings: warnings
    };
  }

  return {
    compute: compute,
    insurance: insurance,
    unemployment: unemployment,
    birth: birth,
    benefitDays: benefitDays,
    addMonths12: addMonths12,
    RULES: RULES,
    BIRTH_TYPES: BIRTH_TYPES
  };
});
