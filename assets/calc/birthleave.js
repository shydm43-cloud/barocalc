/* 출산전후휴가·배우자 출산전후휴가 급여 — 2026년 기준 (부부 합계·회사 규모별 분담)
   근거
     · 「근로기준법」 제74조① — 출산전후휴가 90일(미숙아 100일, 다태아 120일), 출산 후 45일(다태아 60일) 이상 배정
     · 같은 조 ④ — 최초 60일(다태아 75일)은 유급, 출산전후휴가급여가 지급된 금액 한도에서 사업주 책임 면제
     · 「남녀고용평등과 일·가정 양립 지원에 관한 법률」 제18조의2 (2026. 9. 18. 시행, 법률 제21476호)
       — 배우자 출산전후휴가 20일 유급, 배우자 출산예정일 50일 전부터 출산일부터 120일까지, 3회 분할
     · 같은 법 제18조의3 — 난임치료휴가 연 6일(최초 2일 유급), 제18조의4 — 배우자 유산·사산휴가 5일(최초 3일 유급)
     · 「고용보험법」 제75조 — 피보험 단위기간 180일, 신청은 휴가 시작 후 1개월부터 휴가 종료 후 12개월 이내
       (우선지원 대상기업이 아니면 휴가 시작 후 60일·다태아 75일이 지난 날을 시작일로 봄)
     · 같은 법 제76조① (2026. 11. 27. 시행, 법률 제21699호)
       1호 출산전후·유산·사산휴가 — 우선지원 대상기업은 전 기간, 그 밖은 60일(다태아 75일) 초과 일수
          (30일 한도, 미숙아 40일, 다태아 45일 한도)
       2호 배우자 출산전후휴가 — 우선지원 대상기업인 경우로 한정
       3호 난임치료휴가 최초 4일, 4호 배우자 유산·사산휴가 최초 3일 — 우선지원 대상기업인 경우로 한정
     · 「고용보험법 시행령」 제101조 — 상한은 고용노동부장관 고시 금액, 하한은 휴가 시작일의 시간급 최저임금
     · 고용노동부고시 제2026-78호(2026. 11. 27. 시행, 2026. 12. 31.까지 유효) — 출산전후·유산·사산 90일
       6,600,000원 / 미숙아 100일 7,333,330원 / 다태아 120일 8,800,000원 / 배우자 출산전후 20일 1,684,210원
       / 난임 최초 4일 336,840원 / 배우자 유산·사산 최초 3일 252,630원 (제2026-67호와 출산전후·배우자 금액 동일)
       고시는 기간이 짧으면 '일수로 계산한 금액'이라 정한다 → 30일 기준 상한 220만원을 하루로 나눈 73,333원,
       배우자 휴가는 월 기준시간 209시간·1일 8시간으로 나눈 84,210원(20일 = 1,684,210원)이 하루 상한
     · 「고용보험법 시행령」 제104조 — 회사에서 받은 금품 + 급여가 통상임금을 넘으면 초과분을 급여에서 뺀다
     · 「고용보험법 시행규칙」 제121조③ — 출산전후·유산·사산은 30일 단위 신청(전체 일괄 가능),
       배우자 출산전후·난임·배우자 유산·사산은 휴가 종료 후 일괄 신청
     · 「고용보험법 시행령」 제12조·별표 1 — 우선지원 대상기업(업종별 상시 근로자 500·300·200·100명 이하,
       중소기업기본법상 중소기업, 상호출자제한기업집단 제외)
     · 「소득세법」 제12조③마목 — 고용보험에서 받는 출산전후휴가 급여등은 비과세
     2026년 최저임금 시간급 10,320원(고용노동부 고시, 2026. 1. 1. 시행), 월 209시간 환산 2,156,880원.
     2027년 상한액은 새 고시 전까지 미확정이므로 2026년 금액으로 계산하고 화면에 그 사실을 표시한다. */
