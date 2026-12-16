/* 건강보험 피부양자 자격 체크 + 탈락 시 지역보험료(2026년 기준)
   근거
     · 「국민건강보험법」 제5조 제2항 — 피부양자의 범위(배우자·직계존속·직계비속과 그 배우자·형제자매)
     · 같은 법 시행규칙 제2조 제1항 — 부양요건(별표 1) + 소득·재산요건(별표 1의2)을 모두 충족
     · 시행규칙 별표 1의2 (개정 2025. 4. 23.) — 소득 2,000만원 / 사업소득 500만원 / 재산 5.4억·9억 / 형제자매 1.8억
     · 시행령 제41조(소득월액)·제42조(재산) 및 별표 4 — 재산등급별 점수 60등급
     · 2026년 보험료율 7.19%, 장기요양보험료율 0.9448%, 재산보험료부과점수당 211.5원 (공단 2026년 기준 안내)
     · 「월별 건강보험료액의 상한과 하한에 관한 고시」(보건복지부고시 제2025-222호, 2026. 1. 1. 시행)
       — 지역가입자 월별 보험료액 상한 4,591,740원 / 하한 20,160원 */
var CalcDependent = (function () {
  'use strict';

  var RULES = {
    year: 2026,
    incomeLimit: 20000000,      // 별표 1의2 1.가 — 모든 소득 합계 연 2,000만원 이하
    bizLimit: 5000000,          // 별표 1의2 1.나 단서 — 사업소득 연 500만원 이하
    assetLimit: 540000000,      // 별표 1의2 2.가 2) — 재산세 과세표준 5억 4천만원 이하
    assetUpper: 900000000,      // 별표 1의2 2.가 1) — 5억 4천만원 초과 9억원 이하
    assetIncomeLimit: 10000000, // 같은 구간의 소득 합계 연 1,000만원 이하
    sibAssetLimit: 180000000,   // 별표 1의2 2.나 — 형제자매 1억 8천만원 이하
    rate: 0.0719,               // 2026년 건강보험료율
    careRate: 0.009448,         // 2026년 장기요양보험료율
    pointValue: 211.5,          // 2026년 지역 재산보험료부과점수당 금액
    assetDeduct: 100000000,     // 지역보험료 재산 기본공제 1억원
    floor: 20160,               // 지역가입자 월별 보험료액 하한
    cap: 4591740,               // 지역가입자 월별 보험료액 상한
    rentRate: 0.3,              // 전월세 보증금·월세의 30%를 재산으로
    rentMonth: 40               // 월세 1만원 → 보증금 40만원으로 환산
  };

  // 시행령 별표 4 재산등급별 점수 — [재산금액 상한(만원), 점수]
  var GRADES = [
    [450, 22], [900, 44], [1350, 66], [1800, 97], [2250, 122], [2700, 146],
    [3150, 171], [3600, 195], [4050, 219], [4500, 244], [5020, 268], [5590, 294],
    [6220, 320], [6930, 344], [7710, 365], [8590, 386], [9570, 412], [10700, 439],
    [11900, 465], [13300, 490], [14800, 516], [16400, 535], [18300, 559], [20400, 586],
    [22700, 611], [25300, 637], [28100, 659], [31300, 681], [34900, 706], [38800, 731],
    [43200, 757], [48100, 785], [53600, 812], [59700, 841], [66500, 881], [74000, 921],
    [82400, 961], [91800, 1001], [103000, 1041], [114000, 1091], [127000, 1141], [142000, 1191],
    [158000, 1241], [176000, 1291], [196000, 1341], [218000, 1391], [242000, 1451], [270000, 1511],
    [300000, 1571], [330000, 1641], [363000, 1711], [399300, 1781], [439230, 1851], [483153, 1921],
    [531468, 1991], [584615, 2061], [643077, 2131], [707385, 2201], [778124, 2271]
  ];
  var TOP_POINTS = 2341;   // 60등급 — 재산 77억 8,124만원 초과

  function comma(n) {
    var neg = n < 0, s = Math.round(Math.abs(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + s;
  }

  function num(v) {
    var n = typeof v === 'number' ? v : parseFloat(String(v == null ? '' : v).replace(/[^0-9.\-]/g, ''));
    return isFinite(n) ? n : 0;
  }

  // 재산(만원) → 등급·점수
  function gradeOf(man) {
    for (var i = 0; i < GRADES.length; i++) {
      if (man <= GRADES[i][0]) return { grade: i + 1, points: GRADES[i][1] };
    }
    return { grade: 60, points: TOP_POINTS };
  }

  // 별표 1 — 부양요건
  function supportOf(o) {
    var r = o.relation, co = !!o.cohabit;
    var res = { ok: true, label: '', article: '', need: '' };
    var single = !!o.unmarried && !o.divorcedChildIncome;   // 미혼(이혼·사별 포함) + 소득 있는 자녀 없음
    switch (r) {
      case 'spouse':
        res.label = '배우자';
        res.article = '시행규칙 별표 1 제1호';
        res.need = '동거·비동거와 관계없이 부양요건을 충족합니다';
        break;
      case 'parent':
        res.label = '부모(직계존속)';
        res.article = '시행규칙 별표 1 제2호 가목';
        if (co) {
          res.need = '동거하면 부양요건을 충족합니다';
        } else {
          res.need = '부모와 동거하는 형제자매가 없거나, 있어도 보수·소득이 없어야 인정';
          res.ok = !!o.noSiblingIncome;
        }
        break;
      case 'parentInLaw':
        res.label = '배우자의 부모(배우자의 직계존속)';
        res.article = '시행규칙 별표 1 제7호';
        if (co) {
          res.need = '동거하면 부양요건을 충족합니다';
        } else {
          res.need = '배우자의 부모와 동거하는 배우자의 형제자매가 없거나, 있어도 보수·소득이 없어야 인정';
          res.ok = !!o.noSiblingIncome;
        }
        break;
      case 'child':
        res.label = '자녀(직계비속)';
        res.article = '시행규칙 별표 1 제3호';
        if (co) {
          res.need = '동거하면 부양요건을 충족합니다';
        } else {
          res.need = '미혼(이혼·사별 포함)이어야 하고, 이혼·사별했다면 소득이 있는 자녀가 없어야 인정';
          res.ok = single;
        }
        break;
      case 'stepchild':
        res.label = '배우자의 자녀(배우자의 직계비속)';
        res.article = '시행규칙 별표 1 제9호';
        if (!co) {
          res.ok = false;
          res.need = '배우자의 직계비속은 동거할 때만 인정됩니다(비동거는 부양 불인정)';
        } else {
          res.need = '동거하면서 미혼(이혼·사별 포함)이어야 하고, 이혼·사별했다면 소득이 있는 자녀가 없어야 인정';
          res.ok = single;
        }
        break;
      case 'grandparent':
        res.label = '조부모·외조부모(직계존속)';
        res.article = '시행규칙 별표 1 제4호';
        if (co) {
          res.need = '동거하면 부양요건을 충족합니다';
        } else {
          res.need = '조부모와 동거하는 직계비속이 없거나, 있어도 보수·소득이 없어야 인정';
          res.ok = !!o.noSiblingIncome;
        }
        break;
      case 'grandchild':
        res.label = '손자녀·외손자녀(직계비속)';
        res.article = '시행규칙 별표 1 제5호';
        if (co) {
          res.need = '부모가 없거나, 있어도 보수·소득이 없어야 인정';
          res.ok = !!o.parentAbsent || !!o.parentNoIncome;
        } else {
          res.need = '미혼(이혼·사별 포함)이면서 부모가 없어야 인정';
          res.ok = single && !!o.parentAbsent;
        }
        break;
      case 'childInLaw':
        res.label = '며느리·사위(직계비속의 배우자)';
        res.article = '시행규칙 별표 1 제6호';
        if (co) {
          res.need = '동거하면 부양요건을 충족합니다';
        } else {
          res.ok = false;
          res.need = '직계비속의 배우자는 동거할 때만 인정됩니다(비동거는 부양 불인정)';
        }
        break;
      case 'sibling':
        res.label = '형제·자매';
        res.article = '시행규칙 별표 1 제10호';
        var age = num(o.age);
        var aged = age > 0 && (age < 30 || age >= 65);
        var special = !!o.disabled || !!o.veteran;
        if (!(aged || special)) {
          res.ok = false;
          res.need = '30세 미만·65세 이상·등록 장애인·국가유공(보훈) 상이자 중 하나여야 인정';
        } else if (!single) {
          res.ok = false;
          res.need = '미혼(이혼·사별 포함)이어야 하고, 이혼·사별했다면 소득이 있는 자녀가 없어야 인정';
        } else if (!(!!o.parentAbsent || !!o.parentNoIncome)) {
          res.ok = false;
          res.need = '부모가 없거나, 있어도 부모에게 보수·소득이 없어야 인정';
        } else if (!co && !o.noOtherSiblingIncome) {
          res.ok = false;
          res.need = '비동거라면 다른 형제·자매가 없거나, 있어도 부모와 동거하는 형제·자매에게 보수·소득이 없어야 인정';
        } else {
          res.need = co ? '동거하고 미혼·부모 소득 없음 요건을 충족합니다'
                        : '비동거 조건(다른 형제·자매 소득 없음)까지 충족합니다';
        }
        break;
      default:
        res.label = '관계 미선택';
        res.article = '시행규칙 별표 1';
        res.ok = false;
        res.need = '가입자와의 관계를 선택하세요';
    }
    return res;
  }

  function compute(input) {
    var o = input || {};
    var relation = o.relation || 'parent';
    var income = {
      interest: num(o.interest),
      business: num(o.business),
      work: num(o.work),
      pension: num(o.pension),
      other: num(o.other)
    };
    var total = income.interest + income.business + income.work + income.pension + income.other;
    var assetBase = num(o.assetBase);
    var reasons = [];
    var notes = [];

    // 1) 부양요건
    var support = supportOf(o);
    if (!support.ok) {
      reasons.push({
        code: 'support',
        label: '부양요건 미충족',
        detail: support.need + ' (' + support.article + ')'
      });
    }

    // 2) 소득요건
    var incomeOk = total <= RULES.incomeLimit;
    if (!incomeOk) {
      reasons.push({
        code: 'income',
        label: '소득 2,000만원 초과',
        detail: '연 소득 합계 ' + comma(total) + '원으로 기준(2,000만원)을 '
                + comma(total - RULES.incomeLimit) + '원 넘었습니다'
      });
    }

    // 2-1) 사업소득 요건
    var business = { income: income.business, ok: true, exception: '', note: '' };
    if (income.business > 0) {
      var bizReg = !!o.hasBizReg;
      var rental = !!o.rentalIncome;
      var special = !!o.disabled || !!o.veteran;
      var within = income.business <= RULES.bizLimit;
      if (bizReg) {
        if (special && within) {
          business.exception = '장애인·국가유공(보훈) 상이자라 사업자등록이 있어도 500만원 이하 사업소득은 없는 것으로 봅니다';
        } else {
          business.ok = false;
          business.note = '사업자등록이 있으면 사업소득이 있는 것만으로 소득요건을 충족하지 못합니다'
                          + (within ? ' (500만원 이하 예외는 사업자등록이 없거나 장애인·국가유공자일 때만 적용)' : '');
        }
      } else if (rental) {
        business.ok = false;
        business.note = '사업자등록이 없어도 주택임대소득이 있으면 500만원 예외를 받을 수 없습니다';
      } else if (!within) {
        business.ok = false;
        business.note = '사업소득이 연 500만원을 넘으면 사업자등록이 없어도 소득요건을 충족하지 못합니다';
      } else {
        business.exception = '사업자등록이 없고 연 500만원 이하라 사업소득이 없는 것으로 봅니다';
      }
    }
    if (!business.ok) {
      reasons.push({ code: 'business', label: '사업소득 요건 미충족', detail: business.note });
    }

    // 2-2) 기혼자는 부부 모두 소득요건
    var married = !!o.married;
    var spouseIncome = num(o.spouseIncome);
    var spouseOk = !married || spouseIncome <= RULES.incomeLimit;
    if (!spouseOk) {
      reasons.push({
        code: 'spouse',
        label: '배우자 소득 2,000만원 초과',
        detail: '피부양자가 되려는 사람이 기혼이면 부부 모두 소득요건을 충족해야 합니다. '
                + '배우자 소득 ' + comma(spouseIncome) + '원'
      });
    }

    // 3) 재산요건
    var sib = relation === 'sibling';
    var assetLimit = sib ? RULES.sibAssetLimit : RULES.assetLimit;
    var asset = { base: assetBase, ok: true, limit: assetLimit, mode: 'normal', grade: 0, points: 0 };
    if (assetBase <= assetLimit) {
      asset.ok = true;
      asset.mode = sib ? 'sib' : 'normal';
    } else if (!sib && assetBase <= RULES.assetUpper && total <= RULES.assetIncomeLimit) {
      asset.ok = true;
      asset.mode = 'upper';
      notes.push('재산 과세표준이 5억 4천만원을 넘고 9억원 이하인 구간이라, 소득 합계 연 1,000만원 이하 조건으로 통과했습니다');
    } else {
      asset.ok = false;
      asset.mode = sib ? 'sib_fail' : (assetBase > RULES.assetUpper ? 'over' : 'upper_fail');
      if (sib) {
        reasons.push({
          code: 'asset',
          label: '형제자매 재산 기준 초과',
          detail: '형제·자매는 재산세 과세표준 1억 8천만원 이하일 때만 인정됩니다(과세표준 '
                  + comma(assetBase) + '원)'
        });
      } else if (assetBase > RULES.assetUpper) {
        reasons.push({
          code: 'asset',
          label: '재산 9억원 초과',
          detail: '재산세 과세표준이 9억원을 넘으면 소득과 관계없이 피부양자가 될 수 없습니다'
        });
      } else {
        reasons.push({
          code: 'asset',
          label: '재산 5.4억 초과 구간의 소득 기준 초과',
          detail: '과세표준 5억 4천만원 초과 9억원 이하 구간은 소득 합계 1,000만원 이하여야 합니다(현재 '
                  + comma(total) + '원)'
        });
      }
    }

    // 4) 탈락 시 지역보험료 (2026년)
    var incomeBase = income.interest + income.business + income.other
                   + (income.work + income.pension) * 0.5;   // 연금·근로소득은 50%만 반영
    var monthlyIncome = incomeBase / 12;
    var incomePremium = monthlyIncome * RULES.rate;
    var jeonse = (num(o.deposit) + num(o.monthlyRent) * RULES.rentMonth) * RULES.rentRate;
    var assetForGrade = Math.max(0, assetBase + jeonse - RULES.assetDeduct);
    var g = gradeOf(assetForGrade / 10000);
    var assetPremium = g.points * RULES.pointValue;
    var raw = incomePremium + assetPremium;
    var health = raw;
    var floorApplied = false, capApplied = false;
    if (health < RULES.floor) { health = RULES.floor; floorApplied = true; }
    if (health > RULES.cap) { health = RULES.cap; capApplied = true; }
    // 공단 고지서와 같이 10원 미만은 절사한다
    health = Math.floor(health / 10) * 10;
    var care = Math.floor(health * RULES.careRate / RULES.rate / 10) * 10;

    var premium = {
      incomeBase: incomeBase,
      monthlyIncome: monthlyIncome,
      incomePremium: Math.round(incomePremium),
      jeonse: jeonse,
      assetForGrade: assetForGrade,
      grade: g.grade,
      points: g.points,
      assetPremium: Math.round(assetPremium),
      health: health,
      care: care,
      total: health + care,
      floorApplied: floorApplied,
      capApplied: capApplied
    };

    var premiumRole = sib ? 'assetOnly' : 'normal';

    return {
      year: RULES.year,
      relation: relation,
      cohabit: !!o.cohabit,
      support: support,
      income: {
        detail: income,
        total: total,
        ok: incomeOk,
        over: Math.max(0, total - RULES.incomeLimit),
        limit: RULES.incomeLimit
      },
      business: business,
      spouse: { married: married, income: spouseIncome, ok: spouseOk },
      asset: asset,
      verdict: reasons.length === 0 ? 'pass' : 'fail',
      reasons: reasons,
      notes: notes,
      headroom: {
        income: RULES.incomeLimit - total,
        asset: Math.max(0, assetLimit - assetBase)
      },
      premium: premium,
      premiumRole: premiumRole,
      limits: {
        incomeLimit: RULES.incomeLimit,
        bizLimit: RULES.bizLimit,
        assetLimit: RULES.assetLimit,
        assetUpper: RULES.assetUpper,
        assetIncomeLimit: RULES.assetIncomeLimit,
        sibAssetLimit: RULES.sibAssetLimit
      }
    };
  }

  return {
    compute: compute,
    gradeOf: gradeOf,
    RULES: RULES,
    GRADES: GRADES
  };
})();
