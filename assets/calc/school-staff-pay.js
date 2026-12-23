/* 교육공무직원(학교비정규직) 급여·근속수당 계산 엔진 — 2026-12-24 기준.
   근거 (원문 대조, 2026-12-24):
     · 「교육부 및 전국시도교육청과 전국학교비정규직연대회의 간 2025년 단체(임금)협약서」(2026.2.11.)
       1유형 기본급 월 2,344,500원 / 2유형 기본급 월 2,144,500원 (2025년: 2,266,000 / 2,066,000)
       정액급식비 월 160,000원 / 근속수당 급간 월 41,000원·상한 만 24년(984,000원) /
       명절휴가비 연 2,144,500원(설·추석 각 1,072,250원) / 정기상여금 연 1,000,000원(1·8월 각 500,000원)
     · 「2026년 경기도교육청 교육공무직원 임금 지급기준」(경기도교육청 노사협력과, 2026. 3.)
       - 적용: 기관 2026.1.1. / 학교 2026.3.1. (정액급식비 2026.1.1., 명절휴가비 2026년 설부터)
       - 월급제: 주 소정근로시간 15시간 이상·계약기간 1개월 이상 / 시급제: 생활임금(경기 2026 시간급 12,860원)
       - 단시간(주 15시간 이상 40시간 미만, 2018.9.1. 이후 신규 지급대상):
         기본급=통상 근로자 기본급×(주 소정근로시간÷40) / 근속수당·정기상여금 시간 비례 /
         정액급식비·명절휴가비·가족수당·맞춤형복지비 전액
       - 방학 중 비근무자: 방학기간 없는 달 전액 / 방학기간 속한 달 일할계산(기본급·직무관련수당·정액급식비 일할,
         근속수당·정기상여금·가족수당·명절휴가비·맞춤형복지비 전액)
         일할계산 = (기본급 및 해당수당)×(근로일+주휴일+유급휴일)÷(해당 월 유급일수)
       - 가족수당:「지방공무원보수업무 등 처리지침」준용 — 배우자 40,000 / 첫째 자녀 50,000 / 둘째 자녀 80,000 /
         셋째 이후 자녀 120,000 / 그 외 부양가족 1명당 20,000원
       - 맞춤형복지비: 연 1,050점(105만원) + 건강검진비 격년 200점
     · 「2025년 경기도교육청 교육공무직원 임금 지급기준 변경」(2025. 3.)
       2025년: 1유형 2,266,000 / 2유형 2,066,000 / 정액급식비 150,000 / 근속수당 급간 40,000·상한 만 23년(920,000) /
       명절휴가비 연 1,850,000 / 정기상여금 연 1,000,000 / 맞춤형복지비 연 1,000점 / 생활임금 시간급 12,500원
     · 2027년 적용 임금(2026년 집단임금교섭)은 2026-12-21 기준 타결되지 않아 미확정 — 인상 숫자를 넣지 않는다.
   ※ 공통 급여체계(1·2유형)는 시도 공통 협약이지만, 세부 지급요건·방학 중 일할계산 대상·생활임금은
      시도교육청 지침에 따라 다를 수 있다. 이 엔진은 경기도교육청 2026년 기준을 기본 예시로 계산한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcSchoolStaffPay = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    type1: 2344500,
    type2: 2144500,
    type1_2025: 2266000,
    type2_2025: 2066000,
    meal: 160000,
    meal2025: 150000,
    seniorityStep: 41000,
    seniorityCapYears: 24,
    seniorityCap: 984000,
    seniorityStep2025: 40000,
    seniorityCapYears2025: 23,
    seniorityCap2025: 920000,
    regularBonus: 1000000,
    regularBonusHalf: 500000,
    holidayPay: 2144500,
    holidayPayHalf: 1072250,
    holidayPay2025: 1850000,
    holidayPayHalf2025: 925000,
    welfarePoints: 1050,
    welfarePoints2025: 1000,
    healthCheckPoints: 200,
    fullWeeklyHours: 40,
    minWeeklyHours: 15,
    livingWageGyeonggi: 12860,
    livingWageGyeonggi2025: 12500,
    spouse: 40000,
    child1: 50000,
    child2: 80000,
    child3plus: 120000,
    otherDependent: 20000,
    maxChildren: 10,
    maxOther: 10,
    maxYearsInput: 60,
    defaultPaidDays: 20,
    defaultMonthDays: 30,
    defaultVacationMonths: 2,
    dutyExample: 70000,
    dutyExampleFeb: 50000,
    tongsangHours: 209,
    tongsangExample2026: 13007,
    tongsangExampleFeb2026: 12527,
    sourceAgreement: '2026.2.11.',
    sourceGyeonggi: '2026년 경기도교육청 교육공무직원 임금 지급기준',
    livingWageNote: '경기도교육청 2026년 생활임금 시간급 12,860원'
  };

  var WEEKLY_TABLE = [15, 20, 25, 30, 40];
  var SENIORITY_YEARS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 18, 20, 23, 24, 25, 30];

  // ---------------------------------------------------------------- 도우미
  function toNum(v, dflt) {
    if (v === null || v === undefined || v === '') return dflt;
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return n;
  }
  function truthy(v) {
    return v === true || v === 1 || v === '1' || v === 'true' || v === 'on' || v === 'Y' || v === 'y';
  }
  function roundTo(x, digits) {
    var p = Math.pow(10, digits == null ? 4 : digits);
    return Math.round(x * p) / p;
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
  function merge(a, b) {
    var out = {}, k;
    for (k in a) if (Object.prototype.hasOwnProperty.call(a, k)) out[k] = a[k];
    for (k in b) if (Object.prototype.hasOwnProperty.call(b, k)) out[k] = b[k];
    return out;
  }

  // ---------------------------------------------------------------- 수당 산식
  function basePayFor(type) {
    return toNum(type, 2) === 1 ? RULES.type1 : RULES.type2;
  }
  // 근속수당 월액: 급간 41,000원 × 근속연수(만 n년), 만 1년 미만 0원, 만 24년 상한(984,000원)
  function seniorityMonthlyFor(years) {
    var y = Math.floor(Math.max(0, toNum(years, 0)) + 1e-9);
    if (y < 1) return 0;
    if (y > RULES.seniorityCapYears) y = RULES.seniorityCapYears;
    var amt = y * RULES.seniorityStep;
    return amt > RULES.seniorityCap ? RULES.seniorityCap : amt;
  }
  function childrenAllowance(count) {
    var c = Math.floor(Math.max(0, toNum(count, 0)) + 1e-9);
    if (c > RULES.maxChildren) c = RULES.maxChildren;
    var total = 0;
    for (var i = 1; i <= c; i++) {
      total += i === 1 ? RULES.child1 : (i === 2 ? RULES.child2 : RULES.child3plus);
    }
    return total;
  }
  // 가족수당 월액: 배우자 40,000 / 첫째 50,000 / 둘째 80,000 / 셋째 이후 120,000 / 기타 부양가족 1명당 20,000
  function familyAllowanceFor(spouse, children, other) {
    var sp = truthy(spouse) ? RULES.spouse : 0;
    var cIn = Math.floor(Math.max(0, toNum(children, 0)) + 1e-9);
    var oIn = Math.floor(Math.max(0, toNum(other, 0)) + 1e-9);
    var c = cIn > RULES.maxChildren ? RULES.maxChildren : cIn;
    var o = oIn > RULES.maxOther ? RULES.maxOther : oIn;
    var childAmt = childrenAllowance(c);
    var otherAmt = o * RULES.otherDependent;
    return {
      total: sp + childAmt + otherAmt,
      spouse: sp, children: childAmt, other: otherAmt,
      childrenCount: c, otherCount: o, childrenCapped: cIn > RULES.maxChildren, otherCapped: oIn > RULES.maxOther
    };
  }

  // 2025년 vs 2026년 비교 (경기도교육청 지급기준)
  function yearRows() {
    return [
      { key: 'base1', label: '기본급 1유형 (영양사·사서 등)', unit: '원', y2025: RULES.type1_2025, y2026: RULES.type1, diff: RULES.type1 - RULES.type1_2025 },
      { key: 'base2', label: '기본급 2유형 (행정실무사·조리(실무)사 등)', unit: '원', y2025: RULES.type2_2025, y2026: RULES.type2, diff: RULES.type2 - RULES.type2_2025 },
      { key: 'meal', label: '정액급식비 (월)', unit: '원', y2025: RULES.meal2025, y2026: RULES.meal, diff: RULES.meal - RULES.meal2025 },
      { key: 'seniorityStep', label: '근속수당 급간 (월, 1년마다)', unit: '원', y2025: RULES.seniorityStep2025, y2026: RULES.seniorityStep, diff: RULES.seniorityStep - RULES.seniorityStep2025 },
      { key: 'seniorityCap', label: '근속수당 상한 (만 24년)', unit: '원', y2025: RULES.seniorityCap2025, y2026: RULES.seniorityCap, diff: RULES.seniorityCap - RULES.seniorityCap2025 },
      { key: 'holiday', label: '명절휴가비 (연)', unit: '원', y2025: RULES.holidayPay2025, y2026: RULES.holidayPay, diff: RULES.holidayPay - RULES.holidayPay2025 },
      { key: 'bonus', label: '정기상여금 (연)', unit: '원', y2025: RULES.regularBonus, y2026: RULES.regularBonus, diff: 0 },
      { key: 'welfare', label: '맞춤형복지비 (연, 복지점수)', unit: '점', y2025: RULES.welfarePoints2025, y2026: RULES.welfarePoints, diff: RULES.welfarePoints - RULES.welfarePoints2025 },
      { key: 'living', label: '생활임금 (경기, 시간급)', unit: '원', y2025: RULES.livingWageGyeonggi2025, y2026: RULES.livingWageGyeonggi, diff: RULES.livingWageGyeonggi - RULES.livingWageGyeonggi2025 }
    ];
  }

  // 근속연수별 근속수당 표 (2026년, 급간 41,000원·만 24년 상한)
  function seniorityTable() {
    return SENIORITY_YEARS.map(function (y) {
      var amt = seniorityMonthlyFor(y);
      return { years: y, amount: amt, annual: amt * 12, capped: y >= RULES.seniorityCapYears };
    });
  }

  // 경기도교육청 통상임금 시간급 예시 (2026.4월말, 조리실무사·주 40시간·근속 2년)
  function tongsangExample() {
    var seniority = seniorityMonthlyFor(2);
    var total = Math.round(RULES.type2 + RULES.dutyExample + RULES.meal + seniority +
      RULES.regularBonus / 12 + RULES.holidayPay / 12);
    return {
      base: RULES.type2, duty: RULES.dutyExample, meal: RULES.meal, seniority: seniority,
      bonusMonthly: roundTo(RULES.regularBonus / 12, 2), holidayMonthly: roundTo(RULES.holidayPay / 12, 2),
      total: total, hours: RULES.tongsangHours, hourly: Math.round(total / RULES.tongsangHours),
      hourlyOfficial: RULES.tongsangExample2026
    };
  }
  // 2026.2월말 예시 (학교 기본급은 2026.3.1. 적용 전이라 2025년 2유형 기본급 2,066,000원)
  function tongsangExampleFeb() {
    var seniority = 2 * RULES.seniorityStep2025; // 2025년 급간 40,000원 × 2년 = 80,000원
    var total = Math.round(RULES.type2_2025 + RULES.dutyExampleFeb + RULES.meal + seniority +
      RULES.regularBonus / 12 + RULES.holidayPay / 12);
    return {
      base: RULES.type2_2025, duty: RULES.dutyExampleFeb, meal: RULES.meal, seniority: seniority,
      bonusMonthly: roundTo(RULES.regularBonus / 12, 2), holidayMonthly: roundTo(RULES.holidayPay / 12, 2),
      total: total, hours: RULES.tongsangHours, hourly: Math.round(total / RULES.tongsangHours),
      hourlyOfficial: RULES.tongsangExampleFeb2026
    };
  }

  // ---------------------------------------------------------------- 핵심 계산
  function computeCore(input) {
    var o = input || {};
    var errors = [];
    var warnings = [];

    var type = toNum(o.type, 2) === 1 ? 1 : 2;
    var weeklyIn = toNum(o.weeklyHours, RULES.fullWeeklyHours);
    var weeklyHours = Math.max(0, weeklyIn);
    var contractUnderMonth = truthy(o.contractUnderMonth);
    var yearsIn = Math.max(0, toNum(o.years, 2));
    var years = Math.floor(yearsIn + 1e-9);
    var spouse = truthy(o.spouse);
    var childrenIn = Math.max(0, Math.floor(toNum(o.children, 0) + 1e-9));
    var otherIn = Math.max(0, Math.floor(toNum(o.otherDependents, 0) + 1e-9));
    var vacationMode = (o.vacationMode === 'vacationMonth' || o.vacationMode === 'vacation') ? 'vacationMonth' : 'none';
    var paidDaysIn = Math.max(0, toNum(o.paidDays, RULES.defaultPaidDays));
    var monthDaysIn = toNum(o.monthDays, RULES.defaultMonthDays);
    var vacationMonthsIn = Math.max(0, toNum(o.vacationMonths, RULES.defaultVacationMonths));

    if (weeklyHours <= 0) {
      errors.push('주 소정근로시간을 1시간 이상 입력하세요. 주 15시간 이상·계약기간 1개월 이상이면 월급제(각종수당)가 적용됩니다.');
    }
    if (vacationMode === 'vacationMonth' && !(monthDaysIn > 0)) {
      errors.push('해당 월 유급일수를 1일 이상 입력하세요.');
    }

    var baseEmpty = function () {
      return {
        ok: false, errors: errors, warnings: warnings, year: RULES.year,
        type: type, weeklyHours: weeklyHours, effWeeklyHours: 0, weeklyCapped: false,
        contractUnderMonth: contractUnderMonth,
        hourlyMode: false, hourlyReason: '', livingWageGyeonggi: RULES.livingWageGyeonggi,
        years: years, yearsApplied: 0, seniorityCapped: false, seniorityFull: 0, seniorityAllowance: 0,
        spouse: spouse, childrenCount: 0, otherCount: 0, familyAllowance: 0,
        proration: 0, prorationPct: 0,
        vacationMode: vacationMode, vacationRatio: 0, vacationPct: 0, vacationMonths: 0,
        paidDays: paidDaysIn, monthDays: monthDaysIn, vacationDiff: 0,
        basicFull: basePayFor(type), basicProrated: 0, basicPay: 0, mealFull: RULES.meal, mealAllowance: 0,
        fullMonthlyTotal: 0, monthlyTotal: 0,
        regularBonusAnnual: 0, regularBonusHalf: 0,
        holidayPayAnnual: 0, holidayPayHalf: 0, welfarePoints: RULES.welfarePoints,
        annualTotal: 0, monthlyAverage: 0, bonusMonthPay: 0, holidayMonthPay: 0,
        checks: [], compareWeekly: [], compareTypes: [], yearRows: []
      };
    };
    if (errors.length) return baseEmpty();

    var hourlyReason = '';
    if (weeklyHours < RULES.minWeeklyHours) hourlyReason = 'under15';
    else if (contractUnderMonth) hourlyReason = 'contractUnderMonth';
    var hourlyMode = hourlyReason !== '';

    // 단시간 비례율: 주 소정근로시간 ÷ 40 (40시간 초과는 40시간으로 보정)
    var weeklyCapped = false;
    var effWeekly = weeklyHours;
    if (effWeekly > RULES.fullWeeklyHours) {
      effWeekly = RULES.fullWeeklyHours;
      weeklyCapped = true;
    }
    var proration = roundTo(effWeekly / RULES.fullWeeklyHours, 4);
    var prorationPct = roundTo(proration * 100, 1);
    var isPartTime = !hourlyMode && weeklyHours < RULES.fullWeeklyHours;

    // 방학 중 비근무자 일할계산 비율
    var vacationRatio = 1;
    var vacationCapped = false;
    if (vacationMode === 'vacationMonth') {
      vacationRatio = roundTo(paidDaysIn / monthDaysIn, 4);
      if (vacationRatio > 1) {
        vacationRatio = 1;
        vacationCapped = true;
      }
    }
    var vacationPct = roundTo(vacationRatio * 100, 1);
    var payDays = vacationCapped ? monthDaysIn : paidDaysIn;

    var vacationMonths = 0;
    if (vacationMode === 'vacationMonth') {
      vacationMonths = Math.floor(vacationMonthsIn + 1e-9);
      if (vacationMonths > 12) vacationMonths = 12;
      if (vacationMonths < 0) vacationMonths = 0;
    }

    var basicFull = basePayFor(type);
    var seniorityFull = seniorityMonthlyFor(years);
    var seniorityCapped = years > RULES.seniorityCapYears;
    var fam = familyAllowanceFor(spouse, childrenIn, otherIn);
    var familyAllowance = fam.total;

    var basicProrated = Math.round(basicFull * proration);
    var seniorityAllowance = Math.round(seniorityFull * proration);
    var regularBonusAnnual = Math.round(RULES.regularBonus * proration);
    var regularBonusHalf = Math.round(RULES.regularBonusHalf * proration);
    var holidayPayAnnual = RULES.holidayPay;     // 2026년부터 단시간 근로자도 전액
    var holidayPayHalf = RULES.holidayPayHalf;
    var mealFull = RULES.meal;                   // 단시간 근로자도 전액

    // 방학 없는 달(전액) 월 급여
    var fullMonthlyTotal = basicProrated + mealFull + seniorityAllowance + familyAllowance;

    // 선택한 모드의 월 급여
    var basicPay = basicProrated;
    var mealAllowance = mealFull;
    if (vacationMode === 'vacationMonth') {
      basicPay = Math.round(basicProrated * payDays / monthDaysIn);
      mealAllowance = Math.round(mealFull * payDays / monthDaysIn);
    }
    var monthlyTotal = basicPay + mealAllowance + seniorityAllowance + familyAllowance;
    var vacationDiff = fullMonthlyTotal - monthlyTotal;

    var annualTotal;
    if (vacationMode === 'vacationMonth' && !hourlyMode) {
      annualTotal = fullMonthlyTotal * (12 - vacationMonths) + monthlyTotal * vacationMonths +
        regularBonusAnnual + holidayPayAnnual;
    } else {
      annualTotal = monthlyTotal * 12 + regularBonusAnnual + holidayPayAnnual;
    }
    var monthlyAverage = Math.round(annualTotal / 12);
    var bonusMonthPay = monthlyTotal + regularBonusHalf;
    var holidayMonthPay = monthlyTotal + holidayPayHalf;

    if (hourlyMode) {
      // 월급제 미적용(시급제·생활임금): 월급 항목은 0원으로 두고 안내만 한다
      basicProrated = 0; basicPay = 0; seniorityAllowance = 0; familyAllowance = 0;
      mealAllowance = 0; fullMonthlyTotal = 0; monthlyTotal = 0; vacationDiff = 0;
      regularBonusAnnual = 0; regularBonusHalf = 0; holidayPayAnnual = 0; holidayPayHalf = 0;
      annualTotal = 0; monthlyAverage = 0; bonusMonthPay = 0; holidayMonthPay = 0;
      seniorityAllowance = 0;
    }

    // ------------------------------------------------------------ 확인할 점
    if (hourlyMode) {
      warnings.push({
        label: '월급제 미적용 — 시급제(생활임금)',
        detail: (hourlyReason === 'under15'
          ? '주 소정근로시간 ' + numText(weeklyHours, 2) + '시간은 15시간 미만(초단시간)입니다. '
          : '계약기간이 1개월 미만입니다. ') +
          '주 15시간 미만이거나 계약기간 1개월 미만이면 월급제(각종수당) 대신 시급제로 생활임금 시간급을 적용합니다. ' +
          RULES.livingWageNote + '입니다(기관 2026.1.1.·학교 2026.3.1. 적용, 2025년 12,500원). ' +
          '생활임금은 시도교육청마다 다르므로 소속 교육청 공고를 확인하세요.'
      });
    }
    if (weeklyCapped) {
      warnings.push({
        label: '주 40시간 초과 → 40시간 기준',
        detail: '단시간 비례는 통상 근로자(주 소정근로시간 40시간) 기준으로 계산하므로 입력한 주 소정근로시간을 40시간으로 보정했습니다.'
      });
    }
    if (isPartTime) {
      warnings.push({
        label: '단시간 근로자 — 주 소정근로시간 비례',
        detail: '주 소정근로시간 ' + numText(weeklyHours, 2) + '시간 ÷ 40시간 = ' + numText(prorationPct, 1) + '%로 ' +
          '기본급·근속수당·정기상여금을 비례 지급하고, 정액급식비·명절휴가비·가족수당·맞춤형복지비는 전액 지급합니다' +
          '(경기도교육청 2026, 2018.9.1. 이후 새로 지급대상이 되는 단시간 근로자 기준). 시도별로 비례·전액 항목이 다를 수 있습니다.'
      });
    }
    if (years < 1) {
      warnings.push({
        label: '근속수당 미지급 — 만 1년 미만',
        detail: '근속수당은 1개월 이상 계속근로하는 근로자 중 근속연수(전임경력 포함)가 만 1년 이상인 자에게 지급합니다. 만 1년이 되는 달부터 지급됩니다.'
      });
    }
    if (seniorityCapped) {
      warnings.push({
        label: '근속수당 만 24년 상한',
        detail: '근속수당은 급간 월 41,000원, 상한 만 24년(월 984,000원)입니다. 만 24년을 넘는 연수는 반영하지 않았습니다.'
      });
    }
    if (vacationMode === 'vacationMonth') {
      warnings.push({
        label: '방학 포함 달 — 일할계산',
        detail: '방학 중 비근무자의 방학기간이 속한 달은 기본급·정액급식비를 일할계산(기본급 및 해당수당 × (근로일+주휴일+유급휴일) ÷ 해당 월 유급일수)하고, ' +
          '근속수당·정기상여금·가족수당·명절휴가비·맞춤형복지비는 전액 지급합니다(경기도교육청 2026 기준). 방학 없는 달은 전액 지급됩니다. ' +
          '직무관련수당도 일할 대상이지만 직종별로 달라 이 계산기에는 넣지 않았고, 일할 대상 수당은 시도별로 다를 수 있습니다. ' +
          '연간 총액은 방학 포함 달 ' + vacationMonths + '개월을 가정한 참고값입니다.'
      });
    }
    if (vacationCapped) {
      warnings.push({
        label: '일할 대상 유급일수가 해당 월 유급일수보다 큼',
        detail: '일할계산 비율을 100%로 제한했습니다. (근로일+주휴일+유급휴일) ÷ 해당 월 유급일수를 다시 확인하세요.'
      });
    }
    if (vacationMode === 'none' && weeklyHours >= RULES.minWeeklyHours && !contractUnderMonth) {
      // 안내: 방학 중 비근무자 선택 시 일할계산
    }
    if (fam.childrenCapped || fam.otherCapped) {
      warnings.push({
        label: '부양가족 수 입력 상한',
        detail: '자녀는 최대 ' + RULES.maxChildren + '명, 그 외 부양가족은 최대 ' + RULES.maxOther + '명까지 반영했습니다.'
      });
    }
    warnings.push({
      label: '2027년 임금 미확정',
      detail: '2027년에 적용되는 교육공무직원 임금(기본급·수당)은 교육부·시도교육청과 전국학교비정규직연대회의 간 2026년 집단임금교섭이 2026-12-21 기준 타결되지 않아 확정되지 않았습니다. ' +
        '이 계산기는 2025년 단체(임금)협약(2026.2.11.)을 반영한 2026년 확정 기준으로만 계산하며, 확정되면 갱신합니다.'
    });
    warnings.push({
      label: '세전 금액 · 직무관련수당 제외',
      detail: '모든 금액은 세전 기준이고 4대보험료·소득세는 공제하지 않았습니다. 정액급식비 160,000원은 비과세 식대(월 20만원 한도) 범위 안입니다. ' +
        '직무관련수당·면허가산수당·위험수당·연장·야간·휴일근로수당·퇴직금·연차유급휴가 미사용수당은 포함하지 않았습니다.'
    });

    // ------------------------------------------------------------ 요건 체크
    var checks = [
      {
        key: 'weekly', label: '주 소정근로시간 15시간 이상 (월급제)', ok: weeklyHours >= RULES.minWeeklyHours,
        detail: '주 소정근로시간 ' + numText(weeklyHours, 2) + '시간' +
          (weeklyHours >= RULES.minWeeklyHours ? ' → 월급제 대상' : ' → 15시간 미만은 시급제(생활임금)')
      },
      {
        key: 'contract', label: '계약기간 1개월 이상 (월급제)', ok: !contractUnderMonth,
        detail: contractUnderMonth ? '계약기간 1개월 미만 → 월급제 미적용, 시급제(생활임금)' : '계약기간 1개월 이상 → 월급제 대상'
      },
      {
        key: 'seniority', label: '근속수당 요건 — 만 1년 이상', ok: years >= 1,
        detail: '근속연수(전임경력 포함) ' + years + '년' +
          (years >= 1 ? ' → ' + comma(seniorityFull) + '원' + (seniorityCapped ? ' (만 24년 상한)' : '')
            : ' → 만 1년 미만은 미지급')
      }
    ];

    return {
      ok: true, errors: errors, warnings: warnings, year: RULES.year,
      type: type, weeklyHours: weeklyHours, effWeeklyHours: effWeekly, weeklyCapped: weeklyCapped,
      contractUnderMonth: contractUnderMonth,
      hourlyMode: hourlyMode, hourlyReason: hourlyReason, livingWageGyeonggi: RULES.livingWageGyeonggi,
      years: years, yearsApplied: Math.min(years, RULES.seniorityCapYears), seniorityCapped: seniorityCapped,
      seniorityFull: seniorityFull, seniorityAllowance: seniorityAllowance,
      spouse: spouse, childrenCount: fam.childrenCount, otherCount: fam.otherCount,
      familyAllowance: familyAllowance,
      proration: proration, prorationPct: prorationPct,
      vacationMode: vacationMode, vacationRatio: vacationRatio, vacationPct: vacationPct,
      vacationMonths: vacationMonths, paidDays: paidDaysIn, monthDays: monthDaysIn,
      vacationDiff: vacationDiff,
      basicFull: basicFull, basicProrated: basicProrated, basicPay: basicPay,
      mealFull: mealFull, mealAllowance: mealAllowance,
      fullMonthlyTotal: fullMonthlyTotal, monthlyTotal: monthlyTotal,
      regularBonusAnnual: regularBonusAnnual, regularBonusHalf: regularBonusHalf,
      holidayPayAnnual: holidayPayAnnual, holidayPayHalf: holidayPayHalf,
      welfarePoints: RULES.welfarePoints,
      annualTotal: annualTotal, monthlyAverage: monthlyAverage,
      bonusMonthPay: bonusMonthPay, holidayMonthPay: holidayMonthPay,
      checks: checks, compareWeekly: [], compareTypes: [], yearRows: yearRows()
    };
  }

  /* compareWeekly·compareTypes는 computeCore와 분리해 표를 밖에서도 뽑을 수 있게 둔다. */
  function compute(input) {
    var r = computeCore(input);
    if (!r.ok) return r;
    r.compareWeekly = compareWeekly({
      type: r.type, years: r.years, spouse: r.spouse,
      children: r.childrenCount, otherDependents: r.otherCount
    });
    r.compareTypes = compareTypes({
      years: r.years, spouse: r.spouse, children: r.childrenCount, otherDependents: r.otherCount,
      weeklyHours: r.hourlyMode ? RULES.fullWeeklyHours : r.effWeeklyHours
    });
    return r;
  }

  function compareWeekly(opts) {
    var o = opts || {};
    var baseOpts = {
      type: toNum(o.type, 2) === 1 ? 1 : 2, contractUnderMonth: false,
      years: o.years == null ? 2 : o.years, spouse: o.spouse, children: o.children, otherDependents: o.otherDependents
    };
    return WEEKLY_TABLE.map(function (h) {
      var x = computeCore(merge(baseOpts, { weeklyHours: h, vacationMode: 'none' }));
      return {
        weeklyHours: h, prorationPct: roundTo(h / RULES.fullWeeklyHours * 100, 1),
        monthlyTotal: x.monthlyTotal, annualTotal: x.annualTotal,
        basicPay: x.basicPay, seniorityAllowance: x.seniorityAllowance
      };
    });
  }

  function compareTypes(opts) {
    var o = opts || {};
    var baseOpts = {
      contractUnderMonth: false, years: o.years == null ? 2 : o.years, spouse: o.spouse,
      children: o.children, otherDependents: o.otherDependents,
      weeklyHours: o.weeklyHours == null ? RULES.fullWeeklyHours : o.weeklyHours
    };
    return [1, 2].map(function (t) {
      var x = computeCore(merge(baseOpts, { type: t, vacationMode: 'none' }));
      return {
        type: t, basePay: x.basicPay, seniorityAllowance: x.seniorityAllowance,
        monthlyTotal: x.monthlyTotal, annualTotal: x.annualTotal
      };
    });
  }

  function yearTable() {
    return yearRows();
  }

  return {
    compute: compute,
    compareWeekly: compareWeekly,
    compareTypes: compareTypes,
    basePayFor: basePayFor,
    seniorityMonthlyFor: seniorityMonthlyFor,
    childrenAllowance: childrenAllowance,
    familyAllowanceFor: familyAllowanceFor,
    yearRows: yearRows,
    yearTable: yearTable,
    seniorityTable: seniorityTable,
    tongsangExample: tongsangExample,
    tongsangExampleFeb: tongsangExampleFeb,
    RULES: RULES,
    WEEKLY_TABLE: WEEKLY_TABLE,
    SENIORITY_YEARS: SENIORITY_YEARS
  };
});
