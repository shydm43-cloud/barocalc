/* 대기 기본배출부과금 계산 엔진 — 2026-12-26 기준.
   근거 (원문 대조, 2026-12-26):
     · 「대기환경보전법」 [시행 2026. 12. 10.] [법률 제21778호, 2026. 6. 9., 일부개정]
       제35조① 배출부과금 부과·징수(1호 사업자 — 제29조 공동방지시설 포함), ② 기본부과금(1호)·초과부과금(2호),
       ③ 고려사항(자가측정 여부 등), ④ 산정방법·기준 위임(초과부과금은 10배 범위 위반횟수 가중), ⑤ 가산금,
       ⑥ 가산금에 「지방세징수법」 제30조·제31조 준용, ⑦ 환경개선특별회계 세입, ⑧ 징수비용, ⑨ 체납처분.
       제35조의2① (기본부과금 부과 제외) 1호 기후에너지환경부령으로 정하는 연료(영 제32조), 2호 최적방지시설, 3호 군사시설,
       ② 감면(1호 영 제32조⑤ 배출시설, 2호 다른 법률 처리비용 부담 — 부담액 이내), ③ 3천원 미만 징수하지 않음(신설 2025. 11. 11.).
       제39조 자가측정.
     · 「대기환경보전법 시행령」 [시행 2026. 12. 22.] [대통령령 제36958호, 2026. 12. 22., 일부개정]
       제23조① 기본부과금 대상 오염물질 — 황산화물, 먼지, 질소산화물.
       제24조 초과부과금 산정(참고) — ② 1kg당 부과금액·초과율별 부과계수·지역별 부과계수는 별표 4.
       제26조① 연도별 부과금산정지수 = 전년도 지수 × 기후에너지환경부장관 고시 가격변동지수, ② 위반횟수별 부과계수(1.05배).
       제27조·별표 6 기본부과금 반기별 부과 — 상반기 6.30.(1.1.~6.30.) / 하반기 12.31.(7.1.~12.31.), 최초 가동일부터.
       제28조① 기본부과금 = 배출허용기준 이하로 배출하는 오염물질배출량(기준이내배출량) × 오염물질 1킬로그램당 부과금액 ×
         연도별 부과금산정지수 × 지역별 부과계수 × 농도별 부과계수, ② 1kg당 부과금액은 제24조② 준용(별표 4), 지역별 부과계수 별표 7,
         농도별 부과계수 별표 8, ③ 산정지수 = 최초 부과연도 1, 다음 해부터 전년도 지수 × 가격변동계수.
       제29조① 확정배출량 자료 부과기간 완료일부터 30일 이내 제출, ② 확정배출량은 별표 9에 따라 산정(굴뚝 자동측정기 결과 제외),
         ③ 개선계획서 사업자 개선기간 중 확정배출량은 정상 가동 3개월 30분 평균치 산술평균, ④ 제출자료 증명 서류는 부령.
       제30조 기준이내배출량 조정 — 미제출 시 배출허용기준농도·최대시설용량·24시간 조업 추정, 거짓 판명 시 100분의 120.
       제32조 부과면제 등 — ① 저황 연료(발전 0.3% 이하 액체·고체, 발전 외 액체 0.5% 이하 또는 고체 0.45% 미만, 부생가스 0.05% 이하) 황산화물 면제,
         ② 액화천연가스(LNG)·액화석유가스(LPG) 연료는 먼지와 황산화물 면제(질소산화물은 부과), ③ 최적방지시설,
         ④ 군사시설, ⑤ 감면 대상 1호 측정기기 부착사업장 중 중소기업 배출시설 및 별표 1의3 4종·5종사업장 배출시설(배출허용기준 준수) → 면제,
         2호 자발적 협약 사업장 → 협약 이행에 따른 오염물질별 감축률만큼 경감, ⑥ 절차는 부령.
       제33조① 기본부과금은 확정배출량 자료제출기간 종료일부터 60일 이내 납부통지, ② 납부기간은 통지서 발급일부터 30일.
       제34조 부과금의 조정, 제35조 조정신청(통지서 받은 날부터 60일, 30일 이내 처리), 제36조 징수유예·분할납부(기본부과금: 다음 부과기간 개시일 전일까지 4회 이내).
       별표 4 1kg당 부과금액 — 황산화물 500원, 먼지 770원, 질소산화물 2,130원(그 밖의 초과부과금 대상 물질 포함) · 초과부과금 초과율별 부과계수 1.2~5.4, 지역별 Ⅰ2·Ⅱ1·Ⅲ1.5 · 비고 2~4 지역 구분.
       별표 6 부과기준일·부과기간 — 상반기 매년 6월 30일·1월 1일~6월 30일, 하반기 매년 12월 31일·7월 1일~12월 31일.
       별표 7 기본부과금 지역별 부과계수 — Ⅰ지역 1.5, Ⅱ지역 0.5, Ⅲ지역 1.0.
       별표 8 기본부과금 농도별 부과계수 — 1. 측정 결과 없는 시설: 가. 연료를 연소하여 황산화물을 배출하는 시설 황함유량 0.5% 이하 0.2 /
         1.0% 이하 0.4 / 1.0% 초과 1.0, 나. 그 밖의 황산화물·먼지·질소산화물 0.15(법 제23조제4항 서류로 농도를 추정할 수 있으면 제2호 적용 가능).
         2. 측정 결과 있는 시설: 가. 질소산화물(2022. 1. 1. 이후) 30% 미만 0 / 30~40% 0.15 / 40~50% 0.25 / 50~60% 0.35 /
         60~70% 0.5 / 70~80% 0.65 / 80~90% 0.8 / 90~100% 0.95, 나. 그 밖의 기본부과금 부과대상 오염물질 같은 8구간 0~0.95.
         비고 2 배출허용기준의 백분율(%) = 배출농도 ÷ 배출허용기준농도 × 100, 비고 3 배출농도는 제29조 일일평균배출량 산정근거가 되는 배출농도.
       별표 9 확정배출량 산정방법 — 1호 측정 결과 없는 경우: 배출계수 × 연료사용량·원료투입량·제품생산량, 2호 측정 결과 있는 경우:
         일일평균배출량 = 일일배출량 합계 ÷ 자가측정횟수(검사를 받은 경우 (일일평균배출량 + 검사결과 배출량 합계) ÷ (1 + 검사횟수)) × 조업일수.
       별표 5 일일 기준초과배출량 및 일일유량의 산정방법(초과부과금 참고) — 일일유량 = 측정유량 × 일일조업시간(측정 전 최근 조업 30일 평균),
         먼지 농도 단위 ㎎/S㎥, 그 밖의 오염물질은 ppm, 황산화물 ×10⁻⁶×64÷22.4 · 질소산화물 ×10⁻⁶×46÷22.4.
     · 「대기환경보전법 시행규칙」 [시행 2026. 9. 18.] [기후에너지환경부령 제56호, 2026. 8. 31., 타법개정]
       제45조 기본부과금 산정을 위한 자료 제출(별지 제14호서식 확정배출량명세서), 제46조 대기오염물질 배출계수(별표 10),
       제47조 배출부과금 부과면제절차 등(별지 제15호서식, ③1호 면제·2호 자발적 협약 감축률만큼 경감).
     · 「2025년도 가격변동지수 및 2026년도 부과금(과징금) 산정지수」 [기후에너지환경부고시 제2025-58호, 2025. 12. 12., 시행 2026. 1. 1.]
       ① 2025년도 대기배출부과금 가격변동지수 1.0155 ③ 2026년도 대기 기본배출부과금 부과금산정지수 — 질소산화물 1.1825, 먼지·황산화물 2.0604
       ④ 2026년도 대기 초과배출부과금 부과금산정지수 6.8876.
     · 「2024년도 가격변동지수 및 2025년도 부과금(과징금)산정지수」 [환경부고시 제2024-280호, 2024. 12. 27., 시행 2025. 1. 1.]
       2024년도 가격변동지수 1.0207 · 2025년도 대기 기본 — 질소산화물 1.1645, 먼지·황산화물 2.0290.
     · 「2023년도 가격변동지수 및 2024년도 부과금(과징금)산정지수」 [환경부고시 제2024-4호, 2024. 1. 3.]
       2023년도 가격변동지수 1.0319 · 2024년도 대기 기본 — 질소산화물 1.1409, 먼지·황산화물 1.9879.
     · 「배출부과금 사무처리규정」 [시행 2025. 11. 11.] [기후에너지환경부훈령 제4호, 2025. 11. 5., 일부개정] — 제1조 목적: 물환경보전법 제41조 및 대기환경보전법 제35조 배출부과금
       제8조① 10원 미만 단수 미계산 ② 고지할 부과금·가산금·체납처분비 합계 3천원 미만 전액 미계산,
       제12조① 체납 부과금의 100분의 3 가산금 ② 국가·지방자치단체 미징수,
       제13조① 납기경과 후 1일당 10만분의 22 중가산금(60개월 초과 불가) ② 체납 부과금 100만원 미만 미징수 ③ 국가·지방자치단체 미징수, 제14조 독촉(15일 내, 10일 이내).
     · 「지방세징수법」 제30조(가산금 100분의 3, 국가·지방자치단체 제외)·제31조(중가산금 1개월마다 1만분의 75, 60개월 한도, 1건 고지서별 세액 30만원 미만 제외) —
       법 제35조⑥ 준용 조문. 배출부과금 사무처리규정(훈령 제12조·제13조)은 대기 배출부과금에도 적용되므로 이 계산기는 훈령 방식을 따르고 병기한다.
     · 이 계산기는 참고값을 산정한다. 실제 부과액은 관할 시·도지사(또는 유역환경청·지방환경청) 고지서가 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcAirEmissionCharge = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    cutUnit: 10,                 // 10원 미만 절사 — 배출부과금 사무처리규정 제8조①
    minNotice: 3000,             // 3천원 미만 징수 면제 — 법 제35조의2③ · 사무처리규정 제8조②
    surchargeRate: 0.03,         // 가산금 100분의 3 — 사무처리규정 제12조① (법 제35조⑥ 지방세징수법 제30조)
    middleRatePerDay: 0.00022,   // 중가산금 1일 10만분의 22 — 사무처리규정 제13조①
    middleMin: 1000000,          // 체납 부과금 100만원 미만 중가산금 미징수 — 제13조②
    middleMaxDays: 1825,         // 60개월 상한(5년 = 1,825일 기준) — 제13조①
    localSurchargeMonthly: 0.0075, // 지방세징수법 제31조 중가산금 1개월 1만분의 75(월 0.75%, 참고)
    localMiddleMin: 300000,       // 지방세징수법 제31조② 고지서별 세액 30만원 미만 제외(참고)
    dataDeadlineDays: 30,        // 확정배출량 자료 제출 — 부과기간 완료일부터 30일 — 시행령 제29조①
    noticeDeadlineDays: 60,      // 자료제출기간 종료일부터 60일 이내 납부통지 — 제33조①
    payDeadlineDays: 30,         // 납부통지서 발급일부터 30일 — 제33조②
    adjustDays: 60,              // 조정신청 — 통지서 받은 날부터 60일 — 제35조②
    adjustReplyDays: 30,         // 조정신청 처리 — 30일 이내 — 제35조③
    expandRatio: 1.2,            // 거짓 자료 판명 시 추정 배출량의 100분의 120 — 제30조3호
    bracketStep: 10,             // 농도별 부과계수 구간 10% 간격 — 별표 8 제2호
    bracketFloor: 30,            // 측정 결과 있는 시설의 첫 구간 30% — 별표 8 제2호
    ppmVolume: 22.4,             // 표준상태(0℃, 1기압) 기체 1몰 부피 22.4 L — 별표 5 · 별지 제14호서식 작성요령
    sulfurNone: { le05: 0.2, le10: 0.4, gt10: 1.0, other: 0.15 } // 별표 8 제1호(측정 결과 없는 시설)
  };

  // 대기오염물질 1kg당 부과금액 — 시행령 제28조②·제24조② 준용, 별표 4
  var POLLUTANTS = {
    sox: { key: 'sox', label: '황산화물(SOx)', short: '황산화물', unit: 500, group: 'general', concUnit: 'ppm', mol: 64,
           basis: '시행령 별표 4 — 황산화물 1kg당 500원 · 농도 단위 ppm · 일일배출량 ×10⁻⁶×64÷22.4(별표 5)' },
    dust: { key: 'dust', label: '먼지', short: '먼지', unit: 770, group: 'general', concUnit: '㎎/S㎥', mol: 0,
            basis: '시행령 별표 4 — 먼지 1kg당 770원 · 농도 단위 ㎎/S㎥ · 일일배출량 ×10⁻⁶(별표 5)' },
    nox: { key: 'nox', label: '질소산화물(NOx)', short: '질소산화물', unit: 2130, group: 'nox', concUnit: 'ppm', mol: 46,
           basis: '시행령 별표 4 — 질소산화물 1kg당 2,130원(2020. 1. 1. 시행) · 농도 단위 ppm · 일일배출량 ×10⁻⁶×46÷22.4(별표 5)' }
  };
  var POLLUTANT_ORDER = ['sox', 'dust', 'nox'];

  // 연도별 부과금산정지수 — 시행령 제28조③ · 매년 고시 (오염물질군별로 다름)
  var INDEX_YEARS = {
    '2026': { year: 2026, general: 2.0604, nox: 1.1825, priceIndex: 1.0155, priceIndexYear: 2025,
              notice: '기후에너지환경부고시 제2025-58호(2025. 12. 12., 시행 2026. 1. 1.)' },
    '2025': { year: 2025, general: 2.0290, nox: 1.1645, priceIndex: 1.0207, priceIndexYear: 2024,
              notice: '환경부고시 제2024-280호(2024. 12. 27., 시행 2025. 1. 1.)' },
    '2024': { year: 2024, general: 1.9879, nox: 1.1409, priceIndex: 1.0319, priceIndexYear: 2023,
              notice: '환경부고시 제2024-4호(2024. 1. 3.)' }
  };
  var YEAR_ORDER = ['2026', '2025', '2024'];

  // 지역별 부과계수 — 시행령 별표 7 (지역 구분은 별표 4 비고 2~4)
  var REGIONS = [
    { key: 'I', label: 'Ⅰ지역 — 주거지역·상업지역·취락지구·택지개발지구', short: 'Ⅰ지역', coef: 1.5, note: '별표 7 · 별표 4 비고 2' },
    { key: 'II', label: 'Ⅱ지역 — 공업지역·개발진흥지구(관광·휴양 제외)·수산자원보호구역·산업단지·전원개발사업구역', short: 'Ⅱ지역', coef: 0.5, note: '별표 7 · 별표 4 비고 3' },
    { key: 'III', label: 'Ⅲ지역 — 녹지지역·관리지역·농림지역·자연환경보전지역·관광·휴양개발진흥지구', short: 'Ⅲ지역', coef: 1.0, note: '별표 7 · 별표 4 비고 4' }
  ];
  var REGION_BY_KEY = {};
  for (var gi = 0; gi < REGIONS.length; gi++) REGION_BY_KEY[REGIONS[gi].key] = REGIONS[gi];

  // 농도별 부과계수 — 시행령 별표 8 제2호 (측정 결과가 있는 시설: 질소산화물 2022. 1. 1. 이후 구간, 그 밖의 오염물질 동일 8구간)
  var CONC_BRACKETS = [
    { min: 0, max: 30, coef: 0, label: '30% 미만' },
    { min: 30, max: 40, coef: 0.15, label: '30% 이상 40% 미만' },
    { min: 40, max: 50, coef: 0.25, label: '40% 이상 50% 미만' },
    { min: 50, max: 60, coef: 0.35, label: '50% 이상 60% 미만' },
    { min: 60, max: 70, coef: 0.5, label: '60% 이상 70% 미만' },
    { min: 70, max: 80, coef: 0.65, label: '70% 이상 80% 미만' },
    { min: 80, max: 90, coef: 0.8, label: '80% 이상 90% 미만' },
    { min: 90, max: 100, coef: 0.95, label: '90% 이상 100% 미만' }
  ];

  // 측정 결과가 없는 시설 — 별표 8 제1호
  var SULFUR_OPTIONS = [
    { key: 'le05', label: '연료 연소 황산화물 — 황함유량 0.5% 이하 → 0.2', coef: 0.2 },
    { key: 'le10', label: '연료 연소 황산화물 — 황함유량 0.5% 초과 1.0% 이하 → 0.4', coef: 0.4 },
    { key: 'gt10', label: '연료 연소 황산화물 — 황함유량 1.0% 초과 → 1.0', coef: 1.0 },
    { key: 'other', label: '연료 연소 외 황산화물·먼지·질소산화물 → 0.15', coef: 0.15 }
  ];
  var SULFUR_BY_KEY = {};
  for (var si2 = 0; si2 < SULFUR_OPTIONS.length; si2++) SULFUR_BY_KEY[SULFUR_OPTIONS[si2].key] = SULFUR_OPTIONS[si2];

  // 면제·감면 — 법 제35조의2 · 시행령 제32조 · 시행규칙 제47조
  var RELIEFS = [
    { key: 'none', label: '해당 없음', type: 'none', exempt: '', note: '감면 없음' },
    { key: 'lng_lpg', label: 'LNG·LPG 연료 — 먼지·황산화물 면제(질소산화물은 계속 부과)', type: 'exempt', exempt: 'sox,dust',
      note: '법 제35조의2①1호 · 시행령 제32조② — 액화천연가스·액화석유가스를 연료로 사용하는 배출시설의 먼지·황산화물 기본부과금 면제' },
    { key: 'low_sulfur', label: '저황 연료 — 황산화물 면제', type: 'exempt', exempt: 'sox',
      note: '시행령 제32조① — 발전 0.3% 이하 액체·고체 / 발전 외 액체 0.5% 이하·고체 0.45% 미만 / 부생가스 0.05% 이하(배출허용기준 준수 시)' },
    { key: 'best_tech', label: '최적방지시설 설치 — 기본부과금 전체 면제', type: 'exempt', exempt: 'all',
      note: '법 제35조의2①2호 · 시행령 제32조③ — 기후에너지환경부장관이 고시하는 최적의 방지시설' },
    { key: 'military', label: '군사시설 — 기본부과금 전체 면제', type: 'exempt', exempt: 'all',
      note: '법 제35조의2①3호 · 시행령 제32조④ — 기후에너지환경부장관이 국방부장관과 협의하여 정하는 군사시설' },
    { key: 'small', label: '4·5종 사업장·측정기기 부착 중소기업(배출허용기준 준수) — 전체 면제', type: 'exempt', exempt: 'all',
      note: '법 제35조의2②1호 · 시행령 제32조⑤1호 · 시행규칙 제47조③1호 — 면제' },
    { key: 'vac', label: '자발적 협약 체결 사업장 — 감축률만큼 경감', type: 'rate', exempt: '',
      note: '법 제35조의2②1호 · 시행령 제32조⑤2호 · 시행규칙 제47조③2호 — 협약 이행에 따른 대기오염물질별 감축률을 곱한 금액을 경감' },
    { key: 'other_law', label: '다른 법률에 따른 처리비용 부담 — 감면', type: 'rate', exempt: '',
      note: '법 제35조의2②2호 — 해당 법률에 따라 부담한 처리비용의 금액 이내로 감면' }
  ];
  var RELIEF_BY_KEY = {};
  for (var ri = 0; ri < RELIEFS.length; ri++) RELIEF_BY_KEY[RELIEFS[ri].key] = RELIEFS[ri];

  // 참고 표 — 초과배출부과금 초과율별 부과계수·지역별 부과계수 (시행령 별표 4)
  var OVER_BRACKETS = [
    { label: '20% 미만', coef: 1.2 }, { label: '20% 이상 40% 미만', coef: 1.56 }, { label: '40% 이상 80% 미만', coef: 1.92 },
    { label: '80% 이상 100% 미만', coef: 2.28 }, { label: '100% 이상 200% 미만', coef: 3.0 }, { label: '200% 이상 300% 미만', coef: 4.2 },
    { label: '300% 이상 400% 미만', coef: 4.8 }, { label: '400% 이상', coef: 5.4 }
  ];
  var OVER_REGION = { I: 2, II: 1, III: 1.5 };
  var OVER_INDEX_2026 = 6.8876;

  function n(v) {
    var x = Number(v);
    return isFinite(x) ? x : 0;
  }
  function floor10(x) {
    if (!(x > 0)) return 0;
    return Math.floor(x / 10 + 1e-9) * 10;
  }
  function r2(x) { return Math.round((Number(x) || 0) * 100) / 100; }
  function pct4(x) { return Math.round((Number(x) || 0) * 10000) / 10000; }
  function comma(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmt2(x) {
    var v = Math.round((Number(x) || 0) * 100) / 100;
    if (Math.abs(v - Math.round(v)) < 1e-9) return comma(Math.round(v));
    var s = v.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
    var p = s.split('.');
    return comma(p[0]) + '.' + p[1];
  }
  function fmtNum(x) {
    var r = Math.round((Number(x) || 0) * 1000) / 1000;
    if (Math.abs(r - Math.round(r)) < 1e-9) return comma(Math.round(r));
    var p = r.toFixed(3).replace(/0+$/, '').replace(/\.$/, '').split('.');
    return comma(p[0]) + '.' + p[1];
  }
  function fmtCoef(x) { var v = Number(x) || 0; return String(Math.round(v * 1000) / 1000); }

  // 별표 8 제2호 — 배출허용기준 대비 백분율(%)로 농도별 부과계수 구간 판정
  function bracketOf(p) {
    var v = Number(p) || 0;
    if (!(v >= RULES.bracketFloor)) return CONC_BRACKETS[0];
    var idx = 1 + Math.floor((v - RULES.bracketFloor) / RULES.bracketStep);
    if (idx > 7) idx = 7;
    return CONC_BRACKETS[idx];
  }

  function regionList() {
    return REGIONS.map(function (r) { return { key: r.key, label: r.label, short: r.short, coef: r.coef, note: r.note }; });
  }
  function reliefList() {
    return RELIEFS.map(function (r) { return { key: r.key, label: r.label, type: r.type, exempt: r.exempt, note: r.note }; });
  }
  function yearList() {
    return YEAR_ORDER.map(function (k) {
      var y = INDEX_YEARS[k];
      return { key: k, year: y.year, general: y.general, nox: y.nox, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear, notice: y.notice };
    });
  }
  function sulfurList() {
    return SULFUR_OPTIONS.map(function (s) { return { key: s.key, label: s.label, coef: s.coef }; });
  }
  function concList() {
    return CONC_BRACKETS.map(function (b) { return { min: b.min, max: b.max, coef: b.coef, label: b.label }; });
  }
  function pollutantList() {
    return POLLUTANT_ORDER.map(function (k) {
      var p = POLLUTANTS[k];
      return { key: p.key, label: p.label, short: p.short, unit: p.unit, group: p.group, concUnit: p.concUnit, mol: p.mol, basis: p.basis };
    });
  }

  function resolveYear(inp) {
    var key = inp.yearIdx == null ? '2026' : String(inp.yearIdx);
    if (key === 'custom') {
      var g = n(inp.customIndexGeneral), x = n(inp.customIndexNox);
      if (!(g > 0)) return { error: '먼지·황산화물 산정지수를 0보다 큰 값으로 입력하세요.' };
      if (!(x > 0)) return { error: '질소산화물 산정지수를 0보다 큰 값으로 입력하세요.' };
      return { key: 'custom', year: null, general: g, nox: x, notice: '직접 입력', priceIndex: null, priceIndexYear: null };
    }
    if (!INDEX_YEARS[key]) key = '2026';
    var y = INDEX_YEARS[key];
    return { key: key, year: y.year, general: y.general, nox: y.nox, notice: y.notice, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear };
  }
  function indexFor(yr, group) { return group === 'nox' ? yr.nox : yr.general; }

  // 면제 대상 여부 — 시행령 제32조
  function isExempt(relief, key) {
    if (!relief || relief.type !== 'exempt') return false;
    if (relief.exempt === 'all') return true;
    return (',' + relief.exempt + ',').indexOf(',' + key + ',') >= 0;
  }

  function measureLabel(m) {
    if (m === 'conc') return '자가측정 결과 있음 — 배출농도 ÷ 배출허용기준농도로 산출';
    if (m === 'none') return '자가측정 결과 없음 — 별표 8 제1호의 농도별 부과계수';
    return '자가측정 결과 있음 — 배출허용기준 대비 백분율 입력';
  }

  function computeDirect(inp) {
    var errors = [];
    var measureMode = (inp.measureMode === 'conc' || inp.measureMode === 'none') ? inp.measureMode : 'measured';
    var kgs = { sox: n(inp.soxKg), dust: n(inp.dustKg), nox: n(inp.noxKg) };
    POLLUTANT_ORDER.forEach(function (k) { if (kgs[k] < 0) errors.push(POLLUTANTS[k].short + ' 기준 이내 배출량(kg)은 0 이상으로 입력하세요.'); });

    var sulfurKey = SULFUR_BY_KEY[inp.soxSulfur] ? inp.soxSulfur : 'le05';

    var rows = [];
    POLLUTANT_ORDER.forEach(function (k) {
      if (!(kgs[k] > 0)) return;
      var p = POLLUTANTS[k];
      var row = { key: k, short: p.short, label: p.label, kg: kgs[k], unit: p.unit, group: p.group, concUnit: p.concUnit };
      if (measureMode === 'none') {
        if (k === 'sox') {
          row.noneMeasure = true;
          row.concCoef = SULFUR_BY_KEY[sulfurKey].coef;
          row.noneLabel = SULFUR_BY_KEY[sulfurKey].label;
        } else {
          row.noneMeasure = true;
          row.concCoef = 0.15;
          row.noneLabel = '측정 결과 없는 시설 — ' + p.short + ' 0.15 (별표 8 제1호 나목)';
        }
        row.pctRaw = null;
        row.bracketLabel = null;
      } else if (measureMode === 'conc') {
        var c = n(inp[k + 'Conc']), a = n(inp[k + 'Allow']);
        if (c < 0) errors.push(p.short + ' 배출농도는 0 이상으로 입력하세요.');
        if (!(a > 0)) errors.push(p.short + ' 배출허용기준농도(' + p.concUnit + ')를 0보다 큰 값으로 입력하세요.');
        if (a > 0) {
          row.concInput = c; row.allowInput = a;
          row.pctRaw = c / a * 100;
        } else { row.pctRaw = 0; }
      } else {
        var q = n(inp[k + 'Pct']);
        if (q < 0) errors.push(p.short + ' 배출허용기준 대비 백분율은 0 이상으로 입력하세요.');
        row.pctRaw = q;
      }
      rows.push(row);
    });
    if (!errors.length && rows.length === 0) errors.push('기준 이내 배출량(kg)을 하나 이상 0보다 크게 입력하세요.');

    var yr = resolveYear(inp);
    if (yr.error) errors.push(yr.error);
    var regionKey = inp.region && REGION_BY_KEY[inp.region] ? inp.region : 'III';
    var region = REGION_BY_KEY[regionKey];
    var reliefKey = inp.relief && RELIEF_BY_KEY[inp.relief] ? inp.relief : 'none';
    var relief = RELIEF_BY_KEY[reliefKey];
    var reliefRate = 0;
    if (relief.type === 'rate') {
      var rr = n(inp.reliefRate);
      if (rr < 0 || rr > 100) errors.push('감면율(%)은 0~100 사이로 입력하세요.');
      reliefRate = Math.min(1, Math.max(0, rr / 100));
    }
    var overdueDays = Math.floor(n(inp.overdueDays));
    if (overdueDays < 0) errors.push('납부기한 경과 일수는 0 이상으로 입력하세요.');
    var overdueCapped = false;
    if (overdueDays > RULES.middleMaxDays) { overdueDays = RULES.middleMaxDays; overdueCapped = true; }

    if (errors.length) return { ok: false, errors: errors, mode: 'direct' };

    return assemble({
      mode: 'direct', measureMode: measureMode, sulfurKey: sulfurKey, rows: rows, yr: yr,
      region: region, relief: relief, reliefRate: reliefRate,
      overdueDays: overdueDays, overdueCapped: overdueCapped, helper: null
    });
  }

  function computeHelper(inp) {
    var errors = [];
    var pollKey = inp.hPollutant && POLLUTANTS[inp.hPollutant] ? inp.hPollutant : 'dust';
    var p = POLLUTANTS[pollKey];
    var flowMode = inp.hFlowMode === 'hourly' ? 'hourly' : 'daily';
    var dailyFlow = 0, hourFlow = 0, hours = 0;
    if (flowMode === 'hourly') {
      hourFlow = n(inp.hHourFlow); hours = n(inp.hHours);
      if (!(hourFlow > 0)) errors.push('측정유량(㎥/h)을 0보다 큰 값으로 입력하세요.');
      if (!(hours > 0)) errors.push('일일조업시간(h)을 0보다 큰 값으로 입력하세요.');
      dailyFlow = hourFlow * hours;
    } else {
      dailyFlow = n(inp.hDailyFlow);
      if (!(dailyFlow > 0)) errors.push('일일유량(S㎥/일)을 0보다 큰 값으로 입력하세요.');
    }
    var conc = n(inp.hConc), allow = n(inp.hAllow), days = Math.floor(n(inp.hDays));
    if (conc < 0) errors.push('배출농도(' + p.concUnit + ')는 0 이상으로 입력하세요.');
    if (!(allow > 0)) errors.push('배출허용기준농도(' + p.concUnit + ')를 0보다 큰 값으로 입력하세요.');
    if (!(days > 0)) errors.push('실제 조업일수를 0보다 큰 정수로 입력하세요.');

    var yr = resolveYear(inp);
    if (yr.error) errors.push(yr.error);
    var regionKey = inp.region && REGION_BY_KEY[inp.region] ? inp.region : 'III';
    var region = REGION_BY_KEY[regionKey];
    var reliefKey = inp.relief && RELIEF_BY_KEY[inp.relief] ? inp.relief : 'none';
    var relief = RELIEF_BY_KEY[reliefKey];
    var reliefRate = 0;
    if (relief.type === 'rate') {
      var rr = n(inp.reliefRate);
      if (rr < 0 || rr > 100) errors.push('감면율(%)은 0~100 사이로 입력하세요.');
      reliefRate = Math.min(1, Math.max(0, rr / 100));
    }
    var overdueDays = Math.floor(n(inp.overdueDays));
    if (overdueDays < 0) errors.push('납부기한 경과 일수는 0 이상으로 입력하세요.');
    var overdueCapped = false;
    if (overdueDays > RULES.middleMaxDays) { overdueDays = RULES.middleMaxDays; overdueCapped = true; }
    if (errors.length) return { ok: false, errors: errors, mode: 'helper' };

    // 별표 9 제2호 · 별표 5 · 별지 제14호서식 작성요령: 일일유량 = 측정유량 × 일일조업시간
    // 일일배출량(kg/일) = 농도 × 일일유량 × 10⁻⁶ × (분자량 ÷ 22.4) — 먼지는 ×10⁻⁶
    var conv = p.mol ? (p.mol / RULES.ppmVolume) : 1;
    var dailyEmission = conc * dailyFlow * 1e-6 * conv;
    var confirmed = dailyEmission * days;
    var pctRaw = conc / allow * 100;

    var rows = [{
      key: pollKey, short: p.short, label: p.label, kg: confirmed, unit: p.unit, group: p.group, concUnit: p.concUnit,
      pctRaw: pctRaw, concInput: conc, allowInput: allow, noneMeasure: false
    }];

    return assemble({
      mode: 'helper', measureMode: 'conc', sulfurKey: null, rows: rows, yr: yr,
      region: region, relief: relief, reliefRate: reliefRate,
      overdueDays: overdueDays, overdueCapped: overdueCapped,
      helper: {
        pollutant: pollKey, pollutantLabel: p.label, pollutantShort: p.short, pollutantUnit: p.unit, concUnit: p.concUnit,
        flowMode: flowMode, dailyFlow: dailyFlow, hourFlow: hourFlow, hours: hours,
        conc: conc, allow: allow, days: days, mol: p.mol, conv: conv,
        dailyEmission: dailyEmission, confirmed: confirmed
      }
    });
  }

  function assemble(ctx) {
    var yr = ctx.yr, region = ctx.region, relief = ctx.relief;
    var measureMode = ctx.measureMode;

    // 1) 오염물질별 계수·금액
    var overAllow = false;
    var overList = [];
    var anyCoef = false;
    var allExempt = true;

    var pollutants = ctx.rows.map(function (row) {
      var index = indexFor(yr, row.group);
      var bracket = null, concCoef = 0, pctOut = null;
      if (row.noneMeasure) {
        concCoef = row.concCoef;
      } else {
        pctOut = row.pctRaw;
        if (pctOut > 100) { overAllow = true; overList.push(row.short); }
        bracket = bracketOf(pctOut);
        concCoef = bracket.coef;
      }
      if (concCoef > 0) anyCoef = true;
      var exempt = isExempt(relief, row.key);
      if (!exempt) allExempt = false;
      var gross = row.kg * row.unit * index * region.coef * concCoef;
      var amount = exempt ? 0 : (relief.type === 'rate' ? gross * (1 - ctx.reliefRate) : gross);
      return {
        key: row.key, short: row.short, label: row.label, kg: row.kg, unit: row.unit, group: row.group, concUnit: row.concUnit,
        index: index, indexGroup: row.group,
        pctRaw: pctOut == null ? null : pct4(pctOut), pct: pctOut == null ? null : r2(pctOut),
        bracketLabel: bracket ? bracket.label : null,
        concCoef: concCoef,
        noneMeasure: !!row.noneMeasure, noneLabel: row.noneMeasure ? row.noneLabel : null,
        exempt: exempt, exemptReason: exempt ? relief.label : null,
        concInput: row.concInput == null ? null : row.concInput, allowInput: row.allowInput == null ? null : row.allowInput,
        gross: gross, amount: amount
      };
    });

    if (!ctx.rows.length) { allExempt = false; }

    var totalKg = 0, baseRaw = 0, totalRaw = 0;
    pollutants.forEach(function (x) { totalKg += x.kg; baseRaw += x.gross; totalRaw += x.amount; });
    var reliefAmount = baseRaw - totalRaw;
    var chargeBeforeSmallExempt = floor10(totalRaw);
    var smallExempt = totalRaw > 0 && chargeBeforeSmallExempt < RULES.minNotice;
    var charge = smallExempt ? 0 : chargeBeforeSmallExempt;

    var zeroCoef = !anyCoef; // 모든 (면제 아닌) 오염물질의 농도별 부과계수가 0 → 기본부과금 0
    var allExemptAll = allExempt && pollutants.length > 0;

    // 가산금·중가산금 — 사무처리규정 제12조·제13조
    var surcharge = 0, middle = 0, middleApplied = false;
    if (charge > 0 && ctx.overdueDays > 0) {
      surcharge = floor10(charge * RULES.surchargeRate);
      if (charge >= RULES.middleMin) {
        middleApplied = true;
        middle = floor10(charge * RULES.middleRatePerDay * ctx.overdueDays);
      }
    }
    var dueTotal = charge + surcharge + middle;

    // 표: 지역별 비교 (3행)
    var regionTable = REGIONS.map(function (rg) {
      var amt = totalRaw / (region.coef || 1) * rg.coef;
      return { key: rg.key, short: rg.short, label: rg.label, coef: rg.coef, note: rg.note, charge: floor10(amt), selected: rg.key === region.key };
    });

    // 표: 농도별 부과계수 구간별 민감도 (8행) — 모든 오염물질에 해당 구간을 적용한 참고값
    var firstBracket = null;
    for (var i = 0; i < pollutants.length; i++) {
      if (pollutants[i].bracketLabel) { firstBracket = pollutants[i].bracketLabel; break; }
    }
    var sensTable = CONC_BRACKETS.map(function (b) {
      var amt = 0;
      pollutants.forEach(function (x) {
        if (x.exempt) return;
        var gross = x.kg * x.unit * x.index * region.coef * b.coef;
        amt += (relief.type === 'rate' ? gross * (1 - ctx.reliefRate) : gross);
      });
      return {
        label: b.label, min: b.min, max: b.max, coef: b.coef, charge: floor10(amt),
        selected: measureMode !== 'none' && firstBracket === b.label
      };
    });

    // 표: 연도별 산정지수 비교 (3행)
    var yearTable = YEAR_ORDER.map(function (k) {
      var y = INDEX_YEARS[k];
      var amt = 0;
      pollutants.forEach(function (x) { amt += (x.amount / (x.index || 1)) * indexFor(y, x.group); });
      return {
        year: y.year, general: y.general, nox: y.nox, notice: y.notice, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear,
        charge: floor10(amt), selected: yr.key === k
      };
    });

    var out = {
      ok: true, mode: ctx.mode, measureMode: measureMode, measureLabel: measureLabel(measureMode),
      yearKey: yr.key, year: yr.year, indexGeneral: yr.general, indexNox: yr.nox, indexNotice: yr.notice,
      priceIndex: yr.priceIndex, priceIndexYear: yr.priceIndexYear,
      regionKey: region.key, regionLabel: region.label, regionShort: region.short, regionCoef: region.coef, regionNote: region.note,
      reliefKey: relief.key, reliefLabel: relief.label, reliefType: relief.type, reliefNote: relief.note, reliefRate: ctx.reliefRate,
      sulfurKey: ctx.sulfurKey, sulfurCoef: ctx.sulfurKey ? SULFUR_BY_KEY[ctx.sulfurKey].coef : null,
      pollutants: pollutants, totalKg: totalKg, baseRaw: baseRaw, totalRaw: totalRaw, reliefAmount: reliefAmount,
      chargeBeforeSmallExempt: chargeBeforeSmallExempt, smallExempt: smallExempt, charge: charge,
      overAllow: overAllow, overList: overList, zeroCoef: zeroCoef, allExempt: allExemptAll,
      overdueDays: ctx.overdueDays, overdueCapped: ctx.overdueCapped, surcharge: surcharge,
      middleApplied: middleApplied, middle: middle, dueTotal: dueTotal,
      regionTable: regionTable, sensTable: sensTable, yearTable: yearTable,
      helper: ctx.helper
    };
    out.checks = buildChecks(out, ctx);
    out.warnings = buildWarnings(out, ctx);
    out.tableNotes = {
      checksCaption: '적용 기준 확인 — 대기환경보전법 제35조·제35조의2 · 시행령 제23조·제28조~제33조·별표 4·6·7·8·9 · 사무처리규정 제8조·제12조·제13조 (2026-12-26 원문 대조)',
      regionCaption: '지역별 부과계수 비교 — 시행령 별표 7 (Ⅰ 1.5 · Ⅱ 0.5 · Ⅲ 1.0) — 다른 입력은 그대로 · 기본 예시 기준',
      sensCaption: '농도별 부과계수 민감도 — 시행령 별표 8 제2호 8구간 (측정 결과가 있는 시설) · 모든 오염물질에 같은 구간을 적용한 참고값',
      yearCaption: '연도별 부과금산정지수 비교 — 시행령 제28조③ · 기후에너지환경부고시 제2025-58호(2026)·환경부고시 제2024-280호(2025)·제2024-4호(2024)',
      pollCaption: '오염물질별 계산 분해 — 1kg당 부과금액(별표 4) × 산정지수(오염물질군별) × 지역별 부과계수(별표 7) × 농도별 부과계수(별표 8)'
    };
    return out;
  }

  function buildChecks(out, ctx) {
    var checks = [];
    var m = out.measureMode;

    // 1. 기준 이내 배출량
    if (out.mode === 'helper' && out.helper) {
      var h = out.helper;
      if (h.flowMode === 'hourly') {
        checks.push({ label: '일일유량', detail: '측정유량 ' + fmtNum(h.hourFlow) + '㎥/h × 일일조업시간 ' + fmtNum(h.hours) + 'h = ' + fmtNum(h.dailyFlow) + ' S㎥/일 (별표 5 제2호 — 일일유량 = 측정유량 × 일일조업시간, 일일조업시간은 측정 전 최근 조업 30일 평균)', badge: '산출' });
      } else {
        checks.push({ label: '일일유량', detail: '일일유량 ' + fmtNum(h.dailyFlow) + ' S㎥/일 직접 입력 (별표 5 제2호 · 별지 제14호서식 작성요령 14)', badge: '입력' });
      }
      checks.push({ label: '일일평균배출량', detail: '배출농도 ' + fmtNum(h.conc) + h.concUnit + ' × 일일유량 ' + fmtNum(h.dailyFlow) + 'S㎥/일 × 10⁻⁶' + (h.mol ? ' × ' + h.mol + ' ÷ 22.4' : '') + ' = ' + fmtNum(h.dailyEmission) + 'kg/일 (별표 9 제2호가목 · 별표 5)', badge: '산출' });
      checks.push({ label: '확정배출량', detail: '일일평균배출량 ' + fmtNum(h.dailyEmission) + 'kg/일 × 실제 조업일수 ' + fmtNum(h.days) + '일 = ' + fmtNum(h.confirmed) + 'kg (별표 9 제2호가목)', badge: '확정배출량' });
    } else {
      checks.push({ label: '기준 이내 배출량', detail: out.pollutants.map(function (x) { return x.short + ' ' + fmtNum(x.kg) + 'kg'; }).join(' + ') + ' = 합계 ' + fmtNum(out.totalKg) + 'kg (배출허용기준 이하 배출량 — 시행령 제28조①)', badge: '확인' });
    }

    // 2. 농도별 부과계수
    if (m === 'none') {
      checks.push({ label: '농도별 부과계수 (측정 결과 없음)', detail: out.pollutants.map(function (x) { return x.short + ' ' + fmtCoef(x.concCoef) + ' — ' + x.noneLabel; }).join(' / ') + ' (시행령 별표 8 제1호)', badge: '별표 8' });
    } else {
      checks.push({ label: '농도별 부과계수 (측정 결과 있음)', detail: out.pollutants.map(function (x) { return x.short + ' ' + fmtNum(x.pct) + '% — ' + (x.bracketLabel || '') + ' → ' + fmtCoef(x.concCoef); }).join(' / ') + ' (시행령 별표 8 제2호 — 배출허용기준의 백분율 = 배출농도 ÷ 배출허용기준농도 × 100)', badge: '별표 8' });
    }

    // 3. 부과 대상
    if (out.overAllow) {
      checks.push({ label: '부과 대상', detail: out.overList.join('·') + ' 배출허용기준 초과(100% 초과) — 초과배출부과금 대상입니다(법 제35조②2호). 이 계산기는 기본부과금만 산정하며, 초과 구간은 참고로 최고 구간 계수 0.95를 적용했습니다.', badge: '초과배출부과금 대상' });
    } else if (out.allExempt) {
      checks.push({ label: '부과 대상', detail: '면제 대상 — ' + out.reliefLabel + ' (법 제35조의2①·②, 시행령 제32조)', badge: '면제' });
    } else if (out.zeroCoef) {
      checks.push({ label: '부과 대상', detail: m === 'none' ? '측정 결과 없는 시설의 농도별 부과계수가 0인 오염물질이 없거나 해당 없음' : '모든 오염물질의 배출허용기준 대비 백분율이 30% 미만 → 농도별 부과계수 0 → 기본부과금 0원 (별표 8 제2호)', badge: '기본부과금 0원' });
    } else {
      checks.push({ label: '부과 대상', detail: '배출허용기준 이하로 배출하는 기본부과금 부과대상 오염물질 — 기본부과금 대상(법 제35조②1호)', badge: '대상' });
    }

    // 4. 1kg당 부과금액
    checks.push({ label: '1kg당 부과금액', detail: out.pollutants.map(function (x) { return x.short + ' ' + comma(x.unit) + '원/kg'; }).join(' · ') + ' — 시행령 제28조②·제24조② 준용, 별표 4', badge: '별표 4' });

    // 5. 연도별 부과금산정지수
    checks.push({ label: '연도별 부과금산정지수', detail: '먼지·황산화물 ' + out.indexGeneral + ' / 질소산화물 ' + out.indexNox + ' — ' + out.indexNotice + (out.priceIndex ? ' (' + out.priceIndexYear + '년도 가격변동지수 ' + out.priceIndex + ' 기준)' : ''), badge: out.yearKey === 'custom' ? '직접 입력' : (out.yearKey + '년') });

    // 6. 지역별 부과계수
    checks.push({ label: '지역별 부과계수', detail: out.regionShort + ' → ' + fmtCoef(out.regionCoef) + ' (' + out.regionNote + ')', badge: '별표 7' });

    // 7. 감면·면제
    checks.push({ label: '감면·면제', detail: out.reliefLabel + (out.reliefType === 'rate' ? ' — 감면율 ' + Math.round(out.reliefRate * 100) + '% 적용 (' + out.reliefNote + ')' : ' (' + out.reliefNote + ')'), badge: out.reliefType === 'exempt' ? '면제' : (out.reliefType === 'rate' ? '감면 ' + Math.round(out.reliefRate * 100) + '%' : '해당 없음') });

    // 8. 산정 결과
    checks.push({ label: '산정 결과', detail: out.pollutants.map(function (x) {
      if (x.exempt) return x.short + ' 면제 0원';
      return x.short + ' ' + fmtNum(x.kg) + 'kg × ' + comma(x.unit) + '원/kg × ' + x.index + ' × ' + fmtCoef(out.regionCoef) + ' × ' + fmtCoef(x.concCoef) + ' = ' + fmt2(x.gross) + '원' + (out.reliefType === 'rate' ? ' → 감면 후 ' + fmt2(x.amount) + '원' : '');
    }).join(' / ') + ' → 합계 ' + fmt2(out.totalRaw) + '원', badge: out.zeroCoef ? '0원' : '산정' });

    // 9. 10원 미만 절사
    checks.push({ label: '10원 미만 절사', detail: out.totalRaw > 0 ? fmt2(out.totalRaw) + '원 → ' + comma(out.chargeBeforeSmallExempt) + '원 (배출부과금 사무처리규정 제8조①)' : '0원', badge: '절사' });

    // 10. 3천원 미만 징수 면제
    checks.push({ label: '3천원 미만 징수 면제', detail: out.smallExempt ? comma(out.chargeBeforeSmallExempt) + '원 < 3,000원 → 전액 면제(법 제35조의2③ · 배출부과금 사무처리규정 제8조②)' : (out.chargeBeforeSmallExempt > 0 ? comma(out.chargeBeforeSmallExempt) + '원 ≥ 3,000원 → 해당 없음' : '부과금 없음'), badge: out.smallExempt ? '면제' : '해당 없음' });

    // 11~12. 가산금
    if (out.overdueDays > 0) {
      checks.push({ label: '가산금 (100분의 3)', detail: '납부기한 경과 ' + out.overdueDays + '일 → ' + comma(out.charge) + '원 × 3% = ' + comma(out.surcharge) + '원 (사무처리규정 제12조① · 법 제35조⑥ 지방세징수법 제30조)', badge: '가산금' });
      checks.push({ label: '중가산금 (1일 10만분의 22)', detail: out.middleApplied ? '체납 부과금 ' + comma(out.charge) + '원(100만원 이상) × 0.022% × ' + out.overdueDays + '일 = ' + comma(out.middle) + '원 (제13조①)' : '체납 부과금 ' + comma(out.charge) + '원 < 100만원 → 중가산금 미징수(제13조②)', badge: out.middleApplied ? '중가산금' : '미징수' });
    } else {
      checks.push({ label: '가산금·중가산금', detail: '납부기한 경과 일수 0일 — 납기 내 납부로 가산금 없음 (사무처리규정 제12조·제13조)', badge: '해당 없음' });
    }

    // 13. 부과기간
    checks.push({ label: '부과기간', detail: '반기별 부과 — 상반기 1. 1.~6. 30.(부과기준일 6. 30.) / 하반기 7. 1.~12. 31.(부과기준일 12. 31.) · 확정배출량 자료는 부과기간 완료일부터 30일 이내, 납부통지는 자료제출기간 종료일부터 60일 이내, 납부기간은 통지서 발급일부터 30일 (시행령 별표 6·제29조①·제33조)', badge: '별표 6' });
    return checks;
  }

  function buildWarnings(out, ctx) {
    var w = [];
    if (out.overAllow) {
      w.push({ label: '배출허용기준 초과 — 초과배출부과금 대상', detail: out.overList.join('·') + '의 배출농도가 배출허용기준을 초과하면 기본부과금이 아니라 초과배출부과금(법 제35조②2호)이 부과됩니다. 초과배출부과금 = 1kg당 부과금액 × 기준초과배출량 × 배출허용기준 초과율별 부과계수(20% 미만 1.2 ~ 400% 이상 5.4) × 지역별 부과계수(Ⅰ 2 · Ⅱ 1 · Ⅲ 1.5) × 연도별 부과금산정지수(2026년 6.8876) × 위반횟수별 부과계수(1.05배 누진)로 산정합니다(시행령 제24조·제26조·별표 4). 이 화면의 금액은 기본부과금 참고값입니다.' });
    }
    if (out.measureMode === 'none') {
      w.push({ label: '측정 결과 없는 시설 — 서류로 농도를 추정할 수 있으면 제2호 계수', detail: '시행령 별표 8 제1호 나목 단서: 법 제23조제4항에 따라 제출하는 서류를 통해 해당 배출시설에서 배출되는 오염물질 농도를 추정할 수 있는 경우에는 측정 결과가 있는 시설의 농도별 부과계수(제2호, 8구간 0~0.95)를 적용할 수 있습니다. 또 측정 결과가 없는 시설의 확정배출량은 배출계수 × 연료사용량·원료투입량·제품생산량으로 산정합니다(별표 9 제1호, 시행규칙 별표 10 배출계수).' });
    }
    if (out.reliefKey === 'lng_lpg') {
      w.push({ label: 'LNG·LPG 연료 — 먼지·황산화물만 면제, 질소산화물은 계속 부과', detail: '시행령 제32조②: 액화천연가스나 액화석유가스를 연료로 사용하는 배출시설의 먼지·황산화물에 대한 기본부과금만 부과하지 않습니다. 질소산화물 기본부과금은 그대로 부과됩니다. 또 배출허용기준을 초과하면 초과배출부과금은 면제되지 않습니다(법령해석).' });
    }
    if (out.reliefKey === 'low_sulfur') {
      w.push({ label: '저황 연료 — 황산화물만 면제(요건 확인)', detail: '시행령 제32조①: 발전시설은 황함유량 0.3% 이하 액체·고체연료, 발전시설 외(100MW 미만 열병합발전시설 포함)는 황함유량 0.5% 이하 액체연료 또는 0.45% 미만 고체연료, 공정 부생가스는 황함유량 0.05% 이하이고 배출허용기준을 준수할 수 있는 시설이 대상입니다. 섞어서 연소하면 해당 연료사용량에 해당하는 황산화물만 면제됩니다(같은 항 단서).' });
    }
    if (out.reliefKey === 'vac' || out.reliefKey === 'other_law') {
      w.push({ label: '감면 — 협약 감축률·처리비용 범위', detail: out.reliefKey === 'vac' ? '시행규칙 제47조③2호: 자발적 협약 사업장은 기본부과금에 협약 이행에 따른 대기오염물질별 감축률을 곱한 금액을 경감합니다. 이 계산기는 입력한 감면율을 모든 오염물질에 일괄 적용합니다.' : '법 제35조의2②2호: 다른 법률에 따라 대기오염물질 처리비용을 부담하는 사업자의 감면은 그 부담한 처리비용의 금액 이내로 한정됩니다. 이 계산기는 입력한 감면율을 일괄 적용합니다.' });
    }
    if (out.reliefType === 'exempt' || out.reliefType === 'rate') {
      w.push({ label: '면제·감면 — 명세서 제출 필요', detail: '시행규칙 제47조: 부과면제 연료 사용명세서·최적방지시설 설치명세서·경감 대상 사업장 명세서(별지 제15호서식)에 증명서류를 첨부하여 유역환경청장·지방환경청장·수도권대기환경청장 또는 시·도지사에게 제출해야 합니다. 관할은 확인 후 감면 여부와 감면기간을 알려 줍니다(제47조⑤).' });
    }
    if (out.overdueDays > 0 && !out.middleApplied && out.charge > 0) {
      w.push({ label: '중가산금 미징수 — 체납 부과금 100만원 미만', detail: '배출부과금 사무처리규정 제13조②: 체납된 부과금이 100만원 미만이면 중가산금(1일 10만분의 22)을 징수하지 않고, 가산금 3%(제12조①)만 징수합니다. 참고로 법 제35조⑥이 준용하는 지방세징수법 제31조②는 고지서별 세액 30만원 미만일 때 중가산금(1개월 0.75%)을 징수하지 않습니다.' });
    }
    if (out.overdueCapped) {
      w.push({ label: '중가산금 60개월 상한', detail: '배출부과금 사무처리규정 제13조①: 중가산금을 가산하여 징수하는 기간은 60개월을 초과하지 못합니다. 입력한 경과 일수를 60개월(1,825일 기준)로 제한했습니다.' });
    }
    w.push(
      { label: '실제 금액은 관할 고지서가 우선', detail: '기본부과금은 기후에너지환경부장관 또는 시·도지사가 부과·징수하며(법 제35조①), 실제 부과액은 배출부과금 납부통지서와 부과 대상 오염물질량·부과금액이 적힌 서면(시행령 제33조②)이 우선합니다. 이 계산기는 참고값입니다.' },
      { label: '확정배출량 자료 제출·조정', detail: '확정배출량 자료는 부과기간 완료일부터 30일 이내에 확정배출량 명세서(시행규칙 별지 제14호서식)로 제출합니다(시행령 제29조①). 자료를 내지 않거나 실제와 다르면 배출허용기준농도·최대시설용량·24시간 조업을 전제로 추정하고, 거짓으로 판명되면 추정 배출량의 100분의 120을 기준이내배출량으로 조정합니다(제30조).' },
      { label: '측정기기 부착사업장(TMS)·검사결과 합산', detail: '굴뚝 자동측정기기를 부착한 사업장은 자동측정기 측정 결과에 따라 확정배출량을 산정합니다(시행령 제29조② 단서). 자가측정 결과에 검사결과가 있으면 (일일평균배출량 + 검사결과 배출량 합계) ÷ (1 + 검사횟수)로 일일평균배출량을 조정하고, 검사결과가 배출허용기준을 1회 이상 초과하면 추가배출량을 더합니다(별표 9 제2호). 이 계산기는 자가측정 결과 하나의 평균농도 기준 참고값입니다.' },
      { label: '측정 결과 없는 시설의 배출계수', detail: '시행령 별표 9 제1호: 측정 결과가 없는 경우 확정배출량은 기후에너지환경부령으로 정하는 대기오염물질 배출계수(시행규칙 제46조·별표 10, 국립환경과학원 고시)에 배출계수별 단위량(연료사용량·원료투입량·제품생산량)을 곱해 산정합니다. 이 계산기의 도우미 탭은 자가측정 농도 기준입니다.' },
      { label: '4·5종 사업장과 측정기기 부착 중소기업 — 면제', detail: '시행령 제32조⑤1호: 측정기기 부착사업장 중 중소기업의 배출시설 및 별표 1의3의 4종·5종사업장 배출시설로서 배출허용기준을 준수하는 시설은 기본부과금이 면제됩니다(시행규칙 제47조③1호). 사업장 종별은 별표 1의3(연간 대기오염물질발생량 1종 80톤 이상 · 2종 20~80 · 3종 10~20 · 4종 2~10 · 5종 2톤 미만)로 구분합니다.' },
      { label: '10원 미만 절사 · 3천원 미만 징수 면제', detail: '대기환경보전법 제35조의2③(2025. 11. 11. 신설): 배출부과금으로 징수할 금액이 3천원 미만이면 징수하지 않습니다. 배출부과금 사무처리규정 제8조도 10원 미만 단수는 계산하지 않고(①), 고지할 부과금·가산금·체납처분비 합계가 3천원 미만이면 전액 계산하지 않습니다(②).' },
      { label: '가산금 — 지방세징수법 준용과 사무처리규정', detail: '법 제35조⑥은 가산금에 지방세징수법 제30조(가산금 100분의 3, 국가·지방자치단체 제외)와 제31조(중가산금 1개월마다 1만분의 75, 60개월 한도, 고지서별 세액 30만원 미만 제외)를 준용합니다. 배출부과금 사무처리규정(기후에너지환경부훈령 제4호, 물환경보전법 제41조와 대기환경보전법 제35조 공통)은 가산금 3%·중가산금 1일 10만분의 22(체납 부과금 100만원 미만 미징수, 60개월 상한)를 정하고 있어 이 계산기는 훈령의 방식을 따릅니다. 납부기한 경과 후 15일 내 독촉장(납부기한 10일 이내), 미납 시 국세 체납처분의 예 또는 지방행정제재·부과금의 징수 등에 관한 법률에 따라 징수합니다(법 제35조⑨, 훈령 제14조).' },
      { label: '초과배출부과금은 별도', detail: '이 계산기는 기본부과금(배출허용기준 이하 배출)만 산정합니다. 배출허용기준을 초과하면 초과배출부과금이 별도로 부과됩니다(법 제35조②2호, 시행령 제24조~제26조). 초과부과금 대상 오염물질은 황산화물·암모니아·황화수소·이황화탄소·먼지·불소화물·염화수소·질소산화물·시안화수소 9종입니다(시행령 제23조②).' }
    );
    return w;
  }

  function compute(inp) {
    inp = inp || {};
    return inp.mode === 'helper' ? computeHelper(inp) : computeDirect(inp);
  }

  return {
    compute: compute,
    RULES: RULES,
    POLLUTANTS: POLLUTANTS,
    POLLUTANT_ORDER: POLLUTANT_ORDER,
    INDEX_YEARS: INDEX_YEARS,
    YEAR_ORDER: YEAR_ORDER,
    REGIONS: REGIONS,
    CONC_BRACKETS: CONC_BRACKETS,
    SULFUR_OPTIONS: SULFUR_OPTIONS,
    RELIEFS: RELIEFS,
    OVER_BRACKETS: OVER_BRACKETS,
    OVER_REGION: OVER_REGION,
    OVER_INDEX_2026: OVER_INDEX_2026,
    bracketOf: bracketOf,
    regionList: regionList,
    reliefList: reliefList,
    yearList: yearList,
    sulfurList: sulfurList,
    concList: concList,
    pollutantList: pollutantList,
    floor10: floor10
  };
});
