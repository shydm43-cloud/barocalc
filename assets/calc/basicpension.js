/* 기초연금 수급자격·금액 — 2026년 기준 (소득인정액 산정 + 감액 3단계)
   근거
     · 「기초연금법」 제2조제4호 — 소득인정액 = 본인 및 배우자의 소득평가액 + 재산의 소득환산액
     · 같은 법 제3조① — 65세 이상이면서 소득인정액이 선정기준액 이하인 사람에게 지급
       같은 조 ③ — 공무원연금·사립학교교직원연금·군인연금·별정우체국연금 수급권자와 그 배우자는 지급 제외
       (시행령 제5조: 퇴직일시금·퇴직유족연금일시금 수령자 등은 예외)
     · 같은 법 제5조⑤ — 국민연금 수급권자의 기초연금액
       = (기준연금액 − 소득재분배급여금액 × 2/3, 0원 미만이면 0원) + 부가연금액(기준연금액의 1/2)
       → 국민연금을 많이 받을수록 기준연금액의 50%(174,850원)까지 줄어든다.
     · 같은 법 제5조⑦ — 국민연금 지급정지자, 기초생활보장 수급자, 장애인연금 수급자 등은 기준연금액 전액
     · 같은 법 제6조① — 국민연금 급여액등(부양가족연금 제외)이 기준연금액의 150%(524,550원) 이하이면 기준연금액 전액
     · 같은 법 시행령 제10조 — 150~200%(699,400원) 구간은 max(기준연금액×2.5 − 국민연금 급여액등,
       법 제5조로 산정한 금액(기준연금액을 넘으면 기준연금액))
       → 150%에서 349,700원, 200%에서 174,850원으로 직선으로 줄어 연속된다.
     · 같은 법 제8조① — 본인과 배우자가 모두 수급권자이면 각각의 기초연금액에서 20%를 감액
     · 같은 법 제8조②, 시행령 제11조 — 소득인정액 + 기초연금액(부부 감액 반영 후)이 선정기준액 이상이면
       선정기준액을 넘는 범위에서 감액. 하한은 기준연금액의 10%(단독 34,970원),
       부부는 기준연금액의 20%(69,940원)이며 1인당 10% 미만이 되지 않게 배분한다.
     · 같은 법 시행령 제2조 — 소득의 범위(근로·사업·재산·공적이전소득, 1촌 이내 직계비속 소유 주택 거주 시 무료임차소득)
     · 같은 법 시행령 제3조 — 재산의 범위(일반재산·금융재산, 2011.7.1. 이후 증여·처분 재산)
     · 같은 법 시행규칙 제2조 — 소득평가액 산정(기초생활보장급여·장애수당·장애인연금·실업급여·근로장려금 등 제외),
       제2항 — 무료임차소득 = 주택 시가표준액 × 78/10,000 ÷ 12
     · 같은 법 시행규칙 제4조 — 재산의 소득환산액
       = [{(일반재산 − 기본재산액) + (금융재산 − 2,000만원)} − 부채] × 4% ÷ 12 + P
         (각 괄호는 0원 미만이면 0원, 전체 합도 0원 미만이면 0원, P = 고급자동차·회원권 가액 전액)
     · 보건복지부고시 제2026-156호(2026. 7. 30. 시행)
       제2조 2026년 선정기준액 단독 2,470,000원 / 부부 3,952,000원(단독×1.6, 시행령 제4조②)
       제3조 2026년 기준연금액 349,700원 (부부 동시 수급 1인 279,760원 = 20% 감액)
       제6조 근로소득 기본공제 월 116만원 + (근로소득 − 116만원)의 30%
       제6조의2 이자소득 월 4만원 제외, 제6조의3 보상금·수당 월 43만원 이하 제외
       제8조 기본재산액 대도시 1억 3,500만원 / 중소도시 8,500만원 / 농어촌 7,250만원
       제9조 금융재산 2,000만원 공제, 제10조 임대보증금은 공시가격의 50% 범위에서 부채로 인정
       제11조 고급자동차는 차량가액 4,000만원 이상(차령 10년 이상·생업용 등은 제외)
     · 2026년 A값 3,193,511원(2025. 12.~2026. 11. 지급사유 발생자, 국민연금공단 안내).
       국민연금 급여 중 소득재분배(A) 부분은 통상 총액의 A값÷(A값+B값)이므로, 가입 중 평균소득 수준으로 추정한다.
     · 2027년 선정기준액·기준연금액은 2026. 12. 31.까지 고시되므로 아직 확정되지 않았다(고시 제14조 재검토기한 2026. 12. 31.). */
