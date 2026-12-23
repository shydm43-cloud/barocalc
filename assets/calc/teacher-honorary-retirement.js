/* 교원 명예퇴직수당 계산 엔진 — 2026-12-24 기준.
   근거 (원문 대조, 2026-12-24):
     · 「국가공무원 명예퇴직수당 등 지급 규정」(시행 2026.10.2., 대통령령 제36728호)
       제3조①(공무원연금법 제25조①~③ 재직기간 20년 이상 + 정년퇴직일부터 최소 1년 전 자진퇴직),
       제4조·[별표 1] 명예퇴직수당 지급액 산정표:
         1. 1년 이상 5년 이내: 월봉급액의 반액 × 정년잔여월수
         2. 5년 초과 10년 이내: 월봉급액의 반액 × [60 + (정년잔여월수 - 60) / 2]
         3. 10년 초과: 정년잔여기간이 10년인 사람의 금액과 동일(10년 초과 기간은 지급하지 않음) → 인정 90개월
       비고 1: 정년잔여기간은 퇴직일의 다음 달 1일을 기준으로 산정
       비고 3: 월봉급액은 「공무원보수규정」 부칙 제5조제3항에 따라 봉급표상 봉급액의 68% 적용
       → 실무 공고(부산광역시교육청 2026년 2월말 공고) 표기: 월봉급액(봉급표상 봉급액(본봉)×68%)×0.5×정년잔여월수
     · 「교육공무원법」 제47조(시행 2026.11.20., 법률 제21656호)
       ① 교육공무원의 정년은 62세(「고등교육법」 제14조 교원인 교육공무원은 65세)
       ② 정년에 이른 날이 3월~8월 사이 → 8월 31일, 9월~다음 해 2월 사이 → 다음 해 2월 말일 당연퇴직
       ※ 2월 29일생: 62세가 되는 해의 2월 28일(법제처 법령해석 24-0944, 2025.2.7.)
     · 「공무원보수규정」 [별표 11] 유치원·초등학교·중학교·고등학교 교원 등의 봉급표(2026.1.2. 개정, 1~40호봉)
       + 제30조의2② 근속가봉: 최고호봉(40호봉) 이후 매년 81,000원, 10회 한도(근1~근10)
     · 「사립학교법」 제60조의3: 사립학교 교원 20년 이상 근속·정년 전 자진 퇴직 — 지급대상·지급액·절차는 정관
       (교육청은 재정결함보조금으로 지원, 「국가공무원 명예퇴직수당 등 지급 규정」 [별표 1] 산식으로 산정)
     · 지급 제한·환수: 「국가공무원법」 제74조의2③, 같은 규정 제3조③
     · 2027년 봉급표: 인사혁신처 공고 제2026-670호(2026.12.22.) 입법예고(총보수 인상안)만 있고
       2026-12-24 기준 확정 전 — 인상 숫자를 넣지 않는다. 이 엔진은 2026년 확정 봉급표로만 계산한다.
   ※ 절사: 최종 금액은 10원 미만 절사(일부 시도교육청 신청서 작성방법은 원단위 절사 — 차이는 최대 9원). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcTeacherHonoraryRetirement = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    retirementAge: 62,
    minServiceYears: 20,
    minServiceMonths: 240,
    minRemainMonths: 12,
    salaryRatio: 0.68,
    halfRatio: 0.5,
    band1MaxMonths: 60,
    band2MaxMonths: 120,
    capRecognizedMonths: 90,
    truncateUnit: 10,
    maxGrade: 40,
    longevitySteps: 10,
    longevityStepAmount: 81000,
    longevityMax: 810000,
    topGradeSalary: 6205700,
    minBirthYear: 1940,
    maxBirthYear: 2014,
    maxServiceYears: 60,
    sourceLaw: '국가공무원 명예퇴직수당 등 지급 규정 제4조·[별표 1]',
    sourcePay: '공무원보수규정 [별표 11]·제30조의2',
    sourceRetire: '교육공무원법 제47조',
    nextYearStatus: '2027년 봉급표는 2026.12.22. 입법예고(총보수 인상안·인상률과 호봉별 금액은 미공개) 단계로 2026-12-24 기준 확정 전'
  };

  // 2026년 공무원보수규정 [별표 11] 유치원·초등학교·중학교·고등학교 교원 등의 봉급표 (월지급액, 원)
  var SALARY_TABLE = {
    1: 2041500, 2: 2103300, 3: 2166000, 4: 2228500, 5: 2291500,
    6: 2354400, 7: 2416600, 8: 2478600, 9: 2495600, 10: 2516700,
    11: 2538300, 12: 2585900, 13: 2657500, 14: 2773700, 15: 2889700,
    16: 3006200, 17: 3121000, 18: 3241500, 19: 3361200, 20: 3481000,
    21: 3600700, 22: 3733600, 23: 3865300, 24: 3997500, 25: 4129400,
    26: 4261900, 27: 4400100, 28: 4538000, 29: 4682100, 30: 4826800,
    31: 4971100, 32: 5115200, 33: 5261600, 34: 5407500, 35: 5553600,
    36: 5699100, 37: 5825700, 38: 5952500, 39: 6079500, 40: 6205700
  };

  // ---------------------------------------------------------------- 도우미
  function toNum(v, dflt) {
    if (v === null || v === undefined || v === '') return dflt;
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return n;
  }
  function floorInt(x) { return Math.floor(x + 1e-9); }
  function roundTo(x, digits) {
    var p = Math.pow(10, digits == null ? 4 : digits);
    return Math.round(x * p) / p;
  }
  function comma(n) {
    var r = Math.round(Number(n) || 0);
    return String(r).replace(/\B(?=(?:\d{3})+(?!\d))/g, ',');
  }
  function isLeapYear(y) {
    return (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
  }
  function lastDayOfMonth(y, m) {
    if (m === 2) return isLeapYear(y) ? 29 : 28;
    if (m === 4 || m === 6 || m === 9 || m === 11) return 30;
    return 31;
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function iso(y, m, d) { return y + '-' + pad2(m) + '-' + pad2(d); }

  // ---------------------------------------------------------------- 호봉·봉급
  // 1~40호봉, 41~50 = 근속가봉 1~10호봉(40호봉 + 81,000원 × n)
  function salaryForGrade(grade) {
    var g = floorInt(toNum(grade, NaN));
    if (!isFinite(g)) return null;
    if (g >= 1 && g <= RULES.maxGrade) return SALARY_TABLE[g];
    if (g > RULES.maxGrade && g <= RULES.maxGrade + RULES.longevitySteps) {
      return RULES.topGradeSalary + (g - RULES.maxGrade) * RULES.longevityStepAmount;
    }
    return null;
  }
  function gradeLabel(grade) {
    var g = floorInt(toNum(grade, NaN));
    if (!isFinite(g)) return '';
    if (g >= 1 && g <= RULES.maxGrade) return g + '호봉';
    if (g > RULES.maxGrade && g <= RULES.maxGrade + RULES.longevitySteps) return '근' + (g - RULES.maxGrade) + '호봉';
    return '';
  }
  function gradeList() {
    var out = [];
    for (var g = 1; g <= RULES.maxGrade; g++) {
      out.push({ grade: g, label: g + '호봉', salary: SALARY_TABLE[g], longevity: false });
    }
    for (var k = 1; k <= RULES.longevitySteps; k++) {
      out.push({
        grade: RULES.maxGrade + k, label: '근' + k + '호봉',
        salary: RULES.topGradeSalary + k * RULES.longevityStepAmount, longevity: true
      });
    }
    return out;
  }

  // ---------------------------------------------------------------- 정년퇴직일 (교육공무원법 제47조)
  // 출생월 3~8월 → 만 62세가 되는 해 8월 31일
  // 출생월 9~12월 → 만 62세가 되는 해의 다음 해 2월 말일
  // 출생월 1~2월 → 만 62세가 되는 해 2월 말일 (2월 29일생은 2월 28일)
  function jeongnyeonFor(birthYear, birthMonth) {
    var y = floorInt(toNum(birthYear, 0));
    var m = floorInt(toNum(birthMonth, 0));
    if (!(y > 0) || !(m >= 1 && m <= 12)) return null;
    var year, month, day;
    if (m >= 3 && m <= 8) { year = y + RULES.retirementAge; month = 8; day = 31; }
    else if (m >= 9) { year = y + RULES.retirementAge + 1; month = 2; day = lastDayOfMonth(y + RULES.retirementAge + 1, 2); }
    else { year = y + RULES.retirementAge; month = 2; day = lastDayOfMonth(y + RULES.retirementAge, 2); }
    return { year: year, month: month, day: day, iso: iso(year, month, day), label: year + '년 ' + month + '월 ' + day + '일' };
  }

  // ---------------------------------------------------------------- 날짜
  function parseDate(s) {
    if (typeof s !== 'string') return null;
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s.trim());
    if (!m) return null;
    var y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    if (mo < 1 || mo > 12) return null;
    if (d < 1 || d > lastDayOfMonth(y, mo)) return null;
    return { year: y, month: mo, day: d, iso: iso(y, mo, d), label: y + '년 ' + mo + '월 ' + d + '일' };
  }
  // 퇴직일의 다음 달 1일
  function nextMonthFirst(date) {
    var y = date.year, m = date.month + 1;
    if (m > 12) { m = 1; y += 1; }
    return { year: y, month: m, day: 1 };
  }
  // 퇴직일 다음 달 1일 ~ 정년퇴직일을 월 단위로 계산 (시작일이 1일이므로 온전한 달만 센다)
  function remainMonthsBetween(retire, jeong) {
    var s = nextMonthFirst(retire);
    var diff = (jeong.year - s.year) * 12 + (jeong.month - s.month);
    if (jeong.day >= s.day) diff += 1;
    return diff;
  }
  function splitMonths(total) {
    var t = Math.max(0, floorInt(total));
    return { years: Math.floor(t / 12), months: t % 12 };
  }
  function monthText(total) {
    var t = Math.max(0, floorInt(total));
    var y = Math.floor(t / 12), m = t % 12;
    if (y > 0 && m > 0) return y + '년 ' + m + '개월';
    if (y > 0) return y + '년';
    return m + '개월';
  }

  // ---------------------------------------------------------------- 산식 (별표 1)
  // 수당 인정월수: 12~60 → 그대로 / 61~120 → 60 + (N-60)/2 / 121 이상 → 90
  function recognizedMonthsFor(remainMonths) {
    var n = floorInt(toNum(remainMonths, 0));
    if (n < RULES.minRemainMonths) return 0;
    if (n <= RULES.band1MaxMonths) return n;
    if (n <= RULES.band2MaxMonths) return 60 + (n - 60) / 2;
    return RULES.capRecognizedMonths;
  }
  function bandFor(remainMonths) {
    var n = floorInt(toNum(remainMonths, 0));
    if (n < RULES.minRemainMonths) return { key: 'none', label: '1년 미만 — 지급 대상 아님', short: '미대상' };
    if (n <= RULES.band1MaxMonths) return { key: '1to5', label: '1년 이상 5년 이내', short: '1~5년' };
    if (n <= RULES.band2MaxMonths) return { key: 'over5to10', label: '5년 초과 10년 이내', short: '5~10년' };
    return { key: 'over10', label: '10년 초과 — 10년 상당액(인정 90개월)', short: '10년 초과' };
  }
  function floorUnit(x, unit) {
    var u = unit == null ? RULES.truncateUnit : unit;
    return Math.floor((Number(x) || 0) / u + 1e-9) * u;
  }
  function computeAmount(salary, remainMonths) {
    var monthlyPayRaw = salary * RULES.salaryRatio;
    var halfPayRaw = salary * RULES.salaryRatio * RULES.halfRatio;
    var monthlyPay = Math.round(monthlyPayRaw * 100) / 100;
    var halfPay = Math.round(halfPayRaw * 100) / 100;
    var rec = recognizedMonthsFor(remainMonths);
    var raw = rec > 0 ? halfPayRaw * rec : 0;
    // rec 가 .5 단위일 수 있어(예: 61개월 → 60.5) 정수로 떨어지지 않으면 그대로 둔다
    var rawRounded = Math.round(raw * 100) / 100;
    var amount = rec > 0 ? floorUnit(rawRounded, RULES.truncateUnit) : 0;
    return {
      monthlyPay: monthlyPay, halfPay: halfPay, recognizedMonths: rec,
      amountRaw: rawRounded, amount: amount,
      amountWon: rec > 0 ? Math.floor(rawRounded) : 0
    };
  }

  // ---------------------------------------------------------------- 퇴직 시기(2월말/8월말) 목록
  function termEndsForYear(y) {
    return [
      { year: y, month: 2, day: lastDayOfMonth(y, 2), iso: iso(y, 2, lastDayOfMonth(y, 2)) },
      { year: y, month: 8, day: 31, iso: iso(y, 8, 31) }
    ];
  }
  // date 이상인 첫 학기말(2월말/8월말)부터 최대 count개
  function nextTerms(date, count, jeong) {
    var out = [];
    var y = date.year - 1;
    var guard = 0;
    while (out.length < count && guard < 60) {
      guard++;
      var ends = termEndsForYear(y);
      for (var i = 0; i < ends.length; i++) {
        var e = ends[i];
        if (e.iso < date.iso) continue;
        if (jeong && e.iso > jeong.iso) continue;
        out.push(e);
        if (out.length >= count) break;
      }
      y++;
    }
    return out;
  }

  // ---------------------------------------------------------------- 핵심 계산
  function computeCore(input) {
    var o = input || {};
    var errors = [];
    var warnings = [];

    var birthYearIn = toNum(o.birthYear, 1970);
    var birthMonthIn = toNum(o.birthMonth, 5);
    var birthYear = floorInt(birthYearIn);
    var birthMonth = floorInt(birthMonthIn);
    var retire = parseDate(o.retireDate == null ? '2027-02-28' : String(o.retireDate));
    var serviceYearsIn = toNum(o.serviceYears, 32);
    var serviceMonthsIn = toNum(o.serviceMonths, 0);
    var gradeRaw = o.grade;
    var customSalaryIn = toNum(o.customSalary, 0);

    if (!(birthYear >= RULES.minBirthYear && birthYear <= RULES.maxBirthYear)) {
      errors.push('출생연도를 ' + RULES.minBirthYear + '~' + RULES.maxBirthYear + '년 사이로 입력하세요.');
    }
    if (!(birthMonth >= 1 && birthMonth <= 12)) {
      errors.push('출생월을 1~12월 사이로 입력하세요.');
    }
    if (!retire) {
      errors.push('명예퇴직일을 YYYY-MM-DD 형식의 올바른 날짜로 입력하세요.');
    }
    if (!(serviceYearsIn >= 0) || !(serviceMonthsIn >= 0) || serviceYearsIn > RULES.maxServiceYears || serviceMonthsIn > 11) {
      errors.push('연금법상 재직기간은 년 0~' + RULES.maxServiceYears + '년, 월 0~11개월로 입력하세요.');
    }

    var isCustom = gradeRaw === 'custom' || gradeRaw === '' || gradeRaw === null || gradeRaw === undefined;
    var grade = isCustom ? null : floorInt(toNum(gradeRaw, NaN));
    var salary = null, salarySource = 'grade';
    if (isCustom) {
      salarySource = 'custom';
      if (!(customSalaryIn > 0)) errors.push('봉급표상 봉급액(본봉)을 1원 이상 입력하세요.');
      else if (customSalaryIn > 50000000) errors.push('봉급액(본봉)이 너무 큽니다. 월 봉급액을 원 단위로 입력하세요.');
      else salary = Math.round(customSalaryIn);
    } else {
      salary = salaryForGrade(grade);
      if (salary == null) errors.push('호봉은 1~40호봉 또는 근속가봉 근1~근10호봉 중에서 고르세요.');
    }

    var jeong = (birthYear >= RULES.minBirthYear && birthMonth >= 1 && birthMonth <= 12)
      ? jeongnyeonFor(birthYear, birthMonth) : null;

    var totalServiceMonths = Math.max(0, floorInt(serviceYearsIn)) * 12 + Math.max(0, floorInt(serviceMonthsIn));
    var sv = splitMonths(totalServiceMonths);

    var base = {
      ok: false, errors: errors, warnings: warnings, year: RULES.year,
      birthYear: birthYear, birthMonth: birthMonth, jeongnyeon: jeong,
      retire: retire,
      remainMonths: 0, remainYears: 0, remainMonthsPart: 0, remainLabel: '',
      recognizedMonths: 0, band: bandFor(0), cappedBy10Years: false,
      salary: salary || 0, salarySource: salarySource, grade: grade, gradeLabel: isCustom ? '직접 입력' : gradeLabel(grade),
      monthlyPay: 0, halfPay: 0, amountRaw: 0, amount: 0, amountWon: 0,
      serviceMonths: totalServiceMonths, serviceYears: sv.years, serviceMonthsPart: sv.months,
      serviceLabel: monthText(totalServiceMonths),
      eligibleService: totalServiceMonths >= RULES.minServiceMonths,
      eligibleRemain: false, eligible: false,
      checks: [], compareTerms: [], remainTable: []
    };
    if (errors.length) return base;

    var N = remainMonthsBetween(retire, jeong);
    var band = bandFor(N);
    var calc = computeAmount(salary, N);
    var eligibleService = totalServiceMonths >= RULES.minServiceMonths;
    var eligibleRemain = N >= RULES.minRemainMonths;
    var eligible = eligibleService && eligibleRemain;
    var cap10 = N > RULES.band2MaxMonths;
    var svSplit = splitMonths(N);
    if (!eligible) { calc.amount = 0; calc.amountWon = 0; calc.amountRaw = 0; }

    var checks = [
      {
        key: 'service', label: '연금법상 재직기간 20년 이상', ok: eligibleService,
        detail: '재직 ' + monthText(totalServiceMonths) + ' (' + totalServiceMonths + '개월) — ' +
          (eligibleService ? '20년 이상 충족' : '20년에 ' + (RULES.minServiceMonths - totalServiceMonths) + '개월 부족')
      },
      {
        key: 'remain', label: '정년퇴직일 전 1년 이상 남기고 자진 퇴직', ok: eligibleRemain,
        detail: '정년잔여 ' + monthText(N) + ' (' + N + '개월) — ' +
          (eligibleRemain ? '1년(12개월) 이상 충족' : (N > 0 ? '12개월에 ' + (12 - N) + '개월 부족' : '정년퇴직일 이후 또는 같은 달 퇴직'))
      },
      {
        key: 'amount', label: '지급액 산정', ok: eligible,
        detail: eligible
          ? ('인정 ' + calc.recognizedMonths + '개월 × 반액 ' + comma(calc.halfPay) + '원 = ' + comma(calc.amount) + '원 (10원 미만 절사)')
          : '대상 요건 미충족 — 0원'
      }
    ];

    // ------------------------------------------------------------ 확인할 점
    if (!eligibleService) {
      warnings.push({
        label: '재직기간 20년 미만 — 지급 대상 아님',
        detail: '명예퇴직수당은 「공무원연금법」 제25조제1항부터 제3항까지에 따른 재직기간이 20년(240개월) 이상인 사람이 정년퇴직일부터 최소 1년 전에 스스로 퇴직해야 지급 대상이 됩니다. 현재 재직기간은 ' +
          monthText(totalServiceMonths) + '으로 ' + (RULES.minServiceMonths - totalServiceMonths) + '개월 부족합니다.'
      });
    }
    if (!eligibleRemain) {
      warnings.push({
        label: '정년잔여기간 1년 미만 — 지급 대상 아님',
        detail: N <= 0
          ? '입력한 명예퇴직일(' + retire.label + ')이 정년퇴직일(' + jeong.label + ') 이후이거나 같은 달이라 정년잔여월수가 ' + N + '개월입니다. 정년 전에 퇴직해야 명예퇴직수당 대상이 됩니다.'
          : '정년퇴직일(' + jeong.label + ')까지 ' + monthText(N) + '(정년잔여 ' + N + '개월)만 남아 1년(12개월) 미만입니다. 정년퇴직일부터 최소 1년 전에 스스로 퇴직해야 지급 대상이 됩니다.'
      });
    }
    if (eligible && cap10) {
      warnings.push({
        label: '정년잔여 10년 초과 → 인정 90개월 상한',
        detail: '정년잔여월수가 ' + N + '개월(약 ' + monthText(N) + ')로 10년(120개월)을 넘습니다. [별표 1] 제3호에 따라 정년잔여기간이 10년인 사람의 금액(반액 × 90개월)과 같은 금액만 지급하며, 10년을 초과하는 기간에는 수당을 지급하지 않습니다.'
      });
    }
    if (eligible && band.key === 'over5to10') {
      warnings.push({
        label: '5년 초과 10년 이내 구간 — 초과분은 절반만 인정',
        detail: '첫 60개월은 그대로, 60개월을 넘는 ' + (N - 60) + '개월은 절반(' + ((N - 60) / 2) + '개월)만 인정해 인정월수는 ' + calc.recognizedMonths + '개월입니다. [별표 1] 제2호: 반액 × [60 + (정년잔여월수 - 60)/2].'
      });
    }
    if (eligible && retire.iso !== jeong.iso) {
      // 정기 명예퇴직(2월말·8월말) 여부 안내
      var day = retire.day, lastd = lastDayOfMonth(retire.year, retire.month);
      var isTerm = (retire.month === 2 && day === lastd) || (retire.month === 8 && day === 31);
      if (!isTerm) {
        warnings.push({
          label: '2월말·8월말 정기분이 아닌 날짜',
          detail: '교원 명예퇴직은 시도교육청 정기분(매년 2월 말일·8월 말일)으로 시행하는 것이 일반적입니다. 입력한 날짜(' + retire.label +
            ')가 정기분이 아니면 실제 접수·지급 일정은 소속 교육청 공고를 확인하세요. 정년잔여월수는 입력한 퇴직일의 다음 달 1일부터 계산합니다.'
        });
      }
    }
    warnings.push({
      label: '예산 범위 내 인사위원회 심의 — 신청이 곧 지급은 아님',
      detail: '명예퇴직수당은 신청만 하면 자동으로 지급되는 것이 아니라 예산과 교원 수급 사정을 고려해 시도교육청 교육공무원인사위원회(사립은 학교법인과 교육청) 심의로 지급대상자를 정합니다. 2027년 2월말 정기분 신청은 시도별로 2026년 11월에 마감됐고, 다음 정기분은 2027년 8월말(신청은 2027년 4월경 예정)입니다. 지급대상자로 결정된 뒤에는 인사위원회 개최 이후 철회가 불가한 시도가 많습니다.'
    });
    warnings.push({
      label: '지급 제한·환수 사유 확인',
      detail: '신청 시작일 현재 징계의결 요구·징계처분 요구 중이거나 승진임용 제한기간 중인 사람, 형사사건으로 기소 중이거나 감사·수사 중인 사람, 이미 명예퇴직수당을 받은 사람 등은 지급 대상에서 제외됩니다(지급 규정 제3조③). 지급 후 재직 중 사유로 금고 이상의 형을 받거나 뇌물·횡령·배임 관련으로 선고유예·300만원 이상 벌금형이 확정되거나 경력직공무원 등으로 재임용되면 명예퇴직수당을 환수합니다(국가공무원법 제74조의2③). 이 계산기는 제한 사유를 판정하지 않습니다.'
    });
    warnings.push({
      label: '세전 금액 — 퇴직소득세 공제 전',
      detail: '모든 금액은 세전 기준이고 퇴직소득세·지방소득세는 공제하지 않았습니다. 명예퇴직수당은 퇴직소득으로 과세되며, 근속연수 공제와 환산급여에 따라 세액이 달라집니다. 사립교원은 사학연금에서 지급하는 퇴직수당·퇴직급여와 합산해 퇴직소득세를 정산하는 경우가 있으니 기관 원천징수 내역을 확인하세요.'
    });
    warnings.push({
      label: '2027년 봉급표 미확정 — 2026년 봉급표 기준',
      detail: RULES.nextYearStatus + '입니다. 이 계산기는 2026년 1월 2일 개정된 「공무원보수규정」 [별표 11]·근속가봉(81,000원)으로만 계산합니다. 2027년 1월 1일 이후 지급분부터 적용될 봉급표가 확정되면 실제 퇴직일 기준 봉급액으로 다시 확인해야 합니다.'
    });

    // ------------------------------------------------------------ 퇴직 시기별 비교 (최대 5개 학기)
    var terms = nextTerms(retire, 5, jeong);
    var compareTerms = [];
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i];
      var tn = remainMonthsBetween(t, jeong);
      var tc = computeAmount(salary, tn);
      if (!eligibleService) { tc.amount = 0; }
      var tb = bandFor(tn);
      compareTerms.push({
        iso: t.iso, year: t.year, month: t.month, day: t.day,
        label: t.year + '년 ' + t.month + '월말' + (t.month === 2 ? '(' + t.day + '일)' : '(31일)'),
        shortLabel: String(t.year).slice(2) + '. ' + t.month + '월말',
        remainMonths: tn, remainLabel: monthText(tn), recognizedMonths: tc.recognizedMonths,
        bandKey: tb.key, bandShort: tb.short,
        amount: tc.amount, eligible: tn >= RULES.minRemainMonths && eligibleService,
        selected: t.iso === retire.iso, capped: tn > RULES.band2MaxMonths
      });
    }
    // 선택한 퇴직일이 정기분이 아니면 맨 위에 내 퇴직일 행을 추가한다
    if (retire.iso !== jeong.iso) {
      var dayR = retire.day, lastR = lastDayOfMonth(retire.year, retire.month);
      var isTermR = (retire.month === 2 && dayR === lastR) || (retire.month === 8 && dayR === 31);
      if (!isTermR) {
        compareTerms.unshift({
          iso: retire.iso, year: retire.year, month: retire.month, day: retire.day,
          label: retire.label + ' (내 퇴직일)',
          shortLabel: '내 퇴직일',
          remainMonths: N, remainLabel: monthText(N), recognizedMonths: calc.recognizedMonths,
          bandKey: band.key, bandShort: band.short,
          amount: calc.amount, eligible: eligible,
          selected: true, capped: cap10
        });
        if (compareTerms.length > 5) compareTerms = compareTerms.slice(0, 5);
      }
    }

    // ------------------------------------------------------------ 잔여기간별 조견표 (1~10년 + 10년 초과 상한)
    var remainTable = [];
    for (var yr = 1; yr <= 10; yr++) {
      var rn = yr * 12;
      var rc = computeAmount(salary, rn);
      if (!eligibleService) rc.amount = 0;
      remainTable.push({
        key: 'y' + yr, years: yr, yearsLabel: yr + '년', remainMonths: rn, recognizedMonths: rc.recognizedMonths,
        amount: rc.amount, capped: false
      });
    }
    var cc = computeAmount(salary, 132);
    if (!eligibleService) cc.amount = 0;
    remainTable.push({
      key: 'over10', years: 11, yearsLabel: '10년 초과 (11년)', remainMonths: 132, recognizedMonths: cc.recognizedMonths,
      amount: cc.amount, capped: true
    });

    return {
      ok: true, errors: errors, warnings: warnings, year: RULES.year,
      birthYear: birthYear, birthMonth: birthMonth, jeongnyeon: jeong,
      retire: retire,
      remainMonths: N, remainYears: svSplit.years, remainMonthsPart: svSplit.months, remainLabel: monthText(N),
      recognizedMonths: calc.recognizedMonths, band: band, cappedBy10Years: cap10,
      salary: salary, salarySource: salarySource, grade: grade, gradeLabel: base.gradeLabel,
      monthlyPay: calc.monthlyPay, halfPay: calc.halfPay, amountRaw: calc.amountRaw,
      amount: calc.amount, amountWon: calc.amountWon,
      serviceMonths: totalServiceMonths, serviceYears: sv.years, serviceMonthsPart: sv.months,
      serviceLabel: monthText(totalServiceMonths),
      eligibleService: eligibleService, eligibleRemain: eligibleRemain, eligible: eligible,
      checks: checks, compareTerms: compareTerms, remainTable: remainTable
    };
  }

  function compute(input) {
    return computeCore(input);
  }

  // 퇴직 시기만 바꿔 비교 (같은 조건)
  function compareTerms(opts) {
    var r = computeCore(opts || {});
    return r.compareTerms || [];
  }

  return {
    compute: compute,
    compareTerms: compareTerms,
    salaryForGrade: salaryForGrade,
    gradeLabel: gradeLabel,
    gradeList: gradeList,
    jeongnyeonFor: jeongnyeonFor,
    remainMonthsBetween: remainMonthsBetween,
    recognizedMonthsFor: recognizedMonthsFor,
    bandFor: bandFor,
    computeAmount: computeAmount,
    nextMonthFirst: nextMonthFirst,
    parseDate: parseDate,
    monthText: monthText,
    RULES: RULES,
    SALARY_TABLE: SALARY_TABLE
  };
});
