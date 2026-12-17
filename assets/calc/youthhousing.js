/* 청년 주거급여 분리지급 — 2026년 기준
   근거
     · 「주거급여법」 제7조의2(청년 주거급여 분리지급) — 수급자와 거주지를 달리하는 청년가구원에게
       별도의 임차료를 지급할 수 있다.
     · 「주거급여 실시에 관한 고시」[시행 2026. 7. 16.] [국토교통부고시 제2026-379호]
       제3조의2(청년 주거급여의 실시)
         ① 수급자와 거주지를 달리하는 청년가구원은 별도의 임차료를 지급받을 수 있다. 만 19세가 되는 해에
            1월 1일을 맞이한 사람을 포함하고, 지급이 제외되는 만 30세의 경우에는 출생월을 적용한다.
         ② ‘거주지를 달리하는 경우’ = 부모와 청년가구원의 주민등록상 주소지가 시·군(광역시 관할구역 안의 군은
            제외)을 달리하는 경우. 같은 시·군이라도 대중교통 이용가능성·소요시간, 신체적 장애 등 부득이한
            사유가 있으면 보장기관이 예외 인정.
       제7조(임차급여의 지급기준)
         ① 1호 소득인정액 ≤ 생계급여 선정기준 → 기준임대료(실제임차료가 더 적으면 실제임차료)
            2호 소득인정액 > 생계급여 선정기준 → 1호와 같이 산정하되 자기부담분
               (소득인정액 − 생계급여 선정기준) × 30% 를 차감
            3호 실제임차료 > 기준임대료의 5배 → 1만원
         ② 분리지급은 ①을 준용하되 기준임대료의 가구규모·지역은 부모가구원과 청년가구원을 구분해 적용하고,
            자기부담분은 (전체 수급가구 소득인정액 − 전체 수급가구 생계급여기준금액) × 가구원수 비율 × 30%.
            부모가구원의 임차급여액이 ①에 따라 산정한 금액보다 크면 ①에 따른 금액으로 지급.
         ③ 실제임차료 = 월차임 + 보증금 × 연 4% ÷ 12개월
         ④ 1원 단위로 산정하되 1원 단위에서 올림해 10원 단위로 지급
         ⑤ 산정금액이 1만원 미만이면 1만원 지급
       제8조② 주택조사에 시일이 걸리면 해당 가구원은 기준임대료의 60%로 간주해 산정·지급
       제10조~제14조 월차임 3개월 이상 연체 시 지급 중지, 임대인 직접수령 신청 시 임대인 명의 지급
       부칙 제3조 사용대차계약 수급가구에는 분리지급을 적용하지 않음(개별가구 보장·지방생활보장위원회
         심의·의결로 인정한 가구의 청년은 예외)
     · 「2026년 주거급여 선정기준 및 최저보장수준」[시행 2026. 1. 1.] [국토교통부고시 제2025-506호]
       — 기준임대료(급지 1~4 × 가구원수 1~6인), 7인 이상은 가구원 2인 증가마다 10% 가산(천원 단위 이하 절사)
     · 「2026년 기준 중위소득 및 생계·의료급여 선정기준과 최저보장수준」[보건복지부고시 제2025-135호]
       — 기준 중위소득(1~6인), 생계급여 선정기준 = 중위소득 32%, 주거급여 선정기준 = 중위소득 48%
     · 청년 연령: 만 19세 이상 30세 미만 미혼자녀. 만 19세가 되는 해의 1월 1일부터, 만 30세가 되는 해에는
       출생월까지(제3조의2①) — 이 계산기는 만 나이 19~29세를 대상으로 판정한다.
   검증
     · 기준 중위소득 × 32%·48% 를 반올림해 고시의 선정기준 금액과 일치함을 확인
       (3인 5,359,036 × 32% = 1,714,892 / 4인 6,494,738 × 48% = 3,117,474)
     · 2026년 기준임대료·급지 구분은 고시 별표와 마포·수원·LH 안내 표를 대조
*/
var CalcYouthHousing = (function () {
  'use strict';

  var RULES = {
    year: 2026,
    // 가구원수 1~6인 기준 중위소득(원/월) — 보건복지부고시 제2025-135호
    median: [0, 2564238, 4199292, 5359036, 6494738, 7556719, 8555952],
    // 기준임대료(원/월) — 국토교통부고시 제2025-506호. [급지][가구원수]
    rent: {
      1: [0, 369000, 414000, 492000, 571000, 591000, 699000],
      2: [0, 300000, 335000, 401000, 463000, 479000, 568000],
      3: [0, 247000, 275000, 327000, 381000, 394000, 463000],
      4: [0, 212000, 238000, 283000, 329000, 340000, 402000]
    },
    grade: {
      1: '1급지 (서울)',
      2: '2급지 (경기·인천)',
      3: '3급지 (광역시·세종·창원)',
      4: '4급지 (그 밖의 지역)'
    },
    poorRate: 0.32,   // 생계급여 선정기준 — 기준 중위소득 32%
    qualRate: 0.48,   // 주거급여 선정기준 — 기준 중위소득 48%
    selfRate: 0.30,   // 자기부담분 30% (제7조①②)
    depositRate: 0.04, // 보증금 월차임 환산 연 4% (제7조③)
    minPay: 10000,    // 최저지급액 (제7조⑤·③호)
    overTimes: 5,     // 기준임대료의 5배 초과 시 1만원 (제7조①3호)
    ageMin: 19,
    ageMax: 29
  };

  function num(v) {
    var n = Number(v);
    return isFinite(n) && n > 0 ? n : 0;
  }

  function clampInt(v, lo, hi) {
    var n = Math.floor(Number(v));
    if (!isFinite(n)) n = lo;
    return Math.min(hi, Math.max(lo, n));
  }

  // 기준 중위소득 — 6인까지 고시, 7인 이상은 1인 증가마다 (7인−6인) 차액 가산
  function medianOf(n) {
    var k = clampInt(n, 1, 6);
    if (n <= 6) return RULES.median[k];
    // 7인 이상: 7인 = 6인 + (6인 − 5인), 이후 1인마다 같은 차액을 더한다
    var last = RULES.median[6] - RULES.median[5];
    return RULES.median[6] + last * (n - 6);
  }

  // 선정기준 — 중위소득 × 비율, 원 단위 반올림(고시 표와 일치)
  function thresholdOf(n, rate) {
    return Math.round(medianOf(n) * rate);
  }

  // 기준임대료 — 6~7인은 같은 금액, 8인부터 2인 증가마다 10% 가산(천원 단위 이하 절사)
  function rentOf(grade, n) {
    var g = clampInt(grade, 1, 4);
    var k = clampInt(n, 1, 6);
    var base = RULES.rent[g][k];
    if (n <= 7) return base;           // 6인과 7인은 같은 금액
    var step = Math.floor((n - 8) / 2) + 1; // 8~9인 110%, 10~11인 120% …
    var v = base * (1 + 0.1 * step);
    return Math.floor(v / 1000) * 1000;
  }

  // 실제임차료 = 월차임 + 보증금 × 4% ÷ 12 (제7조③)
  function actualRent(monthly, deposit) {
    return num(monthly) + num(deposit) * RULES.depositRate / 12;
  }

  // 1원 단위 산정 후 10원 단위 올림 (제7조④)
  function ceil10(v) {
    return Math.ceil(v / 10) * 10;
  }

  // 임차급여 1건: 최저지급액(1만원)·5배 규칙(제7조①3호·⑤)
  function payOf(generalRent, actualRentV, selfPay) {
    var over5 = actualRentV > generalRent * RULES.overTimes;
    var base = Math.min(generalRent, actualRentV);
    if (over5) {
      return { pay: RULES.minPay, base: base, self: selfPay, over5: true, floor: false };
    }
    var raw = base - selfPay;
    if (raw < RULES.minPay) {
      return { pay: RULES.minPay, base: base, self: selfPay, over5: false, floor: true };
    }
    return { pay: ceil10(raw), base: base, self: selfPay, over5: false, floor: false };
  }

  function compute(o) {
    o = o || {};
    var parents = clampInt(o.parents, 1, 5);      // 부모가구원 수(청년 제외)
    var total = parents + 1;                       // 전체 수급가구원 수
    var gp = clampInt(o.parentGrade, 1, 4);
    var gy = clampInt(o.youthGrade, 1, 4);
    var income = Math.max(0, Number(o.income) || 0); // 전체 수급가구 소득인정액(월)

    var rentP = actualRent(o.parentRent, o.parentDeposit);
    var rentY = actualRent(o.youthRent, o.youthDeposit);
    var genP = rentOf(gp, parents);
    var genY = rentOf(gy, 1);
    var genBefore = rentOf(gp, total);

    var qualLine = thresholdOf(total, RULES.qualRate);   // 주거급여 선정기준 48%
    var poorLine = thresholdOf(total, RULES.poorRate);   // 생계급여 선정기준 32%
    var excess = Math.max(0, income - poorLine);

    // 자기부담분 — 가구원수 비율 (제7조②)
    var shareP = parents / total;
    var shareY = 1 / total;
    var selfP = excess * shareP * RULES.selfRate;
    var selfY = excess * shareY * RULES.selfRate;

    var payParent = payOf(genP, rentP, selfP);
    var payYouth = payOf(genY, rentY, selfY);

    // 분리 전(한 가구로 함께 거주) — 같은 집이므로 부모 거주 급지·전체 인원 기준
    var rentBefore = rentP + rentY;
    var selfBefore = excess * RULES.selfRate;
    var payBefore = payOf(genBefore, rentBefore, selfBefore);

    var splitTotal = payParent.pay + payYouth.pay;
    var diff = splitTotal - payBefore.pay;

    // 자격 판정
    var age = Math.floor(Number(o.age));
    if (!isFinite(age)) age = 24;
    var checks = [
      { key: 'parentReceiving', label: '부모가구가 주거급여 수급 중',
        ok: !!o.parentReceiving,
        detail: o.parentReceiving ? '임차급여 또는 수선유지급여를 받는 가구입니다.'
                                  : '분리지급은 부모가구가 주거급여(임차·수선유지)를 받고 있어야 합니다.' },
      { key: 'age', label: '만 19~29세',
        ok: age >= RULES.ageMin && age <= RULES.ageMax,
        detail: age + '세 — 만 19세가 되는 해 1월 1일부터, 만 30세가 되는 해에는 출생월까지 인정됩니다.' },
      { key: 'single', label: '미혼', ok: !!o.single,
        detail: o.single ? '미혼 자녀만 대상입니다.' : '기혼이면 분리지급 대상이 아닙니다(별도 가구로 신청 검토).' },
      { key: 'separate', label: '부모와 주민등록상 시·군이 다름', ok: !!o.separate,
        detail: o.separate ? '시·군이 다르면 인정됩니다.'
                           : '같은 시·군(특별·광역시 안의 다른 구 포함)은 원칙적으로 인정되지 않습니다.' },
      { key: 'contract', label: '청년 명의 임대차계약', ok: !!o.ownContract,
        detail: o.ownContract ? '청년 본인 명의 계약이고 임차료를 내고 있습니다.'
                              : '청년 명의 계약이 아니면 지급되지 않습니다.' },
      { key: 'moveIn', label: '전입신고 완료', ok: !!o.moveIn,
        detail: o.moveIn ? '계약 주소로 전입되어 있습니다.' : '전입신고가 되어 있어야 합니다.' },
      { key: 'income', label: '소득인정액이 선정기준 이하',
        ok: income <= qualLine,
        detail: '소득인정액 ' + income.toLocaleString('ko-KR') + '원 / 선정기준(중위 48%, ' +
                total + '인) ' + qualLine.toLocaleString('ko-KR') + '원' }
    ];
    var eligible = checks.every(function (c) { return c.ok; });
    var failed = checks.filter(function (c) { return !c.ok; });

    // 급지별 청년 몫 (같은 소득인정액·같은 청년 임차료 기준)
    var byGrade = [1, 2, 3, 4].map(function (g) {
      var gen = rentOf(g, 1);
      var p = payOf(gen, rentY, selfY);
      return { grade: g, name: RULES.grade[g], generalRent: gen, pay: p.pay };
    });

    var warnings = [];
    if (payYouth.over5 || payParent.over5) {
      warnings.push({ label: '실제임차료가 기준임대료의 5배를 넘습니다',
        detail: '주거비 부담 능력이 있다고 보아 최저지급액(1만원)으로 계산했습니다(제7조①3호).' });
    }
    if (payYouth.floor || payParent.floor) {
      warnings.push({ label: '최저지급액 적용',
        detail: '자기부담분이 지급기준액을 넘어 1만원으로 계산한 가구가 있습니다(제7조⑤).' });
    }
    if (!o.parentReceiving) {
      warnings.push({ label: '부모가구 수급이 전제입니다',
        detail: '부모가구가 주거급여를 받지 않으면 분리지급도 없습니다. 부모가구가 아직 신청 전이라면 함께 신청할 수 있는지 주민센터에 문의하세요.' });
    }
    if (!o.separate) {
      warnings.push({ label: '같은 시·군이면 원칙적으로 불인정',
        detail: '보장기관이 대중교통·장애 등 부득이한 사유로 예외를 인정하는 경우만 가능합니다(제3조의2②).' });
    }
    if (parents >= 5) {
      warnings.push({ label: '가구원 수가 많습니다',
        detail: '7인 이상 가구의 선정기준은 6인 기준에 차액을 더해 산정하며, 이 계산기는 6인까지 고시값을 그대로 씁니다.' });
    }
    if (payParent.pay + payYouth.pay > 0 && payParent.self === 0 && payYouth.self === 0) {
      // no-op
    }

    var notes = [
      '분리지급으로 바뀌면 부모 몫은 줄고 청년 몫이 새로 생깁니다. 합계가 늘어도 부모 통장에 들어오던 금액이 줄 수 있습니다.',
      '부모가구원의 임차급여는 제7조② 단서에 따라 분리 전 산정액을 넘지 않도록 조정될 수 있습니다. 실제 금액은 부모 주소지 보장기관 결정으로 확정됩니다.',
      '청년 몫은 청년이 사는 지역의 1인 기준임대료가 상한입니다. 월세가 그보다 적으면 실제 월세까지만 인정됩니다.'
    ];

    return {
      year: RULES.year,
      parents: parents,
      total: total,
      parentGrade: gp,
      youthGrade: gy,
      parentGradeName: RULES.grade[gp],
      youthGradeName: RULES.grade[gy],
      income: income,
      qualLine: qualLine,
      poorLine: poorLine,
      excess: excess,
      shareP: shareP,
      shareY: shareY,
      parent: {
        monthly: num(o.parentRent), deposit: num(o.parentDeposit),
        actualRent: rentP, generalRent: genP, base: payParent.base,
        self: payParent.self, pay: payParent.pay,
        over5: payParent.over5, floor: payParent.floor,
        share: shareP
      },
      youth: {
        monthly: num(o.youthRent), deposit: num(o.youthDeposit),
        actualRent: rentY, generalRent: genY, base: payYouth.base,
        self: payYouth.self, pay: payYouth.pay,
        over5: payYouth.over5, floor: payYouth.floor,
        share: shareY,
        yearly: payYouth.pay * 12
      },
      before: {
        generalRent: genBefore, actualRent: rentBefore, base: payBefore.base,
        self: payBefore.self, pay: payBefore.pay,
        over5: payBefore.over5, floor: payBefore.floor
      },
      splitTotal: splitTotal,
      diff: diff,
      diffYear: diff * 12,
      maxYouthPay: genY,
      byGrade: byGrade,
      checks: checks,
      eligible: eligible,
      failed: failed.map(function (c) { return c.label; }),
      warnings: warnings,
      notes: notes
    };
  }

  return {
    compute: compute,
    RULES: RULES,
    rentOf: rentOf,
    medianOf: medianOf,
    thresholdOf: thresholdOf,
    actualRent: actualRent
  };
})();
