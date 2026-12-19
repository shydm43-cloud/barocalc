/* 노란우산공제 소득공제·해지 세금 계산기 — 2026년 기준
   근거
     · 「조세특례제한법」[시행 2026. 9. 18.] 제86조의3 (소기업·소상공인 공제부금에 대한 소득공제 등)
       ① 연간 공제부금 납부액과 다음 구간별 금액 중 적은 금액에, 해당 과세연도 사업소득금액
         (법인의 대표자로서 총급여 8천만원 이하인 거주자는 근로소득금액)에서 부동산임대업의
         소득금액을 차감한 금액이 사업소득금액에서 차지하는 비율을 곱한 금액을 공제
         (한도: 그 차감한 금액). 1. 4천만원 이하 600만원  2. 4천~6천 500만원
         3. 6천~1억 400만원  4. 1억 초과 200만원
         (법률 제20778호, 2025. 3. 14. 개정 — 2025년 납입부금부터)
       ③ 폐업 등 사유로 공제금을 받으면 퇴직소득 = 공제금 − 실제 소득공제받은 금액을 초과하여
         납입한 금액의 누계액. 근속연수는 가입기간을 고려하여 대통령령으로 계산
       ④ 폐업 등 사유 전 해지: 기타소득 = 해약환급금 − 실제 소득공제받은 금액을 초과하여
         납입한 금액의 누계액. 다만 2호 각 목(120개월 이상 + 경영악화, 해외이주 등)은 ③ 적용
       ⑦ 해지 소득세는 가입자가 받는 환급금을 한도
     · 「조세특례제한법 시행령」[시행 2026. 12. 3.] 제80조의3
       ① 연 1,800만원 이하의 공제부금을 납입하는 공제
       ③ 근속연수 = 공제부금 납입월수 ÷ 12 (1년 미만은 1년으로 본다; 중간정산 후 납입월수)
       ④ 폐업 등 사유 — 1. 폐업·해산(현물출자 폐업, 배우자·자녀 양도 폐업 포함),
         2. 사망, 3. 법인 대표자 지위 상실, 4. 60세 이상·납입 120개월 이상 청구,
         5. 「중소기업협동조합법 시행령」 제37조①5~8호
       ⑤ 경영악화 — 기준과세연도 전전(신고기한 전 해지) 또는 직전(신고기한 후 해지)
         과세연도 총수입금액이 전 3개 과세연도 평균보다 20% 이상 감소 (2026. 2. 27. 개정)
       ⑥ 해외이주 등 — 해지 전 6개월 이내 천재지변·해외이주·3개월 이상 입원치료·중앙회 해산·
         재난으로 15일 이상 입원치료 피해
       ⑩ 초과 납입액 누계가 환급금보다 많으면 기타소득은 0
     · 「중소기업협동조합법 시행령」[시행 2026. 6. 3.] 제37조①1~8호(공제사유)
     · 「소득세법」[시행 2026. 7. 1.] 제14조③8호가목(기타소득금액 300만원 이하 분리과세),
       제21조①18호(소기업·소상공인 공제부금 해지일시금), 제47조(근로소득공제),
       제48조(퇴직소득공제), 제55조(종합소득세율·퇴직소득 산출세액),
       제129조①6호나목(제21조①18호 기타소득 원천징수세율 15%)
     · 「지방세법」[시행 2026. 7. 1.] 제92조④(퇴직소득 개인지방소득세),
       제103조의13①(원천징수 소득세의 100분의 10 특별징수)
     · 중소기업중앙회 노란우산 「해약환급금 안내」·「공제금 지급예시표」·「공제금 안내」
       (2026-12-19 조회) — 가입 시기별 일반해약 환급률, 퇴직소득세 예시값
   주의
     · 2016. 1. 1. 이후 가입자(개정세법) 기준. 2015. 12. 31. 이전 가입자는 종전 세법(이자소득세 15.4%).
     · 해약환급금·공제금의 이자는 입력한 '적립 이자(퇴임·노령공제금 이자)'를 그대로 쓴다.
       폐업·사망 공제금 이자는 기준이율에 가산금리가 붙어 이 계산보다 클 수 있다.
*/
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcYellowUmbrella = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    annualLimit: 18000000,       // 시행령 제80조의3① 연 1,800만원 이하 공제부금
    corpSalaryCap: 80000000,     // 법인 대표자 총급여 8천만원 이하 → 근로소득금액
    otherRate: 0.15,             // 소득세법 제129조①6호나목 — 기타소득 원천징수세율 15%
    localRate: 0.10,             // 지방세법 제103조의13① — 소득세의 10%
    aggregateThreshold: 3000000, // 소득세법 제14조③8호가목 — 기타소득금액 300만원
    specialMonths: 120,          // 조특법 제86조의3④2호가 — 120개월 이상
    hardshipDrop: 0.20,          // 시행령 제80조의3⑤ — 총수입금액 20% 이상 감소
    minimumMonths: 1
  };

  // 소득세법 제55조① 종합소득세율 (2026년)
  var BRACKETS = [
    { upTo: 14000000, rate: 0.06, cut: 0 },
    { upTo: 50000000, rate: 0.15, cut: 1260000 },
    { upTo: 88000000, rate: 0.24, cut: 5760000 },
    { upTo: 150000000, rate: 0.35, cut: 15440000 },
    { upTo: 300000000, rate: 0.38, cut: 19940000 },
    { upTo: 500000000, rate: 0.40, cut: 25940000 },
    { upTo: 1000000000, rate: 0.42, cut: 35940000 },
    { upTo: Infinity, rate: 0.45, cut: 65940000 }
  ];

  // 조세특례제한법 제86조의3① 구간별 소득공제 한도
  var LIMITS = [
    { upTo: 40000000, limit: 6000000, label: '4,000만원 이하' },
    { upTo: 60000000, limit: 5000000, label: '4,000만원 초과 6,000만원 이하' },
    { upTo: 100000000, limit: 4000000, label: '6,000만원 초과 1억원 이하' },
    { upTo: Infinity, limit: 2000000, label: '1억원 초과' }
  ];

  // 중소기업중앙회 노란우산 「해약환급금 안내」 — 가입 시기별 일반해약 환급률
  // pay: 납부부금 비율, interest: 퇴임·노령공제금 이자 비율
  var COHORTS = {
    y2026: {
      name: '2026.1.1 이후 가입',
      bands: [
        { from: 1, to: 3, pay: 0.80, interest: 0, label: '1~3회' },
        { from: 4, to: 6, pay: 0.90, interest: 0, label: '4~6회' },
        { from: 7, to: 12, pay: 1.00, interest: 0, label: '7~12회' },
        { from: 13, to: 24, pay: 1.00, interest: 0.10, label: '13~24회' },
        { from: 25, to: 36, pay: 1.00, interest: 0.20, label: '25~36회' },
        { from: 37, to: 60, pay: 1.00, interest: 0.30, label: '37~60회' },
        { from: 61, to: 72, pay: 1.00, interest: 0.40, label: '61~72회' },
        { from: 73, to: 120, pay: 1.00, interest: 0.50, label: '73~120회' },
        { from: 121, to: 180, pay: 1.00, interest: 0.70, label: '121~180회' },
        { from: 181, to: 240, pay: 1.00, interest: 0.80, label: '181~240회' },
        { from: 241, to: Infinity, pay: 1.00, interest: 0.95, label: '241회 이상' }
      ]
    },
    y2021: {
      name: '2021.8.1 ~ 2025.12.31 가입',
      bands: [
        { from: 1, to: 3, pay: 0.80, interest: 0, label: '1~3회' },
        { from: 4, to: 6, pay: 0.90, interest: 0, label: '4~6회' },
        { from: 7, to: 36, pay: 1.00, interest: 0, label: '7~36회' },
        { from: 37, to: 60, pay: 1.00, interest: 1.00, label: '37~60회', approx: true },
        { from: 61, to: 72, pay: 1.00, interest: 0.40, label: '61~72회' },
        { from: 73, to: 120, pay: 1.00, interest: 0.50, label: '73~120회' },
        { from: 121, to: 180, pay: 1.00, interest: 0.70, label: '121~180회' },
        { from: 181, to: 240, pay: 1.00, interest: 0.80, label: '181~240회' },
        { from: 241, to: Infinity, pay: 1.00, interest: 0.95, label: '241회 이상' }
      ]
    },
    y2018: {
      name: '2018.1.1 ~ 2021.7.31 가입',
      bands: [
        { from: 1, to: 3, pay: 0.80, interest: 0, label: '1~3회' },
        { from: 4, to: 12, pay: 0.90, interest: 0, label: '4~12회' },
        { from: 13, to: 36, pay: 1.00, interest: 0, label: '13~36회' },
        { from: 37, to: 60, pay: 1.00, interest: 1.00, label: '37~60회', approx: true },
        { from: 61, to: 72, pay: 1.00, interest: 0.40, label: '61~72회' },
        { from: 73, to: 120, pay: 1.00, interest: 0.50, label: '73~120회' },
        { from: 121, to: 180, pay: 1.00, interest: 0.70, label: '121~180회' },
        { from: 181, to: 240, pay: 1.00, interest: 0.80, label: '181~240회' },
        { from: 241, to: Infinity, pay: 1.00, interest: 0.95, label: '241회 이상' }
      ]
    }
  };

  // 조특법 시행령 제80조의3④·⑤·⑥에 따른 해지 사유
  var REASONS = {
    general: { name: '일반해지 (중도해지)', short: '일반해지', retirement: false },
    closure: { name: '폐업·해산 (현물출자·배우자·자녀 양도 포함)', short: '폐업·해산', retirement: true },
    death: { name: '사망', short: '사망', retirement: true },
    cease: { name: '법인 대표자 지위 상실', short: '대표자 지위 상실', retirement: true },
    oldage: { name: '60세 이상·120개월 이상 노령 공제금', short: '노령 공제금', retirement: true },
    disaster: { name: '자연·사회재난, 6개월 이상 요양, 회생·파산', short: '재난·요양·회생', retirement: true },
    hardship: { name: '120개월 이상 + 경영악화 특별해지', short: '경영악화 특별해지', retirement: true },
    overseas: { name: '해외이주 등 특별해지 (해지 전 6개월 이내 사유)', short: '해외이주 등 특별해지', retirement: true }
  };

  function num(v) {
    var n = Number(v);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function comma(n) { return String(Math.round(n)).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ','); }

  // 소득세법 제47조① 근로소득공제 (법인 대표자 총급여 → 근로소득금액)
  function workIncomeDeduction(salary) {
    var s = Math.max(0, Number(salary) || 0);
    var d;
    if (s <= 5000000) d = s * 0.70;
    else if (s <= 15000000) d = 3500000 + (s - 5000000) * 0.40;
    else if (s <= 45000000) d = 7500000 + (s - 15000000) * 0.15;
    else if (s <= 100000000) d = 12000000 + (s - 45000000) * 0.05;
    else d = 14750000 + (s - 100000000) * 0.02;
    d = Math.min(d, 20000000);
    d = Math.min(d, s);
    return Math.floor(d + 1e-9);
  }

  function limitOf(income) {
    for (var i = 0; i < LIMITS.length; i++) {
      if (income <= LIMITS[i].upTo) return LIMITS[i];
    }
    return LIMITS[LIMITS.length - 1];
  }

  function marginalRateOf(income) {
    for (var i = 0; i < BRACKETS.length; i++) {
      if (income <= BRACKETS[i].upTo) return BRACKETS[i].rate;
    }
    return BRACKETS[BRACKETS.length - 1].rate;
  }

  function bracketTax(base) {
    var b = BRACKETS[BRACKETS.length - 1];
    for (var i = 0; i < BRACKETS.length; i++) {
      if (base <= BRACKETS[i].upTo) { b = BRACKETS[i]; break; }
    }
    return { tax: Math.max(0, base * b.rate - b.cut), rate: b.rate };
  }

  // 소득세법 제48조①1호 근속연수 공제
  function serviceDeduction(years) {
    var y = Math.max(1, Number(years) || 1);
    if (y <= 5) return y * 1000000;
    if (y <= 10) return 5000000 + (y - 5) * 2000000;
    if (y <= 20) return 15000000 + (y - 10) * 2500000;
    return 40000000 + (y - 20) * 3000000;
  }

  // 소득세법 제48조①2호 환산급여 공제 (2026. 7. 1. 시행 조문)
  function convertedDeduction(converted) {
    var c = Math.max(0, Number(converted) || 0);
    if (c <= 8000000) return c;
    if (c <= 70000000) return 8000000 + (c - 8000000) * 0.6;
    if (c <= 100000000) return 45200000 + (c - 70000000) * 0.55;
    if (c <= 300000000) return 61700000 + (c - 100000000) * 0.45;
    return 151700000 + (c - 300000000) * 0.35;
  }

  // ---------------------------------------------------------------- 소득공제
  function deduction(o) {
    o = o || {};
    var entity = o.entity === 'corp' ? 'corp' : 'sole';
    var business = num(o.businessIncome);
    var rental = entity === 'sole' ? Math.min(num(o.rentalIncome), business) : 0;
    var salary = num(o.salary);
    var annualPaid = num(o.annualPaid);

    var res = {
      entity: entity,
      businessIncome: business,
      rentalIncome: rental,
      salary: salary,
      workDeduction: 0,
      workIncome: 0,
      baseIncome: 0,
      baseLabel: entity === 'corp' ? '근로소득금액' : '사업소득금액',
      bracketLimit: 0,
      bracketLabel: '',
      annualPaid: annualPaid,
      payCap: 0,
      annualCapApplied: false,
      nonRental: 0,
      rentalRatio: 1,
      tentative: 0,
      apportioned: 0,
      deduction: 0,
      rentalCapApplied: false,
      eligible: false,
      marginalRate: 0,
      saving: 0,
      reasons: [],
      notes: []
    };

    if (entity === 'corp') {
      res.workDeduction = workIncomeDeduction(salary);
      res.workIncome = Math.max(0, salary - res.workDeduction);
      if (salary > RULES.corpSalaryCap) {
        res.reasons.push('법인 대표자는 총급여 8천만원 이하일 때만 근로소득금액을 기준으로 소득공제를 받을 수 있습니다(총급여 ' + comma(salary) + '원). 대표자 개인의 다른 사업소득이 있으면 가입자 구분을 개인사업자로 바꿔 계산하세요.');
        res.baseIncome = 0;
        return res;
      }
      res.baseIncome = res.workIncome;
    } else {
      res.baseIncome = business;
      res.nonRental = Math.max(0, business - rental);
      res.rentalRatio = business > 0 ? res.nonRental / business : 0;
    }

    if (res.baseIncome <= 0) {
      res.reasons.push(entity === 'corp'
        ? '총급여가 0원이면 근로소득금액과 소득공제액이 0원입니다.'
        : '사업소득금액이 0원이면 소득공제액도 0원입니다.');
      return res;
    }

    res.eligible = true;
    var lim = limitOf(res.baseIncome);
    res.bracketLimit = lim.limit;
    res.bracketLabel = lim.label;
    res.payCap = Math.min(annualPaid, RULES.annualLimit);
    res.annualCapApplied = annualPaid > RULES.annualLimit + 1e-9;
    res.tentative = Math.min(res.payCap, res.bracketLimit);
    if (entity === 'sole') {
      res.apportioned = Math.floor(res.tentative * res.rentalRatio + 1e-9);
      res.deduction = Math.min(res.apportioned, Math.floor(res.nonRental + 1e-9));
      res.rentalCapApplied = res.deduction < res.apportioned;
    } else {
      res.nonRental = res.baseIncome;
      res.rentalRatio = 1;
      res.apportioned = res.tentative;
      res.deduction = Math.min(res.tentative, Math.floor(res.baseIncome + 1e-9));
      res.rentalCapApplied = res.deduction < res.apportioned;
    }
    res.marginalRate = marginalRateOf(res.baseIncome);
    res.saving = Math.round(res.deduction * res.marginalRate * (1 + RULES.localRate));

    if (entity === 'sole' && rental > 0) {
      res.notes.push('부동산임대업 소득금액 ' + comma(rental) + '원은 안분 제외됩니다 — (사업소득금액 − 부동산임대업 소득금액) ÷ 사업소득금액 = ' +
        (Math.round(res.rentalRatio * 10000) / 100) + '%를 곱하고, 그 차감액을 한도로 합니다(조특법 제86조의3①).');
      if (res.deduction <= 0) {
        res.notes.push('부동산임대업 소득만 있으면 소득공제 대상 소득이 없어 공제액은 0원입니다.');
      }
    }
    if (res.annualCapApplied) {
      res.notes.push('연간 공제부금 납입액이 1,800만원을 넘어 1,800만원까지만 반영했습니다. 시행령 제80조의3①은 연 1,800만원 이하의 공제부금을 납입하는 공제를 대상으로 합니다.');
    }
    if (res.rentalCapApplied && entity === 'sole') {
      res.notes.push('소득금액에서 부동산임대업 소득을 뺀 금액(' + comma(res.nonRental) + '원)이 한도라서 공제액이 그 금액으로 줄었습니다.');
    }
    if (res.deduction < res.annualPaid && res.deduction < res.tentative) {
      res.notes.push('납입액보다 구간별 한도(' + comma(res.bracketLimit) + '원)가 작아 한도까지만 공제됩니다.');
    }
    return res;
  }

  // ---------------------------------------------------------------- 해약환급금
  function refundBand(cohortId, months) {
    var c = COHORTS[cohortId] ? cohortId : 'y2026';
    var m = Math.floor(Number(months) || 0);
    var bands = COHORTS[c].bands;
    for (var i = 0; i < bands.length; i++) {
      if (m >= bands[i].from && m <= bands[i].to) return bands[i];
    }
    return null;
  }

  function refundOf(o) {
    o = o || {};
    var cohort = COHORTS[o.cohort] ? o.cohort : 'y2026';
    var months = Math.max(0, Math.floor(num(o.months)));
    var totalPaid = num(o.totalPaid);
    var interest = num(o.interest);
    var band = refundBand(cohort, months);
    var res = {
      cohort: cohort,
      cohortName: COHORTS[cohort].name,
      months: months,
      totalPaid: totalPaid,
      interest: interest,
      band: band,
      payRatio: band ? band.pay : 0,
      interestRatio: band ? band.interest : 0,
      bandLabel: band ? band.label : '',
      approxInterest: !!(band && band.approx),
      principalPart: 0,
      interestPart: 0,
      refund: 0,
      benefit: 0,
      notes: []
    };
    if (!band) {
      if (months < 1) res.notes.push('납입월수를 1개월 이상 입력하세요.');
      return res;
    }
    res.principalPart = Math.floor(totalPaid * band.pay + 1e-9);
    res.interestPart = Math.floor(interest * band.interest + 1e-9);
    res.refund = res.principalPart + res.interestPart;
    // 공제금(폐업·노령 등): 납입부금 + 적립 이자 (해약환급률 표를 적용하지 않는다)
    res.benefit = Math.floor(totalPaid + interest + 1e-9);
    if (res.approxInterest) {
      res.notes.push(COHORTS[cohort].name + ' 계약의 ' + band.label + ' 구간은 공식 표가 “37회부터 기준이율로 적립된 이자 100%”로, ' +
        '이 계산기의 입력 이자(퇴임·노령공제금 이자)와 기준이 다릅니다. 입력한 이자를 그대로 반영한 근사치입니다.');
    }
    return res;
  }

  // ---------------------------------------------------------------- 일반해지 기타소득세
  function otherTaxOf(refund, totalPaid, deducted) {
    var excessPaid = Math.max(0, num(totalPaid) - num(deducted));
    var otherIncome = Math.max(0, num(refund) - excessPaid);
    var incomeTax = Math.floor(otherIncome * RULES.otherRate + 1e-9);
    var localTax = Math.floor(incomeTax * RULES.localRate + 1e-9);
    var total = incomeTax + localTax;
    var refundCapped = false;
    if (total > num(refund)) { total = Math.floor(num(refund)); refundCapped = true; }
    return {
      excessPaid: excessPaid,
      otherIncome: otherIncome,
      incomeTax: incomeTax,
      localTax: localTax,
      total: total,
      net: Math.max(0, num(refund) - total),
      aggregated: otherIncome > RULES.aggregateThreshold,
      refundCapped: refundCapped,
      rate: RULES.otherRate,
      localRate: RULES.localRate
    };
  }

  // ---------------------------------------------------------------- 공제금 퇴직소득세
  function retirementTaxOf(pay, totalPaid, deducted, months) {
    var m = Math.max(0, Math.floor(num(months)));
    var years = m > 0 ? Math.max(1, Math.ceil(m / 12)) : 0;
    var excessPaid = Math.max(0, num(totalPaid) - num(deducted));
    var severance = Math.max(0, num(pay) - excessPaid);
    if (years === 0) {
      return {
        months: 0, years: 0, excessPaid: excessPaid, severance: 0, serviceDeduction: 0,
        afterService: 0, convertedPay: 0, convertedDeduction: 0, convertedBase: 0,
        convertedTax: 0, bracketRate: 0, incomeTax: 0, localTax: 0, total: 0,
        net: Math.max(0, num(pay)), refundCapped: false
      };
    }
    var sDed = serviceDeduction(years);
    var afterService = Math.max(0, severance - sDed);
    var converted = afterService * 12 / years;
    var cDed = Math.min(converted, convertedDeduction(converted));
    var base = Math.max(0, converted - cDed);
    var bt = bracketTax(base);
    var rawTax = bt.tax / 12 * years;
    var total = Math.round(rawTax * (1 + RULES.localRate));
    var incomeTax = Math.round(rawTax);
    var localTax = total - incomeTax;
    var refundCapped = false;
    if (total > num(pay)) { total = Math.floor(num(pay)); incomeTax = Math.floor(num(pay)); localTax = 0; refundCapped = true; }
    return {
      months: m,
      years: years,
      excessPaid: excessPaid,
      severance: severance,
      serviceDeduction: sDed,
      afterService: afterService,
      convertedPay: converted,
      convertedDeduction: cDed,
      convertedBase: base,
      convertedTax: bt.tax,
      bracketRate: bt.rate,
      incomeTax: incomeTax,
      localTax: localTax,
      total: total,
      net: Math.max(0, num(pay) - total),
      refundCapped: refundCapped
    };
  }

  // ---------------------------------------------------------------- 해지 사유 판정
  function reasonOf(o, months) {
    o = o || {};
    var id = REASONS[o.reason] ? o.reason : 'general';
    var info = REASONS[id];
    var m = Math.max(0, Math.floor(num(months)));
    var res = {
      id: id,
      name: info.name,
      short: info.short,
      wantsRetirement: info.retirement,
      ok: true,
      appliedType: info.retirement ? 'retirement' : 'other',
      reasons: []
    };

    if (!info.retirement) return res;

    if (id === 'oldage') {
      if (!o.age60) res.reasons.push('만 60세 이상이어야 노령 공제금 사유가 됩니다(시행령 제80조의3④4호).');
      if (m < RULES.specialMonths) res.reasons.push('공제부금 납입월수가 120개월 이상이어야 합니다(현재 ' + m + '개월).');
      res.ok = res.reasons.length === 0;
    } else if (id === 'hardship') {
      if (m < RULES.specialMonths) res.reasons.push('120개월 이상 납입해야 경영악화 특별해지(퇴직소득 과세)를 적용받습니다(현재 ' + m + '개월).');
      var cur = num(o.revenueCurrent);
      var avg = num(o.revenueAvg);
      if (avg <= 0) {
        res.reasons.push('전 3개 과세연도 평균 총수입금액을 입력해야 경영악화 감소율을 판정할 수 있습니다.');
      } else {
        var drop = (avg - cur) / avg;
        res.dropRate = drop;
        if (drop < RULES.hardshipDrop - 1e-9) {
          res.reasons.push('총수입금액 감소율이 ' + (Math.round(drop * 1000000) / 10000) + '%로 20%에 못 미칩니다(시행령 제80조의3⑤).');
        }
      }
      res.ok = res.reasons.length === 0;
    } else if (id === 'overseas') {
      if (!o.overseasReason) res.reasons.push('해지 전 6개월 이내에 천재지변·해외이주·3개월 이상 입원치료·중앙회 해산·재난으로 15일 이상 입원치료한 피해 중 하나가 있어야 합니다(시행령 제80조의3⑥).');
      res.ok = res.reasons.length === 0;
    }

    if (!res.ok) {
      res.appliedType = 'other';
      res.reasons.push('요건을 충족하지 못하면 폐업 등 사유 전 해지로 보아 기타소득세 16.5%(또는 종합과세)가 적용됩니다.');
    }
    return res;
  }

  // ---------------------------------------------------------------- 종합
  function compute(o) {
    o = o || {};
    var ded = deduction(o);
    var ref = refundOf(o);
    var other = otherTaxOf(ref.refund, num(o.totalPaid), num(o.deducted));
    var retire = retirementTaxOf(ref.benefit, num(o.totalPaid), num(o.deducted), ref.months);
    var reason = reasonOf(o, ref.months);
    var appliedTax = reason.appliedType === 'retirement' ? retire.total : other.total;
    var appliedBase = reason.appliedType === 'retirement' ? ref.benefit : ref.refund;
    reason.appliedTax = appliedTax;
    reason.appliedBase = appliedBase;
    reason.appliedNet = Math.max(0, appliedBase - appliedTax);

    var warnings = [];
    if (other.aggregated) {
      warnings.push({
        label: '기타소득금액 300만원 초과',
        detail: '일반해지 기준으로 기타소득금액이 ' + comma(other.otherIncome) + '원으로 300만원을 넘어 종합소득 합산과세 대상입니다. 원천징수된 15%는 기납부세액으로 차감되고, 다음 해 5월 종합소득세 신고 때 다른 소득과 합산해 6~45% 기본세율(지방세 10% 별도)로 정산합니다.'
      });
    }
    if (other.otherIncome > 0 && other.otherIncome <= RULES.aggregateThreshold) {
      warnings.push({
        label: '기타소득 300만원 이하 — 분리과세',
        detail: '기타소득금액이 300만원 이하라 원천징수(16.5%)로 과세가 종결됩니다. 다만 본인이 원하면 종합소득에 합산할 수 있습니다(소득세법 제14조③8호가목).'
      });
    }
    if (!ded.eligible && ded.reasons.length) {
      warnings.push({ label: '소득공제', detail: ded.reasons[0] });
    }
    if (reason.wantsRetirement && !reason.ok) {
      warnings.push({ label: '해지 사유 요건 미충족', detail: reason.reasons[0] });
    }
    return {
      year: RULES.year,
      rules: RULES,
      deduction: ded,
      refund: ref,
      otherTax: other,
      retirementTax: retire,
      reason: reason,
      warnings: warnings
    };
  }

  return {
    compute: compute,
    deduction: deduction,
    refundOf: refundOf,
    otherTaxOf: otherTaxOf,
    retirementTaxOf: retirementTaxOf,
    reasonOf: reasonOf,
    refundBand: refundBand,
    workIncomeDeduction: workIncomeDeduction,
    limitOf: limitOf,
    marginalRateOf: marginalRateOf,
    serviceDeduction: serviceDeduction,
    convertedDeduction: convertedDeduction,
    bracketTax: bracketTax,
    RULES: RULES,
    BRACKETS: BRACKETS,
    LIMITS: LIMITS,
    COHORTS: COHORTS,
    REASONS: REASONS
  };
});
