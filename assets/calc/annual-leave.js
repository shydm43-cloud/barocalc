/* 연차수당(연차유급휴가 미사용수당) 계산 — 발생 연차 자동 산정 + 통상임금 환산
   근거(2026-12-20 국가법령정보센터·대법원·고용노동부 원문 대조):
     · 근로기준법 [시행 2026. 12. 10.] [법률 제21784호]
         제60조① 1년간 80% 이상 출근 15일, ② 1년 미만·80% 미만은 1개월 개근 시 1일,
         ④ 3년 이상 계속근로자는 최초 1년을 초과하는 매 2년마다 1일 가산(총 25일 한도),
         ⑤ 휴가 기간 임금은 취업규칙 등이 정하는 통상임금 또는 평균임금,
         ⑦ 1년간(1년 미만 근로자는 최초 1년의 근로가 끝날 때까지) 행사하지 않으면 소멸 — 사용자 귀책사유 예외
         제61조 연차 유급휴가의 사용 촉진(① 1년 이상, ② 1년 미만 — 서면 촉구·서면 통보)
         제18조③ 4주 평균 1주 소정근로시간 15시간 미만이면 제60조 미적용
         제36조 퇴직 시 14일 이내 금품 청산, 제37조·시행령 제17조 지연이자 연 20%,
         제49조 임금채권 시효 3년
     · 근로기준법 시행령 [시행 2026. 12. 8.] [대통령령 제36906호]
         제6조 통상임금 정의와 시간급·일급 환산(②4호 월급은 월 통상임금 산정 기준시간 수로 나눈 금액,
         ②5호 일·주·월 외 일정기간 임금은 준용, ③ 일급은 시간급 × 1일의 소정근로시간 수),
         제7조의2③ 연차 적용 여부의 상시근로자 수 산정(사유 발생일 전 1년 계속 5명 이상)
     · 대법원 2021. 10. 14. 선고 2021다227100 — 1년 기간제 근로자의 연차는 최대 11일.
       15일 연차는 1년간의 근로를 마친 다음 날(366일째)에도 근로관계가 있어야 발생.
       고용노동부 행정해석 변경(2021. 12. 16.) — 정규직도 같고, 1개월 월차도 그 달이 끝난 다음 날 재직 필요.
     · 대법원 2022다245419 — 1년 초과 2년 이하 근로 시 월차 11일 + 1년차 15일 = 최대 26일.
     · 대법원 2024. 12. 19. 선고 2020다247190 전원합의체 — 통상임금의 개념적 징표에서 '고정성' 제외.
       재직조건부·소정근로일수 이내 근무일수 조건부 정기상여금도 통상임금. 2024. 12. 19. 이후의
       통상임금 산정부터 적용. 고용노동부 「통상임금 노사지도 지침」 개정(2025. 2. 6.).
     · 소득세법 제20조①1호(근로소득), 제134조①(간이세액표 원천징수),
       지방세법 제103조의13①(소득세의 10% 지방소득세), 소득세법 제12조(비과세 아님)
     · 2026. 6. 9. 공포 법률 제21784호(2027. 6. 10. 시행) — 제60조 제5항 시간 단위 분할 청구 신설
   세후는 선택한 한계세율 + 지방소득세(소득세의 10%)만 뺀 참고값이다. 실제 원천징수는 그 달 급여와
   합산한 간이세액표, 최종 세액은 연말정산으로 정해지고 4대보험료도 함께 늘어날 수 있다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcAnnualLeave = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DAY = 86400000;

  function toInt(v, dflt) {
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return n;
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function daysInMonth(y, m) {
    return new Date(Date.UTC(y, m, 0)).getUTCDate();
  }

  // 'YYYY-MM-DD' → {y, m, d}. 형식이 틀리거나 없는 날짜면 null
  function parseDate(s) {
    if (s === null || s === undefined) return null;
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s).trim());
    if (!m) return null;
    var y = parseInt(m[1], 10), mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    if (mo < 1 || mo > 12 || d < 1 || d > daysInMonth(y, mo)) return null;
    return { y: y, m: mo, d: d };
  }

  function fmt(p) { return p.y + '-' + pad2(p.m) + '-' + pad2(p.d); }

  function serial(p) { return Math.round(Date.UTC(p.y, p.m - 1, p.d) / DAY); }

  function fromSerial(n) {
    var dt = new Date(n * DAY);
    return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
  }

  function addDays(p, n) { return fromSerial(serial(p) + n); }

  // 월 단위 가감 — 해당 월에 같은 날이 없으면 그 달의 말일(민법 제160조③)
  function addMonths(p, n) {
    var total = p.y * 12 + (p.m - 1) + n;
    var y = Math.floor(total / 12);
    var m = ((total % 12) + 12) % 12 + 1;
    var d = Math.min(p.d, daysInMonth(y, m));
    return { y: y, m: m, d: d };
  }

  function addYears(p, n) { return addMonths(p, n * 12); }

  function strAddDays(s, n) { var p = parseDate(s); return p ? fmt(addDays(p, n)) : ''; }
  function strAddMonths(s, n) { var p = parseDate(s); return p ? fmt(addMonths(p, n)) : ''; }

  // 완료한 근속연수 k(1년 이상)일 때 그 연차연도에 발생하는 법정 연차 일수
  // 제60조①·④: 1년차 15일에서 시작해 최초 1년을 초과하는 매 2년마다 1일 가산, 25일 한도
  function entitledDays(serviceYears) {
    var k = Math.floor(toInt(serviceYears, 0));
    if (k < 1) return 0;
    var d = 15 + Math.floor((k - 1) / 2);
    return d > 25 ? 25 : d;
  }

  // 입사일~기준일의 계속근로 기간
  function serviceInfo(hireDate, baseDate) {
    var hire = typeof hireDate === 'string' ? parseDate(hireDate) : hireDate;
    var base = typeof baseDate === 'string' ? parseDate(baseDate) : baseDate;
    if (!hire || !base) return { ok: false };
    var totalDays = serial(base) - serial(hire) + 1;
    if (totalDays < 1) return { ok: false, totalDays: totalDays };
    var years = 0;
    while (serial(addMonths(hire, 12 * (years + 1))) <= serial(base)) years++;
    var months = 0;
    while (months < 12 && serial(addMonths(hire, 12 * years + months + 1)) <= serial(base)) months++;
    var firstAnn = addMonths(hire, 12);
    return {
      ok: true,
      hire: fmt(hire),
      base: fmt(base),
      totalDays: totalDays,
      years: years,
      months: months,
      firstAnniversary: fmt(firstAnn),
      dayBeforeFirstAnniversary: fmt(addDays(firstAnn, -1)),
      label: years > 0 ? (years + '년 ' + months + '개월') : (months > 0 ? months + '개월' : totalDays + '일')
    };
  }

  // 발생 연차 자동 계산
  //  opts: { weeklyHours(기본 40), attendance80(기본 true), overrideDays(0이면 자동) }
  function entitlement(hireDate, baseDate, opts) {
    opts = opts || {};
    var svc = serviceInfo(hireDate, baseDate);
    var out = {
      applicable: false, under1Year: false, days: 0, autoDays: 0, override: false,
      serviceYears: 0, serviceMonths: 0, totalDays: 0, monthlyDays: 0, annualDays: 0,
      addedDays: 0, year1Monthly: 11, attendance80: true, reason: '',
      leaveYearStart: '', leaveYearEnd: '', firstAnniversary: '', nextAccrual: '',
      boundary: '', capped: false
    };
    if (!svc.ok) { out.reason = 'invalid'; return out; }
    var hire = parseDate(svc.hire), base = parseDate(svc.base);
    var weekly = opts.weeklyHours === undefined || opts.weeklyHours === null || opts.weeklyHours === ''
      ? 40 : Math.max(0, toInt(opts.weeklyHours, 40));
    var attendance80 = opts.attendance80 !== false && opts.attendance80 !== 0 && opts.attendance80 !== 'false';
    out.serviceYears = svc.years;
    out.serviceMonths = svc.months;
    out.totalDays = svc.totalDays;
    out.attendance80 = attendance80;
    out.firstAnniversary = svc.firstAnniversary;

    if (weekly < 15) {
      out.reason = 'under15hours';
      // 회사 규정으로 별도 부여(직접 입력)하면 그 일수로 계산
      var ov0 = Math.max(0, Math.floor(toInt(opts.overrideDays, 0)));
      if (ov0 > 0) { out.applicable = true; out.override = true; out.days = ov0; out.autoDays = 0; out.reason = 'manual'; }
      return out;
    }
    out.applicable = true;

    var ann = addMonths(hire, 12);
    if (serial(base) < serial(ann)) {
      // 1년 미만(또는 1년 되는 날에 재직하지 않은 경우): 1개월 개근 1일, 최대 11일
      out.under1Year = true;
      var n = 0;
      for (var i = 1; i <= 11; i++) {
        if (serial(addMonths(hire, i)) <= serial(base)) n++;
      }
      out.monthlyDays = n;
      out.autoDays = n;
      out.leaveYearStart = svc.hire;
      out.leaveYearEnd = svc.dayBeforeFirstAnniversary;
      out.nextAccrual = n < 11 ? fmt(addMonths(hire, n + 1)) : '';
      if (svc.base === svc.dayBeforeFirstAnniversary) out.boundary = 'day_before_1y';
      else if (n === 0) out.boundary = 'first_month';
    } else {
      // 1년 이상: 가장 최근에 채운 1년의 기념일(입사일 기준 연차연도 시작)
      var k = svc.years; // 완료한 근속연수 (>=1)
      out.serviceYears = k;
      var yStart = addMonths(hire, 12 * k);
      out.leaveYearStart = fmt(yStart);
      out.leaveYearEnd = fmt(addDays(addMonths(hire, 12 * (k + 1)), -1));
      out.year1Monthly = 11;
      if (attendance80) {
        out.annualDays = entitledDays(k);
        out.addedDays = out.annualDays - 15;
        out.capped = out.annualDays === 25 && k >= 21;
        out.autoDays = out.annualDays;
      } else {
        // 1년간 80% 미만 출근: 그 해에도 1개월 개근 시 1일(최대 11일)
        var c = 0;
        for (var j = 1; j <= 11; j++) {
          if (serial(addMonths(yStart, j)) <= serial(base)) c++;
        }
        out.monthlyDays = c;
        out.autoDays = c;
      }
    }

    var ov = Math.max(0, Math.floor(toInt(opts.overrideDays, 0)));
    if (ov > 0) {
      out.override = true;
      out.days = ov;
      out.reason = 'manual';
    } else {
      out.days = out.autoDays;
      out.reason = out.under1Year ? 'under1y' : (attendance80 ? 'annual' : 'attendance_under80');
    }
    return out;
  }

  // 통상임금 환산 — 시행령 제6조
  //  opts: { monthlyWage, annualBonus, includeBonus, weeklyHours(40), dailyHours(8), monthlyHours(0=자동) }
  function wage(o) {
    o = o || {};
    var monthlyWage = Math.max(0, toInt(o.monthlyWage, 0));
    var annualBonus = Math.max(0, toInt(o.annualBonus, 0));
    var includeBonus = o.includeBonus === true || o.includeBonus === 1 || o.includeBonus === 'true';
    var weeklyHours = (o.weeklyHours === undefined || o.weeklyHours === null || o.weeklyHours === '')
      ? 40 : Math.max(0, toInt(o.weeklyHours, 40));
    var dailyHours = (o.dailyHours === undefined || o.dailyHours === null || o.dailyHours === '')
      ? 8 : Math.max(0, toInt(o.dailyHours, 8));
    // 주휴시간: 1일 소정근로시간과 주 소정근로시간÷5 중 작은 값 (40시간·8시간 → 8시간)
    var weeklyHoliday = weeklyHours > 0 ? Math.min(dailyHours, weeklyHours / 5) : 0;
    // 월 통상임금 산정 기준시간 수 = (주 소정근로시간 + 주휴시간) × 365 ÷ 7 ÷ 12 → 반올림 (40·8 → 209)
    var monthlyAuto = weeklyHours > 0 ? Math.round((weeklyHours + weeklyHoliday) * 365 / 7 / 12) : 0;
    var monthlyInput = Math.max(0, toInt(o.monthlyHours, 0));
    var monthlyHours = monthlyInput > 0 ? monthlyInput : monthlyAuto;
    var bonusMonthly = includeBonus ? annualBonus / 12 : 0;
    var monthlyTotal = monthlyWage + bonusMonthly;
    var hourlyRaw = monthlyHours > 0 ? monthlyTotal / monthlyHours : 0;
    var dailyRaw = hourlyRaw * dailyHours;
    return {
      monthlyWage: monthlyWage,
      annualBonus: annualBonus,
      includeBonus: includeBonus,
      bonusMonthly: bonusMonthly,
      monthlyTotal: monthlyTotal,
      weeklyHours: weeklyHours,
      weeklyHoliday: weeklyHoliday,
      dailyHours: dailyHours,
      monthlyAuto: monthlyAuto,
      monthlyHours: monthlyHours,
      monthlyHoursInput: monthlyInput,
      monthlyHoursAuto: monthlyInput <= 0,
      hourlyRaw: hourlyRaw,
      hourlyRounded: Math.round(hourlyRaw),
      dailyRaw: dailyRaw,
      dailyWage: Math.round(dailyRaw)
    };
  }

  var PROMO_LABEL = { none: '서면 촉구·통보 없음', urge: '1차 서면 촉구만 (2차 통보 없음)', both: '서면 촉구 + 서면 통보 모두' };

  function compute(o) {
    o = o || {};
    var warnings = [];
    var errors = [];
    var hireStr = o.hireDate === undefined || o.hireDate === null ? '' : String(o.hireDate);
    var baseStr = o.baseDate === undefined || o.baseDate === null ? '' : String(o.baseDate);
    var hire = parseDate(hireStr), base = parseDate(baseStr);

    var usedDays = Math.max(0, toInt(o.usedDays, 0));
    var taxRate = Math.max(0, Math.min(40, toInt(o.taxRate, 0)));
    var promotion = o.promotion === 'urge' || o.promotion === 'both' ? o.promotion : 'none';
    var dailyOverride = Math.max(0, toInt(o.dailyOverride, 0));

    var result = {
      ok: false, errors: errors, warnings: warnings,
      service: { ok: false }, entitlement: entitlement('', '', {}), wage: wage(o),
      usedDays: usedDays, unusedDays: 0, dailyWage: 0, dailyOverride: dailyOverride,
      dailySource: '통상임금', gross: 0, exempt: false, promotion: promotion,
      promotionLabel: PROMO_LABEL[promotion], payable: 0,
      taxRate: taxRate, incomeTax: 0, localTax: 0, net: 0,
      dueDate: '', limitDate: ''
    };

    if (!hire || !base) {
      errors.push('입사일과 기준일을 YYYY-MM-DD 형식의 올바른 날짜로 입력하세요.');
      return result;
    }
    var svc = serviceInfo(hire, base);
    if (!svc.ok) {
      errors.push('기준일이 입사일보다 앞섭니다. 기준일(오늘 또는 퇴직일)을 다시 확인하세요.');
      result.service = { ok: false };
      return result;
    }
    result.ok = true;
    result.service = svc;
    result.dueDate = fmt(addDays(base, 14));        // 제36조: 퇴직일(기준일)부터 14일 이내
    result.limitDate = fmt(addYears(base, 3));      // 제49조: 임금채권 3년 시효

    var ent = entitlement(hire, base, {
      weeklyHours: o.weeklyHours, attendance80: o.attendance80, overrideDays: o.overrideDays
    });
    result.entitlement = ent;

    var w = wage(o);
    result.wage = w;
    if (dailyOverride > 0) {
      result.dailyWage = Math.round(dailyOverride);
      result.dailySource = '직접 입력(평균임금 등)';
    } else {
      result.dailyWage = w.dailyWage;
      result.dailySource = '통상임금';
    }

    var unused = Math.max(0, ent.days - usedDays);
    result.unusedDays = unused;
    var gross = Math.round(result.dailyWage * unused);
    result.gross = gross;

    // 제61조 — 서면 촉구와 서면 통보를 모두 마쳐 근로자가 쓰지 않아 소멸하면 보상 의무 없음
    var exempt = promotion === 'both' && unused > 0;
    result.exempt = exempt;
    result.payable = exempt ? 0 : gross;

    var incomeTax = Math.round(result.payable * taxRate / 100);
    var localTax = Math.round(incomeTax * 0.1);
    result.incomeTax = incomeTax;
    result.localTax = localTax;
    result.net = result.payable - incomeTax - localTax;

    // ------------------------------------------------------------ 확인할 점
    if (ent.reason === 'under15hours') {
      warnings.push({ label: '주 15시간 미만', detail: '4주 평균 1주 소정근로시간이 15시간 미만이면 연차유급휴가 규정이 적용되지 않습니다(근로기준법 제18조③). 회사가 규정으로 따로 주는 연차가 있다면 발생 연차에 직접 입력하세요.' });
    }
    if (!ent.under1Year && ent.applicable && ent.attendance80 === false) {
      warnings.push({ label: '출근율 80% 미만', detail: '1년간 출근율이 80% 미만이면 그 해에는 15일 대신 1개월 개근 시 1일(최대 11일)만 발생합니다(제60조②). 업무상 재해·임신 중 휴가·육아휴직·육아기 단축시간 등은 출근한 것으로 봅니다(제60조⑥).' });
    }
    if (ent.applicable && ent.under1Year && ent.boundary === 'day_before_1y') {
      warnings.push({ label: '365일 vs 366일', detail: '기준일이 1년 되는 날(' + svc.firstAnniversary + ')의 전날입니다. 다음 날에도 근로관계가 있어야 15일 연차가 발생합니다(대법원 2021다227100). 1년 되는 날에 퇴직하면 1년차 월차(최대 11일)만 청구할 수 있고, 15일·가산 연차는 발생하지 않습니다.' });
    }
    if (ent.override && ent.days > 25) {
      warnings.push({ label: '법정 상한 25일 초과', detail: '근로기준법 제60조④의 가산휴가 포함 상한은 25일입니다. 회사가 취업규칙·약정으로 더 준다면 그 일수대로 계산됩니다.' });
    }
    if (usedDays > ent.days && ent.days > 0) {
      warnings.push({ label: '사용 일수가 발생 일수보다 많음', detail: '사용 연차가 발생 연차보다 많아 미사용 일수를 0일로 계산했습니다. 지난해에서 이월된 연차 등이 있다면 발생 연차에 직접 입력하세요.' });
    }
    if (promotion === 'urge' && unused > 0) {
      warnings.push({ label: '사용촉진 1차 촉구만', detail: '서면 촉구(1차)만으로는 보상 의무가 면제되지 않습니다. 근로자가 10일 안에 사용 시기를 정하지 않았으면 연차연도가 끝나기 2개월 전까지(1년 미만은 1개월 전까지) 사용자가 사용 시기를 정해 서면 통보(2차)까지 마쳐야 합니다(제61조①2호·②2호).' });
    }
    if (promotion === 'both' && unused > 0) {
      warnings.push({ label: '사용촉진 적법 — 지급 의무 없음', detail: '서면 촉구와 서면 통보를 모두 마쳤고 근로자가 쓰지 않아 소멸했다면 보상 의무가 없습니다(제61조). 다만 기한(6개월 전 기준 10일 이내 촉구 → 2개월 전까지 통보, 1년 미만은 3개월 전 → 1개월 전)과 서면 요건을 지키지 않았거나, 통보한 날 근로자가 출근해 일했다면 면제되지 않을 수 있습니다.' });
    }
    if (ent.applicable && !ent.under1Year && !ent.override && ent.attendance80 !== false && ent.addedDays > 0) {
      // 가산 안내는 아래 notes에 상시 표시하므로 warning은 생략
    }
    return result;
  }

  return {
    compute: compute,
    entitlement: entitlement,
    serviceInfo: serviceInfo,
    wage: wage,
    entitledDays: entitledDays,
    parseDate: parseDate,
    addDays: addDays,
    addMonths: addMonths,
    strAddDays: strAddDays,
    strAddMonths: strAddMonths,
    PROMO_LABEL: PROMO_LABEL
  };
});
