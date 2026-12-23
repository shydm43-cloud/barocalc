/* 가사근로자 유급휴일·연차유급휴가 계산 엔진 — 2026-12-23 기준.
   근거 (국가법령정보센터·고용노동부·인사혁신처 원문 대조, 2026-12-23):
     · 「가사근로자의 고용개선 등에 관한 법률」 [시행 2022. 6. 16.] [법률 제18285호, 2021. 6. 15., 제정]
       — 2027. 6. 10. 시행 예정 개정: [법률 제21784호, 2026. 6. 9., 타법개정] 제6조② 인용 조항 정비
       제6조①(근로기준법·최저임금법 등 적용 제외 가사사용인으로 보지 않음),
       제11조③·제14조(제공대상시간), 제15조①·②(최소근로시간 1주 15시간 이상, 15시간 미만은 제16조 적용 제외),
       제16조①~④(유급휴일 및 연차유급휴가 — 근로기준법 제55조·제60조에 준하는 수준), 제26조①(벌칙)
     · 「가사근로자의 고용개선 등에 관한 법률 시행령」 [시행 2024. 12. 31.] [대통령령 제35172호, 2024. 12. 31., 타법개정]
       제7조(유급휴일 및 연차 유급휴가), [별표 1] 유급휴일 및 연차 유급휴가의 구체적인 산정기준 등
       1. 유급휴일
          가. 1주일에 평균 1회 이상 보장
          나. 제공대상시간을 1주간 실제 근로한 가사근로자에게 부여
          다. 「관공서의 공휴일에 관한 규정」 제2조 각 호(제1호는 제외)의 공휴일 및 같은 영 제3조의
             대체공휴일을 유급휴일로 보장(근로자대표와 서면 합의 시 특정 근로일로 대체 가능)
          라. 마목 계산식으로 산정한 시간 수 × 시간급 임금 = 일급 임금. 1시간 미만은 1시간으로 올림
          마. 계산식 = 4주간(4주 미만으로 근로하는 경우에는 그 기간) 주 평균 실제 근로시간 × 8시간 ÷ 40시간
       2. 연차 유급휴가
          가. 1년간 실제 근로한 시간 ≥ 연간 제공대상시간의 80% → 15일
          나. 계속 근로 1년 미만 또는 1년간 실제 근로시간 < 80% → 1개월간 제공대상시간을 실제 근로한 경우 1일
          다. 3년 이상 계속 근로 → 가목의 15일에 최초 1년을 초과하는 계속 근로 연수 매 2년마다 1일 가산
             (총 유급휴가 일수 25일 한도)
          라. 마목 계산식에 따라 산정한 시간 단위(1시간 미만은 1시간으로 올림)
          마. 계산식 = 연차 유급휴가 일수 × 주 평균 실제 근로시간 × 8시간 ÷ 40시간
          바. 주 평균 실제 근로시간 = 가목은 연간 실제 근로시간 ÷ 해당 기간 주 수,
             나목은 1개월간 실제 근로시간 ÷ 해당 기간 주 수
          사. 라목 시간 수 × 시간급 임금
     · 「근로기준법」 제55조(유급휴일), 제60조(연차 유급휴가)
     · 「관공서의 공휴일에 관한 규정」 [시행 2026. 5. 11.] [대통령령 제36290호, 2026. 4. 30., 일부개정]
       제2조 제1호 일요일, 제2호 국경일(제헌절 포함), 제6호 노동절(5월 1일) 신설, 제3조 대체공휴일
     · 「노동절 제정에 관한 법률」 [시행 2025. 11. 11.] [법률 제21134호, 2025. 11. 11., 전부개정]
       5월 1일을 노동절로 하고, 이 날을 「근로기준법」에 따른 유급휴일로 한다.
     · 「공휴일에 관한 법률」 [시행 2026. 5. 1.] [법률 제21543호, 2026. 4. 9., 일부개정] 제2조 제5호 노동절(5월 1일)
     · 최저임금: 2026년 10,320원(고용노동부고시 제2025-47호, 2026. 1. 1.~12. 31.),
       2027년 10,700원(고용노동부고시 제2026-60호, 2026. 8. 5., 2027. 1. 1.~12. 31.)
   │ 올림: 별표 1 문구는 "산정한 시간 수가 1시간 미만인 경우에는 1시간으로 올림"이지만,
      고용노동부 「가사서비스 제공기관 노무관리 가이드북」·「가사근로자법 매뉴얼」 예시는
      19시간 ÷ 40시간 × 8시간 = 3.8시간 → 4시간, 88시간 ÷ 31일 × 7일 = 19.9시간 → 3.98시간 → 4시간처럼
      시간 단위 올림(소수점 이하 올림)으로 계산한다. 이 엔진은 예시와 같은 방식(올림, 최소 1시간)으로
      산정하고, 올림 전 시간·금액도 함께 보여 준다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcDomesticWorkerLeave = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    minWage2026: 10320,
    minWage2027: 10700,
    minWeeklyHours: 15,        // 법 제15조①: 최소근로시간은 1주 15시간 이상
    fullWeeklyHours: 40,       // 별표 1 계산식의 분모
    dailyHours: 8,             // 별표 1 계산식의 8시간
    baseDays: 15,              // 별표 1 2호가목: 1년 이상 80% 이상 → 15일
    maxDays: 25,               // 별표 1 2호다목: 총 25일 한도
    serviceYearsForExtra: 3,   // 3년 이상 계속 근로 시 가산
    extraEveryYears: 2,        // 최초 1년 초과 계속 근로 연수 매 2년마다 1일
    maxExtraDays: 10,          // 15 + 10 = 25일
    attendancePct: 80,         // 연간 제공대상시간의 80%
    maxMonths: 12,             // 1개월 만근 1일(최대 12개월)
    maxMonthsFirstYear: 11,    // 1년 미만은 최대 11개월(가이드북 근속년수별 표 기준)
    maxWeeks: 4,               // 4주간(4주 미만으로 근로하는 경우에는 그 기간)
    gosi2026: '고용노동부고시 제2025-47호',
    gosi2027: '고용노동부고시 제2026-60호'
  };
  var WEEKLY_TABLE = [15, 20, 25, 30, 40];

  // ---------------------------------------------------------------- 도우미
  function toNum(v, dflt) {
    if (v === null || v === undefined || v === '') return dflt;
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return n;
  }
  function roundTo(x, digits) {
    var p = Math.pow(10, digits == null ? 4 : digits);
    return Math.round(x * p) / p;
  }
  function ceilHours(raw) {
    if (!(raw > 0)) return 0;
    var c = Math.ceil(raw - 1e-9);           // 소수점 이하 올림(가이드북 예시: 3.8 → 4)
    return c < 1 ? 1 : c;                    // 1시간 미만은 1시간으로 올림
  }
  function comma(n) {
    var r = Math.round(Number(n) || 0);
    return String(r).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function numText(n, digits) {
    var d = digits == null ? 2 : digits;
    var r = roundTo(Number(n) || 0, d);
    if (Math.abs(r - Math.round(r)) < 1e-9) return comma(Math.round(r));
    return String(r);
  }

  // ---------------------------------------------------------------- 산식
  // 유급휴일 산정 시간 수 (올림 전) = 주 평균 실제 근로시간 × 8 ÷ 40
  function holidayRawHoursFor(weeklyAvg) {
    return roundTo(Math.max(0, Number(weeklyAvg) || 0) * RULES.dailyHours / RULES.fullWeeklyHours, 4);
  }
  function holidayHoursFor(weeklyAvg) {
    return ceilHours(holidayRawHoursFor(weeklyAvg));
  }
  // 연차유급휴가 산정 시간 수 (올림 전) = 연차 일수 × 주 평균 실제 근로시간 × 8 ÷ 40
  function leaveRawHoursFor(days, weeklyAvg) {
    return roundTo(Math.max(0, Number(days) || 0) * Math.max(0, Number(weeklyAvg) || 0)
      * RULES.dailyHours / RULES.fullWeeklyHours, 4);
  }
  function leaveHoursFor(days, weeklyAvg) {
    return ceilHours(leaveRawHoursFor(days, weeklyAvg));
  }
  // 근속 연수별 연차 유급휴가 일수 (별표 1 제2호 가~다)
  function leaveDaysFor(years, ratioOk, monthsWorked) {
    var y = Math.max(0, Number(years) || 0);
    var m = Math.max(0, Math.floor(Number(monthsWorked) || 0));
    if (y < 1) return Math.min(RULES.maxMonthsFirstYear, m);
    if (ratioOk === false) return Math.min(RULES.maxMonths, m);
    var d = RULES.baseDays;
    if (y >= RULES.serviceYearsForExtra) {
      var extra = Math.floor((y - 1) / RULES.extraEveryYears + 1e-9);
      if (extra < 0) extra = 0;
      if (extra > RULES.maxExtraDays) extra = RULES.maxExtraDays;
      d += extra;
    }
    return Math.min(RULES.maxDays, d);
  }
  // 2026년 최저임금 기준 주 평균 근로시간별 비교 (15·20·25·30·40시간)
  function compareTable(hourlyWage) {
    var w = Math.max(0, Number(hourlyWage) || 0);
    return WEEKLY_TABLE.map(function (h) {
      var hr = holidayRawHoursFor(h);
      var hh = ceilHours(hr);
      var r15 = leaveRawHoursFor(RULES.baseDays, h);
      var h15 = ceilHours(r15);
      var r16 = leaveRawHoursFor(RULES.baseDays + 1, h);
      var h16 = ceilHours(r16);
      return {
        weeklyHours: h,
        holidayRawHours: hr, holidayHours: hh,
        holidayRawAmount: Math.round(hr * w), holidayAmount: hh * w,
        leaveDays15: RULES.baseDays, leaveRawHours15: r15, leaveHours15: h15, leaveAmount15: h15 * w,
        leaveDays16: RULES.baseDays + 1, leaveRawHours16: r16, leaveHours16: h16, leaveAmount16: h16 * w
      };
    });
  }

  // ---------------------------------------------------------------- 핵심 계산
  function compute(input) {
    var o = input || {};
    var errors = [];
    var warnings = [];

    var hourlyWage = Math.max(0, toNum(o.hourlyWage, RULES.minWage2026));
    var totalHours = Math.max(0, toNum(o.totalHours, 80));
    var weeksIn = toNum(o.weeks, 4);
    var weeks = weeksIn;
    var years = Math.max(0, toNum(o.years, 3));
    var annualProvided = Math.max(0, toNum(o.annualProvided, 1040));
    var annualActual = Math.max(0, toNum(o.annualActual, 1040));
    var monthsIn = Math.max(0, toNum(o.monthsWorked, 6));
    var unusedIn = Math.max(0, toNum(o.unusedDays, 0));

    if (hourlyWage <= 0) {
      errors.push('시급을 1원 이상 입력하세요. 2026년 최저임금은 시간급 10,320원입니다.');
    }
    if (!(weeks > 0)) {
      errors.push('산정 기간(주)을 1주 이상 입력하세요.');
    }
    if (years >= 1 && annualProvided <= 0) {
      errors.push('연간 제공대상시간을 1시간 이상 입력하세요. 1년간 실제 근로시간이 제공대상시간의 80% 이상인지 판정하는 데 필요합니다.');
    }

    var emptyResult = function () {
      return {
        ok: false, errors: errors, warnings: warnings, year: RULES.year,
        hourlyWage: hourlyWage, totalHours: totalHours, weeks: weeksIn, weeklyAvg: 0, weeklyAvgText: '0',
        minWeeklyHours: RULES.minWeeklyHours, meetsMinHours: false, eligible: false, excluded: false,
        holidayRawHours: 0, holidayHours: 0, holidayRawAmount: 0, holidayAmount: 0,
        holidayCeilHours: 0, holidayCeilAmount: 0, holidayMinApplied: false,
        years: years, annualProvided: annualProvided, annualActual: annualActual,
        attendancePct: 0, ratioOk: false, monthlyRule: false,
        leaveDays: 0, leaveBaseDays: 0, leaveExtraDays: 0, leaveRule: '', leaveRuleKey: '',
        leaveRawHours: 0, leaveHours: 0, leaveAmount: 0,
        unusedDaysInput: unusedIn, unusedDays: 0, unusedExceeded: false,
        unusedRawHours: 0, unusedHours: 0, unusedAmount: 0,
        monthsWorked: 0, monthsCapped: false,
        minWage2026: RULES.minWage2026, minWage2027: RULES.minWage2027,
        belowMinWage2026: hourlyWage < RULES.minWage2026, belowMinWage2027: hourlyWage < RULES.minWage2027,
        checks: [], compareWeekly: [], todayYear: RULES.year
      };
    };
    if (errors.length) return emptyResult();

    if (weeks > RULES.maxWeeks) {
      weeks = RULES.maxWeeks;
      warnings.push({
        label: '산정 기간을 4주로 계산',
        detail: '유급휴일은 4주간(4주 미만으로 근로하는 경우에는 그 기간) 주 평균 실제 근로시간으로 계산합니다. 입력한 산정 기간이 4주를 넘어 4주로 계산했습니다(별표 1 제1호마목).'
      });
    }

    var weeklyAvg = roundTo(totalHours / weeks, 4);
    var weeklyAvgText = numText(weeklyAvg, 2);
    var meetsMinHours = weeklyAvg >= RULES.minWeeklyHours - 1e-9;

    var ratio = annualProvided > 0 ? annualActual / annualProvided : 0;
    var attendancePct = roundTo(ratio * 100, 1);
    var ratioOk = annualProvided > 0 && (annualActual * 100 >= annualProvided * RULES.attendancePct - 1e-9);

    var monthlyRule = years < 1 || !ratioOk;
    var monthsWorked = Math.floor(monthsIn);
    var monthsCapped = false;
    var monthsCap = years < 1 ? RULES.maxMonthsFirstYear : RULES.maxMonths;
    if (monthsWorked > monthsCap) {
      monthsWorked = monthsCap;
      monthsCapped = true;
    }

    // 연차 일수
    var leaveDays = 0;
    var leaveBaseDays = 0;
    var leaveExtraDays = 0;
    var leaveRule = '';
    var leaveRuleKey = '';
    if (years < 1) {
      leaveDays = leaveDaysFor(years, true, monthsWorked);
      leaveRuleKey = 'monthlyFirstYear';
      leaveRule = '1년 미만 — 1개월 만근 1일';
    } else if (!ratioOk) {
      leaveDays = leaveDaysFor(years, false, monthsWorked);
      leaveRuleKey = 'monthlyUnder80';
      leaveRule = '80% 미만 출근 — 1개월 만근 1일';
    } else {
      leaveBaseDays = RULES.baseDays;
      leaveExtraDays = leaveDaysFor(years, true, 0) - RULES.baseDays;
      leaveDays = leaveDaysFor(years, true, 0);
      leaveRuleKey = leaveExtraDays > 0 ? 'annualWithExtra' : 'annualBase';
      leaveRule = leaveExtraDays > 0
        ? '1년 이상 80% 이상 — 15일 + 가산 ' + leaveExtraDays + '일'
        : '1년 이상 80% 이상 — 15일';
    }

    // 유급휴일 (주 15시간 미만이면 법 제16조 적용 제외)
    var holidayRawHours = meetsMinHours ? holidayRawHoursFor(weeklyAvg) : 0;
    var holidayHours = meetsMinHours ? ceilHours(holidayRawHours) : 0;
    var holidayRawAmount = meetsMinHours ? Math.round(holidayRawHours * hourlyWage) : 0;
    var holidayAmount = holidayHours * hourlyWage;
    var holidayCeilHours = meetsMinHours ? roundTo(holidayHours - holidayRawHours, 4) : 0;
    var holidayCeilAmount = holidayAmount - holidayRawAmount;
    var holidayMinApplied = holidayRawHours > 0 && holidayRawHours < 1;

    // 연차유급휴가
    var leaveRawHours = meetsMinHours ? leaveRawHoursFor(leaveDays, weeklyAvg) : 0;
    var leaveHours = meetsMinHours ? ceilHours(leaveRawHours) : 0;
    var leaveAmount = leaveHours * hourlyWage;

    // 미사용 연차
    var unusedDaysInput = unusedIn;
    var unusedDays = unusedIn;
    var unusedExceeded = false;
    if (unusedDays > leaveDays) {
      unusedDays = leaveDays;
      unusedExceeded = true;
    }
    var unusedRawHours = meetsMinHours ? leaveRawHoursFor(unusedDays, weeklyAvg) : 0;
    var unusedHours = meetsMinHours ? ceilHours(unusedRawHours) : 0;
    var unusedAmount = unusedHours * hourlyWage;

    var belowMinWage2026 = hourlyWage < RULES.minWage2026;
    var belowMinWage2027 = hourlyWage < RULES.minWage2027;

    // ------------------------------------------------------------ 확인할 점
    if (!meetsMinHours) {
      warnings.push({
        label: '주 15시간 미만 — 유급휴일·연차유급휴가 적용 제외',
        detail: '주 평균 실제 근로시간 ' + weeklyAvgText + '시간은 15시간 미만입니다. 1주간 최소근로시간이 15시간 미만인 가사근로자에게는 제16조(유급휴일 및 연차유급휴가)를 적용하지 않습니다(가사근로자법 제15조②). 법령은 근로계약상 최소근로시간 기준이므로, 이 계산기는 입력한 주 평균 실제 근로시간으로 판정했습니다.'
      });
    }
    if (belowMinWage2026) {
      warnings.push({
        label: '2026년 최저임금 미만',
        detail: '입력한 시급 ' + comma(hourlyWage) + '원은 2026년 법정 최저임금(시간급) 10,320원보다 낮습니다(' + RULES.gosi2026 + ', 2026. 1. 1.~12. 31.). 가사근로자에게도 최저임금법이 적용됩니다(가사근로자법 제6조①).'
      });
    } else if (belowMinWage2027) {
      warnings.push({
        label: '2027년 최저임금 미만',
        detail: '입력한 시급 ' + comma(hourlyWage) + '원은 2027. 1. 1.부터 적용되는 최저임금 10,700원보다 낮습니다(' + RULES.gosi2027 + '). 2026년 최저임금 10,320원 이상이므로 2026년에는 법정 최저임금을 충족합니다.'
      });
    }
    if (years < 1) {
      warnings.push({
        label: '계속 근로 1년 미만',
        detail: '계속하여 근로한 기간이 1년 미만이면 1개월간 제공대상시간을 실제 근로한 경우 1일의 유급휴가를 줍니다(별표 1 제2호나목). 지금은 ' + monthsWorked + '개월 만근으로 ' + leaveDays + '일을 계산했습니다.'
      });
    } else if (!ratioOk) {
      warnings.push({
        label: '연간 제공대상시간의 80% 미만 출근',
        detail: '1년간 실제 근로시간 ' + comma(annualActual) + '시간은 연간 제공대상시간 ' + comma(annualProvided) + '시간의 ' + numText(attendancePct, 1) + '%(80% 미만)입니다. 이 경우 1개월간 제공대상시간을 실제 근로한 달마다 1일의 유급휴가를 줍니다(별표 1 제2호나목). 지금은 ' + monthsWorked + '개월 만근으로 ' + leaveDays + '일을 계산했습니다.'
      });
    } else if (leaveExtraDays > 0) {
      warnings.push({
        label: '근속 가산 적용',
        detail: '3년 이상 계속 근로하여 최초 1년을 초과하는 계속 근로 연수 매 2년마다 1일을 가산했습니다(별표 1 제2호다목). 15일 + ' + leaveExtraDays + '일 = ' + leaveDays + '일' + (leaveDays >= RULES.maxDays ? ' (총 25일 한도)' : '') + '.'
      });
    }
    if (leaveDays >= RULES.maxDays && !monthlyRule) {
      warnings.push({
        label: '연차 25일 한도',
        detail: '가산휴가를 포함한 총 연차 유급휴가 일수는 25일을 한도로 합니다(별표 1 제2호다목 후단).'
      });
    }
    if (monthsCapped) {
      warnings.push({
        label: '만근 월수 상한 초과',
        detail: '1개월 만근 1일로 계산하는 월수는 최대 ' + monthsCap + '개월까지 반영합니다. 입력값을 ' + monthsCap + '개월로 계산했습니다.'
      });
    }
    if (unusedExceeded) {
      warnings.push({
        label: '미사용 연차일수가 부여 일수보다 많음',
        detail: '부여된 연차유급휴가 ' + leaveDays + '일 중 미사용 ' + unusedDays + '일까지만 반영했습니다.'
      });
    }
    if (holidayMinApplied) {
      warnings.push({
        label: '유급휴일 1시간 미만 → 1시간 올림',
        detail: '산정한 유급휴일 시간 수가 1시간 미만이어서 1시간으로 올림했습니다(별표 1 제1호라목).'
      });
    }

    // ------------------------------------------------------------ 요건 체크
    var checks = [
      {
        key: 'minHours', label: '주 15시간 이상 (법 제15조)', ok: meetsMinHours,
        detail: '주 평균 실제 근로시간 ' + weeklyAvgText + '시간 (' + numText(totalHours, 2) + '시간 ÷ ' + numText(weeks, 2) +
          '주)' + (meetsMinHours ? '' : ' → 15시간 미만이면 제16조(유급휴일·연차유급휴가) 적용 제외(법 제15조②)')
      },
      {
        key: 'attendance', label: '1년간 실제 근로 80% 이상 (별표 1 제2호가목)', ok: years < 1 ? true : ratioOk,
        detail: years < 1
          ? '계속 근로 1년 미만 → 1개월간 제공대상시간을 실제 근로한 경우 1일의 유급휴가(제2호나목)'
          : ('연간 실제 ' + numText(annualActual, 2) + '시간 ÷ 제공대상 ' + numText(annualProvided, 2) + '시간 = ' +
             numText(attendancePct, 1) + '%' + (ratioOk ? ' → 15일' : ' → 80% 미만, 1개월 만근 1일'))
      },
      {
        key: 'wage', label: '최저임금 이상 (2026년 10,320원)', ok: !belowMinWage2026,
        detail: '시급 ' + comma(hourlyWage) + '원 vs 2026년 10,320원' +
          (belowMinWage2026 ? ' — 2026년 최저임금 미만' : (belowMinWage2027 ? ' (2027년 기준 10,700원 미만)' : ''))
      }
    ];

    var compareWeekly = compareTable(hourlyWage);

    var eligible = meetsMinHours;

    return {
      ok: true, errors: errors, warnings: warnings, year: RULES.year,
      hourlyWage: hourlyWage, totalHours: totalHours, weeks: weeks, weeklyAvg: weeklyAvg, weeklyAvgText: weeklyAvgText,
      minWeeklyHours: RULES.minWeeklyHours, meetsMinHours: meetsMinHours, eligible: eligible, excluded: !meetsMinHours,
      holidayRawHours: holidayRawHours, holidayHours: holidayHours,
      holidayRawAmount: holidayRawAmount, holidayAmount: holidayAmount,
      holidayCeilHours: holidayCeilHours, holidayCeilAmount: holidayCeilAmount, holidayMinApplied: holidayMinApplied,
      years: years, annualProvided: annualProvided, annualActual: annualActual,
      attendancePct: attendancePct, ratioOk: ratioOk, monthlyRule: monthlyRule,
      leaveDays: leaveDays, leaveBaseDays: leaveBaseDays, leaveExtraDays: leaveExtraDays,
      leaveRule: leaveRule, leaveRuleKey: leaveRuleKey,
      leaveRawHours: leaveRawHours, leaveHours: leaveHours, leaveAmount: leaveAmount,
      unusedDaysInput: unusedDaysInput, unusedDays: unusedDays, unusedExceeded: unusedExceeded,
      unusedRawHours: unusedRawHours, unusedHours: unusedHours, unusedAmount: unusedAmount,
      monthsWorked: monthsWorked, monthsCapped: monthsCapped,
      minWage2026: RULES.minWage2026, minWage2027: RULES.minWage2027,
      belowMinWage2026: belowMinWage2026, belowMinWage2027: belowMinWage2027,
      checks: checks, compareWeekly: compareWeekly, todayYear: RULES.year
    };
  }

  return {
    compute: compute,
    holidayRawHoursFor: holidayRawHoursFor,
    holidayHoursFor: holidayHoursFor,
    leaveRawHoursFor: leaveRawHoursFor,
    leaveHoursFor: leaveHoursFor,
    leaveDaysFor: leaveDaysFor,
    ceilHours: ceilHours,
    compareTable: compareTable,
    RULES: RULES,
    WEEKLY_TABLE: WEEKLY_TABLE
  };
});
