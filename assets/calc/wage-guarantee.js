/* 체불 임금등 대지급금(간이·도산대지급금) 계산 엔진 — 2026-12-20 기준.
   근거 법령·고시 (국가법령정보센터 원문 대조):
     · 「임금채권보장법」 [시행 2026. 12. 8.] [법률 제21534호, 2026. 4. 7. 타법개정]
       제7조(퇴직한 근로자에 대한 대지급금) ①1~3호 회생절차개시 결정·파산선고 결정·도산등사실인정(도산대지급금),
       ①4~5호 판결등·체불 임금등·사업주 확인서(간이대지급금), ②1호 도산: 임금 최종 6개월분·퇴직급여등 최종 3년·
       휴업수당·출산전후휴가기간 중 급여 최종 6개월분(2026. 8. 20. 시행 법률 제21376호로 3개월→6개월),
       ②2호 간이: 「근로기준법」 제38조②1호 임금(최종 3개월분)·퇴직급여등 최종 3년·휴업수당·출산전후휴가 급여 최종 3개월분,
       ③ 같은 기간 중복 지급 금지·이미 지급한 금액 공제, 제7조의2(재직 근로자) ① 제7조①4·5호만,
       ② 맨 나중 체불 발생일부터 소급 3개월 임금·휴업수당·출산전후휴가 급여, ④ 하나의 사업에 근무하는 동안 1회만,
       ⑤ 재직 중 받은 뒤 퇴직 후 같은 기간 청구: 도산대지급금은 공제 후 지급, 간이대지급금은 지급하지 않음
     · 「임금채권보장법」 부칙(법률 제21376호, 2026. 2. 19. 공포) 제1조(공포 후 6개월 경과 = 2026. 8. 20. 시행)
       제2조(적용례): 제7조② 개정규정은 시행 이후 회생절차개시 결정·파산선고 결정이 있거나 도산등사실인정을 하는 경우부터
     · 「임금채권보장법 시행령」 [시행 2026. 11. 10.] [대통령령 제36804호]
       제5조(도산등사실인정 — 상시 300명 이하, 폐지/폐지 과정, 지급 능력 없음 등, 퇴직 다음 날부터 1년 내 신청),
       제6조(대지급금 종류·상한액 고시), 제7조①(도산: 사유 신청일의 1년 전 ~ 3년 이내 퇴직),
       ②(퇴직자 간이: 퇴직 다음 날부터 2년 내 소송등 / 1년 내 진정등), ③(재직자 간이: 근로계약 유지·1개월 미만 일용 제외·
       고시 임금액 미만·맨 나중 체불일 다음 날부터 2년(소송)/1년(진정) 이내 제기),
       제8조(사업주 기준 — 6개월 이상 사업), 제9조①(청구 기한: 도산 2년, 판결등 1년, 확인서 최초 발급일부터 6개월,
       재직자 판결등 1년/확인서 6개월)
     · 「체불 임금등 대지급금 상한액 고시」 [고용노동부고시 제2021-81호, 2021. 10. 14. 시행] — 현행
       도산대지급금(퇴직 당시 만 나이): 30세 미만 220/220/154, 30~39 310/310/217, 40~49 350/350/245,
       50~59 330/330/231, 60세 이상 230/230/161 (만원), 출산전후휴가기간 중 급여는 연령 무관 310만원(1월분).
       임금·휴업수당·출산전후휴가 급여 1월분, 퇴직급여등 1년분 기준.
       간이대지급금: 임금·출산전후휴가 급여·휴업수당 700만원, 퇴직급여등 700만원(퇴직자만), 총 상한액 1,000만원
     · 「체불 임금등 대지급금 지급대상이 되는 재직 근로자의 임금액 기준」 [고용노동부고시 제2021-84호, 2021. 10. 14. 시행]
       제7조의2② 각 호 기간 동안 근로계약에서 정한 통상임금의 평균 금액(시급 환산)이 최저임금(시급)의 110% 미만
       — 2026년 10,320원 × 110% = 11,352원 미만 (고시 제2025-47호),
         2027년 10,700원 × 110% = 11,770원 미만 (고시 제2026-60호)
   │ 단수: 원 미만은 버림(계산 편의). 근속 3년 미만 퇴직급여 상한은 고시의 '1년분 기준'을 근속월수/12로 비례 적용한
     참고 계산이며 실제 심사는 근로복지공단 확인 필요. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcWageGuarantee = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DAY = 86400000;

  // 도산대지급금 최종 6개월분 적용 시행일 (법률 제21376호 부칙 제1조·제2조)
  var CUTOFF = '2026-08-20';

  // 고용노동부고시 제2021-81호
  var SIMPLE = { wage: 7000000, severance: 7000000, total: 10000000 };
  var WORKER = { wage: 7000000 };

  // 퇴직 당시 만 나이 구간 (퇴직급여등·임금·휴업수당·출산전후휴가 급여)
  var AGE_BANDS = [
    { key: 'under30', label: '30세 미만', from: 0, to: 29, wage: 2200000, severance: 2200000, leave: 1540000, maternity: 3100000 },
    { key: '30to39', label: '30세 이상 40세 미만', from: 30, to: 39, wage: 3100000, severance: 3100000, leave: 2170000, maternity: 3100000 },
    { key: '40to49', label: '40세 이상 50세 미만', from: 40, to: 49, wage: 3500000, severance: 3500000, leave: 2450000, maternity: 3100000 },
    { key: '50to59', label: '50세 이상 60세 미만', from: 50, to: 59, wage: 3300000, severance: 3300000, leave: 2310000, maternity: 3100000 },
    { key: '60plus', label: '60세 이상', from: 60, to: 200, wage: 2300000, severance: 2300000, leave: 1610000, maternity: 3100000 }
  ];

  // 최저임금(시급)과 110% 기준선 — 고용노동부고시 제2021-84호
  var MIN_WAGE = {
    2026: { hourly: 10320, rate: 1.1, limit: 11352, gosi: '고용노동부고시 제2025-47호' },
    2027: { hourly: 10700, rate: 1.1, limit: 11770, gosi: '고용노동부고시 제2026-60호' }
  };

  var KIND_LABEL = { wage: '임금', leave: '휴업수당', maternity: '출산전후휴가 급여', none: '없음' };
  var KIND_KEYS = ['wage', 'leave', 'maternity', 'none'];

  var TYPE_LABEL = {
    simple_quit: '간이대지급금 (퇴직자)',
    simple_work: '간이대지급금 (재직자)',
    insolvent: '도산대지급금 (회생·파산·도산등사실인정)'
  };

  var INSOLVENCY_KIND = {
    rehab: '회생절차개시 결정',
    bankrupt: '파산선고 결정',
    recognition: '도산등사실인정'
  };

  var REASON_LABEL = {
    biz: '사업주가 법 적용 사업으로 6개월 이상 사업을 하지 않음(시행령 제8조)',
    window: '퇴직일이 도산 신청일의 1년 전 ~ 3년 이내에 있지 않음(시행령 제7조①)',
    worker_received: '재직 중 같은 기간에 간이대지급금을 받은 경우 퇴직 후 간이대지급금은 지급하지 않음(법 제7조의2⑤2호)',
    wage: '통상임금의 평균(시급 환산)이 최저임금 시급의 110% 이상(고시 제2021-84호)',
    under1month: '근로계약기간이 1개월 미만인 일용근로자(시행령 제7조③1호)',
    used_once: '하나의 사업에 근무하는 동안 이미 재직자 대지급금을 받음(법 제7조의2④)'
  };

  var COMPARE_NOTE = {
    simple_quit: '최종 3개월 임금등 700만 + 퇴직급여등 700만 → 총 1,000만 한도',
    simple_work: '최종 3개월 임금등 700만 한도 · 1회 한정 · 통상임금 시급 110% 미만',
    insolvent: '도산 사유일 기준 최종 6개월(이전 3개월) · 연령별 월 상한 · 퇴직급여 최종 3년'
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

  // 원 미만 버림(부동소수 오차 보정용 1e-4)
  function money(x) {
    if (!isFinite(x) || x <= 0) return 0;
    return Math.floor(x + 1e-4);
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

  // ---------------------------------------------------------------- 공개 도우미
  function ageBandOf(age) {
    var a = Math.round(toInt(age, 45));
    if (a < 0) a = 0;
    for (var i = 0; i < AGE_BANDS.length; i++) {
      if (a >= AGE_BANDS[i].from && a <= AGE_BANDS[i].to) return AGE_BANDS[i];
    }
    return AGE_BANDS[AGE_BANDS.length - 1];
  }

  // 도산 사유일(결정·인정일) 기준 최종 6개월/3개월 — 법률 제21376호 부칙 제2조
  function insolvencyMonthsOf(dateStr) {
    var p = typeof dateStr === 'string' ? parseDate(dateStr) : dateStr;
    if (!p) return { ok: false, after: true, months: 6, date: '' };
    var s = fmt(p);
    var after = s >= CUTOFF;
    return { ok: true, after: after, months: after ? 6 : 3, date: s };
  }

  function wageLimitOf(year) {
    var y = String(year) === '2027' ? 2027 : 2026;
    var m = MIN_WAGE[y];
    return { year: y, hourly: m.hourly, rate: m.rate, limit: m.limit, gosi: m.gosi };
  }

  // 도산대지급금 퇴직급여등 상한 — 고시 '1년분 기준'을 최종 3년(36개월) 한도로, 3년 미만은 근속월수/12 비례
  function severanceCapOf(band, serviceMonths) {
    var bandObj = (typeof band === 'number' || typeof band === 'string') ? ageBandOf(band) : band;
    var svc = Math.max(1, Math.round(toInt(serviceMonths, 60)));
    return money(bandObj.severance * Math.min(svc, 36) / 12);
  }

  function kindOf(k) {
    return KIND_KEYS.indexOf(String(k)) >= 0 ? String(k) : 'wage';
  }

  // 최종 1개월분(퇴직 직전)부터 최종 6개월분까지 6칸으로 정리
  function normalizeMonths(o) {
    var mode = o.monthMode === 'detail' ? 'detail' : 'simple';
    var rows = [], i;
    if (mode === 'simple') {
      var ms = Math.round(toInt(o.monthsCount, 6));
      if (!(ms >= 0)) ms = 0;
      if (ms > 12) ms = 12;
      var total = Math.max(0, toInt(o.monthlyTotal, 0));
      var avg = ms > 0 ? total / ms : 0;
      for (i = 0; i < 6; i++) {
        rows.push({ kind: i < ms ? 'wage' : 'none', amount: i < ms ? avg : 0 });
      }
      return { mode: mode, monthsCount: ms, total: total, rows: rows, extraOut: ms > 6 ? total * (ms - 6) / ms : 0 };
    }
    for (i = 0; i < 6; i++) {
      var k = kindOf(o['m' + (i + 1) + 'kind'] || 'wage');
      var amt = k === 'none' ? 0 : Math.max(0, toInt(o['m' + (i + 1) + 'amt'], 0));
      rows.push({ kind: k, amount: amt });
    }
    var tot = 0;
    for (i = 0; i < 6; i++) tot += rows[i].amount;
    return { mode: mode, monthsCount: 6, total: tot, rows: rows, extraOut: 0 };
  }

  // ---------------------------------------------------------------- 계산 본체
  function compute(o) {
    o = o || {};
    var warnings = [], errors = [];

    var type = TYPE_LABEL[o.type] ? o.type : 'simple_quit';
    var age = Math.round(toInt(o.age, 45));
    if (age < 0) age = 0;
    if (age > 120) age = 120;
    var band = ageBandOf(age);
    var svc = Math.round(toInt(o.serviceMonths, 60));
    if (!(svc >= 1)) svc = 1;
    if (svc > 600) svc = 600;

    var today = (o.today === undefined || o.today === '') ? parseDate('2026-12-20') : parseDate(o.today);
    var todayS = today ? fmt(today) : '';

    function dateOf(v, dflt) {
      if (v === undefined) v = dflt;
      if (v === null || v === '') return null;
      return parseDate(v);
    }
    var retire = dateOf(o.retireDate, '2026-10-31');
    var filing = dateOf(o.filingDate, '2026-11-15');
    var doc = dateOf(o.docDate, '2026-12-01');
    var lastUnpaid = dateOf(o.lastUnpaidDate, '2026-10-31');
    var event = dateOf(o.insolvencyEventDate, '2026-09-15');
    var applyBlank = (o.insolvencyApplyDate === undefined || o.insolvencyApplyDate === null || o.insolvencyApplyDate === '');
    var apply = applyBlank ? null : parseDate(o.insolvencyApplyDate);

    if (!today) errors.push('기준 날짜(오늘)가 올바르지 않습니다.');
    if (type === 'insolvent') {
      if (!event) errors.push('도산 사유일(회생·파산 결정일 또는 도산등사실인정일)을 YYYY-MM-DD 형식의 올바른 날짜로 입력하세요.');
      if (!retire) errors.push('퇴직일을 YYYY-MM-DD 형식의 올바른 날짜로 입력하세요.');
      if (!applyBlank && !apply) errors.push('도산 신청일을 YYYY-MM-DD 형식의 올바른 날짜로 입력하세요. (비워 두면 결정·인정일로 계산합니다)');
    } else {
      if (!filing) errors.push('소송·진정 제기일을 YYYY-MM-DD 형식의 올바른 날짜로 입력하세요.');
      if (!doc) errors.push('판결등 확정일 또는 확인서 최초 발급일을 YYYY-MM-DD 형식의 올바른 날짜로 입력하세요.');
      if (type === 'simple_quit' && !retire) errors.push('퇴직일을 YYYY-MM-DD 형식의 올바른 날짜로 입력하세요.');
      if (type === 'simple_work' && !lastUnpaid) errors.push('맨 나중 체불 발생일을 YYYY-MM-DD 형식의 올바른 날짜로 입력하세요.');
    }

    var months = normalizeMonths(o);
    var rows = months.rows;
    var unpaidSev = Math.max(0, toInt(o.unpaidSeverance, 0));
    var sevInScope = svc > 36 ? money(unpaidSev * 36 / svc) : unpaidSev;
    var sevOutScope = unpaidSev - sevInScope;
    var sevCapFull = money(band.severance * Math.min(svc, 36) / 12);
    var already = Math.max(0, toInt(o.alreadyReceived, 0));
    var workerReceived = flag(o.workerReceived);
    var biz6 = o.biz6Months === undefined ? true : flag(o.biz6Months);
    var filingType = o.filingType === 'suit' ? 'suit' : 'complaint';
    var isSuit = filingType === 'suit';
    var filingWin = isSuit ? 24 : 12;
    var claimWin = isSuit ? 12 : 6;
    var insolvencyKind = INSOLVENCY_KIND[o.insolvencyKind] ? o.insolvencyKind : 'bankrupt';
    var hourlyWage = Math.max(0, toInt(o.hourlyWage, 0));
    var wageYear = String(o.wageYear) === '2027' ? 2027 : 2026;
    var mw = MIN_WAGE[wageYear];
    var dailyUnder1 = flag(o.dailyUnder1Month);
    var usedOnce = flag(o.usedOnce);

    // ---------- 오류 시 기본 골격 반환
    if (errors.length) {
      return {
        ok: false, errors: errors, warnings: warnings, type: type, typeLabel: TYPE_LABEL[type],
        today: todayS, age: age, band: band, eligible: false, reasons: [], reasonLabels: [],
        calcAmount: 0, paid: 0, applied: 0, scopeUnpaid: 0, excess: 0, outOfScope: 0,
        monthLimit: type === 'insolvent' ? 6 : 3, months: [], monthMode: months.mode, monthsCount: months.monthsCount,
        wage3: 0, wagePaid: 0, leavePaid: 0, maternityPaid: 0, monthsPaid: 0,
        sumCapped: 0, totalCapCut: 0,
        sev: { unpaid: unpaidSev, inScope: sevInScope, outOfScope: sevOutScope, cap: 0, paid: 0, excess: 0,
          serviceMonths: svc, countedMonths: Math.min(svc, 36), proRated: svc < 36, annualCap: band.severance },
        deadlines: null, worker: null, compare: [], insolvencyAfter: null, insolvencyKind: insolvencyKind,
        monthlyTotal: months.total
      };
    }

    // ---------- 날짜 도우미
    function deadlineSimple(base, isWorkerType) {
      var fd = base ? fmt(addMonths(base, filingWin)) : '';
      var fs = base ? fmt(addDays(base, 1)) : '';
      var cd = doc ? fmt(addMonths(doc, claimWin)) : '';
      return {
        route: isSuit ? 'judgment' : 'confirmation',
        filingType: filingType,
        filingStart: fs,
        filingDeadline: fd,
        filingMet: !!(base && filing && fd && fmt(filing) <= fd),
        filingInTime: !!(base && filing && fs && fmt(filing) >= fs),
        filingDaysLeft: (base && today) ? diffDays(today, addMonths(base, filingWin)) : null,
        claimBasis: isSuit ? '판결등이 있은 날' : '체불 임금등·사업주 확인서 최초 발급일',
        claimDeadline: cd,
        claimMet: !!(today && cd && todayS <= cd),
        claimDaysLeft: (today && cd) ? diffDays(today, parseDate(cd)) : null,
        filingWindowMonths: filingWin,
        claimWindowMonths: claimWin,
        isWorkerType: !!isWorkerType
      };
    }

    function deadlineInsolvent() {
      var cd = event ? fmt(addMonths(event, 24)) : '';
      var applyBase = apply || event;
      var ws = applyBase ? fmt(addMonths(applyBase, -12)) : '';
      var we = applyBase ? fmt(addMonths(applyBase, 36)) : '';
      var inWin = !!(applyBase && retire && ws && we && fmt(retire) >= ws && fmt(retire) <= we);
      return {
        route: 'insolvency',
        filingType: '',
        claimBasis: '파산선고등 또는 도산등사실인정이 있은 날',
        claimDeadline: cd,
        claimMet: !!(today && cd && todayS <= cd),
        claimDaysLeft: (today && cd) ? diffDays(today, parseDate(cd)) : null,
        claimWindowMonths: 24,
        windowStart: ws,
        windowEnd: we,
        retireInWindow: inWin,
        applyBase: applyBase ? fmt(applyBase) : '',
        applyUsedFallback: !apply
      };
    }

    function makeMonthRows(limit, perKindCaps) {
      var mrows = [], countedUnpaid = 0, outMonths = months.extraOut || 0;
      var wPaid = 0, lPaid = 0, mMatPaid = 0;
      for (var i = 0; i < 6; i++) {
        var kind = rows[i].kind;
        var amt = rows[i].amount;
        var counted = i < limit;
        var cap = 0, rpaid = 0, rexcess = 0;
        if (counted) {
          countedUnpaid += amt;
          if (perKindCaps) {
            if (kind === 'wage') cap = band.wage;
            else if (kind === 'leave') cap = band.leave;
            else if (kind === 'maternity') cap = band.maternity;
            else cap = 0;
            rpaid = money(Math.min(amt, cap));
            rexcess = amt - rpaid;
            if (kind === 'wage') wPaid += rpaid;
            else if (kind === 'leave') lPaid += rpaid;
            else if (kind === 'maternity') mMatPaid += rpaid;
          }
        } else {
          outMonths += amt;
        }
        mrows.push({
          idx: i + 1, label: '최종 ' + (i + 1) + '개월분', kind: kind, kindLabel: KIND_LABEL[kind],
          amount: amt, cap: counted ? cap : 0, counted: counted,
          paid: counted && perKindCaps ? rpaid : null,
          excess: counted && perKindCaps ? rexcess : (counted ? null : amt)
        });
      }
      return {
        rows: mrows, countedUnpaid: money(countedUnpaid), outMonths: money(outMonths),
        wPaid: money(wPaid), lPaid: money(lPaid), mMatPaid: money(mMatPaid)
      };
    }

    function reasonLabelsFor(sub) {
      return sub.reasons.map(function (c) {
        if (c === 'filed_late') {
          return sub.key === 'simple_work'
            ? '제기 기한(맨 나중 체불일 다음 날부터 ' + (isSuit ? '2년' : '1년') + ')을 지남(시행령 제7조③3호)'
            : '제기 기한(퇴직 다음 날부터 ' + (isSuit ? '2년' : '1년') + ')을 지남(시행령 제7조②)';
        }
        if (c === 'claim_expired') {
          var basis = sub.key === 'insolvent' ? '도산 결정·인정일부터 2년'
            : (isSuit ? '판결등 있은 날부터 1년' : '확인서 최초 발급일부터 6개월');
          return '청구 기한(' + basis + ')을 지남(시행령 제9조①)';
        }
        return REASON_LABEL[c] || c;
      });
    }

    // ---------- ① 간이대지급금 (퇴직자)
    function evalSimpleQuit() {
      var mk = makeMonthRows(3, false);
      var wage3 = mk.countedUnpaid;
      var wagePaid = Math.min(wage3, SIMPLE.wage);
      var sevPaid = Math.min(sevInScope, SIMPLE.severance);
      var sumCapped = wagePaid + sevPaid;
      var calcAmount = Math.min(sumCapped, SIMPLE.total);
      var totalCapCut = sumCapped - calcAmount;
      var scopeUnpaid = wage3 + sevInScope;
      var outOfScope = mk.outMonths + sevOutScope;
      var excess = scopeUnpaid - calcAmount;
      var reasons = [], dl = deadlineSimple(retire, false);
      if (!biz6) reasons.push('biz');
      if (!dl.filingMet) reasons.push('filed_late');
      if (!dl.claimMet) reasons.push('claim_expired');
      if (workerReceived) reasons.push('worker_received');
      var applied = Math.min(already, calcAmount);
      var paid = reasons.length ? 0 : Math.max(0, calcAmount - applied);
      return {
        key: 'simple_quit', label: TYPE_LABEL.simple_quit, eligible: reasons.length === 0,
        reasons: reasons, reasonLabels: [], calcAmount: calcAmount, paid: paid, applied: applied,
        scopeUnpaid: scopeUnpaid, excess: excess, outOfScope: outOfScope, monthLimit: 3, months: mk.rows,
        wage3: wage3, wagePaid: wagePaid, leavePaid: 0, maternityPaid: 0, monthsPaid: 0,
        sumCapped: sumCapped, totalCapCut: totalCapCut,
        sev: { unpaid: unpaidSev, inScope: sevInScope, outOfScope: sevOutScope, cap: SIMPLE.severance,
          paid: sevPaid, excess: sevInScope - sevPaid, serviceMonths: svc, countedMonths: Math.min(svc, 36),
          proRated: false, annualCap: null },
        deadlines: dl, worker: null
      };
    }

    // ---------- ② 간이대지급금 (재직자)
    function evalSimpleWork() {
      var mk = makeMonthRows(3, false);
      var wage3 = mk.countedUnpaid;
      var calcAmount = Math.min(wage3, WORKER.wage);
      var scopeUnpaid = wage3;
      var outOfScope = mk.outMonths;
      var excess = scopeUnpaid - calcAmount;
      var reasons = [], dl = deadlineSimple(lastUnpaid, true);
      if (!biz6) reasons.push('biz');
      if (!dl.filingMet) reasons.push('filed_late');
      if (!dl.claimMet) reasons.push('claim_expired');
      if (dailyUnder1) reasons.push('under1month');
      if (usedOnce) reasons.push('used_once');
      if (hourlyWage > 0 && hourlyWage >= mw.limit) reasons.push('wage');
      var applied = Math.min(already, calcAmount);
      var paid = reasons.length ? 0 : Math.max(0, calcAmount - applied);
      return {
        key: 'simple_work', label: TYPE_LABEL.simple_work, eligible: reasons.length === 0,
        reasons: reasons, reasonLabels: [], calcAmount: calcAmount, paid: paid, applied: applied,
        scopeUnpaid: scopeUnpaid, excess: excess, outOfScope: outOfScope, monthLimit: 3, months: mk.rows,
        wage3: wage3, wagePaid: calcAmount, leavePaid: 0, maternityPaid: 0, monthsPaid: 0,
        sumCapped: calcAmount, totalCapCut: 0,
        sev: { unpaid: unpaidSev, inScope: 0, outOfScope: 0, cap: 0, paid: 0, excess: 0,
          serviceMonths: svc, countedMonths: Math.min(svc, 36), proRated: false, annualCap: null,
          notApplicable: true },
        deadlines: dl,
        worker: { hourlyWage: hourlyWage, year: wageYear, minWage: mw.hourly, limit: mw.limit, gosi: mw.gosi,
          meets: hourlyWage > 0 ? hourlyWage < mw.limit : null, under1Month: dailyUnder1, usedOnce: usedOnce }
      };
    }

    // ---------- ③ 도산대지급금
    function evalInsolvent() {
      var after = event ? fmt(event) >= CUTOFF : true;
      var limit = after ? 6 : 3;
      var mk = makeMonthRows(limit, true);
      var monthsPaid = mk.wPaid + mk.lPaid + mk.mMatPaid;
      var sevPaid = Math.min(sevInScope, sevCapFull);
      var calcAmount = monthsPaid + sevPaid;
      var scopeUnpaid = mk.countedUnpaid + sevInScope;
      var outOfScope = mk.outMonths + sevOutScope;
      var excess = scopeUnpaid - calcAmount;
      var reasons = [], dl = deadlineInsolvent();
      if (!biz6) reasons.push('biz');
      if (!dl.retireInWindow) reasons.push('window');
      if (!dl.claimMet) reasons.push('claim_expired');
      var applied = Math.min(already, calcAmount);
      var paid = reasons.length ? 0 : Math.max(0, calcAmount - applied);
      return {
        key: 'insolvent', label: TYPE_LABEL.insolvent, eligible: reasons.length === 0,
        reasons: reasons, reasonLabels: [], calcAmount: calcAmount, paid: paid, applied: applied,
        scopeUnpaid: scopeUnpaid, excess: excess, outOfScope: outOfScope, monthLimit: limit, months: mk.rows,
        wage3: 0, wagePaid: mk.wPaid, leavePaid: mk.lPaid, maternityPaid: mk.mMatPaid, monthsPaid: monthsPaid,
        sumCapped: calcAmount, totalCapCut: 0,
        sev: { unpaid: unpaidSev, inScope: sevInScope, outOfScope: sevOutScope, cap: sevCapFull,
          paid: sevPaid, excess: sevInScope - sevPaid, serviceMonths: svc, countedMonths: Math.min(svc, 36),
          proRated: svc < 36, annualCap: band.severance },
        deadlines: dl, worker: null
      };
    }

    var subs = { simple_quit: evalSimpleQuit(), simple_work: evalSimpleWork(), insolvent: evalInsolvent() };
    var keys = ['simple_quit', 'simple_work', 'insolvent'];
    for (var ki = 0; ki < keys.length; ki++) {
      subs[keys[ki]].reasonLabels = reasonLabelsFor(subs[keys[ki]]);
    }
    var chosen = subs[type];

    var compare = keys.map(function (k) {
      var s = subs[k];
      return {
        key: k, label: s.label, eligible: s.eligible, calcAmount: s.calcAmount, paid: s.paid,
        scopeUnpaid: s.scopeUnpaid, excess: s.excess, outOfScope: s.outOfScope,
        reasonLabels: s.reasonLabels, note: COMPARE_NOTE[k]
      };
    });

    // ------------------------------------------------------------ 확인할 점(경고)
    if (workerReceived && type === 'simple_quit') {
      warnings.push({ label: '재직 중 받은 간이대지급금 — 퇴직 후 간이대지급금 불가',
        detail: '법 제7조의2⑤2호: 재직 근로자로 대지급금을 받은 사람이 퇴직 후 같은 근무·휴업·출산전후휴가 기간에 대해 판결등·확인서 경로의 간이대지급금을 청구하면 지급하지 않습니다. 도산대지급금은 받은 금액을 공제하고 지급합니다(같은 항 1호).' });
    }
    if (workerReceived && type === 'insolvent') {
      warnings.push({ label: '재직 중 받은 간이대지급금은 공제 후 지급',
        detail: '법 제7조의2⑤1호: 퇴직 후 같은 기간에 대해 도산대지급금을 청구하면 재직 중 받은 대지급금에 해당하는 금액을 공제하고 지급합니다. 재직 중 받은 금액을 ‘이미 받은 대지급금’에 입력해 주세요.' });
    }
    if (already > 0) {
      warnings.push({ label: '이미 받은 대지급금 공제',
        detail: '이미 받은 대지급금 ' + already.toLocaleString('en-US') + '원을 계산상 대지급금 ' +
          chosen.calcAmount.toLocaleString('en-US') + '원에서 공제해 ' + chosen.paid.toLocaleString('en-US') +
          '원으로 계산했습니다(법 제7조③3호·4호, 제7조의2⑤1호).' });
    }
    if (chosen.outOfScope > 0) {
      var scopeText;
      var outParts = [];
      var monthsOut = chosen.outOfScope - (type !== 'simple_work' ? sevOutScope : 0);
      monthsOut = money(monthsOut);
      if (type === 'insolvent') {
        scopeText = '도산대지급금은 임금등 최종 ' + chosen.monthLimit + '개월분, 퇴직급여등 최종 3년분만 대상입니다.';
      } else if (type === 'simple_work') {
        scopeText = '재직자 간이대지급금은 맨 나중 체불 발생일부터 소급 3개월 동안의 임금등만 대상입니다.';
      } else {
        scopeText = '간이대지급금은 임금등 최종 3개월분, 퇴직급여등 최종 3년분만 대상입니다.';
      }
      if (monthsOut > 0) outParts.push('기간 밖 임금등 ' + monthsOut.toLocaleString('en-US') + '원');
      if (type !== 'simple_work' && sevOutScope > 0) outParts.push('최종 3년분 밖 퇴직급여등 ' + sevOutScope.toLocaleString('en-US') + '원');
      warnings.push({ label: '대지급금 대상 밖 체불 ' + chosen.outOfScope.toLocaleString('en-US') + '원',
        detail: scopeText + (outParts.length ? ' (' + outParts.join(', ') + ')' : '') +
          ' 이 금액은 대지급금으로 받을 수 없고 사업주에게 청구해야 합니다.' });
    }
    if (type === 'insolvent' && svc < 36) {
      warnings.push({ label: '근속 3년 미만 — 퇴직급여등 상한 비례 계산',
        detail: '계속근로기간이 ' + svc + '개월(3년 미만)이라 연 상한 ' + band.severance.toLocaleString('en-US') +
          '원 × ' + svc + '개월/12 = ' + sevCapFull.toLocaleString('en-US') +
          '원으로 비례 적용했습니다. 고시는 퇴직급여등 1년분 기준만 정하고 있어 실제 금액은 근로복지공단 심사로 확인하세요.' });
    }
    if (type !== 'simple_work' && svc > 36 && sevOutScope > 0) {
      warnings.push({ label: '퇴직급여등 최종 3년분 안분',
        detail: '퇴직급여등은 최종 3년분까지만 대상입니다. 입력한 ' + unpaidSev.toLocaleString('en-US') +
          '원을 전체 근속기간 기준 금액으로 보아 최종 3년분 해당액 ' + sevInScope.toLocaleString('en-US') +
          '원만 범위에 넣고, 나머지 ' + sevOutScope.toLocaleString('en-US') + '원은 범위 밖으로 뺐습니다(근속 ' + svc + '개월 기준).' });
    }
    if (age === 30 || age === 40 || age === 50 || age === 60) {
      warnings.push({ label: '연령 구간 경계 — 만 ' + age + '세',
        detail: '고시는 퇴직 당시 만 나이 기준이며, 만 ' + age + '세부터 「' + band.label + '」 구간이 적용됩니다.' });
    }
    if (type === 'insolvent') {
      var evS = event ? fmt(event) : '';
      if (evS === CUTOFF) {
        warnings.push({ label: '시행일 경계 — 최종 6개월분 적용',
          detail: '법률 제21376호 부칙 제2조는 2026. 8. 20. 시행 이후 회생절차개시 결정·파산선고 결정이 있거나 도산등사실인정을 하는 경우부터 최종 6개월분을 적용합니다. 딱 시행일이면 6개월분으로 계산했습니다.' });
      } else if (evS && evS < CUTOFF) {
        warnings.push({ label: '개정 전 도산 사유 — 최종 3개월분 적용',
          detail: '도산 사유일(' + evS + ')이 2026. 8. 20. 전이므로 종전 기준인 최종 3개월분을 적용했습니다. 기준일은 퇴직일이 아니라 결정·인정일입니다(법률 제21376호 부칙 제2조).' });
      }
      if (chosen.deadlines && chosen.deadlines.applyUsedFallback) {
        warnings.push({ label: '도산 신청일 미입력',
          detail: '회생·파산 신청일(또는 도산등사실인정 신청일)을 비워 결정·인정일로 퇴직 시점(신청일의 1년 전 ~ 3년 이내)을 판정했습니다. 정확한 판정은 신청일을 입력하세요(시행령 제7조①).' });
      }
      if (insolvencyKind === 'recognition' && apply && retire && fmt(apply) > fmt(addMonths(retire, 12))) {
        warnings.push({ label: '도산등사실인정 신청기한(퇴직 다음 날부터 1년) 초과 가능',
          detail: '시행령 제5조②는 도산등사실인정 신청을 퇴직한 날의 다음 날부터 1년 이내로 정합니다. 상시근로자 300명 이하, 사업 폐지·폐지 과정 등 요건도 함께 확인하세요.' });
      }
    }
    if (type === 'simple_work') {
      if (hourlyWage <= 0) {
        warnings.push({ label: '통상임금 시급 미입력',
          detail: '소송·진정 제기일 기준 맨 나중 체불일부터 소급 3개월 동안 근로계약에서 정한 통상임금의 평균을 시급으로 환산한 금액을 입력하면 최저임금 110% 기준(' +
            mw.limit.toLocaleString('en-US') + '원 미만)과 비교합니다(고시 제2021-84호).' });
      } else if (hourlyWage < mw.limit && mw.limit - hourlyWage <= 300) {
        warnings.push({ label: '최저임금 110% 기준에 근접',
          detail: '기준선 ' + mw.limit.toLocaleString('en-US') + '원까지 ' + (mw.limit - hourlyWage).toLocaleString('en-US') +
            '원 남았습니다. 최종 3개월 통상임금 평균(시급 환산)으로 다시 확인하세요.' });
      } else if (hourlyWage >= mw.limit) {
        warnings.push({ label: '최저임금 110% 기준 이상 — 재직자 대지급금 대상 아님',
          detail: hourlyWage.toLocaleString('en-US') + '원은 ' + wageYear + '년 최저임금 ' + mw.hourly.toLocaleString('en-US') +
            '원의 110%인 ' + mw.limit.toLocaleString('en-US') + '원 이상입니다(고시 제2021-84호). 퇴직 후 간이·도산대지급금은 임금 기준 없이 청구할 수 있습니다.' });
      }
    }
    if (type !== 'insolvent' && chosen.deadlines && filing && chosen.deadlines.filingInTime === false) {
      warnings.push({ label: '제기일이 기산일보다 앞섬 — 확인 필요',
        detail: '간이대지급금은 ' + (type === 'simple_work' ? '맨 나중 체불 발생일 다음 날부터' : '퇴직한 날의 다음 날부터') +
          ' ' + (isSuit ? '2년' : '1년') + ' 이내에 제기해야 합니다(시행령 제7조' + (type === 'simple_work' ? '③3호' : '②') +
          '). 제기일 ' + fmt(filing) + '이(가) 기산일 ' + chosen.deadlines.filingStart + '보다 앞섭니다 — 관할 고용노동관서에 확인하세요.' });
    }
    if (type === 'insolvent' && (chosen.wagePaid + chosen.leavePaid + chosen.maternityPaid) > 0) {
      var cutCnt = 0;
      for (var wi = 0; wi < chosen.months.length; wi++) {
        var mr = chosen.months[wi];
        if (mr.counted && mr.kind !== 'none' && mr.excess > 0) cutCnt++;
      }
      if (cutCnt > 0) {
        warnings.push({ label: '월 상한 적용으로 감액 — ' + cutCnt + '개월분',
          detail: '퇴직 당시 만 ' + age + '세(' + band.label + ') 기준 월 상한은 임금 ' + band.wage.toLocaleString('en-US') +
            '원, 휴업수당 ' + band.leave.toLocaleString('en-US') + '원, 출산전후휴가 급여 ' + band.maternity.toLocaleString('en-US') +
            '원입니다. 상한을 넘는 달은 상한까지만 지급하고 초과분은 사업주에게 청구해야 합니다.' });
      }
    }
    if (months.mode === 'simple' && months.monthsCount === 0) {
      warnings.push({ label: '체불 개월 수가 0개월',
        detail: '체불 개월 수를 1 이상 입력하면 월별 상한과 지급액을 계산합니다.' });
    }

    // ------------------------------------------------------------ 최종 결과
    var result = {
      ok: true, errors: errors, warnings: warnings, type: type, typeLabel: TYPE_LABEL[type],
      today: todayS, age: age, band: band,
      monthMode: months.mode, monthsCount: months.monthsCount, monthlyTotal: months.total,
      eligible: chosen.eligible, reasons: chosen.reasons, reasonLabels: chosen.reasonLabels,
      calcAmount: chosen.calcAmount, paid: chosen.paid, applied: chosen.applied,
      scopeUnpaid: chosen.scopeUnpaid, excess: chosen.excess, outOfScope: chosen.outOfScope,
      monthLimit: chosen.monthLimit, months: chosen.months,
      wage3: chosen.wage3 || 0, wagePaid: chosen.wagePaid || 0,
      leavePaid: chosen.leavePaid || 0, maternityPaid: chosen.maternityPaid || 0,
      monthsPaid: chosen.monthsPaid || 0,
      sumCapped: chosen.sumCapped || 0, totalCapCut: chosen.totalCapCut || 0,
      sev: chosen.sev, deadlines: chosen.deadlines, worker: chosen.worker,
      insolvencyAfter: event ? fmt(event) >= CUTOFF : null,
      insolvencyKind: insolvencyKind,
      compare: compare
    };
    return result;
  }

  return {
    compute: compute,
    ageBandOf: ageBandOf,
    insolvencyMonthsOf: insolvencyMonthsOf,
    wageLimitOf: wageLimitOf,
    severanceCapOf: severanceCapOf,
    kindOf: kindOf,
    normalizeMonths: normalizeMonths,
    parseDate: parseDate,
    addDays: addDays,
    addMonths: addMonths,
    diffDays: diffDays,
    strAddDays: strAddDays,
    strAddMonths: strAddMonths,
    AGE_BANDS: AGE_BANDS,
    SIMPLE: SIMPLE,
    WORKER: WORKER,
    CUTOFF: CUTOFF,
    MIN_WAGE: MIN_WAGE,
    KIND_LABEL: KIND_LABEL,
    TYPE_LABEL: TYPE_LABEL,
    INSOLVENCY_KIND: INSOLVENCY_KIND,
    REASON_LABEL: REASON_LABEL,
    COMPARE_NOTE: COMPARE_NOTE
  };
});
