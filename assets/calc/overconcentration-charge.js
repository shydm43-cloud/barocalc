/* 과밀부담금(수도권정비계획법) 계산 엔진 — 2026-12-24 기준.
   근거 (원문 대조, 2026-12-24):
     · 「수도권정비계획법」(시행 2026. 6. 2., 법률 제21738호)
       제12조①(과밀억제권역 중 대통령령으로 정하는 지역에서 업무용 건축물·판매용 건축물·공공 청사·그 밖에
         대통령령으로 정하는 건축물을 건축 — 신축·증축 및 용도변경 — 하려는 자는 과밀부담금을 낸다)
       제13조(부담금의 감면), 제14조①(부담금은 건축비의 100분의 10, 지역별 여건 등을 고려해 100분의 5까지 조정),
       제14조②(건축비는 국토교통부장관이 고시하는 표준건축비 기준),
       제15조①(시·도지사가 부과·징수, 건축 허가일·건축 신고일·용도변경일 기준 산정) · ②(납부기한 = 사용승인일
         또는 임시 사용승인일, 사용승인이 필요 없으면 부과일부터 6개월) · ③(미납 시 납부기한 후 10일 이내 독촉장,
         독촉장 납부기한 = 발부일부터 10일) · ④(「국세징수법」 제21조를 준용해 가산금 징수)
       제16조(징수 부담금의 100분의 50은 지역균형발전특별회계, 100분의 50은 시·도 귀속)
     · 「수도권정비계획법 시행령」(시행 2026. 12. 3., 대통령령 제36878호)
       제3조①~⑤(인구집중유발시설 — 공공 청사 1,000㎡·업무용 25,000㎡·판매용 15,000㎡·복합 25,000㎡,
         제3조제4호나목2)의 복합시설 15,000~25,000㎡ 중 판매용시설이 더 큰 경우 15,000㎡)
       제16조①(‘대통령령으로 정하는 지역’ = 서울특별시, ‘대통령령으로 정하는 용도변경’ = 업무용시설등이
         아닌 시설에서 업무용시설등으로의 용도변경)
       제17조(감면 — ①국가·지방자치단체 건축 부과 안 함, ②도시정비법 재개발사업 건축 100분의 50 감면,
         ③주차장·주택·직장어린이집·기부채납시설 별표 2로 감면, ④수도권만 관할하는 공공법인 사무소 부과 안 함,
         ⑤산업단지 등 연구소·⑥금융중심지 금융업소 별표 2로 감면, ⑦이미 부담금이 부과된 시설의 용도변경 부과 안 함,
         ⑧기준면적 — 업무용 2만5천㎡·판매용 1만5천㎡·복합(판매 최대) 1만5천㎡·그 외 복합 2만5천㎡)
       제18조(부담금의 산정 방법은 별표 2), 제19조(부과 예정액 통지·사용승인 신청 시 고지서 즉시 발급),
       제19조의2(신용카드·직불카드 납부), 제20조(국비 귀속분 납입)
       [별표 2] <개정 2017. 6. 20.> 부담금의 산정방식(제18조 관련)
         1호 가목(신축) 1) 주차장+기초공제 ≤ 기준면적 → (기준면적−주차장−기초공제)×건축비×0.05 + 기준면적 초과면적×건축비×0.1
                    2) 주차장+기초공제 > 기준면적 → (신축면적−주차장−기초공제)×건축비×0.1
                     * 기초공제면적 5,000㎡
         1호 나목(증축) 1) 기존면적 ≤ 기준면적: 가) 기존면적+증축 주차장 ≤ 기준면적 → (기준면적−기존면적−증축 주차장)×0.05
                                                                       + 전체면적 중 기준면적 초과면적×0.1
                                              나) 초과 → (전체면적−기존면적−증축 주차장)×0.1
                       2) 기존면적 > 기준면적 → (전체면적−기존면적−증축 주차장)×0.1
                     * 기존면적이 기초공제면적보다 작으면 기존면적 대신 기초공제면적 적용
         1호 다목(용도변경) 증축 준용 — ‘기존면적’ 대신 ‘전체면적−용도변경면적’, ‘증축면적 중 주차장면적’ 대신
                     ‘용도변경면적 중 주차장면적’
         1호 라목(1994. 4. 30. 이후 신축한 건물이 증축·용도변경으로 업무용·판매용·복합 건축물이 되는 경우)
                     건축물 전체를 신축하는 것으로 보아 가목 산정 — 이미 부담금이 부과된 면적은 제외
         1호 마목(주상복합·직장어린이집·기부채납시설·연구소·금융업소 포함) 해당 면적을 뺀 산정대상면적에 대해 산정,
                     산정대상면적이 기준면적보다 작으면 기준면적 대신 산정대상면적 적용
         2호(업무용시설등이 주용도가 아닌 경우) 업무용시설등의 면적(딸린 주차장면적 포함)만을 건축물의 면적으로 보고 제1호 준용
         3호(공공 청사) 가목 신축 = (신축면적−주차장−기초공제)×건축비×0.1 (기초공제 1,000㎡)
                     나목 증축 = (전체면적−기존면적−증축 주차장)×0.1 (기존면적 < 1,000㎡면 1,000㎡ 적용)
                     다목 용도변경 = 증축 준용, 라목 1994. 4. 30. 이후 신축 → 공공 청사가 되는 경우 신축 준용,
                     마목 공공 청사와 그 밖의 시설이 섞인 건물은 공공 청사 면적(기부채납 제외)에 대해 산정
         4호 단위면적당 건축비 = 국토교통부장관이 매년 고시하는 ㎡당 표준건축비
     · 표준건축비(과밀부담금 부과를 위한 연도별 표준건축비)
       2026년 : 2,392,000원/㎡ — 국토교통부고시 제2026-25호(2026. 1. 13. 시행)
       2025년 : 2,380,000원/㎡ — 국토교통부고시 제2024-787호(2024. 12. 20., 2025. 1. 1. 시행)
       2024년 : 2,319,000원/㎡ — 국토교통부 고시 2023. 12. 21.
     · 「국세징수법」 제21조(가산금)는 2019년 폐지됐고, 부칙 제18조에 따라 다른 법령이 제21조를 인용하면 종전 규정을
       인용한 것으로 보되 ‘1천분의 12’를 ‘1만분의 75’로 본다 → 체납액의 3% + 납부기한이 지난 날부터 매 1개월 0.75%
       (60개월 한도, 고지서별·세목별 세액 100만원 미만은 월 가산 제외)
     · 2027년도 표준건축비는 2026-12-24 기준 미고시 — 임의 숫자를 넣지 않는다.
   ※ 부담금은 원 미만 절사한 참고값. 실제 부과액은 서울특별시장의 부과 예정액 통지·고지서에 따른다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcOverconcentrationCharge = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    seoulOnly: true,
    standardCost: { 2024: 2319000, 2025: 2380000, 2026: 2392000 },
    costNote: {
      2024: '국토교통부 고시 2023. 12. 21.',
      2025: '국토교통부고시 제2024-787호 (2025. 1. 1. 시행)',
      2026: '국토교통부고시 제2026-25호 (2026. 1. 13. 시행)'
    },
    thresholds: { office: 25000, sales: 15000, mixedSales: 15000, mixedOther: 25000, public: 1000 },
    baseDeduction: { office: 5000, sales: 5000, mixedSales: 5000, mixedOther: 5000, public: 1000 },
    lowRate: 0.05,
    highRate: 0.10,
    redevReliefRate: 0.50,
    retroactiveDate: '1994-04-30',
    lateImmediateRate: 0.03,
    lateMonthlyRate: 0.0075,
    lateMaxMonths: 60,
    nextYearStatus: '2027년도 표준건축비는 2026-12-24 기준 아직 고시되지 않았습니다(매년 12월 말~1월 초 고시).'
  };

  var TYPES = {
    office: {
      key: 'office', label: '업무용 건축물', short: '업무용',
      limit: 25000, deduction: 5000, rateLabel: '기준면적 이하 5% · 초과 10%',
      criteria: '업무용시설이 주용도인 건물의 연면적 25,000㎡ 이상 또는 업무용시설 면적 합계 25,000㎡ 이상'
    },
    sales: {
      key: 'sales', label: '판매용 건축물', short: '판매용',
      limit: 15000, deduction: 5000, rateLabel: '기준면적 이하 5% · 초과 10%',
      criteria: '판매용시설이 주용도인 건물의 연면적 15,000㎡ 이상 또는 판매용시설 면적 합계 15,000㎡ 이상'
    },
    mixedSales: {
      key: 'mixedSales', label: '복합 건축물 — 판매용 시설이 가장 큰 경우', short: '복합(판매 최대)',
      limit: 15000, deduction: 5000, rateLabel: '기준면적 이하 5% · 초과 10%',
      criteria: '복합 건축물 중 판매용시설 면적이 용도별면적 중 가장 큰 건축물 — 복합시설이 주용도면 연면적 25,000㎡ 이상, 복합시설이 주용도가 아니면 복합시설 15,000~25,000㎡ 미만이면서 판매용시설 > 업무용시설'
    },
    mixedOther: {
      key: 'mixedOther', label: '복합 건축물 — 그 외', short: '복합(그 외)',
      limit: 25000, deduction: 5000, rateLabel: '기준면적 이하 5% · 초과 10%',
      criteria: '복합시설이 주용도인 건물의 연면적 25,000㎡ 이상 또는 복합시설 면적 합계 25,000㎡ 이상'
    },
    public: {
      key: 'public', label: '공공 청사', short: '공공청사',
      limit: 1000, deduction: 1000, rateLabel: '10% 일률',
      criteria: '중앙행정기관·소속기관 청사 또는 공공법인 사무소(도서관·전시장·공연장·군부대 청사·국정원 제외)의 연면적 1,000㎡ 이상'
    }
  };

  var ACTIONS = {
    new: { key: 'new', label: '신축', short: '신축' },
    ext: { key: 'ext', label: '증축', short: '증축' },
    use: { key: 'use', label: '용도변경 (비업무용시설등 → 업무용시설등 · 비공공청사 → 공공청사)', short: '용도변경' },
    newlike: { key: 'newlike', label: '1994. 4. 30. 이후 신축한 다른 용도 건물의 증축·용도변경 (전체를 신축으로 보아 산정)', short: '신축 준용(1994.4.30. 이후)' }
  };

  var RELIEFS = {
    none: { key: 'none', label: '해당 없음', kind: 'none', rate: 1 },
    redev: { key: 'redev', label: '도시정비법 재개발사업으로 건축 — 부담금의 50% 감면 (시행령 제17조제2호)', kind: 'reduce', rate: 0.50 },
    state: { key: 'state', label: '국가·지방자치단체가 건축 — 부과하지 않음 (제17조제1호)', kind: 'exempt', rate: 0 },
    publiccorp: { key: 'publiccorp', label: '수도권만을 관할하는 공공법인 사무소 — 부과하지 않음 (제17조제4호)', kind: 'exempt', rate: 0 },
    already: { key: 'already', label: '이미 부담금이 부과된 시설을 용도변경 — 부과하지 않음 (제17조제7호)', kind: 'exempt', rate: 0 }
  };

  // ---------------------------------------------------------------- 도우미
  function toNum(v, dflt) {
    if (v === null || v === undefined || v === '') return dflt;
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return n;
  }
  function floorWon(x) { return Math.floor(x + 1e-9); }
  function max0(x) { return x > 0 ? x : 0; }
  function comma(n) {
    var r = Math.round(Number(n) || 0);
    return String(r).replace(/\B(?=(?:\d{3})+(?!\d))/g, ',');
  }
  function round2(x) { return Math.round(x * 100) / 100; }

  function typeList() {
    return Object.keys(TYPES).map(function (k) {
      var t = TYPES[k];
      return {
        key: t.key, label: t.label, short: t.short, limit: t.limit, deduction: t.deduction,
        rateLabel: t.rateLabel, criteria: t.criteria,
        lowRateText: k === 'public' ? '—' : '5%', highRateText: '10%'
      };
    });
  }

  function yearList() {
    return [2026, 2025, 2024].map(function (y) {
      return { year: y, unitCost: RULES.standardCost[y], note: RULES.costNote[y] };
    });
  }

  // 신축(또는 신축 준용) 산식 — 업무용·판매용·복합
  function newFormula(S, P, B, uc) {
    var D = 5000;
    if (P + D <= B) {
      var a5 = max0(B - P - D);
      var a10 = max0(S - B);
      return {
        branch: 'band', area5: a5, area10: a10,
        lowAmount: a5 * uc * RULES.lowRate, highAmount: a10 * uc * RULES.highRate,
        raw: a5 * uc * RULES.lowRate + a10 * uc * RULES.highRate
      };
    }
    var a10b = max0(S - P - D);
    return { branch: 'flat10', area5: 0, area10: a10b, lowAmount: 0, highAmount: a10b * uc * RULES.highRate, raw: a10b * uc * RULES.highRate };
  }

  // ---------------------------------------------------------------- 계산
  function compute(input) {
    var o = input || {};
    var errors = [];
    var warnings = [];

    var region = (o.region === 'other') ? 'other' : 'seoul';
    var typeKey = TYPES[o.type] ? o.type : 'office';
    var type = TYPES[typeKey];
    var actionKey = ACTIONS[o.action] ? o.action : 'new';
    var action = ACTIONS[actionKey];
    var reliefKey = RELIEFS[o.relief] ? o.relief : 'none';
    var relief = RELIEFS[reliefKey];
    var yearIn = toNum(o.year, 2026);
    var year = RULES.standardCost[yearIn] ? yearIn : 2026;
    var unitCost = RULES.standardCost[year];
    var isPublic = typeKey === 'public';
    var isMainUse = isPublic ? null : (o.mainUse !== 'nonmain');

    var newArea = toNum(o.newArea, 30000);
    var newParking = toNum(o.newParking, 3000);
    var existingArea = toNum(o.existingArea, 20000);
    var extArea = toNum(o.extArea, 10000);
    var extParking = toNum(o.extParking, 2000);
    var totalArea = toNum(o.totalArea, 30000);
    var changeArea = toNum(o.changeArea, 10000);
    var changeParking = toNum(o.changeParking, 2000);
    var nlTotalArea = toNum(o.nlTotalArea, 30000);
    var nlParking = toNum(o.nlParking, 3000);
    var nlCharged = toNum(o.nlCharged, 0);
    var excludedArea = toNum(o.excludedArea, 0);

    // ------------------------------------------------------------ 입력 검증
    if (excludedArea < 0) errors.push('산정 제외 면적은 0㎡ 이상으로 입력하세요.');
    if (actionKey === 'new') {
      if (!(newArea > 0)) errors.push('신축면적을 0보다 큰 값으로 입력하세요.');
      if (newParking < 0) errors.push('주차장면적은 0㎡ 이상으로 입력하세요.');
      if (newParking > newArea) errors.push('주차장면적은 신축면적을 넘을 수 없습니다.');
      if (excludedArea > newArea) errors.push('산정 제외 면적은 신축면적을 넘을 수 없습니다.');
    } else if (actionKey === 'ext') {
      if (!(extArea > 0)) errors.push('증축면적을 0보다 큰 값으로 입력하세요.');
      if (existingArea < 0) errors.push('기존면적은 0㎡ 이상으로 입력하세요.');
      if (extParking < 0) errors.push('증축면적 중 주차장면적은 0㎡ 이상으로 입력하세요.');
      if (extParking > extArea) errors.push('증축면적 중 주차장면적은 증축면적을 넘을 수 없습니다.');
      if (excludedArea > extArea) errors.push('산정 제외 면적은 증축면적을 넘을 수 없습니다.');
    } else if (actionKey === 'use') {
      if (!(totalArea > 0)) errors.push('전체면적을 0보다 큰 값으로 입력하세요.');
      if (!(changeArea > 0)) errors.push('용도변경면적을 0보다 큰 값으로 입력하세요.');
      if (totalArea > 0 && changeArea > totalArea) errors.push('용도변경면적은 전체면적을 넘을 수 없습니다.');
      if (changeParking < 0) errors.push('용도변경면적 중 주차장면적은 0㎡ 이상으로 입력하세요.');
      if (changeParking > changeArea) errors.push('용도변경면적 중 주차장면적은 용도변경면적을 넘을 수 없습니다.');
      if (excludedArea > changeArea) errors.push('산정 제외 면적은 용도변경면적을 넘을 수 없습니다.');
    } else {
      if (!(nlTotalArea > 0)) errors.push('전체면적(1994. 4. 30. 이후 신축한 건물)을 0보다 큰 값으로 입력하세요.');
      if (nlParking < 0) errors.push('주차장면적은 0㎡ 이상으로 입력하세요.');
      if (nlParking > nlTotalArea) errors.push('주차장면적은 전체면적을 넘을 수 없습니다.');
      if (nlCharged < 0) errors.push('이미 부담금이 부과된 면적은 0㎡ 이상으로 입력하세요.');
      if (nlCharged > nlTotalArea) errors.push('이미 부담금이 부과된 면적은 전체면적을 넘을 수 없습니다.');
      if (excludedArea > nlTotalArea) errors.push('산정 제외 면적은 전체면적을 넘을 수 없습니다.');
    }

    var base = {
      ok: false, errors: errors, warnings: warnings,
      region: region, isSeoul: region === 'seoul',
      type: typeKey, typeLabel: type.label, typeShort: type.short,
      action: actionKey, actionLabel: action.label, actionShort: action.short,
      year: year, unitCost: unitCost, costNote: RULES.costNote[year],
      threshold: type.limit, deduction: type.deduction, baseLimit: type.limit,
      baseLimitApplied: type.limit, baseReplaced: false,
      isMainUse: isMainUse, scopeLabel: isPublic ? '연면적' : (isMainUse ? '연면적' : '업무용시설등 면적(딸린 주차장 포함)'),
      relief: reliefKey, reliefLabel: relief.label, reliefKind: relief.kind, reliefRate: relief.rate === undefined ? 1 : relief.rate,
      checkArea: 0, excludedArea: excludedArea, chargedArea: 0,
      actionArea: 0, existingArea: existingArea, extensionArea: 0, totalArea: 0,
      parkingArea: 0, deductionApplied: type.deduction,
      eligible: false, notTargetReason: '', branch: '', branchLabel: '',
      area5: 0, area10: 0, lowAmount: 0, highAmount: 0,
      rawBeforeRelief: 0, chargeBeforeRelief: 0, charge: 0, reliefAmount: 0,
      treasuryShare: 0, cityShare: 0,
      checks: [], warnings: warnings, typeCompare: [], areaExamples: [], yearCompare: []
    };
    if (errors.length) return base;

    // ------------------------------------------------------------ 부과대상 면적 (연면적 등)
    var checkArea = 0;
    if (actionKey === 'new') checkArea = newArea;
    else if (actionKey === 'ext') checkArea = existingArea + extArea;
    else if (actionKey === 'use') checkArea = totalArea;
    else checkArea = nlTotalArea;

    var scopeWord = isPublic ? '연면적' : (isMainUse ? '연면적' : '업무용시설등 면적(딸린 주차장 포함)');

    // ------------------------------------------------------------ 산식별 면적 산출
    var mode = '';          // 'band' | 'flat10' | 'existingOver' | 'public'
    var area5 = 0, area10 = 0;
    var B = type.limit, D = type.deduction;
    var Bapplied = B, replaced = false;
    var S = 0, P = 0, G = 0, T = 0, extEff = 0;
    var branchLabel = '';
    var charged = 0;
    var actionArea = 0;

    if (isPublic) {
      if (actionKey === 'new') {
        actionArea = newArea;
        S = max0(newArea - excludedArea); P = newParking;
        area10 = max0(S - P - D);
        mode = 'public'; Bapplied = D;
        branchLabel = '공공청사 신축 — (신축면적 − 주차장 − 기초공제 1,000㎡) × 표준건축비 × 10%';
      } else if (actionKey === 'newlike') {
        actionArea = nlTotalArea;
        S = max0(nlTotalArea - nlCharged - excludedArea); P = nlParking;
        area10 = max0(S - P - D);
        mode = 'public'; Bapplied = D;
        branchLabel = '1994. 4. 30. 이후 신축 → 공공청사(신축 준용) — (남은 면적 − 주차장 − 기초공제 1,000㎡) × 표준건축비 × 10%';
      } else if (actionKey === 'ext') {
        actionArea = extArea;
        extEff = max0(extArea - excludedArea); G = existingArea; T = G + extEff; P = extParking;
        var Gp = G < D ? D : G;
        area10 = max0(T - Gp - P);
        mode = 'public'; Bapplied = D;
        branchLabel = '공공청사 증축 — (전체면적 − 기존면적' + (G < D ? '(기초공제 1,000㎡ 적용)' : '') + ' − 증축 주차장) × 표준건축비 × 10%';
        charged = G;
      } else {
        actionArea = changeArea;
        extEff = max0(changeArea - excludedArea); charged = totalArea - changeArea; G = charged; T = G + extEff; P = changeParking;
        var Gp2 = G < D ? D : G;
        area10 = max0(T - Gp2 - P);
        mode = 'public'; Bapplied = D;
        branchLabel = '공공청사 용도변경(증축 준용) — (전체면적 − 기존면적' + (charged < D ? '(기초공제 1,000㎡ 적용)' : '') + ' − 용도변경 주차장) × 표준건축비 × 10%';
      }
    } else if (actionKey === 'new' || actionKey === 'newlike') {
      if (actionKey === 'new') {
        actionArea = newArea;
        S = max0(newArea - excludedArea); P = newParking; charged = 0;
      } else {
        actionArea = nlTotalArea;
        S = max0(nlTotalArea - nlCharged - excludedArea); P = nlParking; charged = nlCharged;
      }
      if ((excludedArea > 0 || charged > 0) && S < B) { Bapplied = S; replaced = true; }
      var f = newFormula(S, P, Bapplied, unitCost);
      mode = f.branch; area5 = f.area5; area10 = f.area10;
      if (mode === 'band') {
        branchLabel = replaced
          ? '산정대상면적(' + comma(S) + '㎡)이 기준면적보다 작아 기준면적 대신 적용 — (기준면적 − 주차장 − 기초공제 5,000㎡) × 5% + 초과면적 × 10%'
          : '주차장 + 기초공제 5,000㎡ ≤ 기준면적 — (기준면적 − 주차장 − 기초공제 5,000㎡) × 5% + 기준면적 초과면적 × 10%';
      } else {
        branchLabel = '주차장 + 기초공제 5,000㎡ > 기준면적 — (신축면적 − 주차장 − 기초공제 5,000㎡) × 10%';
      }
    } else {
      // 증축 · 용도변경
      if (actionKey === 'ext') {
        actionArea = extArea;
        extEff = max0(extArea - excludedArea); G = existingArea; T = G + extEff; P = extParking;
      } else {
        actionArea = changeArea;
        extEff = max0(changeArea - excludedArea); G = totalArea - changeArea; T = G + extEff; P = changeParking;
      }
      charged = G;
      if (G > B) {
        mode = 'existingOver';
        area10 = max0(T - G - P);
        branchLabel = '기존면적(' + comma(G) + '㎡)이 기준면적(' + comma(B) + '㎡) 초과 — (전체면적 − 기존면적 − ' + (actionKey === 'ext' ? '증축' : '용도변경') + '면적 중 주차장) × 10%';
      } else {
        var Guse = G < D ? D : G;
        if (G + P <= B) {
          mode = 'band';
          area5 = max0(B - Guse - P);
          area10 = max0(T - B);
          branchLabel = '기존면적 ≤ 기준면적, 기존면적 + ' + (actionKey === 'ext' ? '증축' : '용도변경') + ' 주차장 ≤ 기준면적 — (기준면적 − 기존면적' +
            (G < D ? '(기초공제 5,000㎡ 적용)' : '') + ' − 주차장) × 5% + 전체면적 중 기준면적 초과면적 × 10%';
        } else {
          mode = 'flat10';
          area10 = max0(T - Guse - P);
          branchLabel = '기존면적 + ' + (actionKey === 'ext' ? '증축' : '용도변경') + ' 주차장 > 기준면적 — (전체면적 − 기존면적' +
            (G < D ? '(기초공제 5,000㎡ 적용)' : '') + ' − 주차장) × 10%';
        }
      }
    }

    // ------------------------------------------------------------ 금액 (표준건축비별)
    function amountsAt(uc) {
      if (isPublic) {
        return { lowAmount: 0, highAmount: area10 * uc * RULES.highRate, raw: area10 * uc * RULES.highRate };
      }
      if (mode === 'band') {
        return {
          lowAmount: area5 * uc * RULES.lowRate,
          highAmount: area10 * uc * RULES.highRate,
          raw: area5 * uc * RULES.lowRate + area10 * uc * RULES.highRate
        };
      }
      return { lowAmount: 0, highAmount: area10 * uc * RULES.highRate, raw: area10 * uc * RULES.highRate };
    }
    var am = amountsAt(unitCost);

    // ------------------------------------------------------------ 부과대상 판정
    var isSeoul = region === 'seoul';
    var meetsThreshold = checkArea >= type.limit;
    var eligible = isSeoul && meetsThreshold;
    var notTargetReason = '';
    if (!isSeoul) {
      notTargetReason = '과밀부담금은 서울특별시에만 부과합니다. 인천광역시·경기도 등 다른 지역은 수도권정비계획법 제16조제1항의 부과 지역에 해당하지 않습니다.';
    } else if (!meetsThreshold) {
      notTargetReason = scopeWord + ' ' + comma(checkArea) + '㎡로 ' + type.short + ' 기준 ' + comma(type.limit) + '㎡에 ' +
        comma(round2(type.limit - checkArea)) + '㎡ 부족해 부과 대상 건축물이 아닙니다(시행령 제3조).';
    }

    var chargeBeforeRelief = 0, charge = 0, reliefAmount = 0;
    if (eligible) {
      chargeBeforeRelief = floorWon(am.raw);
      if (relief.kind === 'exempt') {
        charge = 0; reliefAmount = chargeBeforeRelief;
      } else if (relief.kind === 'reduce') {
        charge = floorWon(chargeBeforeRelief * relief.rate);
        reliefAmount = chargeBeforeRelief - charge;
      } else {
        charge = chargeBeforeRelief; reliefAmount = 0;
      }
    }

    // ------------------------------------------------------------ 요건 체크
    var checks = [
      {
        key: 'region', label: '부과 지역 — 서울특별시', ok: isSeoul,
        detail: isSeoul ? '서울특별시 — 수도권정비계획법 시행령 제16조제1항의 부과 지역' :
          '서울특별시 외 지역 — 부과하지 않음(시행령 제16조제1항)'
      },
      {
        key: 'type', label: '부과 대상 건축물 — ' + type.label + ' (' + comma(type.limit) + '㎡ 이상)', ok: meetsThreshold,
        detail: scopeWord + ' ' + comma(checkArea) + '㎡ — ' + (meetsThreshold ? comma(type.limit) + '㎡ 이상 충족' : comma(type.limit) + '㎡ 미만')
      },
      {
        key: 'action', label: '부과 대상 행위', ok: true,
        detail: action.label + (actionKey === 'use' ? ' — 법 제12조·시행령 제16조제1항(업무용시설등이 아닌 시설 → 업무용시설등, 공공 청사가 아닌 시설 → 공공 청사)' : '')
      },
      {
        key: 'relief', label: '감면·면제', ok: true,
        detail: relief.label + (relief.kind === 'reduce' ? ' — 부담금 ' + comma(round2(relief.rate * 100)) + '% 감면' : '')
      },
      {
        key: 'due', label: '납부기한', ok: true,
        detail: '사용승인일(임시 사용승인을 받은 경우 임시 사용승인일). 사용승인이 필요 없는 경우 부과일부터 6개월(법 제15조제2항)'
      }
    ];

    // ------------------------------------------------------------ 확인할 점
    if (!isSeoul) {
      warnings.push({
        label: '서울특별시 외 지역 — 과밀부담금 없음',
        detail: notTargetReason + ' 다만 수도권정비계획법 제7조~제9조의 과밀억제권역 행위 제한은 별도로 적용될 수 있습니다.'
      });
    }
    if (isSeoul && !meetsThreshold) {
      warnings.push({ label: '부과 대상 건축물 기준 미달', detail: notTargetReason });
    }
    if (eligible && relief.kind === 'exempt') {
      warnings.push({ label: '감면 사유 — 부과하지 않음', detail: relief.label + ' 따라서 이 건축물의 과밀부담금은 0원입니다.' });
    }
    if (eligible && relief.kind === 'reduce') {
      warnings.push({
        label: '재개발사업 50% 감면',
        detail: '「도시 및 주거환경정비법」에 따른 재개발사업으로 건축하는 건축물에는 부담금의 100분의 50을 감면합니다(시행령 제17조제2호). 감면 전 ' +
          comma(chargeBeforeRelief) + '원 → 감면 후 ' + comma(charge) + '원입니다. 재개발사업 해당 여부는 사업시행계획·정비구역 지정 자료로 확인하세요.'
      });
    }
    if (eligible && replaced) {
      warnings.push({
        label: '산정대상면적이 기준면적보다 작아 기준면적을 대체',
        detail: '주상복합건축물, 직장어린이집, 기부채납시설, 연구소, 금융업소 등이 포함된 건축물은 그 면적을 뺀 산정대상면적에 대해 산정하고, 산정대상면적이 기준면적보다 작으면 기준면적 대신 산정대상면적을 적용합니다(별표 2 제1호 마목). 산정대상면적 ' +
          comma(S) + '㎡로 기준면적 ' + comma(B) + '㎡ 대신 적용했습니다.'
      });
    }
    if (eligible && actionKey !== 'new' && actionKey !== 'newlike' && charged < D) {
      warnings.push({
        label: '기존면적이 기초공제면적보다 작아 기초공제면적 적용',
        detail: '별표 2 제1호 나목(공공 청사는 제3호 나목): 기존면적이 기초공제면적(' + comma(D) + '㎡)보다 작은 경우에는 기존면적 대신 기초공제면적을 적용합니다. 기존면적 ' +
          comma(charged) + '㎡ → 기초공제면적 ' + comma(D) + '㎡로 계산했습니다.'
      });
    }
    if (eligible && (actionKey === 'newlike')) {
      warnings.push({
        label: '1994. 4. 30. 이후 신축한 건물 — 전체를 신축으로 보아 산정',
        detail: '대통령령 제14234호 시행일(1994. 4. 30.) 이후 신축하여 증축·용도변경으로 업무용·판매용·복합 건축물(또는 공공 청사)이 되는 건물은 건축물 전체를 신축하는 것으로 보아 신축 산정식을 적용하고, 이미 부담금이 부과된 면적이 있으면 그 면적을 제외합니다(별표 2 제1호 라목·제3호 라목).'
      });
    }
    if (eligible && actionKey === 'use') {
      warnings.push({
        label: '용도변경은 ‘비업무용시설등 → 업무용시설등’만 부과 대상',
        detail: '시행령 제16조제1항의 용도변경은 업무용시설·판매용시설·복합시설이 아닌 시설에서 업무용시설등으로 바꾸는 경우(공공 청사는 공공 청사가 아닌 시설 → 공공 청사)입니다. 판매용 → 업무용처럼 업무용시설등 사이의 변경은 원칙적으로 부과 대상이 아닙니다.'
      });
    }
    if (eligible && isPublic) {
      warnings.push({
        label: '공공 청사 — 국가·지방자치단체가 건축하면 부과하지 않음',
        detail: '공공 청사는 중앙행정기관·소속기관 청사 또는 공공법인(정부 출자 50% 이상 등)의 사무소로서 연면적 1,000㎡ 이상인 건축물입니다(시행령 제3조제3호). 다만 국가나 지방자치단체가 건축하는 건축물은 부과하지 않으므로(제17조제1호 — 위 감면 선택), 공공법인이 건축하는 사무소가 주된 부과 대상입니다. 도서관·전시장·공연장·군부대 청사·국정원 청사는 공공 청사에서 제외됩니다.'
      });
    }
    warnings.push({
      label: '표준건축비는 허가일·신고일·용도변경일이 속한 해의 고시 — ' + year + '년 ' + comma(unitCost) + '원/㎡',
      detail: '단위면적당 건축비는 국토교통부장관이 매년 고시하는 ㎡당 표준건축비입니다(별표 2 제4호). ' + year + '년도 표준건축비는 ' +
        comma(unitCost) + '원/㎡(' + RULES.costNote[year] + ')입니다. 부담금은 건축 허가일·건축 신고일 또는 용도변경일을 기준으로 산정합니다(법 제15조제1항).'
    });
    warnings.push({
      label: '2027년 표준건축비 미고시',
      detail: RULES.nextYearStatus + ' 이 계산기는 공식 고시가 확인된 2024~2026년 값으로만 계산합니다.'
    });
    warnings.push({
      label: '서울특별시 부과 예정액 통지·고지서 금액이 우선',
      detail: '서울특별시장은 건축 허가일·건축 신고일·용도변경일에 부담금 부과 예정액을 통지하고, 사용승인·임시 사용승인을 신청하면 납부 고지서를 즉시 발급합니다(시행령 제19조). 계획 변경으로 연면적이 바뀌면 부과 예정액을 다시 산정합니다. 이 계산기는 표준건축비로 산정한 참고값입니다.'
    });
    warnings.push({
      label: '납부기한을 넘기면 가산금 — 3% + 매 1개월 0.75%',
      detail: '납부기한까지 내지 않으면 납부기한 후 10일 이내 독촉장을 발부하고(독촉장 납부기한은 발부일부터 10일), 그때도 내지 않으면 「국세징수법」 제21조를 준용해 가산금을 징수합니다(법 제15조제3항·제4항). 제21조는 2019년 폐지됐고 부칙에 따라 종전 규정을 인용한 것으로 보되 월 가산률을 1만분의 75로 보므로, 체납액의 3% + 납부기한이 지난 날부터 매 1개월 0.75%(60개월 한도, 고지서별·세목별 세액 100만원 미만은 월 가산 제외)가 붙습니다. 현행 수도권정비계획법과 시행령에는 분할납부 규정이 없습니다.'
    });

    // ------------------------------------------------------------ 유형별 비교표
    var typeCompare = Object.keys(TYPES).map(function (k) {
      var t = TYPES[k];
      return {
        key: k, label: t.label, short: t.short, limit: t.limit, deduction: t.deduction,
        lowRateText: k === 'public' ? '—' : '5%', highRateText: '10%', rateLabel: t.rateLabel,
        selected: k === typeKey
      };
    });

    // ------------------------------------------------------------ 면적별 부담금 예시 (신축 · 주차장 0㎡)
    var areaSet;
    if (isPublic) areaSet = [1000, 1500, 2000, 3000, 5000];
    else if (typeKey === 'sales' || typeKey === 'mixedSales') areaSet = [15000, 20000, 25000, 30000, 40000];
    else areaSet = [25000, 30000, 35000, 40000, 50000];
    var areaExamples = [];
    for (var i = 0; i < areaSet.length; i++) {
      var a = areaSet[i];
      var ex;
      if (isPublic) {
        var ex10 = max0(a - D);
        ex = { area5: 0, area10: ex10, lowAmount: 0, highAmount: ex10 * unitCost * RULES.highRate, raw: ex10 * unitCost * RULES.highRate };
      } else {
        ex = newFormula(a, 0, B, unitCost);
      }
      areaExamples.push({
        area: a, area5: round2(ex.area5), area10: round2(ex.area10),
        lowAmount: floorWon(ex.lowAmount), highAmount: floorWon(ex.highAmount),
        raw: floorWon(ex.raw), selected: a === checkArea
      });
    }

    // ------------------------------------------------------------ 연도별 표준건축비 비교 (같은 조건)
    var yearCompare = [2024, 2025, 2026].map(function (y) {
      var uc = RULES.standardCost[y];
      var yy = amountsAt(uc);
      var cb = eligible ? floorWon(yy.raw) : 0;
      var after = 0;
      if (eligible) {
        if (relief.kind === 'exempt') after = 0;
        else if (relief.kind === 'reduce') after = floorWon(cb * relief.rate);
        else after = cb;
      }
      return {
        year: y, unitCost: uc, note: RULES.costNote[y],
        chargeBeforeRelief: cb, charge: after, selected: y === year
      };
    });

    return {
      ok: true, errors: errors, warnings: warnings,
      region: region, isSeoul: isSeoul,
      type: typeKey, typeLabel: type.label, typeShort: type.short,
      action: actionKey, actionLabel: action.label, actionShort: action.short,
      year: year, unitCost: unitCost, costNote: RULES.costNote[year],
      threshold: type.limit, deduction: type.deduction, baseLimit: type.limit,
      baseLimitApplied: Bapplied, baseReplaced: replaced,
      isMainUse: isMainUse, scopeLabel: scopeWord,
      relief: reliefKey, reliefLabel: relief.label, reliefKind: relief.kind,
      reliefRate: relief.rate === undefined ? 1 : relief.rate,
      checkArea: round2(checkArea), excludedArea: round2(excludedArea),
      chargedArea: round2(charged),
      actionArea: round2(actionArea), existingArea: round2((actionKey === 'ext' || actionKey === 'use') ? charged : existingArea),
      extensionArea: round2(extEff), totalArea: round2(T),
      parkingArea: round2(P), deductionApplied: D,
      eligible: eligible, notTargetReason: notTargetReason,
      branch: mode, branchLabel: branchLabel,
      area5: round2(area5), area10: round2(area10),
      lowAmount: floorWon(am.lowAmount), highAmount: floorWon(am.highAmount),
      rawBeforeRelief: round2(am.raw), chargeBeforeRelief: chargeBeforeRelief,
      charge: charge, reliefAmount: reliefAmount,
      treasuryShare: floorWon(charge * 0.5), cityShare: charge - floorWon(charge * 0.5),
      checks: checks, typeCompare: typeCompare, areaExamples: areaExamples, yearCompare: yearCompare
    };
  }

  return {
    compute: compute,
    typeList: typeList,
    yearList: yearList,
    RULES: RULES,
    TYPES: TYPES,
    ACTIONS: ACTIONS,
    RELIEFS: RELIEFS
  };
});
