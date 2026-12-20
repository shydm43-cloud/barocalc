/* 조기재취업수당 계산 엔진 — 고용보험법 제64조(조기재취업 수당)·제49조(대기기간)·제107조(소멸시효),
   같은 법 시행령 제84조(지급기준)·제85조(금액)·제86조(청구), 시행규칙 제108조(관련 사업주 범위),
   고용노동부고시 제2026-71호(2026. 11. 1. 시행 — 지급제외 임금액 월 3,000,000원),
   고용노동부고시 제2024-60호(2025. 1. 1. ~ 2027. 12. 31. — 종전 월 5,740,000원),
   고용보험법 시행령 제68조·제45조·제46조·제50조 별표 1(2026년 이직자 상한 68,100원·하한 66,048원).

   2026-12-20 국가법령정보센터·고용노동부 원문 대조:
     · 법 제64조① — 수급자격자가 안정된 직업에 재취직하거나 스스로 영리를 목적으로 하는 사업을
       영위하는 경우로서 대통령령으로 정하는 기준에 해당하면 지급(외국인근로자 제외)
     · 법 제64조② — 재취업·사업개시일 이전 2년 내 조기재취업수당을 받은 사실이 있으면 지급하지 않음
       (시행령 제84조② "2년")
     · 법 제64조③·시행령 제85조① — 금액 = 구직급여일액 × 미지급일수 × 2분의 1
     · 법 제64조④ — 수당 금액 ÷ 구직급여일액 일수만큼 구직급여를 받은 것으로 봄
     · 시행령 제84조① — 실업의 신고일부터 14일이 지난 후 재취업한 수급자격자가 재취업한 날의
       전날을 기준으로 소정급여일수를 2분의 1 이상 남기고 재취업한 경우로서
       1호 12개월 이상 계속 고용(이직일 당시 65세 이상 — 65세 전부터 65세가 될 때까지 피보험자격
           유지 — 은 6개월 이상 계속 고용될 것으로 직업안정기관의 장이 인정하는 경우)
          단서: 가. 최후 이직 사업주·관련 사업주(시행규칙 제108조: 합병·분할·사업 양수) 재고용
                나. 실업 신고일 이전 채용 약속 사업주에 고용
                다. 공무원 채용(가입대상 공무원은 제외)
                라. 고용노동부장관이 고시하는 임금액 이상(고시 제2026-71호 월 3,000,000원)
                마. 승선근무예비역·전문연구요원·산업기능요원
       2호 12개월 이상 계속 사업 영위(65세 이상 특례 6개월) — 임금 기준 없음
     · 시행령 제86조② — 청구서는 재취직·사업 시작일부터 12개월 이후 제출. 다만 이직일 당시
       65세 이상인 사람은 그날부터 제출할 수 있음
     · 시행규칙 제108조① — 관련 사업주 = 최종 이직 당시 사업주와 합병·분할되거나 그 사업을
       넘겨받은 사업주
     · 시행규칙 제109조 — 청구서 별지 제97호서식, 재직증명서·임금명세서 등
     · 법 제49조① — 실업 신고일부터 계산하여 7일간 대기기간(구직급여 미지급)
     · 법 제107조①2호 — 취업촉진 수당을 지급받을 권리는 3년간 행사하지 않으면 시효 소멸
     · 시행령 제68조① — 2026. 1. 1. 이후 이직자 기초일액 상한 113,500원·1일 상한 68,100원
       하한 66,048원 = 2026년 최저임금 10,320원 × 80% × 8시간 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcEarlyReemployment = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DAY = 86400000;

  // 2026. 1. 1. 이후 이직자 구직급여 상한·하한 (시행령 제68조, 2026년 최저임금 10,320원)
  var CAP = { baseDaily: 113500, daily: 68100, minDaily: 66048 };

  // 조기재취업수당 지급제외 임금액 고시
  var WAGE_LIMIT_NEW = 3000000;   // 고용노동부고시 제2026-71호 (2026. 11. 1. 시행, 2029. 10. 31.까지)
  var WAGE_LIMIT_OLD = 5740000;   // 고용노동부고시 제2024-60호 (2025. 1. 1. ~ 2027. 12. 31.)
  var GOSI_NEW_FROM = '2026-11-01';   // 이 날짜 이후 "수급자격 인정 신청"부터 300만원
  var GOSI_OLD_FROM = '2024-01-01';   // 이 날짜 이후 신청부터 574만원 기준(종전 신청자는 기준 없음)

  function toInt(v, dflt) {
    if (v === null || v === undefined || v === '') return dflt;
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return n;
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function daysInMonth(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }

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

  // 월 단위 가감 — 해당 월에 같은 날이 없으면 그 달의 말일
  function addMonths(p, n) {
    var total = p.y * 12 + (p.m - 1) + n;
    var y = Math.floor(total / 12);
    var m = ((total % 12) + 12) % 12 + 1;
    var d = Math.min(p.d, daysInMonth(y, m));
    return { y: y, m: m, d: d };
  }

  function strAddDays(s, n) { var p = parseDate(s); return p ? fmt(addDays(p, n)) : ''; }
  function strAddMonths(s, n) { var p = parseDate(s); return p ? fmt(addMonths(p, n)) : ''; }

  // 소정급여일수 — 고용보험법 제50조·별표 1 (2019. 10. 1. 이후 이직자)
  function benefitDays(years, senior) {
    var y = Math.max(0, Number(years) || 0);
    if (y < 1) return 120;
    if (y < 3) return senior ? 180 : 150;
    if (y < 5) return senior ? 210 : 180;
    if (y < 10) return senior ? 240 : 210;
    return senior ? 270 : 240;
  }

  // 지급제외 대상 임금액 고시 — 실업 신고일(수급자격 인정 신청일)로 적용 고시를 가른다.
  //  고시 제2026-71호 부칙 제2조: 시행 후 법 제43조①에 따라 구직급여 수급자격 인정을 신청한 사람부터.
  function wageLimitOf(reportDate) {
    var p = typeof reportDate === 'string' ? parseDate(reportDate) : reportDate;
    if (!p) return { ok: false, limit: 0, gosi: '', label: '', appliesTo: '' };
    var s = fmt(p);
    if (s >= GOSI_NEW_FROM) {
      return {
        ok: true, limit: WAGE_LIMIT_NEW, gosi: '고용노동부고시 제2026-71호',
        label: '월 3,000,000원 이상', appliesTo: '2026. 11. 1. 이후 구직급여 수급자격 인정 신청자 (2029. 10. 31.까지 유효)'
      };
    }
    if (s >= GOSI_OLD_FROM) {
      return {
        ok: true, limit: WAGE_LIMIT_OLD, gosi: '고용노동부고시 제2024-60호',
        label: '월 5,740,000원 이상', appliesTo: '2024. 1. 1. ~ 2026. 10. 31. 수급자격 인정 신청자'
      };
    }
    return {
      ok: true, limit: 0, gosi: '',
      label: '임금 기준 없음', appliesTo: '2024. 1. 1. 전 수급자격 인정 신청자 (종전 기준 — 14일·임금 기준 없음)'
    };
  }

  // 1일 구직급여 추정 — 직접 입력이 있으면 그 금액, 없으면 이직 전 3개월 평균 월급으로 추정
  //  기초일액 = 3개월 임금총액 ÷ 그 기간 총일수(89~92일), × 60%, 상한 68,100·하한 66,048(8시간 기준)
  function dailyOf(o) {
    o = o || {};
    var direct = Math.max(0, toInt(o.dailyDirect, 0));
    var monthlyWage = Math.max(0, toInt(o.monthlyWage, 0));
    var periodDays = Math.max(1, Math.min(93, Math.round(toInt(o.periodDays, 92))));
    var hourPerDay = Math.max(1, Math.min(8, Math.round(toInt(o.hourPerDay, 8))));
    var wages3 = monthlyWage * 3;
    var avgDaily = wages3 / periodDays;
    var baseDaily = Math.min(avgDaily, CAP.baseDaily);
    var raw = baseDaily * 0.6;
    var minDaily = CAP.minDaily / 8 * hourPerDay;
    var est = Math.floor(Math.min(CAP.daily, Math.max(minDaily, raw)));
    var applied;
    if (raw >= CAP.daily) applied = '상한';
    else if (raw <= minDaily) applied = '하한';
    else applied = '평균임금 60%';
    var daily = direct > 0 ? Math.floor(direct) : est;
    var out = {
      direct: direct, monthlyWage: monthlyWage, periodDays: periodDays, hourPerDay: hourPerDay,
      wages3: wages3, avgDaily: avgDaily, baseDaily: baseDaily, raw: raw, minDaily: minDaily,
      capDaily: CAP.daily, est: est, estApplied: applied, daily: daily,
      applied: direct > 0 ? '직접 입력(수급자격증)' : applied
    };
    return out;
  }

  var REASON_LABEL = {
    day14: '실업 신고일부터 14일이 지나지 않은 날 재취업',
    half: '재취업 전날 기준 소정급여일수의 1/2 미만 남음',
    rehired: '최후 이직 사업주(합병·분할·사업 양수 사업주 포함)에 재고용',
    promised: '실업 신고일 이전에 채용을 약속한 사업주에 고용',
    civil: '공무원으로 채용(별정직·임기제 등 고용보험 가입대상 공무원은 제외)',
    alt: '승선근무예비역·전문연구요원·산업기능요원으로 근무·복무',
    wage: '새 직장 월평균 임금이 고시 기준 이상',
    repeat: '재취업일 이전 2년 안에 조기재취업수당을 받은 적 있음',
    notworker: '근로자 외 수급자격(자영업자·예술인·노무제공자·외국인근로자)'
  };

  function compute(o) {
    o = o || {};
    var warnings = [];
    var errors = [];
    var findMode = o.findMode === 'days' ? 'days' : 'date';
    var reempType = o.reempType === 'self' ? 'self' : 'job';
    var senior65 = o.senior65 === true || o.senior65 === 1 || o.senior65 === 'true';
    var totalDays = Math.round(toInt(o.totalDays, 180));
    if (!(totalDays >= 1)) totalDays = 180;
    if (totalDays > 365) totalDays = 365;

    var result = {
      ok: false, errors: errors, warnings: warnings, findMode: findMode, reempType: reempType,
      reportDate: o.reportDate ? String(o.reportDate) : '', reempDate: o.reempDate ? String(o.reempDate) : '',
      daysSinceReport: 0, meets14: false, require14: true, firstEligibleDate: '',
      totalDays: totalDays, halfDays: totalDays / 2, receivedDays: 0, receivedFromDate: 0,
      remainingDays: 0, meetsHalf: false, exactHalf: false,
      daily: dailyOf(o), dailyWage: 0, remainingTotal: 0, calcAmount: 0, allowance: 0,
      ifLate: { remaining: 0, meetsHalf: false, allowance: 0, diff: 0 },
      qualified: false, reasons: [], reasonLabels: [],
      wageLimit: wageLimitOf(o.reportDate), newMonthlyWage: Math.max(0, toInt(o.newMonthlyWage, 0)),
      wageExcluded: false, senior65: senior65, requiredMonths: senior65 ? 6 : 12,
      claimOpenDate: '', expiryDate: '', claimNote: ''
    };

    var report = parseDate(o.reportDate), reemp = parseDate(o.reempDate);
    if (!report || !reemp) {
      errors.push('실업 신고일(수급자격 인정 신청일)과 재취업일을 YYYY-MM-DD 형식의 올바른 날짜로 입력하세요.');
      return result;
    }
    var ds = serial(reemp) - serial(report);
    if (ds < 0) {
      errors.push('재취업일이 실업 신고일보다 앞섭니다. 두 날짜를 확인하세요.');
      return result;
    }

    var repStr = fmt(report), reempStr = fmt(reemp);
    result.ok = true;
    result.reportDate = repStr;
    result.reempDate = reempStr;
    result.daysSinceReport = ds;

    // 14일 기준 — 2024. 1. 1. 이후 수급자격 인정 신청자부터 적용(시행령 부칙 2023. 12. 26.)
    result.require14 = repStr >= GOSI_OLD_FROM;
    result.firstEligibleDate = fmt(addDays(report, 15));
    result.meets14 = result.require14 ? ds >= 15 : true;

    // 받은 일수 — 날짜 계산: 재취업일 − 실업 신고일 − 대기기간 7일(신고일 포함, 제49조①)
    result.receivedFromDate = Math.max(0, ds - 7);
    var received;
    if (findMode === 'date') {
      received = result.receivedFromDate;
    } else {
      received = Math.max(0, Math.round(toInt(o.receivedDays, 0)));
    }
    result.receivedDays = received;

    var remaining = totalDays - received;
    result.remainingDays = Math.max(0, remaining);
    result.meetsHalf = remaining > 0 && remaining * 2 >= totalDays;
    result.exactHalf = remaining > 0 && remaining * 2 === totalDays;

    var d = dailyOf(o);
    result.daily = d;
    result.dailyWage = d.daily;
    result.remainingTotal = Math.floor(d.daily * result.remainingDays);
    result.calcAmount = result.meetsHalf ? Math.floor(d.daily * result.remainingDays / 2) : 0;

    // 하루 늦게 취업(받은 일수 1일 증가)했을 때
    var r2 = result.remainingDays - 1;
    var lateOk = r2 > 0 && r2 * 2 >= totalDays;
    var lateAmount = lateOk ? Math.floor(d.daily * r2 / 2) : 0;
    result.ifLate = {
      remaining: Math.max(0, r2), meetsHalf: lateOk,
      allowance: result.calcAmount > 0 ? lateAmount : 0,
      diff: result.calcAmount - (result.calcAmount > 0 ? lateAmount : 0)
    };

    // 지급 제외 사유
    var wl = result.wageLimit;
    if (reempType === 'job' && wl.limit > 0 && result.newMonthlyWage >= wl.limit) {
      result.wageExcluded = true;
    }

    var reasons = [];
    function addReason(code) { reasons.push(code); }

    if (!result.meets14) addReason('day14');
    if (!result.meetsHalf) addReason('half');
    if (reempType === 'job') {
      // 시행령 제84조①1호 단서는 ‘고용된 경우’에만 붙는다(2호 사업 영위에는 단서 없음).
      if (o.rehiredByPrev === true || o.rehiredByPrev === 1 || o.rehiredByPrev === 'true') addReason('rehired');
      if (o.promisedBefore === true || o.promisedBefore === 1 || o.promisedBefore === 'true') addReason('promised');
      if (o.civilServant === true || o.civilServant === 1 || o.civilServant === 'true') addReason('civil');
      if (o.altService === true || o.altService === 1 || o.altService === 'true') addReason('alt');
      if (result.wageExcluded) addReason('wage');
    }
    if (o.receivedWithin2Years === true || o.receivedWithin2Years === 1 || o.receivedWithin2Years === 'true') addReason('repeat');
    if (o.notWorkerType === true || o.notWorkerType === 1 || o.notWorkerType === 'true') addReason('notworker');

    result.reasons = reasons;
    result.reasonLabels = reasons.map(function (c) { return REASON_LABEL[c] || c; });
    result.qualified = reasons.length === 0;
    result.allowance = result.qualified ? result.calcAmount : 0;

    // 청구 가능일·시효
    if (senior65) {
      result.claimOpenDate = reempStr;
      result.claimNote = '65세 이상 특례 — 재취업일부터 청구서 제출 가능(시행령 제86조② 단서). 6개월 이상 계속 고용(사업 영위)될 것으로 직업안정기관의 장의 인정을 받아야 합니다.';
    } else {
      result.claimOpenDate = fmt(addMonths(reemp, 12));
      result.claimNote = '재취업일부터 12개월이 지난 뒤 청구(시행령 제86조② 본문) — 12개월 이상 계속 고용(사업 영위)을 채운 다음 제출';
    }
    result.expiryDate = fmt(addMonths(parseDate(result.claimOpenDate), 36));

    // ------------------------------------------------------------ 확인할 점(경고)
    if (result.require14) {
      if (ds === 14) {
        warnings.push({ label: '14일 경계 — 아직 미충족', detail: '실업 신고일부터 14일째 되는 날입니다. 시행령 제84조①은 신고일부터 14일이 지난 후 재취업을 요구하므로, 신고일 + 15일(' + result.firstEligibleDate + ')부터 충족으로 계산합니다. 경계일에 해당하면 관할 고용센터에 확인하세요.' });
      } else if (ds === 15) {
        warnings.push({ label: '14일 경계 — 첫 충족일', detail: '실업 신고일 + 15일(' + result.firstEligibleDate + ')에 재취업했습니다. “신고일부터 14일이 지난 후”의 첫날로 보아 충족으로 계산합니다. 경계일은 관할 고용센터에 확인하세요.' });
      }
    } else {
      warnings.push({ label: '2024. 1. 1. 전 수급자격 신청', detail: '2024. 1. 1. 전 수급자격 인정 신청자에게는 종전 기준(대기기간 7일 후 재취업·14일 요건 없음·임금 기준 없음·65세 특례 없음)이 적용됩니다. 이 계산기에는 현행 기준만 반영했습니다.' });
    }
    if (result.exactHalf) {
      warnings.push({ label: '절반 경계 — 딱 절반 남음', detail: '재취업 전날 기준 남은 일수가 소정급여일수의 정확히 1/2(' + result.remainingDays + '일)입니다. “2분의 1 이상”이므로 충족이지만 하루만 늦게 취업해 한 달 급여를 더 받으면 남은 일수가 ' + (result.remainingDays - 1) + '일이 되어 한 푼도 받지 못합니다.' });
    }
    if (!result.meetsHalf && result.ok) {
      warnings.push({ label: '남은 일수 1/2 미만 — 지급 대상 아님', detail: '재취업 전날 기준 남은 일수 ' + result.remainingDays + '일이 소정급여일수 ' + totalDays + '일의 1/2(' + result.halfDays + '일)에 못 미칩니다(시행령 제84조①). 받은 일수가 ' + totalDays + '일 중 ' + Math.floor(totalDays / 2) + '일을 넘지 않아야 합니다.' });
    }
    if (result.meetsHalf && result.ifLate && !result.ifLate.meetsHalf) {
      warnings.push({ label: '하루만 늦게 취업해도 0원', detail: '지금 재취업하면 남은 ' + result.remainingDays + '일로 ' + result.allowance.toLocaleString('en-US') + '원을 받지만, 하루 늦게 취업해 구직급여를 하루 더 받으면 남은 ' + result.ifLate.remaining + '일이 되어 1/2 요건을 못 채워 0원이 됩니다.' });
    }
    if (result.wageExcluded) {
      warnings.push({ label: '월평균 임금 기준 초과 — 지급 제외', detail: '새 직장의 12개월 월평균 임금 ' + result.newMonthlyWage.toLocaleString('en-US') + '원이 ' + wl.label + ' 기준(' + wl.gosi + ', ' + wl.appliesTo + ')에 해당합니다. 자영업 등 사업을 영위한 경우에는 이 임금 기준이 적용되지 않습니다.' });
    } else if (reempType === 'job' && wl.limit > 0 && result.newMonthlyWage > 0 && wl.limit - result.newMonthlyWage < 100000) {
      warnings.push({ label: '임금 기준에 가까움', detail: '새 직장 월평균 임금이 기준(' + wl.label + ')까지 ' + (wl.limit - result.newMonthlyWage).toLocaleString('en-US') + '원 남았습니다. 상여금·수당을 합친 12개월 세전 임금 총액 ÷ 12로 다시 확인하세요.' });
    } else if (reempType === 'job' && result.newMonthlyWage === 0) {
      warnings.push({ label: '새 직장 임금 미입력', detail: '새 직장의 월평균 임금(12개월 세전 임금 총액 ÷ 12)을 넣으면 ' + wl.label + ' 지급 제외 기준을 함께 판정합니다.' });
    }
    if (senior65) {
      warnings.push({ label: '65세 이상 특례 적용', detail: '이직일 당시 65세 이상이고 65세 전부터 65세가 될 때까지 피보험자격을 유지한 사람은 12개월 대신 6개월 이상 계속 고용(사업 영위)될 것으로 직업안정기관의 장의 인정을 받으면 받을 수 있고, 청구서는 재취업일부터 낼 수 있습니다(시행령 제84조①·제86조② 단서).' });
    }
    if (reempType === 'self') {
      warnings.push({ label: '사업을 영위한 경우 — 임금 기준 없음', detail: '스스로 사업을 시작한 경우에는 시행령 제84조①2호가 적용되어 고시 임금액 기준이 없습니다. 대신 12개월 이상(65세 이상 특례는 6개월) 계속 사업을 영위해야 합니다. 2025. 7. 1. 이후 청구분부터는 사업 준비활동을 재취업활동으로 신고해 실업인정을 받았는지 여부를 따지지 않습니다(2025. 6. 2. 개정).' });
    }
    if (findMode === 'date' && ds < 7) {
      warnings.push({ label: '대기기간(7일) 이내 재취업', detail: '실업 신고일부터 7일간은 대기기간으로 구직급여를 지급하지 않습니다(법 제49조①). 이 경우 14일 요건에도 미달합니다.' });
    }
    if (received > totalDays) {
      warnings.push({ label: '받은 일수가 소정급여일수 이상', detail: '받은 일수(' + received + '일)가 소정급여일수(' + totalDays + '일)보다 많아 남은 일수를 0일로 계산했습니다. 소정급여일수와 받은 일수를 다시 확인하세요.' });
    }
    if (o.reempType === 'job' && result.newMonthlyWage === 0) {
      // 위에서 이미 경고
    }

    return result;
  }

  return {
    compute: compute,
    benefitDays: benefitDays,
    dailyOf: dailyOf,
    wageLimitOf: wageLimitOf,
    parseDate: parseDate,
    addDays: addDays,
    addMonths: addMonths,
    strAddDays: strAddDays,
    strAddMonths: strAddMonths,
    CAP: CAP,
    WAGE_LIMIT_NEW: WAGE_LIMIT_NEW,
    WAGE_LIMIT_OLD: WAGE_LIMIT_OLD,
    REASON_LABEL: REASON_LABEL
  };
});
