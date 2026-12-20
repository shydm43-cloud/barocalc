/* 예술인·노무제공자(특고) 출산전후급여등 계산 엔진 — 2026-12-21 기준.
   근거 법령·고시 (국가법령정보센터·고용노동부 원문 대조, 2026-12-21):
     · 「고용보험법」 [시행 2026. 11. 27.] [법률 제21699호, 2026. 5. 26., 일부개정]
       제77조의4(예술인의 출산전후급여등), 제77조의9(노무제공자의 출산전후급여등),
       제77조의10(준용 — 제50조·별표 1 등)
     · 「고용보험법 시행령」 [시행 2026. 9. 18.] [대통령령 제36588호]
       제104조의9(예술인의 출산전후급여등의 지급요건 등)
         ①1호 가. 출산·유산·사산일 현재 피보험자: 그 날 이전 피보험단위기간 합산 3개월 이상
                  나. 출산·유산·사산일 현재 피보험자 아님: 그 날 이전 18개월 동안 3개월 이상
         ①2호 지급기간에 노무제공을 하지 않을 것(노무제공·자영업 소득이 각각 고시금액 미만이면 인정)
         ①3호 출산·유산·사산일부터 12개월 이내 신청(천재지변·질병·구속 등은 사유 종료 후 30일)
         ② 지급기간: 출산 90일(미숙아 100일, 다태아 120일, 출산 후 45일(다태아 60일) 이상),
            유산·사산 15주 이내 10일 / 16~21주 30일 / 22~27주 60일 / 28주 이상 90일
         ③ 월평균보수: 출산·유산·사산일부터 소급 1년(상실 중이면 18개월) 월평균보수,
            상한액·하한액은 고용노동부장관 고시
         ④ 같은 출산으로 근로자 출산전후휴가 급여등, 사업주 금품, 다른 지위(노무제공자·예술인)의
            출산전후급여등·금품을 받으면 그 금액을 제외하고 지급
       제104조의16(노무제공자의 출산전후급여등의 지급요건 등) — 같은 내용, "예술인"을 "노무제공자"로
     · 고용노동부고시 제2025-125호 「예술인 출산전후급여등 상한액 및 하한액 고시」
       [시행 2026. 1. 1., 2025. 12. 30. 일부개정, 유효기간 2026. 12. 31.]
       상한: 90일 660만원·매 30일 220만원 / 미숙아 100일 7,333,330원(매 30일 220만원, 마지막 10일 733,330원)
             / 다태아 120일 880만원·매 30일 220만원
       하한: 90일 180만원·매 30일 60만원 / 미숙아 100일 200만원(마지막 10일 20만원) / 다태아 120일 240만원
       90·100·120일 미만 지급기간: 일수로 계산한 금액
     · 고용노동부고시 제2025-126호 「노무제공자 출산전후급여등 상한액 및 하한액 고시」
       [시행 2026. 1. 1., 2025. 12. 30. 일부개정, 유효기간 2026. 12. 31.]
       상한: 예술인과 같음(매 30일 220만원, 90일 660만원, 100일 7,333,330원, 120일 880만원)
       하한: 90일 240만원·매 30일 80만원 / 미숙아 100일 2,666,660원(마지막 10일 266,660원) / 다태아 120일 320만원
     · 고용노동부고시 제2025-127호 「예술인의 출산전후급여등의 지급기간 중 소득허용금액에 관한 고시」
       · 고용노동부고시 제2025-128호 「노무제공자의 출산전후급여등의 지급기간 중 소득허용금액에 관한 고시」
       [2026. 1. 1. 시행, 유효기간 2026. 12. 31.] — 두 고시 내용 동일
       가. 노무제공 소득: 매 30일 출산일 직전 1년간 월평균보수 × 40분의 15
           (월평균보수 1,333,340원 미만이면 50만원, 400만원 초과면 150만원) 미만
       나. 자영업 소득: 매 30일 150만원 미만
       다. 둘 다 있으면 각각의 기준을 모두 충족해야 함
   │ 2027년 고시: 2026-12-18 고용노동부 공고 제2026-616호(노무제공자 상·하한 고시 개정안 행정예고)
       등 개정안이 행정예고 중이며 2026-12-21 기준 확정 고시 전. 2027년 출산·유산·사산은
       2026년 금액으로 계산한 참고값임을 경고로 표시한다.
   │ 단수: 고시 금액과 같은 방식 — 매 30일에 해당하는 금액은 그대로, 30일 미만(마지막 10일 등)은
       일할 계산 후 10원 미만 버림. (90일 660만·100일 7,333,330·120일 880만·10일 733,330 등 고시 원문과 일치) */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcArtistMaternity = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DAY = 86400000;

  var RULES = {
    year: 2026,
    kinds: {
      artist: {
        key: 'artist', name: '예술인', nameFull: '예술인 고용보험',
        upper: 2200000, lower: 600000,
        gosiCap: '고시 제2025-125호', gosiIncome: '고시 제2025-127호',
        law: '고용보험법 제77조의4 · 시행령 제104조의9'
      },
      platform: {
        key: 'platform', name: '노무제공자', nameFull: '노무제공자(특고·플랫폼) 고용보험',
        upper: 2200000, lower: 800000,
        gosiCap: '고시 제2025-126호', gosiIncome: '고시 제2025-128호',
        law: '고용보험법 제77조의9 · 시행령 제104조의16'
      }
    },
    incomeRate: 15 / 40,          // 월평균보수 × 15/40 (고시 제2025-127·128호)
    incomeFloorPay: 1333340,      // 이 값 "미만"이면 허용금액 50만원
    incomeFloor: 500000,
    incomeCeilPay: 4000000,       // 이 값 "초과"면 허용금액 150만원
    incomeCeil: 1500000,
    selfLimit: 1500000,           // 자영업 소득 매 30일 150만원 미만
    monthsRequired: 3,            // 피보험단위기간 3개월 이상
    claimMonths: 12,              // 출산(유산·사산)일부터 12개월 이내 신청
    types: {
      single:    { key: 'single',    label: '출산 · 단태아',          short: '단태아',        days: 90,  group: 'birth' },
      premature: { key: 'premature', label: '출산 · 미숙아',          short: '미숙아',        days: 100, group: 'birth' },
      multiple:  { key: 'multiple',  label: '출산 · 다태아(둘 이상)', short: '다태아',        days: 120, group: 'birth' },
      loss1:     { key: 'loss1',     label: '유산·사산 · 임신 15주 이내', short: '유산·사산 15주 이내', days: 10, group: 'loss' },
      loss2:     { key: 'loss2',     label: '유산·사산 · 임신 16~21주',   short: '유산·사산 16~21주',   days: 30, group: 'loss' },
      loss3:     { key: 'loss3',     label: '유산·사산 · 임신 22~27주',   short: '유산·사산 22~27주',   days: 60, group: 'loss' },
      loss4:     { key: 'loss4',     label: '유산·사산 · 임신 28주 이상', short: '유산·사산 28주 이상', days: 90, group: 'loss' }
    }
  };
  var KIND_ORDER = ['artist', 'platform'];
  var TYPE_ORDER = ['single', 'premature', 'multiple', 'loss1', 'loss2', 'loss3', 'loss4'];

  // ---------------------------------------------------------------- 기본 도우미
  function toInt(v, dflt) {
    if (v === null || v === undefined || v === '') return dflt;
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return n;
  }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function floor10(v) {
    if (!isFinite(v) || v <= 0) return 0;
    return Math.floor(v / 10 + 1e-9) * 10;
  }
  function comma(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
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
  function addMonths(p, n) {
    var total = p.y * 12 + (p.m - 1) + n;
    var y = Math.floor(total / 12);
    var m = ((total % 12) + 12) % 12 + 1;
    var d = Math.min(p.d, daysInMonth(y, m));
    return { y: y, m: m, d: d };
  }
  function diffDays(from, to) { return serial(to) - serial(from); }

  // ---------------------------------------------------------------- 금액 계산
  // 고시 구조: 매 30일 금액 × (30일 횟수) + 30일 미만 일수는 일할 후 10원 미만 버림
  function amountWith(monthly, days) {
    if (!(days > 0) || !(monthly > 0)) return 0;
    var full = Math.floor(days / 30);
    var rem = days % 30;
    return Math.round(full * monthly) + (rem ? floor10(monthly * rem / 30) : 0);
  }
  function clampInfo(kind, monthly) {
    var k = RULES.kinds[kind] || RULES.kinds.artist;
    var pay = Math.max(0, Number(monthly) || 0);
    return {
      applied: clamp(pay, k.lower, k.upper),
      clampType: pay > k.upper ? 'upper' : (pay < k.lower ? 'lower' : 'none'),
      upper: k.upper, lower: k.lower
    };
  }
  // 월평균보수 → 지급액 (유형·종류 지정, 상·하한 자동 적용)
  function amountFor(kind, typeKey, monthly) {
    var t = RULES.types[typeKey] || RULES.types.single;
    var c = clampInfo(kind, monthly);
    return amountWith(c.applied, t.days);
  }
  // 노무제공 소득 허용금액 (매 30일, 미만) — 고시 제2025-127·128호
  function incomeLimitFor(monthly) {
    var pay = Math.max(0, Number(monthly) || 0);
    if (pay < RULES.incomeFloorPay) return RULES.incomeFloor;
    if (pay > RULES.incomeCeilPay) return RULES.incomeCeil;
    return Math.floor(pay * RULES.incomeRate + 1e-9);   // 원 미만 버림
  }

  // ---------------------------------------------------------------- 핵심 계산
  function compute(input) {
    var o = input || {};
    var errors = [];
    var warnings = [];

    var kind = o.kind === 'platform' ? 'platform' : 'artist';
    var kInfo = RULES.kinds[kind];
    var typeKey = RULES.types[o.type] ? o.type : 'single';
    var tInfo = RULES.types[typeKey];
    var days = tInfo.days;
    var status = o.status === 'lost' ? 'lost' : 'insured';

    var avgPay = Math.max(0, toInt(o.avgPay, 2000000));
    var insuredMonths = Math.max(0, toInt(o.insuredMonths, 12));
    var laborIncome = Math.max(0, toInt(o.laborIncome, 0));
    var selfIncome = Math.max(0, toInt(o.selfIncome, 0));
    var deductionIn = Math.max(0, toInt(o.deduction, 0));
    var todayP = parseDate(o.today) || { y: 2026, m: 12, d: 21 };
    var todayStr = fmt(todayP);
    var birthP = parseDate(o.birthDate);
    var birthStr = birthP ? fmt(birthP) : '';

    if (avgPay <= 0) errors.push('월평균보수를 1원 이상 입력하세요. 출산일 직전 1년(상실 중이면 18개월) 동안의 월평균 보수입니다.');
    if (!birthStr) errors.push('출산(유산·사산)일을 올바른 날짜(예: 2026-10-01)로 입력하세요.');

    var emptyResult = function () {
      return {
        ok: false, errors: errors, warnings: warnings, year: RULES.year,
        kind: kind, kindName: kInfo.name, kindFull: kInfo.nameFull, gosiCap: kInfo.gosiCap, gosiIncome: kInfo.gosiIncome, law: kInfo.law,
        type: typeKey, typeLabel: tInfo.label, typeShort: tInfo.short, group: tInfo.group, days: days,
        status: status, statusName: status === 'lost' ? '출산일 현재 피보험자 아님(상실)' : '출산일 현재 피보험자(가입 중)',
        monthsRequired: RULES.monthsRequired,
        avgPay: avgPay, appliedMonthly: 0, clampType: 'none', upper: kInfo.upper, lower: kInfo.lower,
        full30: 0, remDays: 0, fullPart: 0, remPart: 0,
        grossAmount: 0, rawGross: 0, capAmount: 0, floorAmount: 0, capApplied: false, floorApplied: false,
        laborIncome: laborIncome, selfIncome: selfIncome, incomeLimit: 0, selfLimit: RULES.selfLimit,
        laborOk: false, selfOk: false, noWorkOk: false, hasLabor: laborIncome > 0, hasSelf: selfIncome > 0,
        insuredMonths: insuredMonths, monthsOk: false,
        birthDate: birthStr, deadline: '', claimDaysLeft: null, onTimeOk: false, claimExpired: false,
        deduction: 0, deductionApplied: 0, deductionCapped: false,
        eligible: false, payable: 0,
        checks: [], compareKinds: [], compareTypes: [], today: todayStr
      };
    };
    if (errors.length) return emptyResult();

    // 상·하한
    var c = clampInfo(kind, avgPay);
    var appliedMonthly = c.applied;
    var clampType = c.clampType;
    var upper = kInfo.upper, lower = kInfo.lower;
    var full30 = Math.floor(days / 30);
    var remDays = days % 30;
    var fullPart = Math.round(full30 * appliedMonthly);
    var remPart = remDays ? floor10(appliedMonthly * remDays / 30) : 0;
    var grossAmount = fullPart + remPart;
    var rawGross = amountWith(avgPay, days);
    var capAmount = amountWith(upper, days);
    var floorAmount = amountWith(lower, days);

    // 소득허용금액 (매 30일)
    var incomeLimit = incomeLimitFor(avgPay);
    var selfLimit = RULES.selfLimit;
    var laborOk = laborIncome < incomeLimit;
    var selfOk = selfIncome < selfLimit;
    var noWorkOk = laborOk && selfOk;

    // 피보험단위기간·신청 기한
    var monthsOk = insuredMonths >= RULES.monthsRequired - 1e-9;
    var deadlineP = addMonths(birthP, RULES.claimMonths);
    var deadlineStr = fmt(deadlineP);
    var claimDaysLeft = diffDays(todayP, deadlineP);
    var onTimeOk = claimDaysLeft >= 0;

    var eligible = monthsOk && noWorkOk && onTimeOk;
    var deductionApplied = Math.min(deductionIn, grossAmount);
    var payable = eligible ? Math.max(0, grossAmount - deductionApplied) : 0;

    // 요건 체크 표
    var checks = [
      {
        key: 'months', label: '피보험단위기간 3개월 이상', ok: monthsOk,
        detail: insuredMonths + '개월 — ' + (status === 'lost'
          ? '출산일 현재 피보험자 아님: 출산일 이전 18개월 동안 합산 ' + RULES.monthsRequired + '개월 이상'
          : '출산일 현재 피보험자: 출산일 이전 합산 ' + RULES.monthsRequired + '개월 이상') + ' (시행령 ' + (kind === 'artist' ? '제104조의9①1호' : '제104조의16①1호') + ')'
      },
      {
        key: 'labor', label: '노무제공 소득 — 허용금액 미만', ok: laborOk,
        detail: '매 30일 ' + comma(laborIncome) + '원 ' + (laborOk ? '< ' : '≥ ') + comma(incomeLimit) + '원 (월평균보수 ' +
          comma(avgPay) + '원 × 15/40' + (avgPay < RULES.incomeFloorPay ? ' → 하한 50만원' : (avgPay > RULES.incomeCeilPay ? ' → 상한 150만원' : '')) + ')'
      },
      {
        key: 'self', label: '자영업 소득 — 허용금액 미만', ok: selfOk,
        detail: '매 30일 ' + comma(selfIncome) + '원 ' + (selfOk ? '< ' : '≥ ') + comma(selfLimit) + '원'
      },
      {
        key: 'claim', label: '출산(유산·사산)일부터 12개월 이내 신청', ok: onTimeOk,
        detail: deadlineStr + '까지 · ' + (onTimeOk ? '남은 ' + claimDaysLeft + '일' : Math.abs(claimDaysLeft) + '일 지남')
      },
      {
        key: 'clamp', label: '월평균보수 상·하한 적용', ok: true,
        detail: '월 ' + comma(avgPay) + '원 → 적용 월액 ' + comma(appliedMonthly) + '원 (' +
          (clampType === 'upper' ? '상한 적용' : (clampType === 'lower' ? '하한 적용' : '상·하한 안')) +
          ' · 상한 ' + comma(upper) + '원 / 하한 ' + comma(lower) + '원)'
      }
    ];

    // 확인할 점
    if (clampType === 'upper') {
      warnings.push({
        label: '상한 적용',
        detail: '월평균보수 ' + comma(avgPay) + '원이 2026년 상한(매 30일 220만원)을 넘어 상한으로 계산했습니다(' + kInfo.gosiCap + ').'
      });
    }
    if (clampType === 'lower') {
      warnings.push({
        label: '하한 적용',
        detail: '월평균보수 ' + comma(avgPay) + '원이 ' + kInfo.name + ' 하한(매 30일 ' + comma(lower) +
          '원)보다 낮아 하한으로 계산했습니다(' + kInfo.gosiCap + ').'
      });
    }
    if (!monthsOk) {
      warnings.push({
        label: '피보험단위기간 3개월 미만',
        detail: status === 'lost'
          ? '출산(유산·사산)일 현재 피보험자가 아니면 출산일 이전 18개월 동안 ' + kInfo.name + ' 피보험단위기간이 합산 3개월 이상이어야 합니다(시행령 ' + (kind === 'artist' ? '제104조의9①1호나목' : '제104조의16①1호나목') + ').'
          : '출산(유산·사산)일 현재 피보험자이면 출산일 이전 ' + kInfo.name + ' 피보험단위기간이 합산 3개월 이상이어야 합니다(시행령 ' + (kind === 'artist' ? '제104조의9①1호가목' : '제104조의16①1호가목') + ').'
      });
    }
    if (!laborOk) {
      warnings.push({
        label: '노무제공 소득 허용금액 초과 — 해당 기간 부지급',
        detail: '지급기간 중 매 30일 노무제공 소득 ' + comma(laborIncome) + '원이 허용금액 ' + comma(incomeLimit) +
          '원 이상입니다. 허용금액과 같거나 넘으면 노무제공을 한 것으로 보아 지급하지 않습니다(' + kInfo.gosiIncome + ').'
      });
    }
    if (!selfOk) {
      warnings.push({
        label: '자영업 소득 허용금액 초과 — 해당 기간 부지급',
        detail: '지급기간 중 매 30일 자영업 소득 ' + comma(selfIncome) + '원이 허용금액 ' + comma(selfLimit) +
          '원 이상입니다(' + kInfo.gosiIncome + ').'
      });
    }
    if (!laborOk && !selfOk) {
      warnings.push({
        label: '노무제공·자영업 소득 모두 있음',
        detail: '노무제공 소득과 자영업 소득이 모두 있으면 각각의 허용금액을 모두 충족해야 노무제공을 하지 않은 것으로 인정합니다(' + kInfo.gosiIncome + ' Ⅰ.다).'
      });
    }
    if (!onTimeOk) {
      warnings.push({
        label: '신청 기한 지남',
        detail: '출산(유산·사산)일부터 12개월 이내인 ' + deadlineStr + '이 지났습니다. 천재지변·본인이나 배우자·직계존속·직계비속의 질병이나 부상·범죄 혐의 구속 등 사유가 있으면 그 사유가 끝난 날부터 30일 이내에 신청할 수 있습니다(시행령 ' + (kind === 'artist' ? '제104조의9①3호' : '제104조의16①3호') + ').'
      });
    }
    if (deductionApplied > 0) {
      warnings.push({
        label: '중복 지급 공제',
        detail: '같은 출산·유산·사산으로 이미 받은 금액 ' + comma(deductionApplied) + '원을 공제했습니다(시행령 ' +
          (kind === 'artist' ? '제104조의9④' : '제104조의16④') + '). 근로자 출산전후휴가 급여등, 사업주가 준 금품, 다른 지위(예술인↔노무제공자)로 받은 출산전후급여등·금품이 대상입니다.'
      });
    }
    if (deductionApplied >= grossAmount && grossAmount > 0) {
      warnings.push({
        label: '공제 후 지급액 0원',
        detail: '공제액이 산정 급여(' + comma(grossAmount) + '원)보다 커서 지급액이 0원입니다. 0원 미만으로 깎지 않습니다.'
      });
    }
    if (deductionIn > grossAmount) {
      warnings.push({
        label: '공제액이 산정 급여보다 큼',
        detail: '입력한 공제액 ' + comma(deductionIn) + '원 중 산정 급여 ' + comma(grossAmount) + '원까지만 반영합니다.'
      });
    }
    if (birthP.y >= 2027) {
      warnings.push({
        label: '2027년 고시 미확정',
        detail: '2026년 고시(제2025-125호·제2025-126호·제2025-127호·제2025-128호)는 2026. 12. 31.까지 효력이 있습니다. 2026. 12. 18. 개정안 행정예고(고용노동부 공고 제2026-616호 등)가 진행 중이라 2027년에 출산·유산·사산하는 경우 2026년 금액으로 계산한 참고값입니다.'
      });
    }
    if (status === 'lost') {
      warnings.push({
        label: '출산일 현재 피보험자 아님(상실)',
        detail: '월평균보수는 출산일 직전 18개월, 피보험단위기간도 출산일 이전 18개월 동안 합산 3개월 이상을 기준으로 합니다(시행령 ' + (kind === 'artist' ? '제104조의9①1호나목·③' : '제104조의16①1호나목·③') + ').'
      });
    }
    if (tInfo.group === 'loss') {
      warnings.push({
        label: '유산·사산 — ' + tInfo.label,
        detail: '유산·사산한 날부터 ' + days + '일분을 지급합니다. 임신 기간 15주 이내 10일 / 16~21주 30일 / 22~27주 60일 / 28주 이상 90일이며, 90일 미만은 일수로 계산합니다(시행령 ' + (kind === 'artist' ? '제104조의9②2호' : '제104조의16②') + ').'
      });
    }
    if (tInfo.group === 'birth' && typeKey === 'multiple') {
      warnings.push({
        label: '다태아 — 출산 후 60일 이상',
        detail: '출산 전과 후를 연속해 120일로 하되 출산 후에 60일 이상이 되도록 합니다(시행령 ' + (kind === 'artist' ? '제104조의9②1호가목' : '제104조의16②') + ').'
      });
    }

    // 예술인 vs 노무제공자 비교 (같은 유형·같은 월평균보수)
    var compareKinds = KIND_ORDER.map(function (kk) {
      var r = RULES.kinds[kk];
      var ck = clampInfo(kk, avgPay);
      return {
        kind: kk, name: r.name, fullName: r.nameFull, selected: kk === kind,
        upper: r.upper, lower: r.lower, appliedMonthly: ck.applied, clampType: ck.clampType,
        amount: amountWith(ck.applied, days),
        capAmount: amountWith(r.upper, days), floorAmount: amountWith(r.lower, days),
        gosiCap: r.gosiCap, gosiIncome: r.gosiIncome
      };
    });

    // 출산 유형별 비교 (내 월평균보수 기준, 예술인·노무제공자 각각)
    var artistClamp = clampInfo('artist', avgPay);
    var platformClamp = clampInfo('platform', avgPay);
    var compareTypes = TYPE_ORDER.map(function (tk) {
      var t = RULES.types[tk];
      var a = amountWith(artistClamp.applied, t.days);
      var p = amountWith(platformClamp.applied, t.days);
      return {
        type: tk, label: t.label, short: t.short, days: t.days, group: t.group, selected: tk === typeKey,
        artist: a, platform: p, current: kind === 'artist' ? a : p,
        capAmount: amountWith(kInfo.upper, t.days),
        floorArtist: amountWith(RULES.kinds.artist.lower, t.days),
        floorPlatform: amountWith(RULES.kinds.platform.lower, t.days)
      };
    });

    return {
      ok: true, errors: errors, warnings: warnings, year: RULES.year,
      kind: kind, kindName: kInfo.name, kindFull: kInfo.nameFull, gosiCap: kInfo.gosiCap, gosiIncome: kInfo.gosiIncome, law: kInfo.law,
      type: typeKey, typeLabel: tInfo.label, typeShort: tInfo.short, group: tInfo.group, days: days,
      status: status, statusName: status === 'lost' ? '출산일 현재 피보험자 아님(상실)' : '출산일 현재 피보험자(가입 중)',
      monthsRequired: RULES.monthsRequired,
      avgPay: avgPay, appliedMonthly: appliedMonthly, clampType: clampType, upper: upper, lower: lower,
      full30: full30, remDays: remDays, fullPart: fullPart, remPart: remPart,
      grossAmount: grossAmount, rawGross: rawGross, capAmount: capAmount, floorAmount: floorAmount,
      capApplied: clampType === 'upper', floorApplied: clampType === 'lower',
      laborIncome: laborIncome, selfIncome: selfIncome, incomeLimit: incomeLimit, selfLimit: selfLimit,
      laborOk: laborOk, selfOk: selfOk, noWorkOk: noWorkOk, hasLabor: laborIncome > 0, hasSelf: selfIncome > 0,
      insuredMonths: insuredMonths, monthsOk: monthsOk,
      birthDate: birthStr, deadline: deadlineStr, claimDaysLeft: claimDaysLeft, onTimeOk: onTimeOk, claimExpired: !onTimeOk,
      deduction: deductionIn, deductionApplied: deductionApplied, deductionCapped: deductionIn >= grossAmount,
      eligible: eligible, payable: payable,
      checks: checks, compareKinds: compareKinds, compareTypes: compareTypes, today: todayStr
    };
  }

  return {
    compute: compute,
    amountWith: amountWith,
    amountFor: amountFor,
    clampInfo: clampInfo,
    incomeLimitFor: incomeLimitFor,
    RULES: RULES,
    KIND_ORDER: KIND_ORDER,
    TYPE_ORDER: TYPE_ORDER
  };
});