var CalcBirthLeave = (function () {
  'use strict';

  var RULES = {
    year: 2026,
    minHourly: 10320,          // 2026년 최저임금 시간급
    monthlyHours: 209,         // 주 40시간 + 주휴 8시간
    dayHours: 8,
    capMonthly: 2200000,       // 고시 상한(30일 기준)
    days: { single: 90, preterm: 100, twins: 120 },
    paidDays: { single: 60, preterm: 60, twins: 75 },      // 사업주 유급기간
    limitDays: { single: 30, preterm: 40, twins: 45 },     // 비우선지원 고용보험 한도
    capPeriod: { single: 6600000, preterm: 7333330, twins: 8800000 },
    spouseDays: 20,
    capSpouse20: 1684210,
    nanimDays: 4,
    capNanim4: 336840,
    spouseLossDays: 3,
    capSpouseLoss3: 252630
  };

  function num(v) {
    var n = typeof v === 'number' ? v : parseFloat(String(v == null ? '' : v).replace(/[^0-9.\-]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  // 고시 금액과 같은 방식으로 10원 미만 버림
  function floor10(v) { return Math.floor(v / 10 + 1e-9) * 10; }

  /* ---------- 날짜 (UTC로 계산해 시간대 영향을 없앤다) ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '').trim());
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return isNaN(d.getTime()) ? null : d;
  }
  function fmtDate(d) { return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  function addDays(s, n) {
    var d = parseDate(s);
    if (!d) return '';
    d.setUTCDate(d.getUTCDate() + n);
    return fmtDate(d);
  }
  function addMonths(s, n) {
    var d = parseDate(s);
    if (!d) return '';
    var y = d.getUTCFullYear(), mo = d.getUTCMonth() + n, day = d.getUTCDate();
    var first = new Date(Date.UTC(y, mo, 1));
    var last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
    first.setUTCDate(Math.min(day, last));
    return fmtDate(first);
  }
  function yearOf(s) {
    var d = parseDate(s);
    return d ? d.getUTCFullYear() : 0;
  }

  /* ---------- 출산전후휴가(엄마) ---------- */
  function birthBlock(wage, kind, priority, insured) {
    var days = RULES.days[kind];
    var paidDays = RULES.paidDays[kind];
    var limitDays = RULES.limitDays[kind];
    var floorMonthly = RULES.minHourly * RULES.monthlyHours;   // 2,156,880
    var eff = wage > 0 ? Math.max(wage, floorMonthly) : 0;

    var daily = floor10(eff / 30);
    var capDaily = floor10(RULES.capMonthly / 30);             // 73,333
    var floorDaily = floor10(floorMonthly / 30);               // 71,890

    var rawTotal = floor10(eff / 30 * days);
    var capTotal = RULES.capPeriod[kind];
    var fullPay = Math.min(rawTotal, capTotal);

    // 고용보험이 내는 일수
    var insuredDays = priority ? days : Math.min(days - paidDays, limitDays);
    var insuredRaw = floor10(eff / 30 * insuredDays);
    var insuredCap = floor10(RULES.capMonthly / 30 * insuredDays);
    var insurancePay = (insured && wage > 0) ? Math.min(insuredRaw, insuredCap) : 0;

    // 사업주가 내는 몫 (최초 60·75일 유급, 고용보험 지급 한도에서 면제)
    var paidRaw = floor10(eff / 30 * paidDays);
    var paidCapShare = floor10(RULES.capMonthly / 30 * paidDays);
    var companyPay;
    if (priority && insurancePay > 0) {
      companyPay = Math.max(0, paidRaw - Math.min(paidRaw, paidCapShare));
    } else {
      companyPay = paidRaw;
    }

    var total = insurancePay + companyPay;
    return {
      days: days, paidDays: paidDays, limitDays: limitDays,
      insuredDays: insuredDays,
      monthly: eff, floorMonthly: floorMonthly,
      daily: daily, capDaily: capDaily, floorDaily: floorDaily,
      rawTotal: rawTotal, capTotal: capTotal, fullPay: fullPay,
      capApplied: rawTotal > capTotal,
      floorApplied: wage > 0 && wage < floorMonthly,
      paidRaw: paidRaw, paidCapShare: paidCapShare,
      insurancePay: insurancePay, companyPay: companyPay,
      total: total, loss: Math.max(0, rawTotal - total)
    };
  }

  /* ---------- 배우자 출산전후휴가(아빠) ---------- */
  function spouseBlock(wage, days, priority, insured) {
    var floorMonthly = RULES.minHourly * RULES.monthlyHours;
    var eff = wage > 0 ? Math.max(wage, floorMonthly) : 0;

    var daily = floor10(eff / RULES.monthlyHours * RULES.dayHours);
    var capDaily = floor10(RULES.capMonthly / RULES.monthlyHours * RULES.dayHours);   // 84,210
    var floorDaily = floor10(floorMonthly / RULES.monthlyHours * RULES.dayHours);     // 82,560

    var rawTotal = floor10(eff / RULES.monthlyHours * RULES.dayHours * days);
    var capTotal = floor10(RULES.capMonthly * RULES.dayHours * days / RULES.monthlyHours);
    var pay = Math.min(rawTotal, capTotal);

    var insurancePay = (priority && insured && wage > 0) ? pay : 0;
    var companyPay = Math.max(0, rawTotal - insurancePay);
    return {
      days: days,
      monthly: eff, floorMonthly: floorMonthly,
      daily: daily, capDaily: capDaily, floorDaily: floorDaily,
      rawTotal: rawTotal, capTotal: capTotal, fullPay: pay,
      capApplied: rawTotal > capTotal,
      floorApplied: wage > 0 && wage < floorMonthly,
      insurancePay: insurancePay, companyPay: companyPay,
      total: insurancePay + companyPay, loss: 0
    };
  }

  function compute(input) {
    var o = input || {};
    var mode = (o.mode === 'spouse' || o.mode === 'both') ? o.mode : 'birth';
    var kind = RULES.days[o.birthType] ? o.birthType : 'single';
    var wage = Math.max(0, num(o.wage));
    var priority = o.company !== 'large';
    var insured = o.insured180 === undefined ? true : !!o.insured180;

    var spWage = Math.max(0, num(o.spWage));
    var spDays = o.spDays === undefined || o.spDays === '' ? RULES.spouseDays
      : clamp(Math.round(num(o.spDays)), 1, RULES.spouseDays);
    var spPriority = o.spCompany !== 'large';
    var spInsured = o.spInsured180 === undefined ? true : !!o.spInsured180;

    var mom = birthBlock(wage, kind, priority, insured);
    var dad = spouseBlock(spWage, spDays, spPriority, spInsured);

    var useMom = mode === 'birth' || mode === 'both';
    var useDad = mode === 'spouse' || mode === 'both';

    var household = {
      total: (useMom ? mom.total : 0) + (useDad ? dad.total : 0),
      insurance: (useMom ? mom.insurancePay : 0) + (useDad ? dad.insurancePay : 0),
      company: (useMom ? mom.companyPay : 0) + (useDad ? dad.companyPay : 0),
      rawTotal: (useMom ? mom.rawTotal : 0) + (useDad ? dad.rawTotal : 0),
      loss: (useMom ? mom.loss : 0) + (useDad ? dad.loss : 0)
    };

    // 신청 기한
    var startDate = String(o.startDate || '').trim();
    var spEndDate = String(o.spEnd || '').trim();
    var dates = {
      motherStart: parseDate(startDate) ? startDate : '',
      motherEnd: '', applyFrom: '', applyTo: '',
      spouseEnd: parseDate(spEndDate) ? spEndDate : '', spouseApplyTo: ''
    };
    if (dates.motherStart) {
      dates.motherEnd = addDays(startDate, mom.days - 1);
      var clockStart = priority ? startDate : addDays(startDate, mom.paidDays);
      dates.applyFrom = addMonths(clockStart, 1);
      dates.applyTo = addMonths(dates.motherEnd, 12);
    }
    if (dates.spouseEnd) dates.spouseApplyTo = addMonths(spEndDate, 12);

    // 요건·주의
    var reasons = [];
    var notes = [];
    var checks = [];

    if (useMom && wage <= 0) {
      reasons.push({ code: 'wage', label: '월 통상임금 없음',
        detail: '출산전후휴가 급여는 휴가를 시작한 날 기준 통상임금에 해당하는 금액으로 계산합니다(고용보험법 제76조①).' });
    }
    if (useDad && spWage <= 0) {
      reasons.push({ code: 'spwage', label: '배우자 월 통상임금 없음',
        detail: '배우자 출산전후휴가 급여도 통상임금을 기준으로 계산합니다(고용보험법 제76조①2).' });
    }
    if (useMom && !insured) {
      reasons.push({ code: 'insured', label: '엄마 피보험 단위기간 180일 미만',
        detail: '휴가가 끝난 날 이전 고용보험 피보험 단위기간이 합산 180일 이상이어야 급여가 나옵니다'
          + '(고용보험법 제75조1호). 다만 회사의 최초 60일(다태아 75일) 유급 의무는 그대로입니다(근로기준법 제74조④).' });
    }
    if (useDad && !spInsured) {
      reasons.push({ code: 'spinsured', label: '배우자 피보험 단위기간 180일 미만',
        detail: '배우자도 휴가가 끝난 날 이전 피보험 단위기간이 합산 180일 이상이어야 고용보험 급여를 받습니다'
          + '(고용보험법 제75조1호). 20일 유급 자체는 회사가 부담합니다(남녀고용평등법 제18조의2①).' });
    }

    if (useMom) {
      checks.push({ code: 'days', label: '휴가 일수',
        detail: mom.days + '일 (최초 ' + mom.paidDays + '일은 회사 유급)', ok: true });
      checks.push({ code: 'insuredDays', label: '고용보험 지급 일수',
        detail: priority ? mom.days + '일 (우선지원 대상기업 — 전 기간)'
          : mom.insuredDays + '일 (60일 초과분, ' + mom.limitDays + '일 한도)', ok: true });
    }
    if (useDad) {
      checks.push({ code: 'spdays', label: '배우자 휴가 일수',
        detail: dad.days + '일 (20일 중 분할 사용분)', ok: true });
      checks.push({ code: 'spins', label: '배우자 고용보험',
        detail: spPriority ? '지급 대상 (우선지원 대상기업)' : '지급 없음 — 회사가 20일 유급 부담', ok: spPriority });
    }

    if (useMom && mom.capApplied) {
      var over = Math.max(0, mom.rawTotal - mom.capTotal);
      if (priority) {
        notes.push('통상임금으로 계산한 ' + mom.days + '일분(' + num0(mom.rawTotal) + '원)이 고시 상한 '
          + num0(mom.capTotal) + '원을 넘어 상한까지만 지급됩니다. 상한을 넘는 ' + num0(over)
          + '원 중 회사가 채워 주는 것은 최초 ' + mom.paidDays + '일분의 차액(' + num0(mom.companyPay)
          + '원)뿐입니다.');
      } else {
        notes.push('통상임금으로 계산한 ' + mom.days + '일분(' + num0(mom.rawTotal) + '원) 가운데 회사는 최초 '
          + mom.paidDays + '일분 ' + num0(mom.paidRaw) + '원을 전액 부담하고, 나머지 '
          + (mom.days - mom.paidDays) + '일은 상한 ' + num0(mom.capTotal - mom.paidCapShare)
          + '원까지만 지급됩니다. 상한을 넘는 ' + num0(over) + '원은 받지 못합니다.');
      }
    }
    if (useMom && mom.floorApplied) {
      notes.push('월 통상임금이 2026년 최저임금(시간급 10,320원, 월 209시간 ' + num0(mom.floorMonthly)
        + '원)보다 낮아 최저임금을 기준으로 계산했습니다(고용보험법 시행령 제101조2호).');
    }
    if (useDad && dad.floorApplied) {
      notes.push('배우자의 월 통상임금이 최저임금 환산액보다 낮아 최저임금을 기준으로 계산했습니다.');
    }
    if (useDad && dad.capApplied) {
      notes.push('배우자 급여는 20일 상한 1,684,210원(하루 84,210원)까지만 고용보험에서 나오고, 상한을 넘는 차액은'
        + ' 회사가 유급으로 채웁니다. 그래서 이 휴가는 상한이 걸려도 받는 총액이 줄지 않습니다.');
    }
    if (useDad && !spPriority) {
      notes.push('배우자 출산전후휴가 급여는 우선지원 대상기업 근로자에게만 나옵니다(고용보험법 제76조①2).'
        + ' 그 밖의 회사는 20일 유급을 회사가 전부 부담합니다(남녀고용평등법 제18조의2①).');
    }
    if (useDad && dad.days < RULES.spouseDays) {
      notes.push('배우자 출산전후휴가는 3회에 한정해 나눠 쓸 수 있고(남녀고용평등법 제18조의2④), 나눠 쓴 기간만큼'
        + ' 일수로 급여를 계산합니다. 급여 신청은 마지막 휴가가 끝난 뒤 한꺼번에 합니다(시행규칙 제121조③2).');
    }
    if (useMom && kind === 'preterm') {
      notes.push('미숙아 100일은 자동이 아닙니다. 임신 37주 미만이거나 출생 체중 2.5kg 미만이면서 출생 후 24시간 안에'
        + ' 신생아중환자실에 입원한 경우가 대상이고, 휴가 종료예정일 7일 전까지 증명서류를 회사에 내야 합니다'
        + '(근로기준법 제74조①, 시행규칙 제12조의2).');
    }
    if (useMom && kind === 'twins') {
      notes.push('다태아는 휴가 120일·회사 유급 75일·고용보험 한도 45일로 계산합니다(근로기준법 제74조①④,'
        + ' 고용보험법 제76조①1).');
    }
    if (yearOf(dates.motherStart) >= 2027 || yearOf(dates.spouseEnd) >= 2027) {
      notes.push('2027년 상한액은 새 고시가 나오기 전이라 확정되지 않았습니다. 2026년 고시 금액(제2026-78호,'
        + ' 2026. 12. 31.까지 유효)으로 계산한 값이므로, 2027년에 시작하는 휴가는 고시가 바뀌면 달라질 수 있습니다.');
    }
    if (useMom && useDad) {
      if (mom.total + dad.total === household.rawTotal) {
        notes.push('부부가 받는 금액을 더하면 두 사람 통상임금에 해당하는 금액과 같습니다. 회사 규모는'
          + ' 고용보험과 회사 사이의 분담만 바꾸고, 두 사람이 받는 총액은 바꾸지 않습니다(상한이 걸린 구간 제외).');
      }
    }
    notes.push('고용보험에서 받는 출산전후휴가 급여등은 비과세입니다(소득세법 제12조③마목). 회사가 주는 임금은'
      + ' 과세 대상이고, 4대보험료 부과 방식은 회사·급여 항목에 따라 다릅니다.');
    notes.push('월 통상임금은 휴가 시작일 기준으로 보고, 배우자 급여는 주 40시간·1일 8시간 근무를 가정해'
      + ' 월 209시간으로 환산했습니다. 단시간 근로자는 실제 소정근로시간으로 달라집니다.');

    return {
      year: RULES.year,
      mode: mode, birthType: kind, priority: priority, insured180: insured,
      spousePriority: spPriority, spouseInsured180: spInsured,
      birth: mom, spouse: dad, household: household,
      dates: dates,
      verdict: reasons.length === 0 ? 'pass' : 'fail',
      reasons: reasons, notes: notes, checks: checks,
      limits: {
        minHourly: RULES.minHourly, monthlyHours: RULES.monthlyHours,
        capMonthly: RULES.capMonthly,
        capPeriod: RULES.capPeriod,
        capSpouse20: RULES.capSpouse20,
        capDailyMom: floor10(RULES.capMonthly / 30),
        capDailySpouse: floor10(RULES.capMonthly / RULES.monthlyHours * RULES.dayHours),
        days: RULES.days, paidDays: RULES.paidDays, limitDays: RULES.limitDays
      }
    };
  }

  // 안내 문구용 숫자(원) — 화면 포맷과 별개로 조합 문자열을 만든다
  function num0(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  return { compute: compute, RULES: RULES };
})();
