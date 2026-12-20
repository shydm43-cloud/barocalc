/* 출산전후휴가·유산·사산·배우자 출산전후·배우자 유산·사산·난임치료휴가 급여 계산 엔진 — 2026-12-21 기준.
   근거 법령·고시 (국가법령정보센터 원문 대조, 2026-12-21):
     · 「근로기준법」 [시행 2026. 12. 10.] [법률 제21784호, 2026. 6. 9., 일부개정]
       제74조(임산부의 보호) ① 출산전후휴가 90일(미숙아 100일, 다태아 120일), 출산 후 45일(다태아 60일) 이상 배정
       (미숙아의 범위·절차는 고용노동부령), ② 유산 경험·만 40세 이상·위험 진단서가 있으면 출산 전 분할 가능,
       ③ 유산·사산휴가, ④ 최초 60일(다태아 75일) 유급 — 출산전후휴가급여 등이 지급되면 그 금액 한도에서 지급 책임 면제
     · 「근로기준법 시행령」 [시행 2026. 12. 8.] [대통령령 제36906호] 제43조③ 유산·사산휴가:
       임신 15주 이내 10일 / 16~21주 30일 / 22~27주 60일 / 28주 이상 90일 (유산·사산한 날부터)
     · 「남녀고용평등과 일·가정 양립 지원에 관한 법률」 [시행 2026. 11. 27.] [법률 제21700호, 2026. 5. 26., 일부개정]
       제18조의2(배우자 출산전후휴가) ① 20일(유급), ② 출산전후휴가급여등이 지급되면 그 금액 한도에서 지급 책임 면제,
       ③ 배우자 출산예정일 50일 전 ~ 출산한 날부터 120일, ④ 3회에 한정 분할
       제18조의3(난임치료휴가) ① 연간 6일 이내, 최초 4일 유급(2026. 11. 27. 시행 — 종전 최초 2일), ②③ 불리한 처우 금지·비밀 유지
       제18조의4(배우자 유산·사산휴가, 2026. 3. 17. 신설·2026. 11. 27. 시행) ① 5일 범위, 최초 3일 유급
       (인공 임신중절 수술에 따른 유산 중 「모자보건법」 제14조①의 경우는 제외 — 즉 모자보건법 14① 사유는 적용),
       ② 출산전후휴가급여등 지급 시 그 한도에서 지급 책임 면제, ③ 배우자가 유산·사산한 날부터 20일 이내 청구
       부칙(법률 제21700호) 제1조(공포 후 6개월 경과 = 2026. 11. 27. 시행)
       제2조(난임치료휴가 적용례) 시행 당시 사용하였거나 사용 중인 사람에게도 적용, 시행 전 사용 기간은 최초 4일 산정에 포함
     · 「고용보험법」 [시행 2026. 11. 27.] [법률 제21699호, 2026. 5. 26., 일부개정]
       제75조(출산전후휴가 급여 등) 1호 휴가가 끝난 날 이전 피보험 단위기간 180일 이상,
       2호 휴가 시작한 날(우선지원 대상기업이 아니면 출산전후·유산·사산은 휴가 시작 후 60일, 다태아 75일이 지난 날) 이후
       1개월부터 휴가가 끝난 날 이후 12개월 이내 신청
       제76조① 지급 기간: 1호 출산전후·유산·사산 — 우선지원 대상기업은 전 기간, 그 외는 60일(다태아 75일) 초과 일수
       (30일 한도, 미숙아 40일, 다태아 45일 한도) / 2호 배우자 출산전후휴가 — 우선지원 대상기업만 /
       3호 난임치료휴가 최초 4일 — 우선지원 대상기업만 / 4호 배우자 유산·사산휴가 최초 3일 — 우선지원 대상기업만.
       제76조② 상한·하한
       부칙(법률 제21699호) 제1조(공포 후 6개월 = 2026. 11. 27. 시행), 제2조(제76조①3호 개정은 시행 이후 유급 난임치료휴가부터)
     · 「고용보험법 시행령」 [시행 2026. 9. 18.] [대통령령 제36588호]
       제101조 1호 상한액은 매년 고용노동부장관 고시, 2호 하한액 — 휴가 시작일 당시 시간급 최저임금액보다 시간급 통상임금이
       낮으면 시간급 최저임금액을 시간급 통상임금으로 보아 산정. 제104조 회사에서 받은 금품 + 급여가 통상임금을 넘으면 뺀다.
       제12조·별표 1 우선지원 대상기업(업종별 상시 근로자 기준, 중소기업기본법상 중소기업, 상호출자제한기업집단 제외)
     · 「출산전후휴가 급여등 상한액 고시」 [고용노동부고시 제2026-78호, 2026. 11. 27. 시행, 2026. 12. 31.까지 유효]
       Ⅰ. 출산전후(유산·사산)휴가: 90일 6,600,000원 / 100일(미숙아) 7,333,330원 / 120일(다태아) 8,800,000원, 지급기간이 짧으면 일수로 계산
       Ⅱ. 배우자 출산전후휴가: 20일 1,684,210원 Ⅲ. 난임치료휴가: 최초 4일 336,840 / 3일 252,630 / 2일 168,420 / 1일 84,210원
       Ⅳ. 배우자 유산·사산휴가: 최초 3일 252,630 / 2일 168,420 / 1일 84,210원
     · 최저임금: 2026년 시간급 10,320원(고시 제2025-47호), 2027년 시간급 10,700원(고시 제2026-60호)
   │ 단수: 고시 금액과 같은 방식으로 10원 미만 버림. 2027년 상한 고시는 아직 없어 2026년 고시 금액으로 계산하고 표시한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcMaternityLeave = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DAY = 86400000;

  var RULES = {
    year: 2026,
    capMonthly: 2200000,            // 고시 상한 30일 기준
    capBaseHours: 209,              // 고시 배우자·난임 상한 산정 기준 (월 209시간)
    capBaseDayHours: 8,             // 고시 배우자·난임 상한 산정 기준 (1일 8시간)
    minWage: { '2026': 10320, '2027': 10700 },
    minWageGosi: { '2026': '고용노동부고시 제2025-47호', '2027': '고용노동부고시 제2026-60호' },
    birth: {
      single:  { key: 'single',  label: '단태아 (1명)',            days: 90,  paidDays: 60, limitDays: 30 },
      preterm: { key: 'preterm', label: '미숙아',                   days: 100, paidDays: 60, limitDays: 40 },
      twins:   { key: 'twins',   label: '다태아 (쌍둥이 이상)',     days: 120, paidDays: 75, limitDays: 45 }
    },
    spouse: { maxDays: 20, before: 50, after: 120, maxSplit: 3 },
    spouseLoss: { maxDays: 5, paidDays: 3, claimWithin: 20 },
    infertility: { maxDays: 6, paidDaysNew: 4, paidDaysOld: 2, amendDate: '2026-11-27' },
    miscBands: [
      { maxWeeks: 15, days: 10, label: '임신 15주 이내' },
      { maxWeeks: 21, days: 30, label: '임신 16~21주' },
      { maxWeeks: 27, days: 60, label: '임신 22~27주' },
      { maxWeeks: 999, days: 90, label: '임신 28주 이상' }
    ]
  };

  var TYPE_LABEL = {
    birth: '출산전후휴가',
    miscarriage: '유산·사산휴가',
    spouse: '배우자 출산전후휴가',
    spouse_loss: '배우자 유산·사산휴가',
    infertility: '난임치료휴가'
  };
  var TYPE_KEYS = ['birth', 'miscarriage', 'spouse', 'spouse_loss', 'infertility'];
  var COMPANY_LABEL = {
    priority: '우선지원 대상기업 (중소기업 등)',
    large: '대규모기업 (우선지원 대상기업 아님)'
  };
  var COMPARE_NOTE = {
    birth: '출산전후휴가 — 최초 60일(다태아 75일) 회사 유급, 고용보험은 우선지원 전 기간·대규모는 60일 초과분',
    miscarriage: '유산·사산휴가 — 임신 주수별 10·30·60·90일, 최초 60일 유급, 고용보험은 우선지원 전 기간·대규모는 60일 초과분',
    spouse: '배우자 출산전후휴가 — 20일 유급, 고용보험 급여는 우선지원 대상기업만',
    spouse_loss: '배우자 유산·사산휴가 — 5일 범위, 최초 3일 유급, 고용보험 급여는 우선지원 대상기업만',
    infertility: '난임치료휴가 — 연 6일, 최초 4일 유급(2026.11.27. 전 사용은 최초 2일), 고용보험 급여는 우선지원 대상기업만'
  };

  // ---------------------------------------------------------------- 기본 도우미
  function toInt(v, dflt) {
    if (v === null || v === undefined || v === '') return dflt;
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return n;
  }
  function flag(v) {
    return v === true || v === 1 || v === '1' || v === 'true' || v === 'on';
  }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  // 고시 금액과 같은 방식으로 10원 미만 버림
  function floor10(v) {
    if (!isFinite(v) || v <= 0) return 0;
    return Math.floor(v / 10 + 1e-9) * 10;
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function daysInMonth(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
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
  function addMonths(p, n) {
    var total = p.y * 12 + (p.m - 1) + n;
    var y = Math.floor(total / 12);
    var m = ((total % 12) + 12) % 12 + 1;
    var d = Math.min(p.d, daysInMonth(y, m));
    return { y: y, m: m, d: d };
  }
  function diffDays(from, to) { return serial(to) - serial(from); }
  function strAddDays(s, n) { var p = parseDate(s); return p ? fmt(addDays(p, n)) : ''; }
  function strAddMonths(s, n) { var p = parseDate(s); return p ? fmt(addMonths(p, n)) : ''; }

  // ---------------------------------------------------------------- 유형별 기준
  // 출산전후·유산·사산: 고시 Ⅰ. (90일 660만원 = 30일 220만원 기준)
  function capFor(type, days) {
    if (!(days > 0)) return 0;
    if (type === 'birth' || type === 'miscarriage') return floor10(RULES.capMonthly * days / 30);
    return floor10(RULES.capMonthly * RULES.capBaseDayHours * days / RULES.capBaseHours);
  }
  function dailyCapFor(type) {
    if (type === 'birth' || type === 'miscarriage') return Math.floor(RULES.capMonthly / 30);
    return Math.floor(RULES.capMonthly * RULES.capBaseDayHours / RULES.capBaseHours);   // 84,210
  }
  function miscBand(weeks) {
    for (var i = 0; i < RULES.miscBands.length; i++) {
      if (weeks <= RULES.miscBands[i].maxWeeks) return RULES.miscBands[i];
    }
    return RULES.miscBands[RULES.miscBands.length - 1];
  }

  // ---------------------------------------------------------------- 핵심 계산
  function compute(input) {
    var o = input || {};
    var errors = [];
    var warnings = [];

    var type = TYPE_LABEL[o.type] ? o.type : 'birth';
    var company = o.company === 'large' ? 'large' : 'priority';
    var insured = o.insured180 === undefined ? true : flag(o.insured180);
    var yearKey = (o.minWageYear === '2027' || o.minWageYear === 2027) ? '2027' : '2026';
    var minHourly = RULES.minWage[yearKey];

    var wage = Math.max(0, toInt(o.monthlyWage, 3000000));
    var monthlyHours = toInt(o.monthlyHours, 209);
    if (!(monthlyHours > 0)) monthlyHours = 209;
    monthlyHours = clamp(monthlyHours, 1, 400);
    var dayHours = toInt(o.dayHours, 8);
    if (!(dayHours > 0)) dayHours = 8;
    dayHours = clamp(dayHours, 1, 24);

    var todayStr = (function () {
      var t = parseDate(o.today);
      return t ? fmt(t) : '2026-12-21';
    })();
    var todayP = parseDate(todayStr);

    var startStr = parseDate(o.startDate) ? fmt(parseDate(o.startDate)) : '';
    if (wage <= 0) errors.push('월 통상임금을 1원 이상 입력하세요. 휴가 시작일 기준 통상임금으로 급여를 계산합니다.');
    if (!startStr) errors.push('휴가 시작일을 올바른 날짜(예: 2026-12-01)로 입력하세요.');

    // 하한액 — 시간급 통상임금이 시간급 최저임금보다 낮으면 최저임금을 시간급 통상임금으로 본다(시행령 제101조2호)
    var hourly = monthlyHours > 0 ? wage / monthlyHours : 0;
    var floorMonthly = minHourly * monthlyHours;
    var floorApplied = wage > 0 && hourly < minHourly;
    var effMonthly = floorApplied ? floorMonthly : wage;
    var hourlyEff = floorApplied ? minHourly : hourly;

    // 유형별 1일 통상임금 — 출산전후·유산·사산은 월 30일 기준, 배우자·난임·배우자 유산사산은
    // 고시 상한이 월 209시간·1일 8시간 기준이므로 같은 방식(시간급 × 1일 소정근로시간)으로 환산한다.
    function rawOf(kind, n) {
      if (!(n > 0)) return 0;
      if (kind === 'birth' || kind === 'miscarriage') return floor10(effMonthly / 30 * n);
      return floor10(hourlyEff * dayHours * n);
    }
    function dailyOf(kind) {
      if (kind === 'birth' || kind === 'miscarriage') return Math.floor(effMonthly / 30 + 1e-9);
      return Math.floor(hourlyEff * dayHours + 1e-9);
    }

    var ctx = {
      type: type, company: company, priority: company !== 'large', insured: insured,
      wage: wage, monthlyHours: monthlyHours, dayHours: dayHours, yearKey: yearKey,
      minHourly: minHourly, floorMonthly: floorMonthly, hourly: hourly, hourlyEff: hourlyEff,
      effMonthly: effMonthly, floorApplied: floorApplied,
      startStr: startStr, todayStr: todayStr, todayP: todayP,
      birthType: RULES.birth[o.birthType] ? o.birthType : 'single',
      gestWeeks: clamp(Math.round(toInt(o.gestWeeks, 12)), 0, 45),
      spouseDays: clamp(Math.round(toInt(o.spouseDays, RULES.spouse.maxDays)), 1, RULES.spouse.maxDays),
      spouseLossDays: clamp(Math.round(toInt(o.spouseLossDays, RULES.spouseLoss.paidDays)), 1, RULES.spouseLoss.maxDays),
      infDays: clamp(Math.round(toInt(o.infDays, RULES.infertility.paidDaysNew)), 1, RULES.infertility.maxDays),
      infPreUsed: clamp(Math.round(toInt(o.infPreUsed, 0)), 0, RULES.infertility.maxDays),
      birthDate: parseDate(o.birthDate) ? fmt(parseDate(o.birthDate)) : '',
      lossDate: parseDate(o.lossDate) ? fmt(parseDate(o.lossDate)) : ''
    };

    // 한 유형·한 회사 규모 계산
    function blockFor(kind, comp) {
      var priority = comp !== 'large';
      var b = {
        type: kind, typeLabel: TYPE_LABEL[kind], company: comp, companyLabel: COMPANY_LABEL[comp],
        priority: priority, insured: insured,
        days: 0, paidDays: 0, govDays: 0, unpaidDays: 0,
        dailyWage: dailyOf(kind), dailyCap: dailyCapFor(kind),
        rawTotal: 0, capTotal: 0, capApplied: false,
        insurancePay: 0, companyPay: 0, total: 0, loss: 0,
        detail: ''
      };

      if (kind === 'birth' || kind === 'miscarriage') {
        var days, paidDays, limitDays, bandLabel;
        if (kind === 'birth') {
          var k = RULES.birth[ctx.birthType];
          days = k.days; paidDays = k.paidDays; limitDays = k.limitDays; bandLabel = k.label;
        } else {
          var band = miscBand(ctx.gestWeeks);
          days = band.days; paidDays = Math.min(days, 60); limitDays = 30; bandLabel = band.label;
        }
        var govDays = priority ? days : Math.min(Math.max(0, days - paidDays), limitDays);
        var rawTotal = rawOf(kind, days);
        var paidRaw = rawOf(kind, paidDays);
        var paidCap = capFor(kind, paidDays);
        var govRaw = rawOf(kind, govDays);
        var govCap = capFor(kind, govDays);
        var ins = (insured && wage > 0) ? Math.min(govRaw, govCap) : 0;
        var companyPay;
        if (priority) companyPay = ins > 0 ? Math.max(0, paidRaw - Math.min(paidRaw, paidCap)) : paidRaw;
        else companyPay = paidRaw;
        b.days = days; b.paidDays = paidDays; b.govDays = govDays;
        b.limitDays = limitDays; b.bandLabel = bandLabel;
        b.rawTotal = rawTotal; b.capTotal = capFor(kind, days); b.capApplied = rawTotal > b.capTotal;
        b.paidRaw = paidRaw; b.paidCap = paidCap; b.govRaw = govRaw; b.govCap = govCap;
        b.insurancePay = ins; b.companyPay = companyPay; b.total = ins + companyPay;
        b.unpaidDays = Math.max(0, days - paidDays - (ins > 0 ? govDays : 0));
        b.loss = Math.max(0, rawTotal - b.total);
      } else if (kind === 'spouse') {
        var used = ctx.spouseDays;
        var rawS = rawOf('spouse', used);
        var capS = capFor('spouse', used);
        var payS = Math.min(rawS, capS);
        var insS = (priority && insured && wage > 0) ? payS : 0;
        b.days = used; b.paidDays = used; b.govDays = priority ? used : 0; b.unpaidDays = 0;
        b.rawTotal = rawS; b.capTotal = capS; b.capApplied = rawS > capS;
        b.insurancePay = insS; b.companyPay = rawS - insS; b.total = rawS; b.loss = 0;
      } else if (kind === 'spouse_loss') {
        var usedL = ctx.spouseLossDays;
        var paidL = Math.min(usedL, RULES.spouseLoss.paidDays);
        var rawL = rawOf('spouse_loss', paidL);
        var capL = capFor('spouse_loss', paidL);
        var payL = Math.min(rawL, capL);
        var insL = (priority && insured && wage > 0) ? payL : 0;
        b.days = usedL; b.paidDays = paidL; b.govDays = priority ? paidL : 0; b.unpaidDays = usedL - paidL;
        b.rawTotal = rawL; b.capTotal = capL; b.capApplied = rawL > capL;
        b.insurancePay = insL; b.companyPay = rawL - insL; b.total = rawL; b.loss = 0;
      } else {
        // 난임치료휴가 — 2026. 11. 27. 시행 개정(최초 4일 유급)과 종전 규정(최초 2일 유급)을 사용일로 가른다
        var regime = ctx.startStr && ctx.startStr >= RULES.infertility.amendDate ? 'new' : 'old';
        var maxPaid = regime === 'new' ? RULES.infertility.paidDaysNew : RULES.infertility.paidDaysOld;
        var allowed = Math.max(0, RULES.infertility.maxDays - ctx.infPreUsed);
        var effDays = Math.min(ctx.infDays, allowed);
        b.overAnnual = ctx.infDays - effDays;
        var paidRemain = Math.max(0, maxPaid - ctx.infPreUsed);
        var paidI = Math.min(effDays, paidRemain);
        var rawI = rawOf('infertility', paidI);
        var capI = capFor('infertility', paidI);
        var payI = Math.min(rawI, capI);
        var insI = (priority && insured && wage > 0) ? payI : 0;
        b.days = effDays; b.paidDays = paidI; b.govDays = priority ? paidI : 0;
        b.unpaidDays = (effDays - paidI) + b.overAnnual;
        b.rawTotal = rawI; b.capTotal = capI; b.capApplied = rawI > capI;
        b.insurancePay = insI; b.companyPay = rawI - insI; b.total = rawI; b.loss = 0;
        b.regime = regime; b.maxPaid = maxPaid; b.overAnnual = b.overAnnual;
      }
      return b;
    }

    if (errors.length) {
      return {
        ok: false, errors: errors, warnings: warnings, type: type, typeLabel: TYPE_LABEL[type],
        company: company, companyLabel: COMPANY_LABEL[company], priority: company !== 'large',
        insured180: insured, year: yearKey, minHourly: minHourly, monthlyHours: monthlyHours,
        dayHours: dayHours, monthlyWage: wage, effMonthly: 0, floorMonthly: floorMonthly,
        hourlyWage: 0, floorApplied: false,
        days: 0, paidDays: 0, govDays: 0, unpaidDays: 0, dailyWage: 0, dailyCap: 0,
        rawTotal: 0, capTotal: 0, capApplied: false,
        insurancePay: 0, companyPay: 0, total: 0, loss: 0,
        leavePeriod: null, compareCompany: [], compareTypes: [], checks: [], warningsOut: []
      };
    }

    var chosen = blockFor(type, company);

    // 기간·신청 기한 (고용보험법 제75조2호)
    var startP = parseDate(ctx.startStr);
    var leaveDaysForDeadline = chosen.days > 0 ? chosen.days : 1;
    var leaveEndP = addDays(startP, leaveDaysForDeadline - 1);
    var clockStartP = startP;
    if ((type === 'birth' || type === 'miscarriage') && company === 'large') {
      clockStartP = addDays(startP, chosen.paidDays);
    }
    var applyFromP = addMonths(clockStartP, 1);
    var applyToP = addMonths(leaveEndP, 12);
    var leavePeriod = {
      start: fmt(startP), end: fmt(leaveEndP), days: chosen.days,
      clockStart: fmt(clockStartP),
      applyFrom: fmt(applyFromP), applyTo: fmt(applyToP),
      applyDaysLeft: diffDays(todayP, applyToP),
      applyOpened: diffDays(applyFromP, todayP) >= 0,
      applyMet: diffDays(todayP, applyToP) >= 0,
      largeShifted: (type === 'birth' || type === 'miscarriage') && company === 'large'
    };

    // 유형별 추가 확인
    var extra = {};
    if (type === 'spouse') {
      if (ctx.birthDate) {
        var dueP = parseDate(ctx.birthDate);
        var winStart = addDays(dueP, -RULES.spouse.before);
        var winEnd = addDays(dueP, RULES.spouse.after);
        var inWin = serial(startP) >= serial(winStart) && serial(leaveEndP) <= serial(winEnd);
        extra.window = {
          basis: ctx.birthDate, start: fmt(winStart), end: fmt(winEnd), inWindow: inWin
        };
      }
    }
    if (type === 'spouse_loss' && ctx.lossDate) {
      var lossP = parseDate(ctx.lossDate);
      var claimDeadline = addDays(lossP, RULES.spouseLoss.claimWithin);
      extra.claim = {
        basis: ctx.lossDate, deadline: fmt(claimDeadline),
        daysLeft: diffDays(todayP, claimDeadline),
        met: diffDays(todayP, claimDeadline) >= 0
      };
    }
    if (type === 'infertility') {
      extra.infertility = {
        regime: chosen.regime, amendDate: RULES.infertility.amendDate,
        maxPaid: chosen.maxPaid, preUsed: ctx.infPreUsed,
        paidRemain: Math.max(0, chosen.maxPaid - ctx.infPreUsed),
        overAnnual: chosen.overAnnual || 0
      };
    }

    // 확인할 점 (경고)
    if (floorApplied) {
      warnings.push({
        label: '최저임금 하한 적용',
        detail: '시간급 통상임금 ' + Math.round(hourly).toLocaleString('en-US') + '원이 ' + yearKey +
          '년 시간급 최저임금 ' + minHourly.toLocaleString('en-US') + '원보다 낮아, 최저임금을 시간급 통상임금으로 보고 계산했습니다(고용보험법 시행령 제101조2호).'
      });
    }
    if (chosen.capApplied) {
      warnings.push({
        label: '고시 상한 적용',
        detail: '통상임금으로 계산한 금액(' + chosen.rawTotal.toLocaleString('en-US') + '원)이 고시 상한(' +
          chosen.capTotal.toLocaleString('en-US') + '원)을 넘어 상한까지만 고용보험에서 지급합니다. 상한을 넘는 차액은 유급 의무가 있는 기간이면 회사가 채웁니다.'
      });
    }
    if (!insured) {
      warnings.push({
        label: '피보험 단위기간 180일 미만',
        detail: '휴가가 끝난 날 이전 고용보험 피보험 단위기간이 합산 180일 이상이어야 고용보험 급여가 나옵니다(고용보험법 제75조1호). 회사의 유급 의무(최초 60일 등)는 그대로입니다.'
      });
    }
    if (!chosen.priority && (type === 'spouse' || type === 'spouse_loss' || type === 'infertility')) {
      warnings.push({
        label: '대규모기업은 고용보험 급여 없음',
        detail: TYPE_LABEL[type] + ' 급여는 우선지원 대상기업 근로자에게만 지급됩니다(고용보험법 제76조①). 그 밖의 기업은 법정 유급 기간의 임금을 회사가 전액 부담합니다.'
      });
    }
    if (parseDate(startStr).y >= 2027) {
      warnings.push({
        label: '2027년 상한 고시 미확정',
        detail: '고시 제2026-78호는 2026년 12월 31일까지 효력이 있습니다. 2027년에 시작하는 휴가는 새 상한 고시가 나오면 금액이 달라질 수 있어 2026년 금액으로 계산한 참고값입니다.'
      });
    }
    if (type === 'spouse' && extra.window && !extra.window.inWindow) {
      warnings.push({
        label: '배우자 출산전후휴가 사용 기간 확인',
        detail: '배우자 출산전후휴가는 배우자 출산예정일 50일 전(' + extra.window.start + ')부터 배우자가 출산한 날부터 120일(' +
          extra.window.end + ')이 지나면 쓸 수 없습니다(남녀고용평등법 제18조의2③). 입력한 휴가 기간이 이 범위를 벗어납니다.'
      });
    }
    if (type === 'spouse_loss' && extra.claim && !extra.claim.met) {
      warnings.push({
        label: '배우자 유산·사산휴가 청구 기한 지남',
        detail: '배우자 유산·사산휴가는 배우자가 유산 또는 사산한 날부터 20일 이내에 청구해야 합니다(남녀고용평등법 제18조의4③).'
      });
    }
    if (type === 'infertility') {
      if (extra.infertility.regime === 'old') {
        warnings.push({
          label: '2026년 11월 27일 전 사용 — 종전 기준(최초 2일 유급)',
          detail: '2026년 11월 27일 시행 개정 전에 시작한 난임치료휴가는 종전 규정대로 최초 2일만 유급이고 고용보험 급여 상한도 최초 2일분 168,420원입니다.'
        });
      }
      if (extra.infertility.overAnnual > 0) {
        warnings.push({
          label: '연간 6일 한도 초과',
          detail: '난임치료휴가는 연간 6일 이내입니다(남녀고용평등법 제18조의3①). 올해 이미 ' + ctx.infPreUsed +
            '일을 썼다면 이번에는 최대 ' + Math.max(0, RULES.infertility.maxDays - ctx.infPreUsed) + '일까지만 쓸 수 있습니다.'
        });
      }
      if (extra.infertility.regime === 'new' && ctx.infPreUsed > 0) {
        warnings.push({
          label: '시행 전 사용 일수 합산',
          detail: '2026년 11월 27일 전에 이미 사용한 ' + ctx.infPreUsed + '일은 최초 4일 유급 일수에 포함됩니다(법률 제21700호 부칙 제2조). 이번에 유급인 일수는 ' +
            extra.infertility.paidRemain + '일입니다.'
        });
      }
    }
    if (type === 'miscarriage') {
      warnings.push({
        label: '유산·사산휴가 일수 — ' + chosen.bandLabel,
        detail: '임신 주수에 따라 휴가가 10일(15주 이내)·30일(16~21주)·60일(22~27주)·90일(28주 이상)로 달라집니다(근로기준법 시행령 제43조③).'
      });
    }

    // 같은 조건 기업 규모 비교
    var compareCompany = ['priority', 'large'].map(function (comp) {
      var x = comp === company ? chosen : blockFor(type, comp);
      return {
        company: comp, companyLabel: COMPANY_LABEL[comp], selected: comp === company,
        days: x.days, paidDays: x.paidDays, govDays: x.govDays, unpaidDays: x.unpaidDays,
        insurancePay: x.insurancePay, companyPay: x.companyPay, total: x.total, loss: x.loss,
        capTotal: x.capTotal, rawTotal: x.rawTotal
      };
    });

    // 같은 조건(같은 통상임금·근로시간·피보험 여부·회사 규모) 5가지 휴가 유형 비교
    var compareTypes = TYPE_KEYS.map(function (kind) {
      var x = kind === type ? chosen : blockFor(kind, company);
      return {
        type: kind, label: TYPE_LABEL[kind], note: COMPARE_NOTE[kind], selected: kind === type,
        days: x.days, paidDays: x.paidDays, govDays: x.govDays, unpaidDays: x.unpaidDays,
        insurancePay: x.insurancePay, companyPay: x.companyPay, total: x.total,
        capTotal: x.capTotal, rawTotal: x.rawTotal, capApplied: x.capApplied
      };
    });

    // 계산 근거 행
    var checks = [
      { label: '통상임금', value: '월 ' + wage.toLocaleString('en-US') + '원 · 월 소정근로시간 ' + monthlyHours +
        '시간 · 1일 ' + dayHours + '시간 → 시간급 ' + Math.round(hourlyEff).toLocaleString('en-US') + '원' +
        (floorApplied ? ' (최저임금 하한 보정)' : '') },
      { label: '1일 통상임금', value: chosen.dailyWage.toLocaleString('en-US') + '원 (' +
        (type === 'birth' || type === 'miscarriage' ? '월 통상임금 ÷ 30일' : '시간급 통상임금 × 1일 ' + dayHours + '시간') + ')' },
      { label: '1일 상한액', value: chosen.dailyCap.toLocaleString('en-US') + '원 (' +
        (type === 'birth' || type === 'miscarriage' ? '220만원 ÷ 30일' : '220만원 ÷ 209시간 × 8시간') + ')' },
      { label: '휴가 일수', value: chosen.days + '일' +
        (chosen.unpaidDays > 0 ? ' (그중 무급 ' + chosen.unpaidDays + '일)' : '') },
      { label: '회사 유급 일수', value: chosen.paidDays + '일' +
        (company === 'large' && (type === 'birth' || type === 'miscarriage') ? ' (휴가 첫 ' + chosen.paidDays + '일)' : '') },
      { label: '고용보험 지급 일수', value: (chosen.priority ? chosen.govDays : chosen.govDays) + '일' +
        (chosen.insurancePay > 0 ? '' : ' — 지급 대상 아님') },
      { label: '신청 기간', value: leavePeriod.applyFrom + ' ~ ' + leavePeriod.applyTo +
        (leavePeriod.applyMet ? ' (남은 ' + leavePeriod.applyDaysLeft + '일)' : ' (기한 지남)') }
    ];

    // 화면 문구용 라벨
    var selectedSummary;
    if (type === 'birth' || type === 'miscarriage') {
      selectedSummary = (type === 'birth' ? RULES.birth[ctx.birthType].label : chosen.bandLabel) + ' · ' +
        chosen.days + '일 중 회사 유급 ' + chosen.paidDays + '일, 고용보험 ' + chosen.govDays + '일';
    } else if (type === 'spouse') {
      selectedSummary = '사용 ' + chosen.days + '일 (20일 중) · 20일 모두 유급';
    } else if (type === 'spouse_loss') {
      selectedSummary = '사용 ' + chosen.days + '일 (5일 범위) 중 최초 3일 유급 — 이번 유급 ' + chosen.paidDays + '일' +
        (chosen.unpaidDays > 0 ? ', 무급 ' + chosen.unpaidDays + '일' : '');
    } else {
      selectedSummary = '사용 ' + chosen.days + '일 · ' + (chosen.regime === 'new' ? '2026.11.27. 이후 — 최초 4일 유급' : '2026.11.27. 전 — 최초 2일 유급') +
        ' · 이번 유급 ' + chosen.paidDays + '일' + (chosen.unpaidDays > 0 ? ', 무급 ' + chosen.unpaidDays + '일' : '');
    }

    return {
      ok: true, errors: errors, warnings: warnings,
      type: type, typeLabel: TYPE_LABEL[type], company: company, companyLabel: COMPANY_LABEL[company],
      priority: company !== 'large', insured180: insured,
      year: yearKey, minHourly: minHourly, minWageGosi: RULES.minWageGosi[yearKey],
      monthlyHours: monthlyHours, dayHours: dayHours,
      monthlyWage: wage, effMonthly: effMonthly, floorMonthly: floorMonthly,
      hourlyWage: hourlyEff, floorApplied: floorApplied,
      days: chosen.days, paidDays: chosen.paidDays, govDays: chosen.govDays, unpaidDays: chosen.unpaidDays,
      dailyWage: chosen.dailyWage, dailyCap: chosen.dailyCap,
      rawTotal: chosen.rawTotal, capTotal: chosen.capTotal, capApplied: chosen.capApplied,
      insurancePay: chosen.insurancePay, companyPay: chosen.companyPay, total: chosen.total, loss: chosen.loss,
      bandLabel: chosen.bandLabel || null, limitDays: chosen.limitDays || null,
      regime: chosen.regime || null, maxPaid: chosen.maxPaid || null,
      leavePeriod: leavePeriod, extra: extra, checks: checks,
      summary: selectedSummary,
      compareCompany: compareCompany, compareTypes: compareTypes,
      today: todayStr
    };
  }

  return {
    compute: compute,
    capFor: capFor,
    dailyCapFor: dailyCapFor,
    miscBand: miscBand,
    parseDate: parseDate,
    addDays: addDays,
    addMonths: addMonths,
    diffDays: diffDays,
    strAddDays: strAddDays,
    strAddMonths: strAddMonths,
    RULES: RULES,
    TYPE_LABEL: TYPE_LABEL,
    TYPE_KEYS: TYPE_KEYS,
    COMPANY_LABEL: COMPANY_LABEL,
    COMPARE_NOTE: COMPARE_NOTE
  };
});