var CalcBasicPension = (function () {
  'use strict';

  var RULES = {
    year: 2026,
    limit: { single: 2470000, couple: 3952000 },
    base: 349700,                 // 기준연금액(단독)
    coupleRate: 0.8,              // 부부 동시 수급 시 각 20% 감액
    workDeduct: 1160000,          // 근로소득 기본공제(월)
    workExtra: 0.3,               // 기본공제 뒤 30% 추가공제
    convertRate: 0.04,            // 재산의 소득환산율
    financeDeduct: 20000000,      // 금융재산 공제
    basicAsset: { metro: 135000000, city: 85000000, rural: 72500000 },
    interestDeduct: 40000,        // 이자소득 월 4만원 제외
    carThreshold: 40000000,       // 고급자동차 차량가액 기준
    freeRentRate: 78 / 10000,     // 무료임차소득 = 시가표준액 × 78/10,000 ÷ 12
    freeRentThreshold: 600000000, // 6억원 이상 주택
    rentDepositRate: 0.5,         // 임대보증금 부채 인정 = 공시가격의 50%
    aValue: 3193511,              // 2026년 A값
    np150: 524550,                // 기준연금액 × 1.5
    np200: 699400,                // 기준연금액 × 2.0
    np25: 874250,                 // 기준연금액 × 2.5
    floorRate: 0.1                // 소득역전방지 하한(기준연금액의 10%)
  };

  RULES.floor = Math.round(RULES.base * RULES.floorRate);          // 34,970원
  RULES.coupleBase = Math.round(RULES.base * RULES.coupleRate);    // 279,760원
  RULES.half = Math.round(RULES.base / 2);                         // 174,850원

  // 가입 중 소득 수준 → 소득재분배(A) 부분 비중
  var B_LEVEL = {
    low: { b: 1600000, label: '평균보다 낮았음' },
    mid: { b: RULES.aValue, label: '평균 정도' },
    high: { b: 5000000, label: '평균보다 높았음' }
  };

  function num(v) {
    var n = typeof v === 'number' ? v : parseFloat(String(v == null ? '' : v).replace(/[^0-9.\-]/g, ''));
    return isFinite(n) ? n : 0;
  }
  function pos(v) { return Math.max(0, num(v)); }
  function round(n) { return Math.round(n); }
  function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ---------- 날짜 ---------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '').trim());
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return isNaN(d.getTime()) ? null : d;
  }
  function fmtDate(d) { return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  function addYears(s, n) {
    var d = parseDate(s);
    if (!d) return null;
    var y = d.getUTCFullYear() + n, mo = d.getUTCMonth(), day = d.getUTCDate();
    var last = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
    return new Date(Date.UTC(y, mo, Math.min(day, last)));
  }

  /* ---------- 소득인정액 ---------- */
  function incomeBlock(o) {
    var work = pos(o.workIncome);
    var workOver = Math.max(0, work - RULES.workDeduct);
    var workExtra = workOver * RULES.workExtra;
    var workEval = workOver - workExtra;                  // (근로소득 − 116만) × 70%
    var business = pos(o.businessIncome);
    var interest = pos(o.interestIncome);
    var interestDeduct = Math.min(interest, RULES.interestDeduct);
    var interestEval = interest - interestDeduct;
    var publicOther = pos(o.publicIncome);               // 국민연금을 뺀 공적이전소득
    var np = pos(o.npMonthly);                           // 국민연금(부양가족연금 제외)
    var freeRentOn = !!(o.freeRent && pos(o.freeRentValue) >= RULES.freeRentThreshold);
    var freeRent = 0;
    if (freeRentOn) {
      freeRent = pos(o.freeRentValue) * RULES.freeRentRate / 12;
    }
    var evalSum = workEval + business + interestEval + publicOther + np + freeRent;    return {
      work: work, workDeduct: RULES.workDeduct, workOver: workOver,
      workExtra: workExtra, workEval: workEval,
      business: business, interest: interest, interestDeduct: interestDeduct, interestEval: interestEval,
      publicOther: publicOther, np: np, freeRent: freeRent, freeRentOn: freeRentOn,
      total: Math.round(evalSum)
    };
  }

  /* ---------- 재산의 소득환산액 ---------- */
  function assetBlock(o) {
    var region = RULES.basicAsset[o.region] ? o.region : 'metro';
    var car = pos(o.carValue);
    var carP = car >= RULES.carThreshold ? car : 0;
    var carAsAsset = car > 0 && carP === 0 ? car : 0;      // 4,000만원 미만은 일반재산(4% 환산)
    var general = pos(o.houseValue) + pos(o.deposit) + pos(o.otherAsset) + carAsAsset;
    var basic = RULES.basicAsset[region];
    var generalNet = Math.max(0, general - basic);
    var finance = pos(o.finance);
    var financeNet = Math.max(0, finance - RULES.financeDeduct);

    var rentDeposit = pos(o.rentDeposit);
    var rentDebt = Math.min(rentDeposit, pos(o.houseValue) * RULES.rentDepositRate);
    var loan = pos(o.debt);
    var debt = loan + rentDebt;

    var baseSum = Math.max(0, generalNet + financeNet - debt);
    var converted = baseSum * RULES.convertRate / 12;

    // P — 고급자동차(4,000만원 이상)·회원권은 전액을 소득으로 본다
    var memberP = pos(o.memberValue);
    var premium = carP + memberP;

    return {
      region: region, basicAsset: basic,
      general: general, generalNet: generalNet,
      finance: finance, financeNet: financeNet,
      loan: loan, rentDeposit: rentDeposit, rentDebt: rentDebt, debt: debt,
      baseSum: baseSum, converted: converted,
      carValue: car, carP: carP, carAsAsset: carAsAsset, memberP: memberP, premium: premium,
      total: Math.round(converted + premium)
    };
  }

  /* ---------- 국민연금 연계 감액 ---------- */
  function npBlock(npMonthly, bLevel, exempt) {
    var level = B_LEVEL[bLevel] ? bLevel : 'mid';
    var b = B_LEVEL[level].b;
    var share = RULES.aValue / (RULES.aValue + b);
    var aPart = npMonthly * share;
    var linked = Math.max(0, RULES.base - aPart * 2 / 3) + RULES.half;   // 법 제5조⑤

    var raw, type;
    if (npMonthly <= 0 || exempt) {
      raw = RULES.base; type = exempt ? 'exempt' : 'none';
    } else if (npMonthly <= RULES.np150) {
      raw = RULES.base; type = 'full';                                    // 법 제6조①
    } else if (npMonthly <= RULES.np200) {
      raw = Math.max(RULES.np25 - npMonthly, Math.min(linked, RULES.base)); // 시행령 제10조
      type = 'ramp';
    } else {
      raw = linked; type = 'linked';
    }
    return {
      np: npMonthly, level: level, b: b, share: share, aPart: aPart,
      linked: linked, raw: raw, type: type
    };
  }

  function compute(input) {
    var o = input || {};
    var couple = o.household === 'couple';
    var both = couple && !!o.bothReceive;
    var limit = couple ? RULES.limit.couple : RULES.limit.single;

    var inc = incomeBlock(o);
    var ast = assetBlock(o);
    var incomeTotal = inc.total + ast.total;                 // 소득인정액(월, 원 단위)
    var need = incomeTotal - limit;                          // 초과액(+)/여유(−)

    var ageOk = o.age65 === undefined ? true : !!o.age65;
    var excluded = !!o.excluded;                             // 직역연금 수급권자
    var exempt = !!o.basicLivelihood;                        // 기초생활보장·장애인연금 수급자

    var me = npBlock(inc.np, o.bLevel, exempt);
    var spouse = both ? npBlock(pos(o.spNp), o.bLevel, exempt) : null;

    // ② 부부 감액 20%
    var meAfterCouple = both ? me.raw * RULES.coupleRate : me.raw;
    var spAfterCouple = spouse ? spouse.raw * RULES.coupleRate : (both ? RULES.coupleBase : 0);

    // ③ 소득역전방지 감액
    var pay, paySpouse = 0, limitPay = null;
    if (!couple && !both) {
      var raw = meAfterCouple;
      if (incomeTotal > limit) {
        pay = 0;
      } else {
        limitPay = Math.max(RULES.floor, limit - incomeTotal);
        pay = Math.min(raw, limitPay);
      }
    } else if (both) {
      var combined = meAfterCouple + spAfterCouple;
      if (incomeTotal > limit) {
        pay = 0; paySpouse = 0;
      } else if (incomeTotal + combined >= limit) {
        var cap = Math.max(RULES.floor * 2, limit - incomeTotal);
        var paid = Math.min(combined, cap);
        var w = combined > 0 ? meAfterCouple / combined : 0.5;
        pay = paid * w;
        paySpouse = paid - pay;
        if (pay < RULES.floor) pay = RULES.floor;
        if (paySpouse < RULES.floor) paySpouse = RULES.floor;
      } else {
        pay = meAfterCouple; paySpouse = spAfterCouple;
      }
    } else {
      // 배우자가 있으나 본인만 수급권자 — 부부 감액 없음, 선정기준액은 부부 기준
      if (incomeTotal > limit) {
        pay = 0;
      } else {
        limitPay = Math.max(RULES.floor, limit - incomeTotal);
        pay = Math.min(me.raw, limitPay);
      }
    }
    pay = round(pay);
    paySpouse = round(paySpouse);
    if (excluded) { pay = 0; paySpouse = 0; }   // 직역연금 수급권자는 지급 대상이 아니다

    var verdict;
    if (excluded) verdict = 'excluded';
    else if (!ageOk) verdict = 'under65';
    else if (incomeTotal > limit) verdict = 'fail';
    else verdict = 'pass';

    // 감액 단계
    var steps = [];
    steps.push({ code: 'base', label: '기준연금액', amount: RULES.base, note: '2026년 고시' });
    var npCut = me.raw - RULES.base;
    if (npCut !== 0) {
      steps.push({
        code: 'np', label: '국민연금 연계 감액', amount: npCut,
        note: me.type === 'linked' ? '기준연금액의 50%(174,850원)까지 줄어든 구간'
          : '국민연금 급여액등 150~200% 구간(시행령 제10조)'
      });
    }
    if (both) {
      steps.push({
        code: 'couple', label: '부부 감액 20%', amount: meAfterCouple - me.raw,
        note: '법 제8조① — 두 사람 모두 수급권자일 때 각각 20%'
      });
    }
    var beforeOver = meAfterCouple;
    steps.push({
      code: 'overlap', label: '소득역전방지 감액', amount: pay - beforeOver,
      note: need > 0 ? '수급 기준을 넘어 지급 없음' : '소득인정액 + 기초연금액이 선정기준액을 넘지 않게 조정'
    });
    steps.push({ code: 'final', label: '받는 금액(월)', amount: pay, note: '' });

    // 초과 시 필요한 감축액 역산
    var reduce = null;
    if (need > 0) {
      reduce = {
        gap: need,
        asset: need * 12 / RULES.convertRate,     // 재산을 줄일 때(4% 환산)
        work: need / (1 - RULES.workExtra),       // 근로소득을 줄일 때
        income: need                              // 사업·기타소득을 줄일 때
      };
    }

    // 신청 시기
    var dates = { birth: '', turn65: '', applyFrom: '', payFrom: '', phase: '' };
    var bd = parseDate(o.birth);
    if (bd) {
      var t65 = addYears(o.birth, 65);
      dates.birth = o.birth;
      dates.turn65 = fmtDate(t65);
      var preMonth = new Date(Date.UTC(t65.getUTCFullYear(), t65.getUTCMonth() - 1, 1));
      dates.applyFrom = fmtDate(preMonth);
      dates.payFrom = t65.getUTCFullYear() + '-' + pad(t65.getUTCMonth() + 1);
      dates.phase = 'pre';
    }

    // 점검 항목
    var checks = [];
    checks.push({ code: 'age', label: '나이', detail: ageOk ? '만 65세 이상' : '만 65세 미만 — 수급권이 아직 생기지 않았습니다', ok: ageOk });
    checks.push({
      code: 'limit', label: '소득인정액', ok: incomeTotal <= limit,
      detail: Math.round(incomeTotal).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원 / 선정기준액 '
        + limit.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원'
    });
    if (excluded) {
      checks.push({ code: '직역', label: '직역연금', ok: false, detail: '공무원연금·사학연금·군인연금·별정우체국연금 수급권자는 본인과 배우자 모두 지급 제외(법 제3조③)' });
    }
    if (couple) {
      checks.push({
        code: 'couple', label: '부부 감액', ok: true,
        detail: both ? '두 사람 모두 수급권자 — 각 20% 감액(법 제8조①)' : '한 사람만 수급권자 — 20% 감액 없음, 선정기준액은 부부 기준'
      });
    }

    var notes = [];
    if (inc.freeRentOn) {
      notes.push('1촌 이내 직계비속 소유 주택(시가표준액 6억원 이상)에 거주하면 그 집값의 연 0.78%를 무료임차소득으로 봅니다'
        + '(시행규칙 제2조②). 이번 계산에 월 ' + fmt(inc.freeRent) + '원이 소득으로 들어갔습니다.');
    }
    if (ast.carP > 0) {
      notes.push('차량가액 4,000만원 이상인 자동차는 재산으로 4%만 반영하는 것이 아니라 가액 전액을 매달 소득으로 봅니다'
        + '(고시 제11조, 시행규칙 제4조①4호나목). 이번 계산에는 ' + fmt(ast.carP) + '원이 들어갔습니다.');
    }
    if (ast.memberP > 0) {
      notes.push('골프·승마·콘도 회원권도 가액 전액을 소득으로 봅니다(시행규칙 제4조①4호가목).');
    }
    if (ast.rentDeposit > 0) {
      notes.push('받은 임대보증금은 공시가격의 50% 범위에서 부채로 인정됩니다(고시 제10조). 이번 계산의 인정액은 '
        + fmt(ast.rentDebt) + '원입니다.');
    }
    if (both) {
      notes.push('부부가 모두 수급권자이면 각자의 기초연금액에서 20%를 뺍니다(법 제8조①). 두 사람 합계는 월 '
        + fmt(pay + paySpouse) + '원, 연 ' + fmt((pay + paySpouse) * 12) + '원입니다.');
    }
    if (couple && !both) {
      notes.push('배우자가 있어도 한 사람만 수급권자이면 20% 부부 감액은 없습니다. 다만 선정기준액은 부부가구 기준'
        + '(3,952,000원)을 쓰고, 배우자의 소득·재산도 소득인정액에 합산됩니다(법 제2조4호, 시행령 제4조②).');
    }
    if (me.type === 'full') {
      notes.push('국민연금 급여액등(부양가족연금 제외)이 기준연금액의 150%(524,550원) 이하라서 국민연금 연계 감액이 없습니다'
        + '(법 제6조①).');
    }
    if (me.type === 'ramp') {
      notes.push('국민연금 급여액등이 기준연금액의 150~200% 구간이라 시행령 제10조 식으로 계산했습니다. 150%에서 349,700원,'
        + ' 200%에서 174,850원으로 줄어드는 구간입니다.');
    }
    if (me.type === 'linked') {
      notes.push('국민연금 급여액등이 기준연금액의 200%를 넘어 법 제5조⑤ 식으로 계산했습니다. 국민연금 소득재분배(A) 부분이'
        + ' 클수록 줄어들고, 하한은 기준연금액의 50%(174,850원)입니다.');
    }
    if (need > 0) {
      notes.push('소득인정액이 선정기준액을 ' + fmt(need) + '원 넘어 지금은 수급 대상이 아닙니다. 재산은 연 4%를 월로 나눠'
        + ' 반영하므로, 재산을 ' + fmt(need * 12 / RULES.convertRate) + '원 줄이면 기준 아래로 내려옵니다.');
    } else if (incomeTotal >= limit * 0.85) {
      notes.push('소득인정액이 선정기준액에 가깝습니다. 이 구간에서는 소득인정액과 기초연금액을 더한 금액이 선정기준액을 넘지'
        + ' 않도록 기초연금액이 조정됩니다(법 제8조②, 시행령 제11조).');
    }
    if (!ageOk) {
      notes.push('만 65세가 되기 전에는 수급권이 생기지 않습니다. 위 금액은 지금 소득·재산이 그대로일 때 65세부터 받을 수'
      + ' 있는 예상액입니다.');
    }
    if (excluded) {
      notes.push('공무원연금·사립학교교직원연금·군인연금·별정우체국연금 수급권자와 그 배우자는 기초연금 지급 대상이 아닙니다'
        + '(법 제3조③). 퇴직일시금을 받은 경우 등은 예외가 될 수 있으니 주민센터에 확인하세요(시행령 제5조).');
    }
    notes.push('기초연금으로 받는 금액은 소득인정액에 다시 들어가지 않습니다. 국민연금·기타 공적연금은 공적이전소득으로'
      + ' 소득인정액에 포함됩니다(시행령 제2조①4호).');
    notes.push('2027년 선정기준액과 기준연금액은 2026년 12월 31일까지 고시되므로 아직 확정되지 않았습니다. 이 계산기는'
      + ' 2026년 고시(제2026-156호) 값으로 계산합니다.');

    return {
      year: RULES.year,
      household: couple ? 'couple' : 'single',
      bothReceive: both,
      income: inc, asset: ast,
      incomeTotal: incomeTotal,
      limit: limit, need: need,
      np: me, spouseNp: spouse,
      pay: pay, paySpouse: paySpouse,
      householdPay: both ? pay + paySpouse : pay,
      annual: (both ? pay + paySpouse : pay) * 12,
      reason: need > 0 ? 'over' : (incomeTotal >= limit ? 'edge' : 'under'),
      steps: steps, reduce: reduce, dates: dates,
      verdict: verdict, checks: checks, notes: notes,
      limits: {
        base: RULES.base, baseCouple: RULES.coupleBase, half: RULES.half,
        np150: RULES.np150, np200: RULES.np200, np25: RULES.np25,
        floor: RULES.floor, workDeduct: RULES.workDeduct,
        financeDeduct: RULES.financeDeduct, convertRate: RULES.convertRate,
        basicAsset: RULES.basicAsset, carThreshold: RULES.carThreshold,
        freeRentRate: RULES.freeRentRate, freeRentThreshold: RULES.freeRentThreshold
      }
    };
  }

  return { compute: compute, RULES: RULES };
})();
