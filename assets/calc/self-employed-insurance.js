/* 자영업자 고용보험(실업급여) 계산기 — 2026년 기준
   근거
     · 「고용보험법」[법률 제21699호, 시행 2026. 11. 27.]
       제69조의2(급여 종류 — 구직급여·취업촉진 수당, 연장급여·조기재취업 수당 제외),
       제69조의3(수급 요건 — 폐업일 이전 24개월간 피보험 단위기간 합산 1년 이상 등),
       제69조의4①(기초일액 — 피보험기간 3년 이상이면 마지막 폐업일 이전 3년, 미만이면 그 기간의
         기준보수를 전부 합산 ÷ 그 기간의 총일수), 제69조의4②(제50조제4항 합산으로 소정급여일수가
         늘어난 경우 그 늘어난 일수분의 기초일액은 최저기초일액~제45조제5항 금액),
       제69조의5(구직급여일액 = 기초일액 × 60%), 제69조의6·별표 2(소정급여일수 120/150/180/210일),
       제69조의7(폐업사유 제한), 제69조의8(체납 지급 제한), 제69조의9(준용 — 제47~49조 대기기간 7일 등),
       제41조① 단서·제50조③ 단서(자영업자 피보험기간 = 실제 납부한 보험료에 해당하는 기간),
       제50조④2호(근로자로 일하다 상실 후 3년 이내 자영업자로 재취득 → 본인이 원할 때만 합산,
         종전 상실로 구직급여를 받은 기간은 제외),
       제45조④⑤·제46조(근로자 최저기초일액·구직급여 하한·상한), 제10조②(65세 이후 개업 실업급여 제외)
     · 「고용보험법 시행령」[대통령령 제36588호, 시행 2026. 9. 18.] 제68조①(기초일액 상한 113,500원)
     · 「고용보험법 시행규칙」[고용노동부령 제479호, 시행 2026. 9. 18.]
       제115조의2(수급자격 제한 — 방화·사기·공갈·횡령·배임 등), 제115조의3(수급자격이 인정되는
       폐업사유 — 직전 6개월 연속 적자, 직전 3개월 월평균 매출 20% 이상 감소 등), 제115조의4·별표 2의4
       (체납 횟수: 피보험기간 1~2년 미만 1회, 2~3년 미만 2회, 3년 이상 3회; 최초 실업인정일까지 완납 시 지급)
     · 「고용보험 및 산업재해보상보험의 보험료징수 등에 관한 법률」[법률 제21532호, 시행 2026. 10. 8.]
       제49조의2(근로자 없거나 50명 미만 사업주 중 가입 승인, ③④ 기준보수 고시·선택, ⑤ 다음 보험연도
         기준보수 변경은 직전 연도 12월 20일까지, ⑥⑨ 월 보험료 다음 달 10일까지, ⑩ 6개월 연속 미납 시 소멸),
       같은 법 시행령[대통령령 제35935호, 시행 2025. 12. 23.]
       제56조의18(가입 요건 — 사업자등록·고유번호·농어업경영정보 등록 후 실제 사업, 신청일 전 2년 이내
         자영업자 구직급여 수령 사실 없음, 고용보험법 시행령 제2조① 사업·부동산임대업 제외),
       제56조의19(보험료율 — 고용안정·직업능력개발 0.25% + 실업급여 2.0% = 2.25%)
     · 고용노동부 고시 「자영업자의 고용보험료 산정의 기초가 되는 보수액」
       [고시 제2022-497호, 2023. 1. 1. 시행] — 1등급 1,820,000 ~ 7등급 3,380,000원(26만원 간격),
       고용안정·직업능력개발사업만 가입한 사람의 기준보수 월 2,600,000원.
       재검토기한: 2023. 1. 1. 기준 매 3년(2026. 12. 31.까지) → 2027년 개정 여부 공표 전
     · 고용노동부 고시 「2026년 적용 최저임금 고시」[제2025-47호] — 시간급 10,320원
       → 최저기초일액 10,320 × 8 = 82,560원, 최저구직급여일액 82,560 × 80% = 66,048원
     · 중소벤처기업부 공고 제2025-660호 「2026년 소상공인 고용보험료 지원사업」(2025. 12. 29.) —
       1~2등급 80%, 3~4등급 60%, 5~7등급 50%, 최대 5년(60개월), 신청한 달부터(소급 없음),
       납부 확인 후 약 2개월 뒤 환급. 2026년 접수는 예산 소진으로 마감(기존 8. 13., 신규 8. 18.),
       2027년 공고는 미확정(2027년 정부 예산안 199억 원)
   주의
     · 공단 안내표의 등급별 구직급여일액(35,900~66,600원)은 기준보수 × 12 ÷ 365 × 60%에서
       100원 미만을 버린 값과 7개 등급 모두 일치한다(끝수 처리 방식은 공단 표에 적혀 있지 않음).
       이 계산기는 같은 방식(100원 미만 버림)으로 일액을 표시하고, 버리기 전 금액도 함께 보여 준다.
     · 자영업자 구직급여에는 근로자의 최저구직급여일액 하한이 없다(제46조는 제69조의9 준용 목록에 없음).
       최저기초일액 보정은 제50조제4항 합산으로 소정급여일수가 늘어난 경우의 늘어난 일수분에만 적용된다(제69조의4②).
     · 3년 평균은 개월 수 × 365 ÷ 12(36개월 = 1,095일)로 계산한다. 실제 달력 일수(윤년 1,096일 등)를
       입력하면 그 일수로 다시 계산한다.
*/
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcSelfEmployed = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    rate: 0.0225,           // 자영업자 고용보험료율 2.25% (시행령 제56조의19)
    uiRate: 0.02,           // 실업급여 2.0%
    stabRate: 0.0025,       // 고용안정·직업능력개발 0.25%
    minWage: 10320,         // 2026년 최저임금 시간급 (고시 제2025-47호)
    minBaseDaily: 82560,    // 최저기초일액 = 10,320 × 8시간
    minDaily: 66048,        // 최저구직급여일액 = 82,560 × 80% (근로자 하한)
    capBaseDaily: 113500,   // 기초일액 상한 (시행령 제68조①)
    capDaily: 68100,        // 구직급여 1일 상한 = 113,500 × 60%
    uiPercent: 0.6,         // 구직급여일액 = 기초일액 × 60% (제69조의5)
    waitDays: 7,            // 대기기간 7일 (제49조·제69조의9)
    windowMonths: 24,       // 수급 요건: 폐업 전 24개월 중
    needMonths: 12,         // 1년 이상 납부
    avgWindowMonths: 36,    // 기초일액 평균: 마지막 폐업일 이전 3년
    changeDeadline: '12월 20일',   // 다음 연도 등급 변경 신청 마감 (제49조의2⑤)
    supportMonths: 60,      // 소상공인 고용보험료 지원 최대 5년
    age65StabBase: 2600000  // 직능개발만 가입 기준보수 (고시 2항)
  };

  // 고용노동부 고시 제2022-497호 — 1~7등급 기준보수(월)와 2026년 공고 지원율
  var GRADES = [
    { grade: 1, base: 1820000, support: 0.8 },
    { grade: 2, base: 2080000, support: 0.8 },
    { grade: 3, base: 2340000, support: 0.6 },
    { grade: 4, base: 2600000, support: 0.6 },
    { grade: 5, base: 2860000, support: 0.5 },
    { grade: 6, base: 3120000, support: 0.5 },
    { grade: 7, base: 3380000, support: 0.5 }
  ];

  // 수급자격이 인정되는 폐업사유 (시행규칙 제115조의3) — 자가진단 선택지
  var REASONS = [
    { id: 'sales20', label: '직전 3개월 월평균 매출이 전년 동기 또는 전년 월평균보다 20% 이상 감소', group: '제115조의3①1호나목' },
    { id: 'loss6', label: '폐업한 달의 직전 6개월 동안 연속하여 매월 적자', group: '제115조의3①1호가목' },
    { id: 'trend', label: '기준월 월평균 매출이 직전 2분기의 분기별 월평균보다 계속 감소 추세', group: '제115조의3①1호다목' },
    { id: 'farm20', label: '농림어업 — 직전 달부터 1년 연매출이 전년 같은 기간보다 20% 이상 감소', group: '제115조의3①1호라목' },
    { id: 'adjust', label: '「대·중소기업 상생협력 촉진에 관한 법률」 제32조 사업조정 신청 업종', group: '제115조의3①2호' },
    { id: 'trade', label: '통상조약 이행으로 통상영향을 받는 업종 (통상변화대응지원기업·FTA 폐업지원 농어업인)', group: '제115조의3①3호' },
    { id: 'other_recognized', label: '생산량·영업이익·가동률·재고 등을 종합 고려해 1~3호에 준한다고 인정', group: '제115조의3①4호' },
    { id: 'natural', label: '예상하기 어려운 대규모 태풍·홍수·대설 등 자연재해', group: '제115조의3②1호' },
    { id: 'care', label: '부모나 동거 친족의 질병·부상으로 30일 이상 직접 간호 (다른 사람에게 맡길 수 없음)', group: '제115조의3②2호' },
    { id: 'health', label: '의사 소견서 등에 따라 체력 부족·심신장애·질병·부상으로 영업 곤란', group: '제115조의3②3호' },
    { id: 'move', label: '배우자·친족과 동거하려 거소 이전 — 통상 교통수단으로 출퇴근에 3시간 이상', group: '제115조의3②4호' },
    { id: 'military', label: '병역복무를 위해 징집·소집', group: '제115조의3②5호' },
    { id: 'parenting', label: '임신·출산, 8세 이하 또는 초등학교 2학년 이하 자녀 육아', group: '제115조의3②5호의2' },
    { id: 'farm_other', label: '농림어업 — 토양·해양오염, 공익사업 농지·어장 수용, 면허 제한, 방역·방제, 농어업재해', group: '제115조의3②5호의3' },
    { id: 'similar', label: '그 밖에 통상의 자영업자라면 해당 사유가 있으면 폐업했을 것이라고 인정', group: '제115조의3②6호' },
    { id: 'voluntary', label: '전직 또는 자영업을 다시 하기 위한 자발적 폐업', group: '제69조의7③ — 수급 불가' },
    { id: 'license', label: '법령 위반으로 허가 취소·영업 정지를 받아 폐업', group: '제69조의7① — 수급 불가' },
    { id: 'arson', label: '방화·사기·공갈·횡령·배임 등 본인의 중대한 귀책사유로 폐업', group: '제69조의7②·시행규칙 제115조의2 — 수급 불가' }
  ];
  var NOT_RECOGNIZED = { voluntary: 1, license: 1, arson: 1 };

  function num(v) {
    var n = typeof v === 'number' ? v : parseFloat(String(v == null ? '' : v).replace(/,/g, ''));
    return isFinite(n) ? n : 0;
  }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function floor100(v) { return Math.floor(v / 100 + 1e-9) * 100; }
  function round1(v) { return Math.round(v * 10) / 10; }
  function round2(v) { return Math.round(v * 100) / 100; }

  function gradeOf(g) {
    var n = Math.round(num(g));
    if (n < 1) n = 1;
    if (n > 7) n = 7;
    return GRADES[n - 1];
  }
  function monthlyOf(g) { return Math.round(gradeOf(g).base * RULES.rate); }

  // 구직급여일액 (공단 안내표 방식: 기초일액 × 60%에서 100원 미만 버림)
  function dailyOf(baseDaily) {
    var raw = baseDaily * RULES.uiPercent;
    return { raw: raw, daily: floor100(raw) };
  }

  // 소정급여일수 (고용보험법 별표 2 — 자영업자, 나이 구분 없음)
  function benefitDays(months) {
    var m = num(months);
    if (m < 12) return 0;
    if (m < 36) return 120;
    if (m < 60) return 150;
    if (m < 120) return 180;
    return 210;
  }

  // 체납 횟수 제한 (시행규칙 별표 2의4)
  function delinquencyLimit(months) {
    var m = num(months);
    if (m < 24) return 1;
    if (m < 36) return 2;
    return 3;
  }

  // ------------------------------------------------------------ ① 보험료·국비 지원
  function insurance(o) {
    o = o || {};
    var g = gradeOf(o.gradeNow);
    var monthly = Math.round(g.base * RULES.rate);
    var uiPart = Math.round(g.base * RULES.uiRate);
    var stabPart = Math.round(g.base * RULES.stabRate);
    var smallBiz = o.smallBiz !== false;
    var supportOn = o.supportMode !== 'none';
    var supportRate = (smallBiz && supportOn) ? g.support : 0;
    var monthlySupport = Math.round(monthly * supportRate);
    var netMonthly = monthly - monthlySupport;
    var onlyStab = Math.round(RULES.age65StabBase * RULES.stabRate);
    return {
      grade: g.grade,
      base: g.base,
      rate: RULES.rate,
      uiRate: RULES.uiRate,
      stabRate: RULES.stabRate,
      uiPart: uiPart,
      stabPart: stabPart,
      monthly: monthly,
      annual: monthly * 12,
      supportRate: supportRate,
      supportEnabled: smallBiz && supportOn,
      monthlySupport: monthlySupport,
      netMonthly: netMonthly,
      netAnnual: netMonthly * 12,
      fiveYearTotal: monthly * 60,
      fiveYearSupport: monthlySupport * 60,
      fiveYearNet: netMonthly * 60,
      onlyStabMonthly: onlyStab
    };
  }

  // ------------------------------------------------------------ ② 기초일액 (3년 평균)
  function basis(o) {
    o = o || {};
    var totalMonths = Math.max(0, num(o.totalMonths));
    var window = Math.min(totalMonths, RULES.avgWindowMonths);
    var monthsNow = clamp(Math.round(num(o.monthsNow)), 0, window);
    var monthsPrev = window - monthsNow;
    var gNow = gradeOf(o.gradeNow);
    var gPrev = gradeOf(o.gradePrev);
    var sumBase = gNow.base * monthsNow + gPrev.base * monthsPrev;
    var daysOverride = Math.max(0, num(o.daysOverride));
    var totalDays = daysOverride > 0 ? daysOverride : window * 365 / 12;
    var avgMonthlyBase = window > 0 ? sumBase / window : 0;
    var baseDailyRaw = totalDays > 0 ? sumBase / totalDays : 0;
    var d = dailyOf(baseDailyRaw);
    var pure = dailyOf(gNow.base * 12 / 365);
    return {
      totalMonths: totalMonths,
      windowMonths: window,
      monthsNow: monthsNow,
      monthsPrev: monthsPrev,
      gradeNow: gNow.grade,
      gradePrev: gPrev.grade,
      baseNow: gNow.base,
      basePrev: gPrev.base,
      sumBase: sumBase,
      totalDays: totalDays,
      daysAuto: daysOverride <= 0,
      avgMonthlyBase: avgMonthlyBase,
      baseDailyRaw: baseDailyRaw,
      dailyRaw: d.raw,
      daily: d.daily,
      pureDaily: pure.daily,
      pureBaseDaily: gNow.base * 12 / 365,
      mixed: monthsNow > 0 && monthsPrev > 0 && gNow.grade !== gPrev.grade
    };
  }

  // ------------------------------------------------------------ ③ 폐업 사유 판정
  function reasonCheck(o) {
    o = o || {};
    var id = o.closureReason || 'sales20';
    var found = null;
    for (var i = 0; i < REASONS.length; i++) if (REASONS[i].id === id) found = REASONS[i];
    if (!found) found = REASONS[0];
    var recent = Math.max(0, num(o.revenueRecent));
    var prevSame = Math.max(0, num(o.revenuePrevSame));
    var prevYear = Math.max(0, num(o.revenuePrevYear));
    var dropSame = prevSame > 0 ? (prevSame - recent) / prevSame : 0;
    var dropYear = prevYear > 0 ? (prevYear - recent) / prevYear : 0;
    // "100분의 20 이상 감소" → recent <= prev × 0.8 (정수 비교로 경계 오차 제거)
    var okSame = prevSame > 0 && recent * 5 <= prevSame * 4;
    var okYear = prevYear > 0 && recent * 5 <= prevYear * 4;
    var sales20ok = recent > 0 && (okSame || okYear);
    var recognized;
    if (id === 'sales20') recognized = sales20ok;
    else recognized = !NOT_RECOGNIZED[id];
    return {
      id: found.id,
      label: found.label,
      group: found.group,
      recognized: recognized,
      dropSame: dropSame,
      dropYear: dropYear,
      okSame: okSame,
      okYear: okYear,
      sales20ok: sales20ok,
      revenueRecent: recent,
      revenuePrevSame: prevSame,
      revenuePrevYear: prevYear
    };
  }

  // ------------------------------------------------------------ ④ 수급 자격 자가진단
  function eligibility(o, basisRes, reasonRes) {
    o = o || {};
    var totalMonths = basisRes ? basisRes.totalMonths : Math.max(0, num(o.totalMonths));
    var paid24 = clamp(Math.round(num(o.paid24)), 0, RULES.windowMonths);
    var count = Math.max(0, Math.round(num(o.delinquency)));
    var paidDelinquent = !!o.paidDelinquent;
    var limit = delinquencyLimit(totalMonths);
    var checks = [];
    function add(key, label, ok, detail) {
      checks.push({ key: key, label: label, ok: !!ok, detail: detail || '' });
    }
    add('join', '가입 요건 — 근로자 없거나 50명 미만, 사업자등록 후 실제 사업, 제외 업종 아님, 신청 전 2년 내 수급 사실 없음',
      !o.over50 && !o.excludedBiz && !o.noBizReg && !o.received2y,
      [o.over50 ? '근로자 50명 이상' : '', o.excludedBiz ? '부동산임대업 등 제외 업종' : '',
        o.noBizReg ? '사업자등록 등 없음' : '', o.received2y ? '2년 내 자영업자 구직급여 수령' : '']
        .filter(function (x) { return x; }).join(' · ') || '충족');
    add('age65', '65세 이후에 새로 자영업을 시작하지 않음 (제10조② — 65세 이후 개업은 실업급여 제외)',
      !o.age65, o.age65 ? '실업급여 적용 제외 — 고용안정·직업능력개발사업만 가입' : '충족');
    add('paid24', '폐업일 이전 24개월간 자영업자로 실제 납부한 기간 1년(12개월) 이상 (제69조의3①)',
      paid24 >= RULES.needMonths && totalMonths >= RULES.needMonths,
      '24개월 중 ' + paid24 + '개월 납부 (총 납부 ' + totalMonths + '개월)');
    add('reason', '폐업사유가 제69조의7 수급자격 제한 사유에 해당하지 않음 (시행규칙 제115조의3)',
      !!(reasonRes && reasonRes.recognized),
      reasonRes ? (reasonRes.recognized ? reasonRes.group + ' 해당' : '인정되는 폐업사유 아님 — ' + reasonRes.group) : '');
    add('delinquency', '고용보험료 체납 횟수가 지급 제한 기준 미만 (제69조의8·시행규칙 제115조의4·별표 2의4)',
      count < limit || paidDelinquent,
      count + '회 체납 · 기준 ' + limit + '회' + (count >= limit ? (paidDelinquent ? ' — 최초 실업인정일까지 완납해 지급' : ' — 지급 제한') : ''));
    var allOk = true;
    var failed = [];
    for (var i = 0; i < checks.length; i++) {
      if (!checks[i].ok) { allOk = false; failed.push(checks[i].label); }
    }
    return {
      checks: checks,
      eligible: allOk,
      failed: failed,
      paid24: paid24,
      delinquency: count,
      limit: limit,
      paidDelinquent: paidDelinquent,
      age65: !!o.age65
    };
  }

  // ------------------------------------------------------------ ⑤ 구직급여·순이익
  function benefit(o, ins, bas, elig) {
    o = o || {};
    var totalMonths = bas.totalMonths;
    var days = benefitDays(totalMonths);
    var daily = bas.daily;
    var baseTotal = daily * days;
    var extra = {
      requested: !!o.mergeWorker,
      months: Math.max(0, Math.round(num(o.workerMonths))),
      usedBenefit: !!o.workerUsedBenefit,
      applied: false,
      mergedMonths: totalMonths,
      mergedDays: days,
      extraDays: 0,
      extraBaseDaily: 0,
      extraDaily: 0,
      extraTotal: 0
    };
    var total = baseTotal;
    if (o.mergeWorker && extra.months > 0 && !extra.usedBenefit) {
      var merged = totalMonths + extra.months;
      var daysMerged = benefitDays(merged);
      extra.mergedMonths = merged;
      extra.mergedDays = daysMerged;
      extra.extraDays = Math.max(0, daysMerged - days);
      if (extra.extraDays > 0) {
        // 제69조의4② — 늘어난 일수분의 기초일액은 최저기초일액 ~ 상한(113,500원)으로 보정
        extra.extraBaseDaily = clamp(bas.baseDailyRaw, RULES.minBaseDaily, RULES.capBaseDaily);
        extra.extraDaily = dailyOf(extra.extraBaseDaily).daily;
        extra.extraTotal = extra.extraDaily * extra.extraDays;
        extra.applied = true;
        total = baseTotal + extra.extraTotal;
      }
    }
    if (!elig.eligible) total = 0;

    // 납부 보험료 — 최근 3년(창)은 등급 이력대로, 그 이전은 직전 등급으로 냈다고 가정
    var mNow = bas.monthsNow;
    var mPrev = totalMonths - mNow;
    var premNow = monthlyOf(bas.gradeNow);
    var premPrev = monthlyOf(bas.gradePrev);
    var totalPremium = premNow * mNow + premPrev * Math.max(0, mPrev);
    var supportMonths = Math.min(totalMonths, RULES.supportMonths);
    var supportNowBase = Math.min(mNow, supportMonths);
    var supportPrevBase = Math.max(0, supportMonths - supportNowBase);
    var support = 0;
    if (ins.supportEnabled) {
      support = Math.round(premNow * gradeOf(bas.gradeNow).support) * supportNowBase +
        Math.round(premPrev * gradeOf(bas.gradePrev).support) * supportPrevBase;
    }
    var premiumNet = totalPremium - support;
    var netProfit = total - totalPremium;
    var netProfitAfterSupport = total - premiumNet;
    var benefitMultiple = (elig.eligible && totalPremium > 0) ? total / totalPremium : 0;
    return {
      days: days,
      daily: daily,
      dailyRaw: bas.dailyRaw,
      baseTotal: elig.eligible ? baseTotal : 0,
      total: total,
      monthlyApprox: daily * 30,
      waitDays: RULES.waitDays,
      lastDayFromFiling: RULES.waitDays + (total > 0 ? (extra.applied ? extra.mergedDays : days) : 0),
      extra: extra,
      totalPremium: totalPremium,
      supportTotal: support,
      premiumNet: premiumNet,
      netProfit: netProfit,
      netProfitAfterSupport: netProfitAfterSupport,
      benefitMultiple: benefitMultiple
    };
  }

  // ------------------------------------------------------------ ⑥ 근로자 고용보험 비교
  function workerCompare(o) {
    o = o || {};
    var wage = Math.max(0, num(o.workerWage));
    var avgDaily = wage * 12 / 365;
    var raw = avgDaily * RULES.uiPercent;
    var daily = Math.floor(clamp(raw, RULES.minDaily, RULES.capDaily) + 1e-9);
    var applied = raw >= RULES.capDaily - 1e-9 ? '상한' : (raw <= RULES.minDaily + 1e-9 ? '하한' : '평균임금 60%');
    return {
      wage: wage,
      avgDaily: avgDaily,
      baseDaily: Math.min(avgDaily, RULES.capBaseDaily),
      raw: raw,
      daily: daily,
      applied: applied,
      minDaily: RULES.minDaily,
      capDaily: RULES.capDaily
    };
  }

  // ------------------------------------------------------------ 종합
  function compute(o) {
    o = o || {};
    var ins = insurance(o);
    var bas = basis(o);
    var reason = reasonCheck(o);
    var elig = eligibility(o, bas, reason);
    var ben = benefit(o, ins, bas, elig);
    var worker = workerCompare(o);
    var warnings = [];

    if (ins.supportEnabled && elig.eligible) {
      warnings.push({
        label: '국비 지원 접수 마감',
        detail: '2026년 소상공인 고용보험료 지원사업은 예산 소진으로 접수가 마감됐습니다(기존 가입자 8. 13., 신규 가입자 8. 18.). ' +
          '지원액은 2026년 공고 기준(1~2등급 80%·3~4등급 60%·5~7등급 50%)이며 2027년 공고는 아직 없습니다.'
      });
    }
    if (!ins.supportEnabled && o.smallBiz === false) {
      warnings.push({ label: '소상공인 요건 미충족', detail: '소상공인(상시근로자 5명 미만, 광업·제조업·건설업·운수업은 10명 미만, 업종별 연매출 기준)이 아니면 보험료 지원 대상이 아닙니다.' });
    }
    if (o.age65) {
      warnings.push({ label: '65세 이후 개업', detail: '고용보험법 제10조②에 따라 실업급여가 적용되지 않습니다. 고용안정·직업능력개발사업만 가입(기준보수 월 260만원 × 0.25% = 월 6,500원)합니다.' });
    }
    if (bas.monthsNow > 0 && bas.monthsPrev > 0 && bas.gradeNow > bas.gradePrev) {
      warnings.push({
        label: '폐업 직전 등급 상향',
        detail: '폐업 직전 등급(' + bas.gradeNow + '등급)을 올려도 기초일액은 최근 3년 평균 기준보수로 계산됩니다. ' +
          '3년 내내 ' + bas.gradeNow + '등급이었다면 하루 ' + bas.pureDaily.toLocaleString('ko-KR') + '원, 지금 이력은 ' + bas.daily.toLocaleString('ko-KR') + '원입니다.'
      });
    }
    if (ben.extra.requested && ben.extra.usedBenefit) {
      warnings.push({ label: '종전 근로자 기간 합산 제외', detail: '종전 근로자 피보험자격 상실로 구직급여를 받은 기간은 합산되지 않습니다(제50조④2호 단서).' });
    }
    if (ben.extra.requested && ben.extra.months > 0 && !ben.extra.usedBenefit && !ben.extra.applied) {
      warnings.push({ label: '합산해도 지급일수 증가 없음', detail: '종전 근로자 기간 ' + ben.extra.months + '개월을 합산해도 소정급여일수가 늘지 않아 늘어난 일수분 계산이 없습니다.' });
    }
    if (ben.extra.applied) {
      warnings.push({ label: '늘어난 일수분 기초일액 보정', detail: '종전 근로자 기간 합산으로 늘어난 ' + ben.extra.extraDays + '일은 기초일액을 최저기초일액(' +
        RULES.minBaseDaily.toLocaleString('ko-KR') + '원)~상한(' + RULES.capBaseDaily.toLocaleString('ko-KR') + '원)으로 보정해 하루 ' +
        ben.extra.extraDaily.toLocaleString('ko-KR') + '원으로 계산했습니다(제69조의4②).' });
    }
    if (Object.prototype.hasOwnProperty.call(o, 'delinquency') && num(o.delinquency) >= 6) {
      warnings.push({ label: '6개월 연속 미납 주의', detail: '보험료를 계속 6개월간 내지 않으면 마지막으로 낸 달의 다음 날 보험관계가 소멸합니다(제49조의2⑩).' });
    }
    if (!bas.daysAuto) {
      warnings.push({ label: '입력한 총일수 사용', detail: '평균 기간의 총일수를 ' + bas.totalDays.toLocaleString('ko-KR') + '일로 입력해 계산했습니다.' });
    }

    return {
      year: RULES.year,
      rules: RULES,
      rates: { gradeNow: gradeOf(o.gradeNow).grade, gradePrev: gradeOf(o.gradePrev).grade },
      insurance: ins,
      basis: bas,
      reason: reason,
      eligibility: elig,
      benefit: ben,
      worker: worker,
      warnings: warnings,
      grades: GRADES,
      reasons: REASONS
    };
  }

  return {
    compute: compute,
    insurance: insurance,
    basis: basis,
    reasonCheck: reasonCheck,
    eligibility: eligibility,
    benefit: benefit,
    workerCompare: workerCompare,
    benefitDays: benefitDays,
    delinquencyLimit: delinquencyLimit,
    dailyOf: dailyOf,
    monthlyOf: monthlyOf,
    RULES: RULES,
    GRADES: GRADES,
    REASONS: REASONS
  };
});
