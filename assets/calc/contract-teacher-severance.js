/* 기간제교사(계약제교원) 퇴직금 · 시간강사 강사료·주휴수당 계산 엔진 — 2026-12-24 기준.
   근거 (원문 대조, 2026-12-24):
     · 「근로기준법」 제2조①(평균임금: 산정사유 발생일 이전 3개월 임금 총액 ÷ 그 기간 총일수),
       제2조②(평균임금이 통상임금보다 적으면 그 통상임금을 평균임금으로 한다), 제34조(퇴직급여제도),
       제55조(주휴일: 1주 소정근로일 개근 시 유급휴일), 시행령 제6조(통상임금·월 통상임금 산정 기준시간),
       시행령 제2조①(육아휴직·출산전후휴가 등 평균임금 산정 제외 기간)
     · 「근로자퇴직급여 보장법」(시행 2026.7.1., 법률 제21475호) 제4조①(계속근로 1년 미만·4주 평균 주 15시간 미만 제외),
       제8조①(계속근로기간 1년에 대하여 30일분 이상의 평균임금), 제9조①(퇴직일부터 14일 이내 지급),
       제9조②·③(IRP 계정으로 이전 — 2022.4.14. 시행), 시행령 제3조의2(예외: 55세 이후 퇴직, 300만원 이하 등),
       제10조(퇴직금 청구권 3년 시효)
     · 「2026 공립 유·초·중등·특수학교 계약제 교원 운영 지침」(경기도교육청, 2026. 1. 개정판)
       - 면직일: 계약만료 퇴직 = 마지막 근무일 / 중도 퇴직 = 마지막 근무일 다음 날
       - 계속근로: 동일교 전(全)기간 합산(단절 기간 제외, 임금 청구 시효 최근 3년 이내만 산정.
         단, 단절 없이 3년 이상 계속 임용한 경우 3년 초과 기간 포함)
       - 1년 계약 시 3월 1일(9월 1일) 제외로 미지급 사례 방지
       - 퇴직금 = 평균임금 30일분 × 계속근로년수, 평균임금 < 통상임금이면 통상임금 적용(근로기준법 제2조②)
       - 퇴직금 산정 시 전년도 동일교 성과상여금을 지급받은 경우 평균임금에 산입
       - 시간강사: 시간당 강사수당 지급기준(가호 26,000 / 나호 24,000 / 다호 22,000원, 2018.2.1. 이후)
         주휴수당 = (1주 총 소정근로시간 ÷ 40) × 8 × 약정시급 (주 15시간 이상·소정근로일 개근)
         서식 27 시간강사 임금명세서 예시: 22,000원 × 20시간 = 440,000 + 주휴 88,000 = 528,000원
     · 「근로기준법 시행령」 제30조(주휴일)·고용노동부 행정해석: 단시간 근로자 주휴는 주 40시간에 비례
     · 대법원 2024.12.19. 선고 2020다247190·2023다302838 전원합의체 판결: 통상임금에서 '고정성' 폐기
       (재직조건부·근무일수 조건부 정기상여금도 통상임금) → 평균임금·통상임금 중 큰 값 비교가 중요해짐
     · 2027년 봉급표·시간강사 단가는 2026-12-24 기준 확정 전 — 인상 숫자를 넣지 않는다.
   ※ 금액은 세전, 최종 퇴직금은 원 미만 절사. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcContractTeacherSeverance = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    minServiceDays: 365,
    minWeeklyHours: 15,
    avgWindowMonths: 3,
    daysPerYear: 365,
    payDays: 30,
    nonMonthlyFactor: 0.25,       // 퇴직 전 1년 비월정임금 × 3/12
    irpThreshold: 3000000,        // 퇴직급여 300만원 이하 → IRP 이전 예외
    irpAge: 55,                   // 만 55세 이후 퇴직 → IRP 이전 예외
    deadlineDays: 14,             // 퇴직일부터 14일 이내 지급
    prescriptionYears: 3,         // 임금채권 시효 3년
    prescriptionDays: 1095,       // 365 × 3
    monthlyHoursFull: 209,        // 주 40시간 + 주휴 8시간 → 월 통상임금 산정 기준시간
    dailyHoursFull: 8,
    maxWeeklyHours: 40,
    maxDays3m: 366,
    sourceLaw: '근로기준법 제2조·제34조·제55조, 근로자퇴직급여 보장법 제4조·제8조·제9조·제10조',
    sourceGuide: '2026 공립 유·초·중등·특수학교 계약제 교원 운영 지침(경기도교육청, 2026. 1.)',
    nextYearStatus: '2027년 교원 봉급표와 시간강사 수당 단가는 2026-12-24 기준 확정 전(2027년 지침·봉급표 미공표)'
  };

  // 경기도교육청 계약제교원 운영 지침 — 시간당 강사수당 지급 기준(2018.2.1. 이후, 2026년 지침)
  var RATE_TABLE = {
    ga: { key: 'ga', label: '가호', rate: 26000, criteria: '도서벽지·면단위 소재지 학교, 관련 박사학위, 기술사, 기사1급+6년 경력 등' },
    na: { key: 'na', label: '나호', rate: 24000, criteria: '읍단위 소재지 학교, 관련 석사학위, 학사+3년 경력, 기사1급+3년 경력 등' },
    da: { key: 'da', label: '다호', rate: 22000, criteria: '시지역 이상 소재지 학교, 관련 학사학위, 기사1급, 기사2급+3년 경력 등' }
  };

  // ---------------------------------------------------------------- 도우미
  function toNum(v, dflt) {
    if (v === null || v === undefined || v === '') return dflt;
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return n;
  }
  function floorInt(x) { return Math.floor(x + 1e-9); }
  function comma(n) {
    var r = Math.round(Number(n) || 0);
    return String(r).replace(/\B(?=(?:\d{3})+(?!\d))/g, ',');
  }
  function isLeapYear(y) { return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0); }
  function lastDayOfMonth(y, m) {
    if (m === 2) return isLeapYear(y) ? 29 : 28;
    if (m === 4 || m === 6 || m === 9 || m === 11) return 30;
    return 31;
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function iso(y, m, d) { return y + '-' + pad2(m) + '-' + pad2(d); }
  function parseDate(s) {
    if (typeof s !== 'string') return null;
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s.trim());
    if (!m) return null;
    var y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    if (mo < 1 || mo > 12) return null;
    if (d < 1 || d > lastDayOfMonth(y, mo)) return null;
    return { year: y, month: mo, day: d, iso: iso(y, mo, d), label: y + '년 ' + mo + '월 ' + d + '일' };
  }
  function epochDay(d) {
    return Math.floor(Date.UTC(d.year, d.month - 1, d.day) / 86400000);
  }
  function fromEpoch(n) {
    var dt = new Date(n * 86400000);
    return { year: dt.getUTCFullYear(), month: dt.getUTCMonth() + 1, day: dt.getUTCDate() };
  }
  function addDays(d, n) {
    var e = fromEpoch(epochDay(d) + n);
    return { year: e.year, month: e.month, day: e.day, iso: iso(e.year, e.month, e.day), label: e.year + '년 ' + e.month + '월 ' + e.day + '일' };
  }
  function daysBetween(a, b) { return epochDay(b) - epochDay(a); }
  function inclusiveDays(a, b) { return daysBetween(a, b) + 1; }

  // ---------------------------------------------------------------- 통상임금 (월 통상임금 → 1일)
  // 주의 통상임금 산정 기준시간 수 = 주 소정근로시간 + 주휴 유급시간(주 40시간 미만은 비례)
  // 월 기준시간 = 주 기준시간 × 365 ÷ 7 ÷ 12 (반올림 — 주 40시간이면 209시간)
  function weeklyPaidHours(weeklyHours) {
    var w = Math.min(Math.max(toNum(weeklyHours, 40), 0), RULES.maxWeeklyHours);
    return w + (w / 40) * 8;
  }
  function monthlyOrdinaryHours(weeklyHours) {
    var w = toNum(weeklyHours, 40);
    if (w >= 40) return RULES.monthlyHoursFull;
    return Math.round(weeklyPaidHours(w) * 365 / 7 / 12);
  }
  function hourlyOrdinary(monthlyOrdinary, weeklyHours) {
    var mh = monthlyOrdinaryHours(weeklyHours);
    if (!(mh > 0)) return 0;
    return monthlyOrdinary / mh;
  }
  function dailyOrdinaryFromMonthly(monthlyOrdinary, weeklyHours, dailyHours) {
    return hourlyOrdinary(monthlyOrdinary, weeklyHours) * toNum(dailyHours, 8);
  }
  function round2(x) { return Math.round(x * 100) / 100; }
  function floorWon(x) { return Math.floor(x + 1e-9); }

  // 퇴직금 = 1일 임금 × 30일 × (계속근로일수 ÷ 365)
  function severanceFor(daily, days) {
    if (!(days >= RULES.minServiceDays)) return 0;
    return floorWon(daily * RULES.payDays * days / RULES.daysPerYear);
  }

  // ---------------------------------------------------------------- ① 기간제교사 퇴직금
  function computeSeverance(input) {
    var o = input || {};
    var errors = [];
    var warnings = [];

    var start = parseDate(o.startDate == null ? '2026-03-01' : String(o.startDate));
    var lastWork = parseDate(o.lastWorkDate == null ? '2027-02-28' : String(o.lastWorkDate));
    var retireType = (o.retireType === 'resign') ? 'resign' : 'expiry';

    var weeklyHoursIn = toNum(o.weeklyHours, 40);
    var dailyHoursRaw = o.dailyHours;
    var dailyHoursAuto = (dailyHoursRaw === undefined || dailyHoursRaw === null || dailyHoursRaw === '');
    var dailyHoursIn = dailyHoursAuto ? Math.min(8, weeklyHoursIn / 5) : toNum(dailyHoursRaw, NaN);
    var priorDaysIn = toNum(o.priorDays, 0);
    var priorRelation = o.priorRelation === 'continuous' ? 'continuous' : (o.priorRelation === 'gap' ? 'gap' : 'none');
    var wages3m = toNum(o.wages3m, 8400000);
    var days3mIn = toNum(o.days3m, 90);
    var perfBonus = toNum(o.perfBonus, 1000000);
    var holidayBonus = toNum(o.holidayBonus, 1500000);
    var jeonggeun = toNum(o.jeonggeun, 1000000);
    var otherNonMonthly = toNum(o.otherNonMonthly, 0);
    var ordinaryMode = (o.ordinaryMode === 'daily') ? 'daily' : 'monthly';
    var monthlyOrdinaryIn = toNum(o.monthlyOrdinary, 2800000);
    var dailyOrdinaryInput = toNum(o.dailyOrdinaryInput, 107177);
    var ageIn = toNum(o.age, 40);

    if (!start) errors.push('임용일을 YYYY-MM-DD 형식의 올바른 날짜로 입력하세요.');
    if (!lastWork) errors.push('마지막 근무일을 YYYY-MM-DD 형식의 올바른 날짜로 입력하세요.');
    if (start && lastWork && epochDay(lastWork) < epochDay(start)) {
      errors.push('마지막 근무일이 임용일보다 앞설 수 없습니다.');
    }
    if (!(weeklyHoursIn > 0) || weeklyHoursIn > RULES.maxWeeklyHours) {
      errors.push('주 소정근로시간은 0시간 초과 40시간 이하로 입력하세요.');
    }
    if (!(dailyHoursIn > 0) || dailyHoursIn > 8) {
      errors.push('1일 소정근로시간은 0시간 초과 8시간 이하로 입력하세요(비워 두면 주 근무시간 ÷ 5로 계산).');
    }
    if (!(priorDaysIn >= 0) || floorInt(priorDaysIn) > 3650) {
      errors.push('이전 동일교 합산일수는 0~3650일 사이로 입력하세요.');
    }
    if (!(wages3m >= 0)) errors.push('퇴직 전 3개월 월정임금 합계를 0원 이상으로 입력하세요.');
    if (!(days3mIn > 0) || days3mIn > RULES.maxDays3m) {
      errors.push('퇴직 전 3개월 총일수는 1~366일 사이로 입력하세요.');
    }
    if (perfBonus < 0 || holidayBonus < 0 || jeonggeun < 0 || otherNonMonthly < 0) {
      errors.push('비월정임금은 0원 이상으로 입력하세요.');
    }
    if (ordinaryMode === 'monthly' && !(monthlyOrdinaryIn > 0)) {
      errors.push('월 통상임금을 1원 이상 입력하세요.');
    }
    if (ordinaryMode === 'daily' && !(dailyOrdinaryInput > 0)) {
      errors.push('1일 통상임금을 1원 이상 입력하세요.');
    }
    if (!(ageIn >= 0) || ageIn > 100) errors.push('만 나이는 0~100세 사이로 입력하세요.');

    var base = {
      ok: false, mode: 'severance', errors: errors, warnings: warnings, year: RULES.year,
      start: start, lastWork: lastWork, retireDay: null, retireType: retireType,
      serviceDays: 0, serviceYears: 0, currentDays: 0, priorDays: 0,
      totalDays: 0, eligibleDays: false, eligibleWeekly: false, eligible: false,
      avgDaily: 0, ordinaryDaily: 0, ordinaryDailyAuto: 0, appliedDaily: 0, appliedSource: '',
      severance: 0, severanceRaw: 0, deadline: null, irpRequired: false, irpException: false,
      irpReason: '', checks: [], compareTerms: [], wageCompare: []
    };
    if (errors.length) return base;

    var curDays = inclusiveDays(start, lastWork);
    var priorValid = priorRelation !== 'none' && floorInt(priorDaysIn) > 0;
    var priorDays = priorValid ? floorInt(priorDaysIn) : 0;
    var rawTotal = curDays + priorDays;
    var totalDays = rawTotal;
    var cappedByPrescription = false;
    if (priorValid && priorRelation === 'gap' && rawTotal > RULES.prescriptionDays) {
      totalDays = RULES.prescriptionDays;
      cappedByPrescription = true;
    }
    var retireDay = retireType === 'resign' ? addDays(lastWork, 1) : lastWork;

    var eligibleDays = totalDays >= RULES.minServiceDays;
    var eligibleWeekly = weeklyHoursIn >= RULES.minWeeklyHours;
    var eligible = eligibleDays && eligibleWeekly;

    // 평균임금
    var nonMonthlyAnnual = perfBonus + holidayBonus + jeonggeun + otherNonMonthly;
    var nonMonthly3m = nonMonthlyAnnual * RULES.nonMonthlyFactor;
    var totalWages3m = wages3m + nonMonthly3m;
    var avgDaily = totalWages3m / days3mIn;

    // 통상임금
    var mh = monthlyOrdinaryHours(weeklyHoursIn);
    var hourlyOrd = ordinaryMode === 'monthly' ? monthlyOrdinaryIn / mh : dailyOrdinaryInput / dailyHoursIn;
    var ordinaryDailyAuto = ordinaryMode === 'monthly'
      ? hourlyOrd * dailyHoursIn
      : dailyOrdinaryFromMonthly(monthlyOrdinaryIn, weeklyHoursIn, dailyHoursIn);
    var ordinaryDaily = ordinaryMode === 'daily' ? dailyOrdinaryInput : ordinaryDailyAuto;

    var appliedDaily = avgDaily;
    var appliedSource = 'average';
    if (ordinaryDaily > avgDaily + 1e-9) { appliedDaily = ordinaryDaily; appliedSource = 'ordinary'; }

    var raw = eligible ? appliedDaily * RULES.payDays * totalDays / RULES.daysPerYear : 0;
    var severance = eligible ? floorWon(raw) : 0;

    var deadline = addDays(retireDay, RULES.deadlineDays);
    var irpException = (severance <= RULES.irpThreshold && eligible) || ageIn >= RULES.irpAge;
    var irpRequired = eligible && !irpException;
    var irpReason = !eligible ? '퇴직금 미지급 대상'
      : (ageIn >= RULES.irpAge ? '만 55세 이후 퇴직 — IRP 이전 예외(일반 예금통장 수령 가능)'
        : (severance <= RULES.irpThreshold ? '퇴직급여 300만원 이하 — IRP 이전 예외(일반 예금통장 수령 가능)'
          : 'IRP 계좌(개인형퇴직연금) 이전 원칙'));

    // ------------------------------------------------------------ 요건·지급 체크
    var checks = [
      {
        key: 'days', label: '계속근로기간 1년(365일) 이상', ok: eligibleDays,
        detail: '계속근로 ' + comma(totalDays) + '일' +
          (priorDays > 0 ? ('(이번 계약 ' + comma(curDays) + '일 + 이전 동일교 ' + comma(priorDays) + '일)') : '') +
          ' — ' + (eligibleDays ? '1년 이상 충족' : ('1년에 ' + comma(RULES.minServiceDays - totalDays) + '일 부족'))
      },
      {
        key: 'weekly', label: '4주 평균 주 소정근로시간 15시간 이상', ok: eligibleWeekly,
        detail: '주 ' + weeklyHoursIn + '시간 — ' + (eligibleWeekly ? '15시간 이상 충족' : '15시간 미만(근로자퇴직급여 보장법 제4조① 단서로 퇴직금 미적용)')
      },
      {
        key: 'wage', label: '1일 평균임금 · 1일 통상임금 중 큰 값 적용', ok: true,
        detail: '평균임금 ' + comma(round2(avgDaily)) + '원 vs 통상임금 ' + comma(round2(ordinaryDaily)) + '원 → ' +
          (appliedSource === 'ordinary' ? '통상임금 적용' : '평균임금 적용')
      },
      {
        key: 'deadline', label: '지급기한 — 퇴직일부터 14일 이내', ok: true,
        detail: '면직일 ' + retireDay.label + ' → 지급기한 ' + deadline.label + ' (근로자퇴직급여 보장법 제9조①, 당사자 합의로 연장 가능)'
      }
    ];

    // ------------------------------------------------------------ 확인할 점
    if (!eligibleDays) {
      var nearYear = totalDays >= 360 && totalDays < 365;
      var startGap = (start.month === 3 && start.day >= 2 && start.day <= 7) || (start.month === 9 && start.day >= 2 && start.day <= 7);
      if (nearYear && startGap) {
        warnings.push({
          label: '3월 1일(9월 1일) 누락 의심 — 1년 계약인데 ' + comma(totalDays) + '일 → 퇴직금 미지급',
          detail: '「2026 공립 유·초·중등·특수학교 계약제 교원 운영 지침」은 "기간제교원의 1년 계약 시 3월 1일(또는 9월 1일)을 제외하여 퇴직금을 미지급하는 사례가 발생하지 않도록 유의"라고 안내합니다. ' +
            '임용일 ' + start.label + ' ~ 마지막 근무일 ' + lastWork.label + '은 ' + comma(totalDays) + '일로 1년(365일)에 ' + comma(365 - totalDays) + '일 부족해 퇴직금 지급 대상이 아닙니다. 3월 1일(9월 1일)을 포함해 계약하면 365일이 됩니다.'
        });
      } else {
        warnings.push({
          label: '계속근로 1년 미만 — 퇴직금 미지급',
          detail: '계속근로일수가 ' + comma(totalDays) + '일로 1년(365일)에 ' + comma(RULES.minServiceDays - totalDays) + '일 부족해 퇴직금 지급 대상이 아닙니다(근로자퇴직급여 보장법 제4조①·제8조①).' +
            (priorDays === 0 ? ' 같은 학교의 이전 계약 기간이 있다면 "이전 동일교 합산일수"에 더해 확인하세요(단절 기간 제외).' : '')
        });
      }
    }
    if (!eligibleWeekly) {
      warnings.push({
        label: '주 15시간 미만 — 퇴직금 대상 아님',
        detail: '4주간을 평균하여 1주간의 소정근로시간이 15시간 미만인 근로자는 퇴직급여제도 적용에서 제외됩니다(근로자퇴직급여 보장법 제4조① 단서). 주 ' + weeklyHoursIn + '시간으로는 15시간 미만입니다.'
      });
    }
    if (eligible && appliedSource === 'ordinary') {
      warnings.push({
        label: '통상임금이 평균임금보다 커서 통상임금 적용',
        detail: '1일 평균임금 ' + comma(round2(avgDaily)) + '원보다 1일 통상임금 ' + comma(round2(ordinaryDaily)) + '원이 ' + comma(round2(ordinaryDaily - avgDaily)) +
          '원 높아 「근로기준법」 제2조②에 따라 통상임금을 평균임금으로 봅니다. 2024. 12. 19. 대법원 전원합의체 판결(2020다247190·2023다302838)로 통상임금에서 고정성 요건이 폐지되고 2026년 경기도교육청 지침에도 이 비교 문구가 신설돼, 재직조건부·근무일수조건부 정기상여금 등이 통상임금에 들어갈 수 있습니다.'
      });
    }
    if (priorDays > 0 && priorRelation === 'gap') {
      warnings.push({
        label: cappedByPrescription ? '임금채권 시효 3년 — 최근 3년(1,095일)만 반영' : '단절 기간 제외 후 합산 — 이전 동일교 기간 반영',
        detail: '근무기간이 단절된 경우 그 단절된 기간을 제외하고 임용계약된 전체 기간을 합산하되, 임금 청구 시효인 최근 3년(1,095일) 이내 기간만 산정합니다(지침). ' +
          (cappedByPrescription ? '입력한 합산일수 ' + comma(rawTotal) + '일 중 초과분은 잘라내고 1,095일로 계산했습니다. 퇴직금 청구권 자체도 3년이 지나면 소멸합니다(근로자퇴직급여 보장법 제10조).'
            : '현재 합산일수 ' + comma(totalDays) + '일은 3년 이내입니다. 퇴직금 청구권은 3년이 지나면 시효로 소멸합니다(근로자퇴직급여 보장법 제10조).')
      });
    }
    if (priorDays > 0 && priorRelation === 'continuous' && totalDays > RULES.prescriptionDays) {
      warnings.push({
        label: '단절 없이 3년 이상 계속 임용 — 3년 초과 기간도 포함',
        detail: '동일학교에서 근무기간의 단절 없이 3년 이상 계속하여 임용 계약한 경우에는 그 3년을 초과하는 기간을 포함해 계산합니다(지침). 다만 기간제교원은 원칙적으로 최장 4년 임용입니다.'
      });
    }
    warnings.push({
      label: '평균임금 산정에서 빼는 기간',
      detail: '퇴직 전 3개월 중 육아휴직·출산전후휴가·유산사산휴가·업무상 재해 요양·사용자 귀책 휴업 기간은 그 기간과 그 기간에 지급된 임금을 평균임금 산정기간·임금 총액에서 뺍니다(근로기준법 시행령 제2조①). 육아휴직 기간은 계속근로기간에는 포함됩니다. 해당 기간이 있으면 3개월 임금·일수를 그 기간을 뺀 값으로 직접 넣으세요.'
    });
    warnings.push({
      label: '성과상여금 — 전년도 동일교 지급분만',
      detail: '경기도교육청 지침은 "전년도 동일교의 성과상여금을 지급받은 경우 전년도 동일교 성과상여금을 평균임금에 산입"하도록 합니다. 2026. 11. 12. 서울중앙지법은 계약 종료 뒤 지급되는 성과상여금도 퇴직금 평균임금에 포함해야 한다고 판단했습니다. 다른 학교 성과상여금은 동일교 기준이 아니므로 제외됩니다.'
    });
    warnings.push({
      label: '세전 기준 — 퇴직소득세 공제 전',
      detail: '표시 금액은 세전이며 퇴직소득세·지방소득세는 공제하지 않았습니다. 실제 입금액은 세후 금액이고, 세액은 근속연수 공제·환산급여로 달라집니다. 퇴직금 세후 금액은 일반 「퇴직금」 계산기에서 확인할 수 있습니다.'
    });
    warnings.push({
      label: '2027년 봉급표·단가 미확정 — 2026년 지침 기준',
      detail: RULES.nextYearStatus + '입니다. 이 계산기는 2026년 12월 24일 기준 「2026 공립 유·초·중등·특수학교 계약제 교원 운영 지침」(경기도교육청, 2026. 1. 개정판)과 현행 법령으로만 계산합니다. 다른 시도교육청은 성과상여금 산입·통상임금 적용 기준이 다를 수 있습니다.'
    });

    // ------------------------------------------------------------ 재직기간별 비교표
    var stdDays = [
      { key: 'd364', days: 364, label: '364일 (1년 미만)' },
      { key: 'y1', days: 365, label: '1년 (365일)' },
      { key: 'y2', days: 730, label: '2년 (730일)' },
      { key: 'y3', days: 1095, label: '3년 (1,095일)' },
      { key: 'y4', days: 1460, label: '4년 (1,460일)' }
    ];
    var compareTerms = [];
    var matchedStd = false;
    for (var i = 0; i < stdDays.length; i++) {
      var sd = stdDays[i];
      var okd = sd.days >= RULES.minServiceDays && eligibleWeekly;
      var amt = okd ? floorWon(appliedDaily * RULES.payDays * sd.days / RULES.daysPerYear) : 0;
      var sel = sd.days === totalDays;
      if (sel) matchedStd = true;
      compareTerms.push({
        key: sd.key, days: sd.days, label: sd.label,
        eligible: okd, amount: amt, selected: sel
      });
    }
    if (!matchedStd) {
      compareTerms.unshift({
        key: 'mine', days: totalDays, label: '내 계약 (' + comma(totalDays) + '일)',
        eligible: eligible, amount: severance, selected: true
      });
    }

    // ------------------------------------------------------------ 평균임금 vs 통상임금 비교표
    var wageCompare = [
      {
        key: 'average', label: '1일 평균임금', daily: round2(avgDaily), applied: appliedSource === 'average',
        note: '(3개월 월정임금 ' + comma(wages3m) + '원 + 비월정임금 1년 ' + comma(nonMonthlyAnnual) + '원 × 3/12 ' + comma(round2(nonMonthly3m)) + '원) ÷ ' + comma(days3mIn) + '일'
      },
      {
        key: 'ordinary', label: '1일 통상임금', daily: round2(ordinaryDaily), applied: appliedSource === 'ordinary',
        note: ordinaryMode === 'monthly'
          ? '월 통상임금 ' + comma(monthlyOrdinaryIn) + '원 ÷ 월 기준시간 ' + mh + '시간 × 1일 소정근로 ' + dailyHoursIn + '시간'
          : '1일 통상임금 직접 입력'
      },
      {
        key: 'applied', label: '적용 1일 임금 (큰 값)', daily: round2(appliedDaily), applied: true,
        note: appliedSource === 'ordinary' ? '통상임금 적용 (근로기준법 제2조②)' : '평균임금 적용'
      }
    ];

    return {
      ok: true, mode: 'severance', errors: errors, warnings: warnings, year: RULES.year,
      start: start, lastWork: lastWork, retireDay: retireDay, retireType: retireType,
      serviceDays: totalDays, serviceYears: Math.round(totalDays / RULES.daysPerYear * 10000) / 10000,
      currentDays: curDays, priorDays: priorDays, priorRelation: priorRelation,
      totalDays: totalDays, rawTotalDays: rawTotal, cappedByPrescription: cappedByPrescription,
      eligibleDays: eligibleDays, eligibleWeekly: eligibleWeekly, eligible: eligible,
      weeklyHours: weeklyHoursIn, dailyHours: dailyHoursIn, dailyHoursAuto: dailyHoursAuto,
      wages3m: wages3m, days3m: days3mIn,
      nonMonthlyAnnual: nonMonthlyAnnual, nonMonthly3m: nonMonthly3m, totalWages3m: totalWages3m,
      perfBonus: perfBonus, holidayBonus: holidayBonus, jeonggeun: jeonggeun, otherNonMonthly: otherNonMonthly,
      avgDaily: round2(avgDaily),
      monthlyOrdinary: monthlyOrdinaryIn, ordinaryMode: ordinaryMode, monthlyHours: mh,
      hourlyOrdinary: round2(hourlyOrd), ordinaryDaily: round2(ordinaryDaily), ordinaryDailyAuto: round2(ordinaryDailyAuto),
      appliedDaily: round2(appliedDaily), appliedSource: appliedSource,
      severanceRaw: round2(raw), severance: severance,
      deadline: deadline, age: ageIn,
      irpRequired: irpRequired, irpException: irpException, irpReason: irpReason,
      checks: checks, compareTerms: compareTerms, wageCompare: wageCompare
    };
  }

  // ---------------------------------------------------------------- ② 시간강사 강사료·주휴수당
  function computeInstructor(input) {
    var o = input || {};
    var errors = [];
    var warnings = [];

    var gradeKey = (o.hourlyGrade == null || o.hourlyGrade === '') ? 'da' : String(o.hourlyGrade);
    var customRateIn = toNum(o.hourlyRate, 22000);
    var weeklyHoursIn = toNum(o.weeklyHours, 20);
    var totalHoursIn = toNum(o.totalHours, 20);

    if (gradeKey !== 'custom' && !RATE_TABLE[gradeKey]) {
      errors.push('강사수당 호(가호·나호·다호) 또는 직접 입력을 고르세요.');
    }
    var rate, rateSource, gradeLabel;
    if (gradeKey === 'custom') {
      rateSource = 'custom';
      gradeLabel = '직접 입력';
      if (!(customRateIn > 0) || customRateIn > 1000000) {
        errors.push('시간당 단가는 1원 이상 1,000,000원 이하로 입력하세요.');
      }
      rate = customRateIn;
    } else {
      rateSource = 'grade';
      rate = RATE_TABLE[gradeKey] ? RATE_TABLE[gradeKey].rate : 0;
      gradeLabel = RATE_TABLE[gradeKey] ? RATE_TABLE[gradeKey].label : '';
    }
    if (!(weeklyHoursIn > 0) || weeklyHoursIn > RULES.maxWeeklyHours) {
      errors.push('주 근무시간은 0시간 초과 40시간 이하로 입력하세요.');
    }
    if (!(totalHoursIn >= 0) || totalHoursIn > 2000) {
      errors.push('총 근무시간은 0~2000시간 사이로 입력하세요.');
    }

    var base = {
      ok: false, mode: 'instructor', errors: errors, warnings: warnings, year: RULES.year,
      gradeKey: gradeKey, gradeLabel: gradeLabel, rateSource: rateSource, rate: rate || 0,
      weeklyHours: weeklyHoursIn, totalHours: totalHoursIn, fullWeeks: 0, remHours: 0,
      eligibleWeekly: false, weeklyHolidayHours: 0, weeklyHolidayPay: 0, holidayPayTotal: 0,
      basePay: 0, total: 0, effectiveHourly: 0, perWeekTotal: 0,
      checks: [], compareTerms: [], rateCompare: []
    };
    if (errors.length) return base;

    var eligibleWeekly = weeklyHoursIn >= RULES.minWeeklyHours;
    var weeklyHolidayHours = eligibleWeekly ? (weeklyHoursIn / 40) * 8 : 0;
    var weeklyHolidayPay = weeklyHolidayHours * rate;
    var fullWeeks = weeklyHoursIn > 0 ? floorInt(totalHoursIn / weeklyHoursIn) : 0;
    var remHours = weeklyHoursIn > 0 ? Math.round((totalHoursIn - fullWeeks * weeklyHoursIn) * 100) / 100 : 0;
    var basePay = totalHoursIn * rate;
    var holidayPayTotal = eligibleWeekly ? fullWeeks * weeklyHolidayPay : 0;
    var total = floorWon(basePay + holidayPayTotal);
    var effectiveHourly = totalHoursIn > 0 ? total / totalHoursIn : 0;
    var perWeekTotal = Math.floor((weeklyHoursIn * rate + weeklyHolidayPay) + 1e-9);

    var checks = [
      {
        key: 'weekly', label: '계약기간 평균 주 15시간 이상', ok: eligibleWeekly,
        detail: '주 ' + weeklyHoursIn + '시간 — ' + (eligibleWeekly ? '15시간 이상 충족 → 주휴수당 발생' : '15시간 미만 → 주휴수당 미발생(근로기준법 제55조, 퇴직급여법 제4조① 단서)')
      },
      {
        key: 'attend', label: '그 주의 소정근로일 개근', ok: true,
        detail: '주휴수당은 1주간 근로관계가 존속되고 그 주의 소정근로일을 개근한 주에 발생합니다. 결근이 있는 주는 주휴수당이 없고, 지각·조퇴는 있어도 지급합니다(지침).'
      },
      {
        key: 'weeks', label: '주휴 인정 주수', ok: eligibleWeekly && fullWeeks > 0,
        detail: (!eligibleWeekly ? '주 15시간 미만이라 주휴수당 없음'
          : ('총 근무시간 ' + comma(totalHoursIn) + '시간 ÷ 주 ' + weeklyHoursIn + '시간 = ' + fullWeeks + '주 만근' +
            (remHours > 0 ? (' (나머지 ' + remHours + '시간은 만근 주가 아니어서 주휴 제외)') : '')))
      },
      {
        key: 'formula', label: '주휴수당 산식', ok: true,
        detail: !eligibleWeekly
          ? ('(1주 총 소정근로시간 ' + weeklyHoursIn + ' ÷ 40) × 8 × 약정시급 ' + comma(rate) + '원은 주 15시간 미만이라 적용되지 않아 주휴수당 0원')
          : ('(1주 총 소정근로시간 ' + weeklyHoursIn + ' ÷ 40) × 8 × 약정시급 ' + comma(rate) + '원 = 주당 ' + comma(round2(weeklyHolidayPay)) + '원')
      }
    ];

    // 주 근무시간별 주휴수당 표 (현재 단가 기준)
    var weeklyHoursList = [15, 20, 25, 30, 35, 40];
    var compareTerms = [];
    for (var i = 0; i < weeklyHoursList.length; i++) {
      var h = weeklyHoursList[i];
      var hh = (h / 40) * 8;
      var hp = hh * rate;
      compareTerms.push({
        key: 'w' + h, hours: h, label: '주 ' + h + '시간' + (h === weeklyHoursIn ? ' (내 조건)' : ''),
        holidayHours: round2(hh), weeklyHolidayPay: floorWon(hp),
        weeklyBase: floorWon(h * rate), weeklyTotal: floorWon(h * rate + hp),
        selected: h === weeklyHoursIn
      });
    }

    // 호별(가·나·다호) 비교표 — 같은 근무시간·총 시간
    var rateCompare = [];
    var keys = ['ga', 'na', 'da'];
    for (var k = 0; k < keys.length; k++) {
      var rk = keys[k];
      var rr = RATE_TABLE[rk].rate;
      var whp = eligibleWeekly ? weeklyHolidayHours * rr : 0;
      rateCompare.push({
        key: rk, label: RATE_TABLE[rk].label, rate: rr,
        basePay: floorWon(totalHoursIn * rr),
        holidayPay: eligibleWeekly ? floorWon(fullWeeks * whp) : 0,
        total: floorWon(totalHoursIn * rr + (eligibleWeekly ? fullWeeks * whp : 0)),
        selected: rateSource === 'grade' && gradeKey === rk
      });
    }

    if (!eligibleWeekly) {
      warnings.push({
        label: '주 15시간 미만 — 주휴수당 미발생',
        detail: '계약기간을 평균하여 주 15시간 이상 근무하는 강사라면 1주간 근로관계가 존속되고 소정근로일을 개근한 주에 주휴수당을 지급합니다(경기도교육청 지침, 근로기준법 제55조). 주 ' + weeklyHoursIn + '시간은 15시간 미만이어서 주휴수당이 없습니다.'
      });
    }
    if (eligibleWeekly && fullWeeks === 0) {
      warnings.push({
        label: '만근한 주가 없어 주휴수당 0원',
        detail: '총 근무시간(' + comma(totalHoursIn) + '시간)이 주 근무시간(' + weeklyHoursIn + '시간)에 못 미쳐 만근한 주가 없습니다. 1주간 근로관계가 존속되고 소정근로일을 개근한 주에 주휴수당이 발생하므로 총 근무시간을 확인하세요.'
      });
    }
    if (remHours > 0 && fullWeeks > 0) {
      warnings.push({
        label: '나머지 ' + remHours + '시간은 주휴 계산에서 제외',
        detail: '총 근무시간을 주 근무시간으로 나눈 만근 주 ' + fullWeeks + '주만 주휴수당에 반영했습니다. 마지막 주의 나머지 ' + remHours + '시간은 만근 주가 아니어서 주휴수당을 계산하지 않았습니다(그 주에 근로관계가 계속되고 소정근로일을 채웠다면 학교에 확인하세요).'
      });
    }
    warnings.push({
      label: '1주의 기산점 — 근로시작 요일부터 7일',
      detail: '1주는 근로시작 요일을 1주의 시작일로 하여 7일입니다. 예) 소정근로일이 월~금이고 주휴일이 일요일이면, 금요일까지 근무하고 토요일에 퇴직하면 주휴수당이 발생하지 않고, 일요일까지 근로관계가 유지되고 월요일에 퇴직하면 발생합니다. 월~금 근무 후 다음 주 월~금까지 재계약하면 계속근로로 인정되어 발생합니다.'
    });
    warnings.push({
      label: '세전 합계 — 소득세·지방소득세 공제 전',
      detail: '표시 금액은 세전입니다. 경기도교육청 서식 27 예시(22,000원 × 20시간 = 강사수당 440,000원 + 주휴수당 88,000원 = 528,000원)에서는 근로소득세 31,680원·지방소득세 3,160원을 공제한 실지급액이 493,160원이었습니다. 실제 공제액은 사업장·부양가족 등에 따라 달라집니다.'
    });
    warnings.push({
      label: '시간강사 퇴직금 — 계약서 예시 문구 확인',
      detail: '경기도교육청 지침의 계약제교원(강사) 채용계약서 예시 제5조는 "근로자의 퇴직금은 시간당 강사료에 포함된 것으로 하며 별도 지급하지 않는다"라고 적고 있습니다. 다만 근로자퇴직급여 보장법상 퇴직금 요건(계속근로 1년 이상·주 15시간 이상)을 갖춘 경우 별도 지급 문제가 다툼이 될 수 있으므로 계약 전에 학교 행정실이나 고용노동부 상담(1350)으로 확인하세요.'
    });
    warnings.push({
      label: '2027년 시간강사 단가 미확정 — 2026년 지침 기준',
      detail: RULES.nextYearStatus + '입니다. 이 계산기는 2026년 12월 24일 기준 경기도교육청 지침의 시간당 강사수당 지급 기준(가호 26,000원·나호 24,000원·다호 22,000원, 2018. 2. 1. 이후)으로 계산합니다. 시도교육청·학교운영위원회 심의에 따라 자체 단가가 다를 수 있습니다.'
    });

    return {
      ok: true, mode: 'instructor', errors: errors, warnings: warnings, year: RULES.year,
      gradeKey: gradeKey, gradeLabel: gradeLabel, rateSource: rateSource, rate: rate,
      weeklyHours: weeklyHoursIn, totalHours: totalHoursIn, fullWeeks: fullWeeks, remHours: remHours,
      eligibleWeekly: eligibleWeekly, weeklyHolidayHours: round2(weeklyHolidayHours),
      weeklyHolidayPay: round2(weeklyHolidayPay), holidayPayTotal: floorWon(holidayPayTotal),
      basePay: floorWon(basePay), total: total, effectiveHourly: round2(effectiveHourly),
      perWeekTotal: perWeekTotal,
      checks: checks, compareTerms: compareTerms, rateCompare: rateCompare
    };
  }

  function compute(input) {
    var o = input || {};
    if (o.mode === 'instructor') return computeInstructor(o);
    return computeSeverance(o);
  }

  return {
    compute: compute,
    computeSeverance: computeSeverance,
    computeInstructor: computeInstructor,
    parseDate: parseDate,
    addDays: addDays,
    daysBetween: daysBetween,
    inclusiveDays: inclusiveDays,
    weeklyPaidHours: weeklyPaidHours,
    monthlyOrdinaryHours: monthlyOrdinaryHours,
    hourlyOrdinary: hourlyOrdinary,
    dailyOrdinaryFromMonthly: dailyOrdinaryFromMonthly,
    severanceFor: severanceFor,
    rateList: function () {
      return ['ga', 'na', 'da'].map(function (k) {
        return { key: k, label: RATE_TABLE[k].label, rate: RATE_TABLE[k].rate, criteria: RATE_TABLE[k].criteria };
      });
    },
    RULES: RULES,
    RATE_TABLE: RATE_TABLE
  };
});
