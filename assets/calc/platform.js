/* 노무제공자(특고·플랫폼) 고용보험 계산기 — 2026년 기준 (보험료·구직급여·출산전후급여)
   근거
     · 「고용보험법」[법률 제21699호, 시행 2026. 11. 27.] 제77조의6(노무제공자 적용 —
       17개 직종, 65세 이후 신규 계약·월 보수액 80만원 미만·15세 미만 제외, 단기노무제공자),
       제77조의7(노무제공플랫폼사업자 특례), 제77조의8(구직급여 — 24개월 중 12개월,
       노무제공자 3개월, 소득 30% 이상 감소 이직, 기초일액 = 1년간 보수총액 ÷ 산정일수,
       기준보수 하한, 60%, 상한 대통령령, 대기 7일·4주·2주, 단기노무제공자 11일/22일),
       제77조의9(출산전후급여등), 제77조의10(준용 — 제50조·별표 1 소정급여일수)
     · 「고용보험법 시행령」[대통령령 제36588호, 시행 2026. 9. 18.]
       제104조의11(17개 직종·월 보수액 80만원, 둘 이상 계약 합산 80만원, 다음 달 15일까지 신청),
       제104조의12(피보험자격 신고·단기노무제공자 노무제공내용확인신고서),
       제104조의13(노무제공플랫폼사업자 신고), 제104조의15(구직급여 —
       소득감소 30%, 혼합이력 산정식, 상한 68,100원, 대기 4주/2주, 단기 11일/22일),
       제104조의16(출산전후급여등 — 가입 중 3개월/상실 후 18개월 중 3개월, 90·100·120일,
       유산·사산 10·30·60·90일, 월평균보수, 상·하한 고시)
     · 「고용보험 및 산재보상보험의 보험료징수 등에 관한 법률」
       [법률 제21532호, 시행 2026. 10. 8.] 제48조의3(노무제공자 고용보험 특례 — 월 보수액,
       소득확정 곤란 직종 고시, 보험료 상한), 같은 법 시행령[대통령령 제35935호]
       제3조①2호(기준보수 적용 제외 — 단기노무제공자·소득합산 노무제공자),
       제56조의6(요율 1천분의 16, 노무제공자·사업주 각 2분의 1, 상한)
     · 「노무제공자의 기준보수 및 보수액에서 제외하는 필요경비 고시」
       [고용노동부고시 제2026-46호, 2026. 7. 1. ~ 2027. 6. 30.] — 기준보수 월 1,330,000원,
       15개 직종별 필요경비 공제율
     · 「소득확정이 어려운 직종의 노무제공자에 대한 고용보험료 산정의 기초가 되는 보수액 및
       기초일액 고시」[고용노동부고시 제2026-47호, 2026. 7. 1. 시행] — 건설기계 2,813,000원
       (기초일액 93,766원), 화물차주 가~다 4,310,000원(143,666원), 라 3,150,000원(105,000원),
       마~바 4,830,000원(161,000원), 골프장 캐디 2,699,994원(89,999원).
       단기노무제공자는 노무제공일수 × (고시 월 보수액 ÷ 30), 같은 직종 둘 이상 사업주는 사업주 수로 나눔
     · 「예술인 및 노무제공자에 대한 고용보험료의 상한액 고시」
       [고용노동부고시 제2025-118호, 2026. 1. 1. ~ 12. 31.] — 노무제공자 월 649,160원·연 7,789,920원
     · 「노무제공자 출산전후급여등 상한액 및 하한액 고시」
       [고용노동부고시 제2025-126호, 2026. 1. 1. ~ 12. 31.] — 상한 매 30일 220만원
       (90일 660만원·미숙아 100일 7,333,330원·다태아 120일 880만원),
       하한 매 30일 80만원(90일 240만원·미숙아 100일 2,666,660원·다태아 120일 320만원)
     · 「노무제공자의 출산전후급여등의 지급기간 중 소득허용금액에 관한 고시」
       [고용노동부고시 제2025-128호, 2026. 1. 1. ~ 12. 31.] — 노무제공 소득은 매 30일
       월평균보수 × 15/40(월평균보수 1,333,340원 미만이면 50만원, 400만원 초과면 150만원),
       자영업 소득은 매 30일 150만원
   주의
     · 2026년 노무제공자 구직급여 1일 하한은 기초일액 하한(월 기준보수 1,330,000원 ÷ 30 =
       44,333.33원)의 60%인 26,600원, 상한은 68,100원이다(시행령 제104조의15④).
     · 2027년 기준보수·필요경비율·상한 고시는 2026-12-19 기준 공표 전이므로 2026년 값만 계산한다.
*/
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcPlatform = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    rate: 0.016,                // 노무제공자 고용보험료율 1.6% (시행령 제56조의6④)
    sideRate: 0.008,            // 노무제공자·사업주 각 0.8%
    incomeMin: 800000,          // 월 보수액 가입 기준 80만원 (시행령 제104조의11②)
    basePay: 1330000,           // 월단위 기준보수 133만원 (고시 제2026-46호)
    baseDaily: 1330000 / 30,    // 일단위 기준보수(구직급여 기초일액 하한) = 44,333.33원
    capMonthly: 649160,         // 월 보험료 상한 (고시 제2025-118호)
    capAnnual: 7789920,         // 연 보험료 상한
    uiCapDaily: 68100,          // 구직급여일액 상한 (시행령 제104조의15④)
    uiFloorDaily: 26600,        // 구직급여일액 하한 (기준보수 일액 × 60%)
    uiWindow: 24,               // 기준기간 24개월
    uiMonths: 12,               // 피보험단위기간 12개월 이상
    uiLaborMonths: 3,           // 노무제공자 피보험자격 3개월 이상
    uiDropRate: 0.30,           // 소득감소 30% 이상
    uiDropHalf: 0.50,           // 소득감소 50% 이상이면 대기 2주
    uiWait: 7,                  // 대기기간 7일
    uiWaitDrop4: 28,            // 소득감소 30~50% 미만: 4주
    uiWaitDrop2: 14,            // 소득감소 50% 이상: 2주
    birthUpper: 2200000,        // 출산전후급여등 상한 (매 30일) — 고시 제2025-126호
    birthLower: 800000,         // 출산전후급여등 하한 (매 30일) — 고시 제2025-126호
    birthIncomeMin: 500000,     // 노무제공 소득 허용 하한 (30일) — 고시 제2025-128호
    birthIncomeMax: 1500000,    // 노무제공 소득 허용 상한 (30일)
    birthIncomeFloorPay: 1333340, // 이 미만이면 허용액 50만원
    birthIncomeCeilPay: 4000000,  // 이 초과면 허용액 150만원
    birthSelfLimit: 1500000     // 자영업 소득 허용 (30일)
  };

  // 시행령 제104조의11① 17개 직종 — 화물차주(제11호)는 필요경비율/고시 구분에 따라 4개 선택지로 나눔
  var JOB_LIST = [
    { id: 'insurance',      name: '보험설계사 (우체국보험 모집 포함)',              group: 'rate', rate: 0.285, allowShort: false },
    { id: 'visit_teacher',  name: '방문강사 (학습지·교육교구)',                    group: 'rate', rate: 0.315, allowShort: true },
    { id: 'parcel',         name: '택배기사 (집화·배송)',                          group: 'rate', rate: 0.346, allowShort: false },
    { id: 'loan_agent',     name: '대출모집인',                                    group: 'rate', rate: 0.286, allowShort: false },
    { id: 'card_agent',     name: '신용카드회원모집인',                            group: 'rate', rate: 0.292, allowShort: false },
    { id: 'door_sales',     name: '방문판매원 (후원방문판매원 포함)',              group: 'rate', rate: 0.199, allowShort: false },
    { id: 'rental_check',   name: '대여제품 방문점검원',                           group: 'rate', rate: 0.299, allowShort: false },
    { id: 'appliance',      name: '가전제품 배송·설치기사',                        group: 'rate', rate: 0.314, allowShort: false },
    { id: 'afterschool',    name: '방과후학교 강사',                               group: 'rate', rate: 0.193, allowShort: true },
    { id: 'quick',          name: '퀵서비스기사',                                  group: 'rate', rate: 0.198, allowShort: true },
    { id: 'driving',        name: '대리운전기사',                                  group: 'rate', rate: 0.322, allowShort: true },
    { id: 'sw',             name: '소프트웨어기술자 (SW 프리랜서)',                group: 'rate', rate: 0.209, allowShort: true },
    { id: 'tour_guide',     name: '관광통역안내사',                                group: 'rate', rate: 0.170, allowShort: true },
    { id: 'school_bus',     name: '어린이통학버스 운전기사',                       group: 'rate', rate: 0.245, allowShort: false },
    { id: 'truck_retail',   name: '화물차주 · 유통점포·음식점·구내식당 배송',       group: 'rate', rate: 0.499, allowShort: false },
    { id: 'construction',   name: '건설기계 조종사',                               group: 'fixed', pay: 2813000, baseDaily: 93766, allowShort: true },
    { id: 'truck_containers', name: '화물차주 · 수출입 컨테이너·시멘트·철강재·위험물질', group: 'fixed', pay: 4310000, baseDaily: 143666, allowShort: false },
    { id: 'truck_center',   name: '화물차주 · 택배 위탁 물류센터 간 운송',          group: 'fixed', pay: 3150000, baseDaily: 105000, allowShort: false },
    { id: 'truck_auto',     name: '화물차주 · 자동차·곡물·사료 운송',              group: 'fixed', pay: 4830000, baseDaily: 161000, allowShort: false },
    { id: 'caddie',         name: '골프장 캐디',                                   group: 'fixed', pay: 2699994, baseDaily: 89999, allowShort: true }
  ];

  var JOBS = {};
  for (var ji = 0; ji < JOB_LIST.length; ji++) JOBS[JOB_LIST[ji].id] = JOB_LIST[ji];

  var BIRTH_TYPES = {
    single: { days: 90, group: 'birth', label: '출산 · 단태아 (90일)' },
    premature: { days: 100, group: 'birth', label: '출산 · 미숙아 (100일)' },
    multiple: { days: 120, group: 'birth', label: '출산 · 다태아 (120일)' },
    loss1: { days: 10, group: 'loss', label: '유산·사산 · 임신 15주 이내 (10일)' },
    loss2: { days: 30, group: 'loss', label: '유산·사산 · 임신 16~21주 (30일)' },
    loss3: { days: 60, group: 'loss', label: '유산·사산 · 임신 22~27주 (60일)' },
    loss4: { days: 90, group: 'loss', label: '유산·사산 · 임신 28주 이상 (90일)' }
  };

  function num(v) {
    var n = Number(v);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function floor10(v) { return Math.floor(v / 10 + 1e-9) * 10; }
  function round(v, d) {
    var p = Math.pow(10, d == null ? 2 : d);
    return Math.round(v * p) / p;
  }
  function comma(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function addMonths12(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (!m) return '';
    var y = +m[1], mo = +m[2] - 1 + 12, d = +m[3];
    var first = new Date(y, mo, 1);
    var last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    var dt = new Date(first.getFullYear(), first.getMonth(), Math.min(d, last));
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return dt.getFullYear() + '-' + p(dt.getMonth() + 1) + '-' + p(dt.getDate());
  }

  // 소정급여일수 — 고용보험법 §50·별표 1 (노무제공자도 제77조의8⑦·제77조의10으로 준용)
  function benefitDays(months, senior) {
    var years = (Number(months) || 0) / 12;
    if (years < 1) return 120;
    if (years < 3) return senior ? 180 : 150;
    if (years < 5) return senior ? 210 : 180;
    if (years < 10) return senior ? 240 : 210;
    return senior ? 270 : 240;
  }

  // ---------------------------------------------------------------- 보험료
  function insurance(o) {
    o = o || {};
    var jobId = JOBS[o.job] ? o.job : 'driving';
    var job = JOBS[jobId];
    var fixed = job.group === 'fixed';
    var short = !!o.short;
    var multi = !fixed && !!o.multi;
    var age65 = !!o.age65;
    var under15 = !!o.under15;
    var income = num(o.income);
    var otherIncome = num(o.otherIncome);
    var taxFree = num(o.taxFree);
    var income2 = num(o.income2);
    var employers = Math.max(1, Math.floor(num(o.employers) || 1));
    var days = num(o.days);

    var gross = Math.max(0, income + otherIncome - taxFree);
    var res = {
      job: jobId,
      jobName: job.name,
      group: job.group,
      fixed: fixed,
      rate: fixed ? 0 : job.rate,
      allowShort: !!job.allowShort,
      short: short,
      multi: multi,
      age65: age65,
      under15: under15,
      income: income,
      otherIncome: otherIncome,
      taxFree: taxFree,
      gross: gross,
      income2: income2,
      employers: employers,
      days: days,
      pay1: 0,
      pay2: 0,
      expense: 0,
      payRaw: 0,
      monthlyIncome: 0,
      appliedPay: 0,
      billPay: 0,
      baseApplied: false,
      eligible: false,
      reasons: [],
      notes: [],
      monthlyBillRaw: 0,
      capApplied: false,
      capPay: RULES.capMonthly / RULES.rate,
      monthlyBill: 0,
      perSide: 0,
      monthlyPayTotal: 0,
      annualSide: 0,
      annualTotal: 0
    };

    if (!fixed) {
      res.expense = gross * job.rate;
      res.pay1 = gross - res.expense;
      res.pay2 = multi ? income2 * (1 - job.rate) : 0;
      res.payRaw = res.pay1 + res.pay2;
      res.monthlyIncome = res.payRaw;
    } else {
      var base = short ? (job.pay / 30) * days : job.pay;
      res.payRaw = base / employers;
      res.monthlyIncome = res.payRaw;
    }

    if (age65) {
      res.reasons.push('65세 이후에 체결한 노무제공계약(65세 전부터 피보험자격을 유지하던 사람이 계속하여 체결한 경우는 제외)은 고용보험이 적용되지 않습니다(법 제77조의6②1호).');
    } else if (under15) {
      res.reasons.push('만 15세 미만 노무제공자는 원칙적으로 적용 제외입니다. 본인이 원하면 고용보험에 임의가입할 수 있습니다(법 제77조의6②3호).');
    } else if (!short && res.monthlyIncome < RULES.incomeMin - 1e-9) {
      if (fixed) {
        res.reasons.push('고시 월 보수액을 사업주 수(' + employers + ')로 나눈 월 보수액 ' + comma(res.monthlyIncome) + '원이 80만원 미만이라 적용 대상이 아닙니다. 사업주를 1곳으로 잘못 입력하지 않았는지 확인하세요(시행령 제104조의11②).');
      } else if (multi) {
        res.reasons.push('두 계약의 월 보수액 합계 ' + comma(res.monthlyIncome) + '원이 80만원 미만이라 소득합산으로도 가입 기준에 못 미칩니다(시행령 제104조의11②2호).');
      } else {
        res.reasons.push('필요경비를 뺀 월 보수액 ' + comma(res.monthlyIncome) + '원이 80만원 미만이라 이 사업에서는 적용 제외입니다. 같은 기간 다른 노무제공계약의 월 보수액을 합산해 80만원 이상이면 "둘 이상 계약 합산 신청"을 체크하세요(시행령 제104조의11②2호).');
      }
    } else if (short && res.monthlyIncome <= 0) {
      res.reasons.push('보수액이 0원이면 보험료가 부과되지 않습니다. 계약 소득(또는 노무제공일수)을 입력하세요.');
    } else {
      res.eligible = true;
    }

    if (res.eligible) {
      if (fixed || short || multi) {
        res.baseApplied = false;
        res.appliedPay = res.monthlyIncome;
      } else {
        res.baseApplied = res.monthlyIncome < RULES.basePay - 1e-9;
        res.appliedPay = res.baseApplied ? RULES.basePay : res.monthlyIncome;
      }
      res.monthlyBillRaw = res.appliedPay * RULES.rate;
      res.capApplied = res.appliedPay > res.capPay + 1e-9 || res.monthlyBillRaw >= RULES.capMonthly - 1e-9;
      res.billPay = Math.min(res.appliedPay, res.capPay);
      // 노무제공자·사업주 각 0.8%를 원 단위 절사해 합산 (예: 2,699,994 × 0.8% = 21,599.952 → 21,599)
      res.perSide = Math.floor(res.billPay * RULES.sideRate + 1e-9);
      res.monthlyBill = res.perSide * 2;
      res.monthlyPayTotal = res.monthlyBill;
      res.annualSide = res.perSide * 12;
      res.annualTotal = res.monthlyBill * 12;
    }

    if (res.baseApplied) {
      res.notes.push('필요경비를 뺀 월 보수액(' + comma(res.monthlyIncome) + '원)이 기준보수 133만원보다 낮아, 기준보수 133만원으로 보험료를 부과합니다(고시 제2026-46호).');
    }
    if (multi && res.eligible) {
      res.notes.push('둘 이상 노무제공계약의 월 보수액을 합산해 가입한 노무제공자는 기준보수(133만원)를 적용하지 않습니다(고용산재보험료징수법 시행령 제3조①2호).');
    }
    if (short && res.eligible) {
      res.notes.push('단기노무제공자(계약기간 1개월 미만)는 소득 기준 없이 가입하고 기준보수(133만원)도 적용하지 않습니다. 소득확정 곤란 직종은 노무제공일수 × (고시 월 보수액 ÷ 30)으로 계산합니다(고시 제2026-47호).');
      if (!job.allowShort) {
        res.notes.push('이 직종은 실무상 단기노무제공자로 신고하는 직종이 아닙니다(근로복지공단 실무편람 — 방문강사·방과후강사·퀵서비스·대리운전·SW기술자·관광통역안내사·건설기계·골프장캐디). 계약기간이 1개월 이상이면 일반 노무제공자로 입력하세요.');
      }
    }
    if (fixed && res.eligible) {
      res.notes.push('이 직종은 소득확정이 어려운 직종으로, 실제 소득 대신 고시 월 보수액(' + comma(job.pay) + '원)을 적용합니다' +
        (short ? ' — 단기노무제공자는 노무제공일수 ' + comma(days) + '일 × (월 보수액 ÷ 30)으로 일할 산정' : '') +
        (employers > 1 ? ' — 같은 직종 둘 이상 사업주에 취득되면 사업주 수 ' + employers + '로 나누어 산정' : '') +
        '(고시 제2026-47호).');
    }
    if (res.capApplied) {
      res.notes.push('보험료가 상한에 걸렸습니다. 노무제공자 월 상한은 649,160원(연 7,789,920원)이고, 노무제공자·사업주가 각각 324,580원씩 부담합니다(고시 제2025-118호, 2026. 1. 1. ~ 12. 31.).');
    }
    return res;
  }

  // ---------------------------------------------------------------- 구직급여
  function unemployment(o) {
    o = o || {};
    var jobId = JOBS[o.job] ? o.job : 'driving';
    var job = JOBS[jobId];
    var fixed = job.group === 'fixed';
    var g = num(o.laborMonths);
    var sf = num(o.shortFullMonths);
    var sd = num(o.shortRestDays);
    var w = num(o.workerDays);
    var a = num(o.artistMonths);

    var laborMonths = g + sf + sd / 22;
    var weighted = laborMonths / RULES.uiMonths + w / 180 + a / 9;
    var mixed = w > 0 || a > 0;
    var monthsAll = laborMonths + w / 30 + a;
    var meets12 = weighted >= 1 - 1e-9;
    var meets3 = laborMonths >= RULES.uiLaborMonths - 1e-9;

    var reason = o.leaveReason === 'income_drop' ? 'income_drop'
      : (o.leaveReason === 'voluntary' ? 'voluntary' : 'contract_end');
    var income3 = num(o.income3);
    var incomePrev = num(o.incomePrev);
    var dropRate = incomePrev > 0 ? (incomePrev - income3) / incomePrev : 0;
    var dropOk = incomePrev > 0 && (incomePrev - income3) >= incomePrev * RULES.uiDropRate - 1e-6;
    var leaveOk = reason === 'contract_end' ? true : (reason === 'income_drop' ? dropOk : false);
    var waiting = RULES.uiWait;
    if (reason === 'income_drop' && dropOk) {
      waiting = dropRate >= RULES.uiDropHalf - 1e-9 ? RULES.uiWaitDrop2 : RULES.uiWaitDrop4;
    }

    var shortFinal = !!o.shortFinal;
    var recentDays = num(o.shortRecentDays);
    var consecutive14 = !!o.shortConsecutive14;
    var shortOk = !shortFinal || (recentDays < 10 || consecutive14);

    var annualPay = num(o.annualPay);
    var payDays = Math.max(1, num(o.payDays));
    var baseRaw, baseDaily, baseFloorApplies, floorApplied;
    if (fixed) {
      baseRaw = job.baseDaily;
      baseDaily = job.baseDaily;
      baseFloorApplies = false;
      floorApplied = false;
    } else {
      baseRaw = annualPay / payDays;
      baseFloorApplies = !o.short && !o.multi;
      floorApplied = baseFloorApplies && baseRaw < RULES.baseDaily - 1e-9;
      baseDaily = baseFloorApplies ? Math.max(baseRaw, RULES.baseDaily) : baseRaw;
    }
    var rawDaily = baseDaily * 0.6;
    // 기준보수를 적용받지 않는 노무제공자(단기·소득합산·소득확정 곤란 직종)는 26,600원 하한을 적용하지 않는다
    // (법 제77조의8③ 단서). 상한 68,100원은 모든 노무제공자에게 적용한다.
    var lowClamp = baseFloorApplies ? RULES.uiFloorDaily : 0;
    var daily = Math.floor(clamp(rawDaily, lowClamp, RULES.uiCapDaily) + 1e-9);
    var applied = rawDaily >= RULES.uiCapDaily - 1e-9 ? '상한'
      : (floorApplied ? '하한' : '기초일액 60%');

    var senior = !!o.senior;
    var days = benefitDays(monthsAll, senior);
    var eligible = meets12 && meets3 && leaveOk && shortOk;

    var checks = [
      {
        key: 'months12',
        label: '이직 전 24개월 피보험단위기간 12개월 이상',
        ok: meets12,
        detail: '환산 ' + round(weighted, 2) + '개월분 (노무제공자 ' + round(laborMonths, 2) + '개월÷12 + 근로자 ' +
          comma(w) + '일÷180 + 예술인 ' + comma(a) + '개월÷9)'
      },
      {
        key: 'labor3',
        label: '24개월 중 노무제공자 피보험자격 3개월 이상',
        ok: meets3,
        detail: '노무제공자 피보험단위기간 ' + round(laborMonths, 2) + '개월 (일반 ' + round(g, 2) +
          ' + 단기 11일 이상 ' + round(sf, 2) + '개월 + 단기 10일 이하 ' + round(sd, 2) + '일÷22)'
      },
      {
        key: 'leave',
        label: '이직 사유 (수급 제한 사유 아님)',
        ok: leaveOk,
        detail: reason === 'contract_end'
          ? '계약 기간 만료·사업주 사정으로 이직'
          : (reason === 'income_drop'
            ? '소득감소 이직 — 전년 동기 3개월 대비 ' + round(dropRate * 100, 1) + '% 감소' + (dropOk ? ' (30% 이상)' : ' (30% 미달)')
            : '본인 사정으로 이직 — 수급 제한 사유')
      }
    ];
    if (shortFinal) {
      checks.push({
        key: 'short',
        label: '단기노무제공자 실업 요건',
        ok: shortOk,
        detail: '인정신청일 전 1개월 노무제공일 ' + comma(recentDays) + '일(10일 미만이어야 함)' +
          (consecutive14 ? ' / 신청일 전 14일간 연속 노무제공내역 없음' : '')
      });
    }

    var reasons = [];
    if (!meets12) {
      reasons.push('이직일 이전 24개월 피보험단위기간이 12개월에 못 미칩니다(환산 ' + round(weighted, 2) + '개월분).' +
        (mixed ? ' 혼합이력은 노무제공자 월÷12 + 근로자 일÷180 + 예술인 월÷9로 합산합니다.' : ''));
    }
    if (!meets3) reasons.push('노무제공자 피보험자격 유지기간이 3개월에 못 미칩니다(' + round(laborMonths, 2) + '개월).');
    if (!leaveOk) {
      reasons.push(reason === 'income_drop'
        ? '소득감소 폭이 30%에 못 미쳐 수급 제한 사유(자발적 이직)에 해당합니다.'
        : '본인 사정으로 이직한 경우에는 구직급여를 받을 수 없습니다(법 제58조 준용).');
    }
    if (!shortOk) reasons.push('단기노무제공자는 인정신청일 전 1개월 노무제공일이 10일 미만이거나 신청일 전 14일간 연속하여 노무제공내역이 없어야 합니다(법 제77조의8①6호).');

    return {
      job: jobId,
      fixed: fixed,
      laborMonths: laborMonths,
      generalMonths: g,
      shortFullMonths: sf,
      shortRestDays: sd,
      workerDays: w,
      artistMonths: a,
      weighted: weighted,
      mixed: mixed,
      monthsAll: monthsAll,
      meets12: meets12,
      meets3: meets3,
      reason: reason,
      income3: income3,
      incomePrev: incomePrev,
      dropRate: dropRate,
      dropOk: dropOk,
      leaveOk: leaveOk,
      waitingDays: waiting,
      shortFinal: shortFinal,
      shortOk: shortOk,
      recentDays: recentDays,
      consecutive14: consecutive14,
      eligible: eligible,
      annualPay: annualPay,
      payDays: payDays,
      baseRaw: baseRaw,
      baseFloorApplies: baseFloorApplies,
      floorApplied: floorApplied,
      baseFloor: RULES.baseDaily,
      baseDaily: baseDaily,
      rawDaily: rawDaily,
      daily: daily,
      applied: applied,
      capDaily: RULES.uiCapDaily,
      floorDaily: RULES.uiFloorDaily,
      senior: senior,
      days: days,
      total: eligible ? daily * days : 0,
      checks: checks,
      reasons: reasons
    };
  }

  // ---------------------------------------------------------------- 출산전후급여
  function birth(o) {
    o = o || {};
    var status = o.birthStatus === 'lost' ? 'lost' : 'insured';
    var months = num(o.birthMonths);
    var btype = BIRTH_TYPES[o.birthType] ? o.birthType : 'single';
    var info = BIRTH_TYPES[btype];
    var pay = num(o.birthPay);
    var appliedMonthly = clamp(pay, RULES.birthLower, RULES.birthUpper);
    var clampType = pay > RULES.birthUpper ? 'upper' : (pay < RULES.birthLower ? 'lower' : 'none');

    var full = Math.floor(info.days / 30);
    var rem = info.days % 30;
    var amount = full * appliedMonthly + (rem ? floor10(appliedMonthly / 30 * rem) : 0);

    var monthsOk = months >= RULES.uiLaborMonths - 1e-9;
    var noWorkOk = o.birthNoWork !== false;
    var onTimeOk = o.birthOnTime !== false;
    var eligible = monthsOk && noWorkOk && onTimeOk;

    var incomeLimit;
    if (pay < RULES.birthIncomeFloorPay) incomeLimit = RULES.birthIncomeMin;
    else if (pay > RULES.birthIncomeCeilPay) incomeLimit = RULES.birthIncomeMax;
    else incomeLimit = pay * 15 / 40;
    var deadline = addMonths12(o.birthDate);

    var reasons = [];
    if (!monthsOk) {
      reasons.push(status === 'lost'
        ? '출산(유산·사산)일 현재 피보험자가 아니면 출산 전 18개월 동안 노무제공자 피보험단위기간이 3개월 이상이어야 합니다(시행령 제104조의16①1호나목).'
        : '출산(유산·사산)일 현재 피보험자이면 출산 전까지 노무제공자 피보험단위기간이 3개월 이상이어야 합니다(시행령 제104조의16①1호가목).');
    }
    if (!noWorkOk) reasons.push('출산전후급여 지급기간에 노무제공을 하지 않아야 합니다. 소득이 허용금액 미만이면 노무제공을 하지 않은 것으로 봅니다(시행령 제104조의16①2호).');
    if (!onTimeOk) reasons.push('출산(유산·사산)일부터 12개월 이내에 신청해야 합니다(시행령 제104조의16①3호).');

    return {
      status: status,
      statusName: status === 'lost' ? '출산일 현재 피보험자 아님(상실)' : '출산일 현재 피보험자(가입 중)',
      birthType: btype,
      birthTypeName: info.label,
      group: info.group,
      days: info.days,
      birthMonths: months,
      monthsOk: monthsOk,
      noWorkOk: noWorkOk,
      onTimeOk: onTimeOk,
      eligible: eligible,
      birthPay: pay,
      appliedMonthly: appliedMonthly,
      clampType: clampType,
      dailyAmount: appliedMonthly / 30,
      amount: eligible ? amount : 0,
      fullAmount: amount,
      incomeLimit: incomeLimit,
      selfLimit: RULES.birthSelfLimit,
      birthDate: String(o.birthDate || ''),
      deadline: deadline,
      reasons: reasons
    };
  }

  function compute(o) {
    o = o || {};
    var ins = insurance(o);
    var un = unemployment(o);
    var b = birth(o);
    var warnings = [];
    if (ins.capApplied) {
      warnings.push({ label: '보험료 상한', detail: '월 보험료가 상한(649,160원)에 걸렸습니다.' });
    }
    if (un.eligible && un.applied === '하한') {
      warnings.push({ label: '구직급여 하한', detail: '구직급여일액이 하한 26,600원으로 계산됩니다(기준보수 133만원 ÷ 30 × 60%).' });
    }
    if (un.eligible && un.applied === '상한') {
      warnings.push({ label: '구직급여 상한', detail: '구직급여일액이 상한 68,100원으로 계산됩니다.' });
    }
    if (b.eligible && b.clampType === 'upper') {
      warnings.push({ label: '출산전후급여 상한', detail: '월평균보수가 상한(월 220만원)을 넘어 상한으로 계산됩니다.' });
    }
    if (b.eligible && b.clampType === 'lower') {
      warnings.push({ label: '출산전후급여 하한', detail: '월평균보수가 하한(월 80만원)보다 낮아 하한으로 계산됩니다.' });
    }
    return {
      year: RULES.year,
      rules: RULES,
      insurance: ins,
      unemployment: un,
      birth: b,
      warnings: warnings
    };
  }

  return {
    compute: compute,
    insurance: insurance,
    unemployment: unemployment,
    birth: birth,
    benefitDays: benefitDays,
    addMonths12: addMonths12,
    RULES: RULES,
    JOBS: JOBS,
    JOB_LIST: JOB_LIST,
    BIRTH_TYPES: BIRTH_TYPES
  };
});
