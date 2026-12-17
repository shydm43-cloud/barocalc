/* 주거급여 수선유지급여(자가가구 집수리 지원) — 2026년 / 2027년 기준
   근거
     · 「주거급여법」 제5조①(선정기준)·제8조①(수선유지비 지급)·제8조②(가구규모·소득인정액·수선유지비 소요액·주택 노후도 고려)
     · 「주거급여 실시에 관한 고시」[시행 2026. 7. 16.] [국토교통부고시 제2026-379호]
       제3조(임차급여와 수선유지급여는 동시에 중복 지급하지 않음)
       제4조①(수선유지급여 최저보장수준 = 보수범위별 수선비용 기준금액)·③(매년 8.1.까지 다음 연도 최저보장수준 공표)
       제19조①(구조안전·설비·마감 등 최저주거기준 충족여부로 주택노후도 평가 → 경·중·대보수 구분)·②③(기준금액·차등지원)
       제19조④(수선은 전용부분에 한정)·⑤(공동소유 주택은 공동소유자 동의)
       제20조①(장애인·고령자 편의시설 추가지원)·②(침수우려 주택 침수방지시설)·③(제19조③ 차등지원율 미적용)
       제21조①(비닐하우스 등 비주택, 구조 안전상 심각한 결함은 수선 미실시)
       제22조①(보수범위별 수선주기 내 1회 원칙, 긴급보수는 예산 범위 내 추가)·②(우선순위)·③(당해 연도 신규 수급자는 다음 연도 이후 시행 가능)
       제23조③(대보수 미수선자는 주택조사 시점부터 3년마다 재조사)
       제25조①(긴급보수 사유 — 화재·천재지변, 구조적 문제, 누수·동파 등)·③(긴급보수는 대보수 수선비용 기준금액 내)
       제26조①(수선업무는 한국토지주택공사에 의뢰)
     · 「2026년 주거급여 선정기준 및 최저보장수준」[국토교통부고시 제2025-506호, 2026. 1. 1. 시행]
     · 「2027년 주거급여 선정기준 및 최저보장수준」[국토교통부고시 제2026-455호, 2027. 1. 1. 시행]
       — 선정기준(중위소득 48%)·기준임대료·보수범위별 수선비용(경 590만·중 1,095만·대 1,601만원)과
         수선주기(3·5·7년). 차등지원: 생계급여 선정기준 이하 100%, 생계급여 초과~중위소득 40% 이하 90%,
         중위소득 40% 초과~48% 이하 80%. 육로 통행 불가 도서지역(제주 본섬 제외)은 수선비용 10% 가산.
     · 「기준 중위소득, 생계급여·의료급여의 수급자 선정기준 및 최저보장수준」
       [보건복지부고시 제2025-135호(2026년), 제2026-157호(2027년)]
       — 가구원수별 기준 중위소득. 선정기준은 32%·40%·48%를 원 단위 반올림해 고시값과 일치.
     · 한국토지주택공사(LH) 주거급여 수선급여 안내(2026) — 장애인 380만원·고령자 50만원(중복 불가, 장애인 우선),
       침수우려 주택 침수방지시설 350만원 한도, 보수범위별 공사 예시.
   검증
     · 2027년 선정기준 48%를 중위소득 × 0.48 반올림으로 계산해 고시값과 전부 일치
       (1인 2,736,042 → 1,313,300 / 4인 6,929,885 → 3,326,345 / 7인 10,152,665 → 4,873,279)
     · 생계급여 32%·의료급여 40%도 고시값과 일치(2027년 1인 875,533 / 1,094,417)
     · 수선비용 × 지원율 = 지자체·LH 안내 예시와 일치(중보수 1,095만 × 80% = 876만원)
*/
var CalcRepair = (function () {
  'use strict';

  // 가구원수 1~7인 기준 중위소득(원/월) — 보건복지부고시
  var MEDIAN = {
    2026: [0, 2564238, 4199292, 5359036, 6494738, 7556719, 8555952, 9515150],
    2027: [0, 2736042, 4480645, 5718091, 6929885, 8063019, 9129201, 10152665]
  };

  // 기준임대료(원/월) — [연도][급지][가구원수]. 임차가구와 비교용(수선유지급여 계산에는 쓰지 않음)
  var RENT = {
    2026: {
      1: [0, 369000, 414000, 492000, 571000, 591000, 699000],
      2: [0, 300000, 335000, 401000, 463000, 479000, 568000],
      3: [0, 247000, 275000, 327000, 381000, 394000, 463000],
      4: [0, 212000, 238000, 283000, 329000, 340000, 402000]
    },
    2027: {
      1: [0, 381000, 431000, 514000, 596000, 618000, 731000],
      2: [0, 313000, 352000, 422000, 488000, 505000, 599000],
      3: [0, 259000, 291000, 347000, 403000, 418000, 492000],
      4: [0, 234000, 265000, 318000, 369000, 382000, 452000]
    }
  };

  var GRADE = {
    1: '1급지 (서울)',
    2: '2급지 (경기·인천)',
    3: '3급지 (광역시·세종, 수도권 밖 특례시)',
    4: '4급지 (그 밖의 지역)'
  };

  var TYPES = [
    { key: 'light', name: '경보수', base: 5900000, cycle: 3,
      works: '도배·장판·창호 교체 등 실내 마감과 내부 시설 일부' },
    { key: 'mid', name: '중보수', base: 10950000, cycle: 5,
      works: '창호·단열·난방·급수·배수 등 설비 성능 개선' },
    { key: 'heavy', name: '대보수', base: 16010000, cycle: 7,
      works: '지붕·욕실·주방 개량 등 구조물 보강과 주요 시설 개선' }
  ];

  var RULES = {
    2026: { rateHousing: 0.48, ratePoor: 0.32, rateMed40: 0.40 },
    2027: { rateHousing: 0.48, ratePoor: 0.32, rateMed40: 0.40 },
    islandRate: 0.10,          // 육로 통행 불가 도서지역 수선비용 10% 가산 (고시 제2026-455호 단서)
    addDisabled: 3800000,      // 주거약자 편의시설 — 장애인 (LH 2026 안내)
    addElderly: 500000,        // 주거약자 편의시설 — 고령자 (LH 2026 안내)
    addFlood: 3500000          // 침수우려 주택 침수방지시설 (LH 2026 안내)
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

  function yearOf(v) {
    return String(v) === '2027' ? 2027 : 2026;
  }

  // 기준 중위소득 — 7인까지 고시, 8인 이상은 7인 + (7인 − 6인) × (n − 7)
  function medianOf(n, year) {
    year = yearOf(year);
    var t = MEDIAN[year];
    if (n <= 7) return t[clampInt(n, 1, 7)];
    return t[7] + (t[7] - t[6]) * (n - 7);
  }

  // 선정기준 — 중위소득 × 비율, 원 단위 반올림 (고시 표와 일치)
  function thresholdOf(n, rate, year) {
    return Math.round(medianOf(n, year) * rate);
  }

  function typeOf(key) {
    for (var i = 0; i < TYPES.length; i++) {
      if (TYPES[i].key === key) return TYPES[i];
    }
    return null;
  }

  // 주택노후도 3분야(구조안전·설비·마감)에서 확인된 결함으로 보수범위를 가늠한다.
  // 실제 보수범위는 LH 주택조사(주택노후도 점수)가 정한다 — 이 함수는 신청 전 참고용.
  function estimateType(o) {
    var structure = o.structure === 'bad' || o.structure === true;
    var facility = o.facility === 'bad' || o.facility === true;
    var finish = o.finish === 'bad' || o.finish === true;
    if (structure) {
      return { key: 'heavy', reason: '지반·기초 침하, 지붕 누수, 벽체 균열 같은 구조안전 결함이 있으면 구조물 보강이 필요한 대보수로 판정되는 경우가 많습니다.' };
    }
    if (facility) {
      return { key: 'mid', reason: '난방·급수·배수·전기배선·창호·단열 등 설비에 결함이 있으면 설비 성능개선 공사인 중보수로 판정되는 경우가 많습니다.' };
    }
    if (finish) {
      return { key: 'light', reason: '구조·설비는 쓸 만하고 도배·장판·문틀 같은 마감만 노후했다면 마감재 개선인 경보수로 판정되는 경우가 많습니다.' };
    }
    return { key: 'none', reason: '구조안전·설비·마감이 모두 최저주거기준을 충족하면 주택노후도 점수가 낮아 수선 대상에서 빠질 수 있습니다.' };
  }

  function compute(o) {
    o = o || {};
    var year = yearOf(o.year);
    var household = clampInt(o.household, 1, 10);
    var income = Math.max(0, Number(o.income) || 0);

    var median = medianOf(household, year);
    var poor = thresholdOf(household, RULES[year].ratePoor, year);   // 생계급여 선정기준 = 중위 32%
    var med40 = thresholdOf(household, RULES[year].rateMed40, year);  // 중위 40%
    var housing = thresholdOf(household, RULES[year].rateHousing, year); // 주거급여 선정기준 = 중위 48%

    // 소득 구간 → 차등지원율
    var tier, rate, rateLabel;
    if (income <= poor) {
      tier = 1; rate = 1.0; rateLabel = '생계급여 선정기준 이하 — 수선비용의 100%';
    } else if (income <= med40) {
      tier = 2; rate = 0.9; rateLabel = '생계급여 선정기준 초과 ~ 중위소득 40% 이하 — 수선비용의 90%';
    } else if (income <= housing) {
      tier = 3; rate = 0.8; rateLabel = '중위소득 40% 초과 ~ 48% 이하 — 수선비용의 80%';
    } else {
      tier = 0; rate = 0; rateLabel = '주거급여 선정기준(중위소득 48%) 초과 — 수선유지급여 대상 아님';
    }

    var island = !!o.island && String(o.island) !== 'false';
    var islandFactor = 1 + (island ? RULES.islandRate : 0);

    var types = TYPES.map(function (t) {
      var base = Math.round(t.base * islandFactor);
      return {
        key: t.key, name: t.name, base: t.base, islandBase: base, cycle: t.cycle, works: t.works,
        support: Math.round(base * rate), rate: rate
      };
    });

    var estimated = estimateType(o);
    var requested = String(o.repairType || 'auto');
    var selectedKey = requested === 'auto' ? estimated.key : requested;
    var selectedType = typeOf(selectedKey);
    var selected = null;
    if (selectedType) {
      for (var i = 0; i < types.length; i++) {
        if (types[i].key === selectedKey) selected = types[i];
      }
    }

    // 주거약자·침수 추가지원 — 차등지원율을 적용하지 않는다(고시 제20조③)
    var disabled = !!o.disabled && String(o.disabled) !== 'false';
    var elderly = !!o.elderly && String(o.elderly) !== 'false';
    var flood = !!o.flood && String(o.flood) !== 'false';
    var addons = [];
    var warnings = [];
    if (disabled) {
      addons.push({ key: 'disabled', name: '장애인 주거약자 편의시설', limit: RULES.addDisabled,
        note: '단차 제거·안전손잡이 등 편의시설. 수선비용과 별도 한도이고 차등지원율을 적용하지 않습니다.' });
    }
    if (elderly) {
      if (disabled) {
        warnings.push({ label: '장애인·고령자 추가지원은 중복되지 않습니다',
          detail: '장애인이면서 고령자이면 장애인 추가지원(380만원 한도)만 적용됩니다(LH 안내). 계산에도 장애인 한도만 넣었습니다.' });
      } else {
        addons.push({ key: 'elderly', name: '고령자 주거약자 편의시설', limit: RULES.addElderly,
          note: '미끄럼 방지·안전손잡이 등 편의시설. 수선비용과 별도 한도이고 차등지원율을 적용하지 않습니다.' });
      }
    }
    if (flood) {
      addons.push({ key: 'flood', name: '침수방지시설', limit: RULES.addFlood,
        note: '차수판·역류방지장치 등. 반지하 등 침수우려 주택에 별도 한도로 지원합니다.' });
    }
    var addonTotal = addons.reduce(function (s, a) { return s + a.limit; }, 0);

    // 자격·지급 요건
    var living = o.living === undefined ? true : (!!o.living && String(o.living) !== 'false');
    var coOwnedOk = o.coOwned === undefined ? true : (!!o.coOwned && String(o.coOwned) !== 'false');
    var nonHousing = !!o.nonHousing && String(o.nonHousing) !== 'false';
    var unsafe = !!o.unsafe && String(o.unsafe) !== 'false';

    var checks = [
      { key: 'income', label: '소득인정액이 주거급여 선정기준 이하',
        ok: tier > 0,
        detail: '소득인정액 ' + income.toLocaleString('ko-KR') + '원 / 선정기준(중위 48%, ' + household + '인) ' +
                housing.toLocaleString('ko-KR') + '원' },
      { key: 'living', label: '내가 소유한 주택에 실제 거주',
        ok: living,
        detail: living ? '자가 거주 가구입니다.' : '소유만 하고 다른 곳에 살면 수선유지급여는 지급되지 않습니다(서울주거포털·LH 안내).' },
      { key: 'nonHousing', label: '주택등에 해당(비닐하우스·컨테이너 등 비주택 아님)',
        ok: !nonHousing,
        detail: nonHousing ? '비닐하우스·움막·컨테이너 같은 비주택은 수선 대상이 아닙니다(고시 제21조①1호).'
                           : '「주택법」상 주택·준주택 등 주택등에 해당합니다.' },
      { key: 'unsafe', label: '구조 안전상 거주 불가 수준이 아님',
        ok: !unsafe,
        detail: unsafe ? '구조 안전상 심각한 결함으로 거주가 불가능하면 수선을 실시하지 않고 임대주택 우선 입주를 지원할 수 있습니다(고시 제21조).'
                       : '구조안전에 심각한 결함이 없는 것으로 봅니다.' },
      { key: 'coOwned', label: '공동소유 주택이면 공동소유자 전원 동의',
        ok: coOwnedOk,
        detail: coOwnedOk ? '단독소유이거나 공동소유자 동의를 받았습니다.'
                          : '공동소유 주택은 공동소유자 전원의 동의가 있어야 수선합니다(고시 제19조⑤).' }
    ];
    var eligible = checks.every(function (c) { return c.ok; }) && !!selected;

    // 수선주기·재수선 시점
    var prevYear = Math.floor(Number(o.prevYear) || 0);
    var prevTypeKey = String(o.prevType || '');
    var prevType = typeOf(prevTypeKey);
    var nowYear = Math.floor(Number(o.now) || 0) || new Date().getFullYear();
    var nextYear = 0;
    var cycleNote = '';
    if (prevYear > 0 && prevType) {
      nextYear = prevYear + prevType.cycle;
      cycleNote = prevYear + '년에 ' + prevType.name + '(수선주기 ' + prevType.cycle + '년)을 받았다면 ' +
                  '같은 보수범위는 ' + nextYear + '년부터 다시 받을 수 있습니다.';
    } else if (prevYear > 0) {
      nextYear = prevYear + (selected ? selected.cycle : 3);
      cycleNote = prevYear + '년 수선 이후 수선주기를 채워야 다시 신청할 수 있습니다.';
    } else {
      nextYear = nowYear + 1;
      cycleNote = '수선 이력이 없으면 신규 수급자입니다. 당해 연도 신규 수급자에 대한 수선은 다음 연도 이후부터 시행할 수 있습니다(고시 제22조③).';
    }
    var waitYears = nextYear > nowYear ? nextYear - nowYear : 0;

    // 같은 가구가 임차였다면 받았을 기준임대료(참고) — 급지·가구원수 기준
    var grade = clampInt(o.grade, 1, 4);
    var rentTable = RENT[year][grade];
    var rentRef = rentTable[clampInt(household, 1, 6)];
    // 임차급여는 자기부담분(소득인정액 − 생계급여 선정기준의 30%)을 뺀다
    var selfPay = Math.max(0, income - poor) * 0.3;
    var rentPay = Math.max(0, rentRef - selfPay);
    rentPay = Math.ceil(rentPay / 10) * 10;
    if (rentPay < 10000) rentPay = 10000;

    var notes = [
      '수선유지급여는 현금으로 통장에 들어오지 않습니다. LH가 공사를 시행하고 그 비용을 지원하는 방식입니다(고시 제26조①, 「주거급여법 시행규칙」 제6조①).',
      '공사비가 기준금액보다 적게 들면 남은 금액을 현금으로 받지 못하고, 기준금액을 넘는 비용은 본인이 부담합니다.',
      '보수범위는 신청자가 고르는 것이 아니라 LH 주택조사(주택노후도 점수)로 정해집니다. 이 계산기의 보수범위는 조사 전에 가늠해 보는 값입니다.',
      '임차급여와 수선유지급여는 같은 가구에 동시에 지급하지 않습니다(고시 제3조). 자가 가구는 집수리, 임차 가구는 월세 지원으로 갈립니다.'
    ];

    if (tier === 0) {
      warnings.push({ label: '소득인정액이 선정기준을 넘습니다',
        detail: '주거급여 선정기준(중위 48%, ' + household + '인 ' + housing.toLocaleString('ko-KR') +
                '원)보다 ' + (income - housing).toLocaleString('ko-KR') + '원 많습니다. 소득·재산이 줄면 대상이 될 수 있습니다.' });
    }
    if (requested !== 'auto' && estimated.key !== 'none' && requested !== estimated.key) {
      warnings.push({ label: '입력한 보수범위가 집 상태와 다릅니다',
        detail: '집 상태로 보면 ' + (typeOf(estimated.key) ? typeOf(estimated.key).name : '—') +
                ' 가능성이 큽니다. 실제 보수범위는 주택조사로 확정됩니다.' });
    }
    if (island) {
      warnings.push({ label: '도서지역 10% 가산을 적용했습니다',
        detail: '육로로 통행이 불가능한 도서지역(제주도 본섬 제외)은 수선비용을 10% 가산합니다(고시 제2026-455호 단서).' });
    }
    if (household >= 8) {
      warnings.push({ label: '8인 이상 가구', detail: '기준 중위소득은 7인 금액에 (7인−6인) 차액을 1인마다 더해 계산했습니다.' });
    }

    return {
      year: year,
      household: household,
      income: income,
      median: median,
      poor: poor,
      med40: med40,
      housing: housing,
      tier: tier,
      rate: rate,
      rateLabel: rateLabel,
      types: types,
      estimated: {
        key: estimated.key,
        name: estimated.key === 'none' ? '수선 대상 아님 가능성' :
              (typeOf(estimated.key) ? typeOf(estimated.key).name : '—'),
        reason: estimated.reason
      },
      selected: selected,
      selectedKey: selected ? selected.key : '',
      addons: addons,
      addonTotal: addonTotal,
      totalMax: (selected ? selected.support : 0) + addonTotal,
      checks: checks,
      eligible: eligible,
      failed: checks.filter(function (c) { return !c.ok; }).map(function (c) { return c.label; }),
      cycle: selected ? selected.cycle : 0,
      nextYear: nextYear,
      waitYears: waitYears,
      cycleNote: cycleNote,
      prevYear: prevYear,
      prevTypeName: prevType ? prevType.name : '',
      rent: { grade: grade, gradeName: GRADE[grade], generalRent: rentRef, selfPay: selfPay, pay: rentPay },
      warnings: warnings,
      notes: notes
    };
  }

  return {
    compute: compute,
    RULES: RULES,
    TYPES: TYPES,
    GRADE: GRADE,
    medianOf: medianOf,
    thresholdOf: thresholdOf,
    estimateType: estimateType
  };
})();
