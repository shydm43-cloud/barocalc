/* 대기 초과배출부과금 계산 엔진 — 2026-12-27 기준.
   근거 (원문 대조, 2026-12-27):
     · 「대기환경보전법」 [시행 2026. 12. 10.] [법률 제21778호, 2026. 6. 9., 일부개정]
       제35조① 배출부과금 부과·징수(1호 사업자 — 제29조 공동방지시설 포함, 2호 허가·신고 없이 설치·변경한 자),
       ② 기본부과금(1호)·초과부과금(2호), ③ 고려사항(배출허용기준 초과 여부·오염물질 종류·배출기간·배출량·자가측정 여부),
       ④ 산정방법·기준 위임(초과부과금은 본문 산정기준 금액의 10배 범위에서 위반횟수 가중, 위반횟수는 배출구별 최근 2년),
       ⑤ 가산금, ⑥ 「지방세징수법」 제30조·제31조 준용, ⑦ 환경개선특별회계 세입, ⑧ 징수비용, ⑨ 체납처분.
       제35조의2① 기본부과금 부과 제외(기본부과금으로 한정), ② 감면, ③ 3천원 미만 징수하지 않음(신설 2025. 11. 11.)
       제35조의3 조정, 제35조의4 징수유예·분할납부.
     · 「대기환경보전법 시행령」 [시행 2026. 12. 22.] [대통령령 제36958호, 2026. 12. 22., 일부개정]
       제23조② 초과부과금 부과 대상 오염물질 9종 — 황산화물, 암모니아, 황화수소, 이황화탄소, 먼지, 불소화물,
         염화수소, 질소산화물, 시안화수소
       제24조①1호 제21조④ 개선계획서 제출·개선: 오염물질 1kg당 부과금액 × 기준초과배출량 × 지역별 부과계수 × 연도별 부과금산정지수
       ①2호 그 밖(행정처분 등): 오염물질 1kg당 부과금액 × 기준초과배출량 × 배출허용기준 초과율별 부과계수 × 지역별 부과계수
         × 연도별 부과금산정지수 × 위반횟수별 부과계수
       ② 1kg당 부과금액·초과율별 부과계수·지역별 부과계수는 별표 4
       제25조① 기준초과배출량 = 일일 기준초과배출량 × 배출기간 일수. 단서: 자동측정사업장은 30분 평균치가 배출허용기준을
         초과한 30분마다 초과농도 × 해당 30분 배출유량 → 반기별 합산.
         배출기간 1호(제21조④ 개선계획서: 부적정 운영 개시일~개선기간 만료일),
         2호(법 제33조·제34조·제36조·제38조 행정처분: 초과 배출 시작일(모르면 채취일)~이행완료 예정일·허가취소일),
         3호(그 밖: 배출허용기준 초과 확인 채취일~기준 이내 확인 채취일)
       ② 일일 기준초과배출량 = 초과농도 × 일일유량(kg), ③ 별표 5, ④ 배출가스량 1천㎥ 단위,
       ⑤ 자동측정사업장의 기본부과금 대상 오염물질(황산화물·먼지·질소산화물)은 초과한 날 이전 3개월 평균배출농도가
         배출허용기준의 30% 미만이면 별표 5의2 초과배출량공제분 공제, ⑥ 배출기간은 일수, 「민법」에 따르되 첫날 산입
       제26조① 연도별 부과금산정지수 = 전년도 지수 × 가격변동지수(고시), ② 위반횟수별 부과계수: 위반 없음 1.0,
         처음 위반 1.05, 2차 이상 위반은 직전 부과계수 × 1.05, ③ 위반횟수 = 사업장 배출구별 최근 2년,
         ④ 자동측정사업장: 30분 평균치 초과 횟수(24시간 이내 2회 이상 1회, 개선기간 1회, 배출구·오염물질별 3개월)
       제27조 기본부과금·자동측정사업장에 대한 초과부과금은 매 반기별 부과(별표 6 — 상반기 6.30. / 하반기 12.31.)
       제29조 기본부과금의 오염물질배출량 산정 등, 제30조 기준이내배출량의 조정 등, 제31조 자료의 제출 및 검사 등
       제32조 부과금의 부과면제 등(법 제35조의2① — 기본부과금), 제33조① 초과부과금은 부과사유가 발생한 때
         (자동측정자료 30분 평균치 초과는 매 반기 종료일부터 60일 이내) 납부통지, ② 납부기간은 통지서 발급일부터 30일
       제34조 조정, 제35조 조정신청(통지서 받은 날부터 60일 이내, 30일 이내 처리, 납부기간에 영향 없음),
       제36조 징수유예·분할납부(초과부과금: 유예한 날의 다음 날부터 2년 이내·12회 이내, 연장 3년 이내·18회 이내)
       별표 4 초과부과금 산정기준 — 9종 1kg당 부과금액(황산화물 500, 먼지 770, 질소산화물 2,130, 암모니아 1,400,
         황화수소 6,000, 이황화탄소 1,600, 불소화물 2,300, 염화수소 7,400, 시안화수소 7,300)
         배출허용기준 초과율별 부과계수 8구간(20% 미만 1.2 / 20~40% 1.56 / 40~80% 1.92 / 80~100% 2.28 /
         100~200% 3.0 / 200~300% 4.2 / 300~400% 4.8 / 400% 이상 5.4)
         지역별 부과계수 Ⅰ지역 2, Ⅱ지역 1, Ⅲ지역 1.5
         비고 1 초과율 = (배출농도 − 배출허용기준농도) ÷ 배출허용기준농도 × 100
         비고 2~4 지역 구분 — Ⅰ 주거·상업·취락지구·택지개발지구 / Ⅱ 공업지역·개발진흥지구(관광·휴양 제외)·
         수산자원보호구역·국가·일반·도시첨단산업단지·전원개발사업구역 / Ⅲ 녹지·관리·농림·자연환경보전지역·관광·휴양개발진흥지구
       별표 5 일일 기준초과배출량 및 일일유량의 산정방법 —
         황산화물 ×10^-6×64÷22.4, 먼지 ×10^-6, 질소산화물 ×10^-6×46÷22.4, 암모니아 ×10^-6×17÷22.4,
         황화수소 ×10^-6×34÷22.4, 이황화탄소 ×10^-6×76÷22.4, 불소화물 ×10^-6×19÷22.4,
         염화수소 ×10^-6×36.5÷22.4, 시안화수소 ×10^-6×27÷22.4
         비고 1 초과농도 = 배출농도 − 배출허용기준농도
         비고 2 특정대기유해물질(불소화물·염화수소·시안화수소)은 소수점 이하 넷째 자리, 일반오염물질은 첫째 자리
         비고 3 먼지 농도 단위 ㎎/S㎥, 그 밖의 오염물질 ppm
         일일유량 = 측정유량(㎥/h) × 일일조업시간(최근 조업 30일 평균, 시간)
       별표 5의2 초과배출량공제분 = (배출허용기준농도 − 3개월간 평균배출농도) × 3개월간 평균배출유량
     · 「대기환경보전법 시행규칙」 [시행 2026. 12. 22.] [기후에너지환경부령 제76호, 2026. 12. 10., 일부개정]
       제48조① 납부통지서(별지 제16호서식)에 배출부과금 산정명세서(대기, 별지 제17호서식) 첨부, ③ 조정신청서 별지 제19호서식,
       제49조 개선완료일
     · 「2025년도 가격변동지수 및 2026년도 부과금(과징금) 산정지수」 [기후에너지환경부고시 제2025-58호, 2025. 12. 12., 시행 2026. 1. 1.]
       ① 2025년도 대기배출부과금 가격변동지수 1.0155 ④ 2026년도 대기 초과배출부과금 부과금산정지수 6.8876
     · 환경부고시 제2024-280호(2025년 대기 초과배출부과금 6.7825 · 2024년도 가격변동지수 1.0207)
     · 환경부고시 제2024-4호(2024년 대기 초과배출부과금 6.6451 · 2023년도 가격변동지수 1.0319)
     · 「배출부과금 사무처리규정」 [시행 2025. 11. 11.] [기후에너지환경부훈령 제4호]
       제1조 목적(물환경보전법 제41조·대기환경보전법 제35조 배출부과금), 제8조① 10원 미만 단수 미계산
       ② 고지할 부과금·가산금·체납처분비 합계 3천원 미만 전액 미계산, 제12조① 가산금 100분의 3 ② 국가·지자체 면제,
       제13조① 중가산금 1일 10만분의 22·60개월 상한 ② 체납 부과금 100만원 미만 미징수 ③ 국가·지자체 면제,
       제14조 독촉(15일 내·10일 이내)
     · 「지방세징수법」 제30조(가산금 100분의 3)·제31조(중가산금 1개월 1만분의 75·60개월 한도·고지서별 30만원 미만 제외)
       — 법 제35조⑥ 준용 조문(참고)
     · 목포시 법령해석 — LNG 등 시행령 제32조②에 따른 기본부과금 면제에 초과부과금은 포함되지 않음
     · 이 계산기는 참고값을 산정한다. 실제 부과액은 관할 시·도지사(또는 유역환경청·지방환경청) 고지서가 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcAirExcessCharge = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    cutUnit: 10,                 // 10원 미만 절사 — 배출부과금 사무처리규정 제8조①
    minNotice: 3000,             // 3천원 미만 징수 면제 — 법 제35조의2③ · 사무처리규정 제8조②
    surchargeRate: 0.03,         // 가산금 100분의 3 — 사무처리규정 제12조① (법 제35조⑤⑥)
    middleRatePerDay: 0.00022,   // 중가산금 1일 10만분의 22 — 사무처리규정 제13조①
    middleMin: 1000000,          // 체납 부과금 100만원 미만 중가산금 미징수 — 제13조②
    middleMaxDays: 1825,         // 60개월 상한(5년 = 1,825일 기준) — 제13조①
    noticeDeadlineDays: 30,      // 납부기간 — 납부통지서 발급일부터 30일 — 시행령 제33조②
    adjustDays: 60,              // 조정신청 — 통지서 받은 날부터 60일 — 시행령 제35조②
    adjustReplyDays: 30,         // 조정신청 처리 — 30일 이내 — 시행령 제35조③
    violationRate: 0.05,         // 위반횟수별 부과계수 — 처음 1.05, 다음 위반부터 직전 계수 × 1.05 — 제26조②
    violationCap: 10,            // 법 제35조④ 10배 범위 상한 — 계수 10을 넘지 않음
    maxViolations: 10,           // 입력 상한(법정 상한 아님 — 10회차 1.628895)
    specificDigits: 4,           // 특정대기유해물질 일일 기준초과배출량 소수점 자리 — 별표 5 비고 2
    generalDigits: 1,            // 일반오염물질 — 별표 5 비고 2
    ppmVolume: 22.4              // 표준상태(0℃, 1기압) 기체 1몰 부피 22.4 L — 별표 5
  };

  // 초과부과금 부과 대상 대기오염물질 9종 — 시행령 제23조② · 별표 4 · 별표 5
  // group: 'general' 일반오염물질(소수점 1자리) / 'specific' 특정대기유해물질(소수점 4자리)
  // mol: 0이면 먼지(㎎/S㎥, ×10^-6만), 그 밖은 ppm ×10^-6 × mol ÷ 22.4
  var POLLUTANTS = [
    { key: 'sox', name: '황산화물', label: '황산화물(SOx)', short: '황산화물', unit: 500, group: 'general', concUnit: 'ppm', mol: 64,
      basis: '별표 4 — 황산화물 1kg당 500원 · ppm · 일일유량 × 초과농도 × 10⁻⁶ × 64 ÷ 22.4 (별표 5)' },
    { key: 'dust', name: '먼지', label: '먼지', short: '먼지', unit: 770, group: 'general', concUnit: '㎎/S㎥', mol: 0,
      basis: '별표 4 — 먼지 1kg당 770원 · ㎎/S㎥ · 일일유량 × 초과농도 × 10⁻⁶ (별표 5)' },
    { key: 'nox', name: '질소산화물', label: '질소산화물(NOx)', short: '질소산화물', unit: 2130, group: 'general', concUnit: 'ppm', mol: 46,
      basis: '별표 4 — 질소산화물 1kg당 2,130원(2020. 1. 1. 시행) · ppm · 일일유량 × 초과농도 × 10⁻⁶ × 46 ÷ 22.4 (별표 5)' },
    { key: 'nh3', name: '암모니아', label: '암모니아(NH₃)', short: '암모니아', unit: 1400, group: 'general', concUnit: 'ppm', mol: 17,
      basis: '별표 4 — 암모니아 1kg당 1,400원 · ppm · 일일유량 × 초과농도 × 10⁻⁶ × 17 ÷ 22.4 (별표 5)' },
    { key: 'h2s', name: '황화수소', label: '황화수소(H₂S)', short: '황화수소', unit: 6000, group: 'general', concUnit: 'ppm', mol: 34,
      basis: '별표 4 — 황화수소 1kg당 6,000원 · ppm · 일일유량 × 초과농도 × 10⁻⁶ × 34 ÷ 22.4 (별표 5)' },
    { key: 'cs2', name: '이황화탄소', label: '이황화탄소(CS₂)', short: '이황화탄소', unit: 1600, group: 'general', concUnit: 'ppm', mol: 76,
      basis: '별표 4 — 이황화탄소 1kg당 1,600원 · ppm · 일일유량 × 초과농도 × 10⁻⁶ × 76 ÷ 22.4 (별표 5)' },
    { key: 'f', name: '불소화물', label: '불소화물 — 특정대기유해물질', short: '불소화물', unit: 2300, group: 'specific', concUnit: 'ppm', mol: 19,
      basis: '별표 4 — 불소화물 1kg당 2,300원 · 특정대기유해물질 · ppm · 일일유량 × 초과농도 × 10⁻⁶ × 19 ÷ 22.4 (별표 5)' },
    { key: 'hcl', name: '염화수소', label: '염화수소 — 특정대기유해물질', short: '염화수소', unit: 7400, group: 'specific', concUnit: 'ppm', mol: 36.5,
      basis: '별표 4 — 염화수소 1kg당 7,400원 · 특정대기유해물질 · ppm · 일일유량 × 초과농도 × 10⁻⁶ × 36.5 ÷ 22.4 (별표 5)' },
    { key: 'hcn', name: '시안화수소', label: '시안화수소 — 특정대기유해물질', short: '시안화수소', unit: 7300, group: 'specific', concUnit: 'ppm', mol: 27,
      basis: '별표 4 — 시안화수소 1kg당 7,300원 · 특정대기유해물질 · ppm · 일일유량 × 초과농도 × 10⁻⁶ × 27 ÷ 22.4 (별표 5)' }
  ];
  var POLL_BY_KEY = {};
  for (var pi = 0; pi < POLLUTANTS.length; pi++) POLL_BY_KEY[POLLUTANTS[pi].key] = POLLUTANTS[pi];

  // 연도별 대기 초과배출부과금 부과금산정지수 — 시행령 제26조① · 매년 고시
  var INDEX_YEARS = {
    '2026': { year: 2026, index: 6.8876, priceIndex: 1.0155, priceIndexYear: 2025,
              notice: '기후에너지환경부고시 제2025-58호(2025. 12. 12., 시행 2026. 1. 1.)' },
    '2025': { year: 2025, index: 6.7825, priceIndex: 1.0207, priceIndexYear: 2024,
              notice: '환경부고시 제2024-280호(2024. 12. 27., 시행 2025. 1. 1.)' },
    '2024': { year: 2024, index: 6.6451, priceIndex: 1.0319, priceIndexYear: 2023,
              notice: '환경부고시 제2024-4호(2024. 1. 3.)' }
  };
  var YEAR_ORDER = ['2026', '2025', '2024'];

  // 배출허용기준 초과율별 부과계수 — 시행령 별표 4 (8구간 · 9종 공통)
  var RATE_BRACKETS = [
    { min: 0,   max: 20,  coef: 1.2,  label: '20% 미만' },
    { min: 20,  max: 40,  coef: 1.56, label: '20% 이상 40% 미만' },
    { min: 40,  max: 80,  coef: 1.92, label: '40% 이상 80% 미만' },
    { min: 80,  max: 100, coef: 2.28, label: '80% 이상 100% 미만' },
    { min: 100, max: 200, coef: 3.0,  label: '100% 이상 200% 미만' },
    { min: 200, max: 300, coef: 4.2,  label: '200% 이상 300% 미만' },
    { min: 300, max: 400, coef: 4.8,  label: '300% 이상 400% 미만' },
    { min: 400, max: null, coef: 5.4, label: '400% 이상' }
  ];

  // 지역별 부과계수 — 시행령 별표 4 (초과부과금 · 기본부과금 별표 7과 다름)
  var REGIONS = {
    I:   { key: 'I',   label: 'Ⅰ지역 — 주거지역·상업지역·취락지구·택지개발지구', coef: 2.0,
           short: 'Ⅰ지역', note: '별표 4 비고 2 — 주거지역·상업지역·취락지구·택지개발지구' },
    II:  { key: 'II',  label: 'Ⅱ지역 — 공업지역·개발진흥지구(관광·휴양 제외)·수산자원보호구역·산업단지·전원개발사업구역', coef: 1.0,
           short: 'Ⅱ지역', note: '별표 4 비고 3 — 공업지역·개발진흥지구(관광·휴양 제외)·수산자원보호구역·국가·일반·도시첨단산업단지·전원개발사업구역' },
    III: { key: 'III', label: 'Ⅲ지역 — 녹지지역·관리지역·농림지역·자연환경보전지역·관광·휴양개발진흥지구', coef: 1.5,
           short: 'Ⅲ지역', note: '별표 4 비고 4 — 녹지지역·관리지역·농림지역·자연환경보전지역·관광·휴양개발진흥지구' }
  };
  var REGION_ORDER = ['I', 'II', 'III'];

  function n(v) {
    var x = Number(v);
    return isFinite(x) ? x : 0;
  }
  function floor10(x) {
    if (!(x > 0)) return 0;
    return Math.floor(x / 10 + 1e-9) * 10;
  }
  function roundTo(x, d) {
    if (!isFinite(x)) return 0;
    var p = Math.pow(10, d);
    var eps = x >= 0 ? 1e-9 : -1e-9;
    return Math.round(x * p + eps) / p;
  }
  function round6(x) { return roundTo(x, 6); }
  function pct(x) { return Math.round((Number(x) || 0) * 100) / 100; }
  function pct4(x) { return Math.round((Number(x) || 0) * 10000) / 10000; }
  function comma(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmtNum(x) {
    var r = Math.round((Number(x) || 0) * 10000) / 10000;
    if (Math.abs(r - Math.round(r)) < 1e-9) return comma(Math.round(r));
    var p = r.toFixed(4).replace(/0+$/, '').replace(/\.$/, '').split('.');
    return comma(p[0]) + '.' + p[1];
  }
  function fmtCoef(x) { var v = Number(x) || 0; return String(Math.round(v * 1000) / 1000); }

  function bracketOf(p) {
    if (!(p > 0)) return null;
    for (var i = 0; i < RATE_BRACKETS.length; i++) {
      var b = RATE_BRACKETS[i];
      if (b.max == null || p < b.max) return b;
    }
    return RATE_BRACKETS[RATE_BRACKETS.length - 1];
  }

  // 위반횟수별 부과계수 — 시행령 제26조②: 처음 위반 1.05, 2차 이상은 직전 계수 × 1.05 (1.05^회차)
  // 법 제35조④의 10배 범위 상한 — 계수가 10을 넘지 않음
  function violCoefFor(count) {
    var c = Math.floor(n(count));
    if (c < 1) c = 1;
    if (c >= 48) return RULES.violationCap;
    var v = round6(Math.pow(1 + RULES.violationRate, c));
    return v > RULES.violationCap ? RULES.violationCap : v;
  }

  function pollutantList() {
    return POLLUTANTS.map(function (p) {
      return { key: p.key, name: p.name, label: p.label, short: p.short, unit: p.unit, group: p.group,
               concUnit: p.concUnit, mol: p.mol, specific: p.group === 'specific', basis: p.basis };
    });
  }
  function regionList() {
    return REGION_ORDER.map(function (k) { var r = REGIONS[k]; return { key: r.key, label: r.label, short: r.short, coef: r.coef, note: r.note }; });
  }
  function bracketList() {
    return RATE_BRACKETS.map(function (b) { return { min: b.min, max: b.max, coef: b.coef, label: b.label }; });
  }
  function yearList() {
    return YEAR_ORDER.map(function (k) {
      var y = INDEX_YEARS[k];
      return { key: k, year: y.year, index: y.index, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear, notice: y.notice };
    });
  }

  function resolveYear(inp) {
    var key = inp.yearIdx == null ? '2026' : String(inp.yearIdx);
    if (key === 'custom') {
      var idx = n(inp.customIndex);
      if (!(idx > 0)) return { error: '산정지수를 0보다 큰 값으로 입력하세요.' };
      return { key: 'custom', year: null, index: idx, notice: '직접 입력', priceIndex: null, priceIndexYear: null };
    }
    if (!INDEX_YEARS[key]) key = '2026';
    var y = INDEX_YEARS[key];
    return { key: key, year: y.year, index: y.index, notice: y.notice, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear };
  }

  // 별표 5 — 일일 기준초과배출량(kg/일): 일일유량 × 초과농도 × 10⁻⁶ (× mol ÷ 22.4)
  function dailyExcessRaw(dailyFlow, excessConc, poll) {
    var base = dailyFlow * excessConc * 1e-6;
    if (poll.mol > 0) return base * poll.mol / RULES.ppmVolume;
    return base;
  }

  function buildChecks(ctx) {
    var checks = [];
    var isSelf = ctx.mode === 'self';
    var y = ctx.yr;
    var poll = ctx.poll;

    checks.push({ label: '부과 구분', detail: isSelf
      ? '법 제35조②2호 초과부과금 — 시행령 제24조①1호(제21조④ 개선계획서를 제출하고 개선하는 경우). 초과율별·위반횟수별 부과계수를 적용하지 않고 지역별 부과계수·연도별 부과금산정지수까지만 곱합니다.'
      : '법 제35조②2호 초과부과금 — 시행령 제24조①2호(제1호 외의 경우: 개선명령 등 행정처분을 받은 경우 등). 초과율별·위반횟수별 부과계수를 모두 적용합니다.',
      badge: isSelf ? '개선계획서(제24조①1호)' : '일반(제24조①2호)' });

    checks.push({ label: '대기오염물질 · 1kg당 부과금액',
      detail: poll.label + ' → ' + comma(poll.unit) + '원/kg' + (poll.group === 'specific' ? ' · 특정대기유해물질(별표 5 비고 2 — 소수점 4자리)' : ' · 일반오염물질(별표 5 비고 2 — 소수점 1자리)') + ' (' + poll.basis + ')',
      badge: '별표 4' });

    if (ctx.noCharge) {
      checks.push({ label: '기준초과배출량', detail: '배출농도 ' + fmtNum(ctx.concOut) + poll.concUnit + ' ≤ 배출허용기준농도 ' + fmtNum(ctx.concStd) + poll.concUnit + ' — 배출허용기준을 초과하지 않아 초과부과금 부과 대상이 아닙니다(법 제35조②2호).', badge: '대상 아님' });
    } else if (ctx.amountMode === 'kg') {
      checks.push({ label: '기준초과배출량', detail: '직접 입력 ' + fmtNum(ctx.excessKg) + 'kg — 배출허용기준을 초과한 오염물질배출량(시행령 제25조①)', badge: '직접 입력' });
      checks.push({ label: '배출허용기준 초과율', detail: '직접 입력 ' + pct(ctx.pctRaw) + '% = (배출농도 − 배출허용기준농도) ÷ 배출허용기준농도 × 100 (별표 4 비고 1)', badge: '직접 입력' });
    } else {
      checks.push({ label: '일일유량', detail: '측정유량 ' + fmtNum(ctx.flow) + '㎥/h × 일일조업시간 ' + fmtNum(ctx.hours) + '시간 = ' + fmtNum(ctx.dailyFlow) + '㎥/일 (별표 5 — 일일조업시간은 측정 전 최근 조업 30일 평균)', badge: '별표 5' });
      var conv = poll.mol > 0
        ? ' × 10⁻⁶ × ' + poll.mol + ' ÷ 22.4'
        : ' × 10⁻⁶';
      checks.push({ label: '일일 기준초과배출량', detail: '일일유량 ' + fmtNum(ctx.dailyFlow) + '㎥/일 × 초과농도 ' + fmtNum(ctx.concOut - ctx.concStd) + poll.concUnit + conv + ' = ' + fmtNum(ctx.dailyRaw) + 'kg/일 → 소수점 ' + ctx.roundDigits + '자리 ' + fmtNum(ctx.dailyExcess) + 'kg/일 (별표 5)', badge: '산출' });
      checks.push({ label: '기준초과배출량', detail: fmtNum(ctx.dailyExcess) + 'kg/일 × 배출기간 ' + fmtNum(ctx.days) + '일 = ' + fmtNum(ctx.excessKg) + 'kg (시행령 제25조①·⑥ 첫날 산입)', badge: '기준초과배출량' });
      checks.push({ label: '배출허용기준 초과율', detail: '(' + fmtNum(ctx.concOut) + ' − ' + fmtNum(ctx.concStd) + ') ÷ ' + fmtNum(ctx.concStd) + ' × 100 = ' + pct4(ctx.pctRaw) + '% (별표 4 비고 1)', badge: '초과율' });
    }

    if (!ctx.noCharge) {
      if (isSelf) {
        checks.push({ label: '배출허용기준초과율별 부과계수', detail: '개선계획서 제출·개선(시행령 제24조①1호) — 적용하지 않습니다(초과율 ' + pct4(ctx.pctRaw) + '%, 구간 ' + ctx.bracketLabel + ' → ' + fmtCoef(ctx.bracketCoef) + ' 미적용).', badge: '미적용' });
      } else {
        checks.push({ label: '배출허용기준초과율별 부과계수', detail: '초과율 ' + pct4(ctx.pctRaw) + '% → ' + ctx.bracketLabel + ' → ' + fmtCoef(ctx.bracketCoef) + ' (별표 4)', badge: '별표 4' });
      }
      checks.push({ label: '지역별 부과계수', detail: ctx.region.label + ' → ' + fmtCoef(ctx.region.coef) + ' (' + ctx.region.note + ')', badge: '별표 4' });
      if (isSelf) {
        checks.push({ label: '위반횟수별 부과계수', detail: '개선계획서 제출·개선(시행령 제24조①1호) — 적용하지 않습니다.', badge: '미적용' });
      } else {
        checks.push({ label: '위반횟수별 부과계수', detail: '처음 위반 1.05, 다음 위반부터 직전 계수 × 1.05 (시행령 제26조②) → ' + ctx.violationCount + '회차 = 1.05^' + ctx.violationCount + ' = ' + fmtNum(ctx.violCoef), badge: '제26조②' });
      }
    }

    checks.push({ label: '연도별 부과금산정지수', detail: y.index + ' — ' + y.notice + (y.priceIndex ? ' (전년도 가격변동지수 ' + y.priceIndex + ')' : ''), badge: y.key === 'custom' ? '직접 입력' : (y.key + '년') });

    if (ctx.noCharge) {
      checks.push({ label: '산정 결과', detail: '초과부과금 0원 — 부과 대상 아님', badge: '0원' });
    } else {
      var formula;
      if (isSelf) {
        formula = fmtNum(ctx.excessKg) + 'kg × ' + comma(poll.unit) + '원 × ' + y.index + ' × ' + fmtCoef(ctx.region.coef) + '(지역) = ' + fmtNum(ctx.baseRaw) + '원 (초과율별·위반횟수별 부과계수 미적용)';
      } else {
        formula = fmtNum(ctx.excessKg) + 'kg × ' + comma(poll.unit) + '원 × ' + y.index + ' × ' + fmtCoef(ctx.region.coef) + '(지역) × ' + fmtNum(ctx.bracketCoef) + '(초과율) × ' + fmtNum(ctx.violCoef) + '(위반횟수) = ' + fmtNum(ctx.baseRaw) + '원';
      }
      checks.push({ label: '산정 금액', detail: formula, badge: '산정' });
    }

    checks.push({ label: '10원 미만 절사', detail: ctx.chargeBeforeSmallExempt > 0 ? comma(Math.round(ctx.baseRaw)) + '원 → ' + comma(ctx.chargeBeforeSmallExempt) + '원 (배출부과금 사무처리규정 제8조①)' : '0원', badge: '절사' });
    checks.push({ label: '3천원 미만 징수 면제', detail: ctx.smallExempt ? comma(ctx.chargeBeforeSmallExempt) + '원 < 3,000원 → 전액 면제(법 제35조의2③ · 사무처리규정 제8조②)' : (ctx.chargeBeforeSmallExempt > 0 ? comma(ctx.chargeBeforeSmallExempt) + '원 ≥ 3,000원 → 해당 없음' : '부과금 없음'), badge: ctx.smallExempt ? '면제' : '해당 없음' });
    if (ctx.overdueDays > 0 && !ctx.noCharge) {
      checks.push({ label: '가산금 (100분의 3)', detail: '납부기한 경과 ' + ctx.overdueDays + '일 → ' + comma(ctx.charge) + '원 × 3% = ' + comma(ctx.surcharge) + '원 (사무처리규정 제12조①)', badge: '가산금' });
      checks.push({ label: '중가산금 (1일 10만분의 22)', detail: ctx.middleApplied ? '체납 부과금 ' + comma(ctx.charge) + '원(100만원 이상) × 0.022% × ' + ctx.overdueDays + '일 = ' + comma(ctx.middle) + '원 (제13조①)' : '체납 부과금 ' + comma(ctx.charge) + '원 < 100만원 → 중가산금 미징수(제13조②)', badge: ctx.middleApplied ? '중가산금' : '미징수' });
    } else {
      checks.push({ label: '가산금·중가산금', detail: '납부기한 경과 일수 0일 — 납기 내 납부로 가산금 없음 (사무처리규정 제12조·제13조)', badge: '해당 없음' });
    }
    checks.push({ label: '납부통지·납부기간', detail: '초과부과금은 부과사유가 발생한 때 납부통지(자동측정자료 30분 평균치 초과는 매 반기 종료일부터 60일 이내) · 납부기간은 납부통지서 발급일부터 30일(시행령 제33조①②). 자동측정사업장의 초과부과금은 반기별 부과(제27조·별표 6).', badge: '제33조' });
    return checks;
  }

  function buildWarnings(ctx) {
    var w = [];
    var isSelf = ctx.mode === 'self';

    if (isSelf) {
      w.push({ label: '개선계획서 제출·개선 — 제24조①1호', detail: '시행령 제24조①1호는 제21조④에 따른 개선계획서를 제출하고 개선하는 경우에 초과율별·위반횟수별 부과계수를 적용하지 않고 「단가 × 기준초과배출량 × 지역별 부과계수 × 연도별 부과금산정지수」로 계산합니다. 제21조④ 개선계획서는 법 제33조 개선명령을 받지 않은 사업자가 배출시설·방지시설을 개선·변경·점검·보수하거나 돌발 사고·단전·단수·천재지변으로 적정 운영이 곤란한 경우에 제출할 수 있습니다. 개선명령을 받은 뒤 제21조①에 따라 내는 개선계획서는 이 호가 아니라 제2호(통상 산식)에 해당합니다. 배출기간은 명시된 부적정 운영 개시일부터 개선기간 만료일까지입니다(제25조①1호).' });
    } else if (ctx.violationCount > 1) {
      w.push({ label: '위반횟수 ' + ctx.violationCount + '회차 — 1.05배 누적', detail: '시행령 제26조②: 처음 위반 1.05, 2차 이상 위반은 직전 부과계수에 1.05를 곱합니다(1.05^n). ③ 위반횟수는 배출허용기준을 초과하여 부과금 부과대상 오염물질을 배출하고 법 제33조·제34조·제36조①·제38조에 따른 개선명령·조업정지명령·허가취소·사용중지명령·폐쇄명령을 받은 횟수로, 사업장의 배출구별로 위반행위가 있었던 날 이전 최근 2년을 단위로 산정합니다. ④ 자동측정사업장은 30분 평균치가 배출허용기준을 초과하는 횟수(24시간 이내 2회 이상 초과하면 1회, 개선기간 중 1회)로 배출구마다 오염물질별 3개월 단위로 산정합니다. 법 제35조④는 초과부과금을 본문 산정기준 금액의 10배 범위에서 가중하며, 부과계수가 10을 넘지 않도록 계산했습니다.' });
    }

    if (ctx.amountMode !== 'kg' && !ctx.noCharge) {
      w.push({ label: '일일 기준초과배출량 자리수 — 별표 5 비고 2', detail: (ctx.poll.group === 'specific' ? '특정대기유해물질(불소화물·염화수소·시안화수소)에 해당하므로 일일 기준초과배출량을 소수점 이하 넷째 자리까지 계산했습니다.' : '일반오염물질(황산화물·먼지·질소산화물·암모니아·황화수소·이황화탄소)이므로 일일 기준초과배출량을 소수점 이하 첫째 자리까지 계산했습니다.') + ' 먼지의 농도 단위는 표준상태(0℃, 1기압) ㎎/S㎥이고 그 밖의 오염물질은 ppm입니다(비고 3). 일일유량 = 측정유량(㎥/h) × 일일조업시간(측정 전 최근 조업 30일 동안의 평균, 시간)입니다(별표 5 제2호).' });
    }

    w.push(
      { label: '배출허용기준농도 확인', detail: '배출허용기준은 「대기환경보전법 시행규칙」 별표 8 대기오염물질의 배출허용기준을 적용합니다(대상 사업장·시설·지역 구분에 따라 다름). 실제 적용 기준은 관할 기관이 확인합니다.' },
      { label: '자동측정사업장(TMS) — 30분 평균치', detail: '시행령 제25조① 단서: 굴뚝 자동측정기기를 설치하여 굴뚝 원격감시체계 관제센터로 자동 전송하는 자동측정사업장은 30분 평균치가 배출허용기준을 초과한 30분마다 초과농도(30분 평균치 − 배출허용기준농도) × 해당 30분 배출유량으로 초과배출량을 산정하여 반기별로 합산합니다. 자동측정사업장의 초과부과금은 반기별 부과(제27조·별표 6)이고, 위반횟수도 제26조④의 방식으로 셉니다. 이 계산기는 입력한 평균농도·측정유량·조업시간·기간 기준의 참고값입니다.' },
      { label: '배출기간 — 첫날 산입', detail: '배출기간은 일수로 표시하며 「민법」에 따르되 첫날을 산입합니다(시행령 제25조⑥). 제21조④ 개선계획서는 부적정 운영 개시일부터 개선기간 만료일까지(①1호), 행정처분을 받은 경우는 초과 배출되기 시작한 날(모르면 채취일)부터 개선명령등의 이행완료 예정일·허가취소일까지(①2호), 그 밖은 초과 확인 채취일부터 기준 이내 확인 채취일까지(①3호)입니다.' },
      { label: '초과배출량 공제 — 자동측정사업장', detail: '시행령 제25조⑤: 자동측정사업장의 기본부과금 대상 오염물질(황산화물·먼지·질소산화물)에 대한 초과배출량을 산정할 때 배출허용기준을 초과한 날 이전 3개월간 평균배출농도가 배출허용기준의 30% 미만이면 별표 5의2 초과배출량공제분 = (배출허용기준농도 − 3개월간 평균배출농도) × 3개월간 평균배출유량을 공제합니다. 이 계산기는 공제분을 반영하지 않습니다.' },
      { label: '면제·감면은 기본부과금 한정', detail: '법 제35조의2①의 부과 제외(저황 연료·LNG·LPG·최적방지시설·군사시설 등)와 시행령 제32조의 면제는 기본부과금으로 한정됩니다. 법령해석(목포시)도 LNG 연료 기본부과금 면제에 배출허용기준을 초과하여 배출하는 경우의 초과부과금은 포함되지 않는다고 봅니다. 법 제35조의2②의 감면 사유는 관할 기관이 따로 판단합니다.' },
      { label: '기본배출부과금과 별도', detail: '배출허용기준 이하로 배출하면 기본배출부과금(법 제35조②1호)이 반기별로 부과됩니다. 초과부과금은 배출허용기준을 초과한 경우에 부과되며 두 부과금이 함께 나올 수 있습니다(대기 기본배출부과금 계산기 참고).' },
      { label: '조정·조정신청·징수유예', detail: '부과 후 개선·명령 이행으로 배출기간이 달라지거나 재점검 결과 배출량이 다르면 조정합니다(시행령 제34조). 납부통지서를 받은 날부터 60일 이내 조정을 신청할 수 있고 30일 이내 처리 결과를 통지하며, 조정신청은 납부기간에 영향을 미치지 않습니다(제35조). 초과부과금의 징수유예는 유예한 날의 다음 날부터 2년 이내·분할납부 12회 이내, 연장은 3년 이내·18회 이내입니다(제36조).' },
      { label: '10원 미만 절사 · 3천원 미만 징수 면제', detail: '배출부과금 사무처리규정 제8조: 부과금·가산금을 부과할 때 10원 미만 단수는 계산하지 않고(①), 고지할 부과금·가산금·체납처분비 합계액이 3천원 미만이면 전액 계산하지 않습니다(②). 법 제35조의2③도 징수할 금액이 3천원 미만이면 징수하지 않습니다.' },
      { label: '가산금·중가산금 — 국가·지방자치단체 면제', detail: '가산금 3%와 중가산금 1일 10만분의 22(사무처리규정 제12조·제13조)는 국가와 지방자치단체에 대해서는 징수하지 않습니다(제12조②·제13조③). 법 제35조⑥은 지방세징수법 제30조·제31조(가산금 3%, 중가산금 1개월 0.75%, 고지서별 30만원 미만 제외, 60개월 한도)를 준용합니다. 납부기한 경과 후 15일 내 독촉장을 발부하며(제14조) 납부하지 않으면 국세 체납처분의 예 등에 따라 징수합니다(법 제35조⑨).' },
      { label: '실제 금액은 관할 고지서가 우선', detail: '초과부과금은 기후에너지환경부장관 또는 시·도지사가 부과·징수하며(법 제35조①, 시행령 제33조), 실제 부과액은 납부통지서와 배출부과금 산정명세서(시행규칙 별지 제17호서식)가 우선합니다. 이 계산기는 참고값입니다.' }
    );
    return w;
  }

  function assemble(ctx) {
    var y = ctx.yr;
    var isSelf = ctx.mode === 'self';
    var poll = ctx.poll;
    var bracket = ctx.bracket;
    var bracketCoef = bracket ? bracket.coef : 0;

    var baseRaw, chargeBeforeSmallExempt, smallExempt, charge;

    if (ctx.noCharge) {
      baseRaw = 0; chargeBeforeSmallExempt = 0; smallExempt = false; charge = 0;
    } else {
      if (isSelf) {
        baseRaw = ctx.excessKg * poll.unit * y.index * ctx.region.coef;
      } else {
        baseRaw = ctx.excessKg * poll.unit * y.index * ctx.region.coef * bracketCoef * ctx.violCoef;
      }
      chargeBeforeSmallExempt = floor10(baseRaw);
      smallExempt = chargeBeforeSmallExempt > 0 && chargeBeforeSmallExempt < RULES.minNotice;
      charge = smallExempt ? 0 : chargeBeforeSmallExempt;
    }

    var surcharge = 0, middle = 0, middleApplied = false;
    if (charge > 0 && ctx.overdueDays > 0) {
      surcharge = floor10(charge * RULES.surchargeRate);
      if (charge >= RULES.middleMin) {
        middleApplied = true;
        middle = floor10(charge * RULES.middleRatePerDay * ctx.overdueDays);
      }
    }
    var dueTotal = charge + surcharge + middle;

    function amountFor(pollUnit, regionCoef, brCoef, vCoef) {
      if (ctx.noCharge) return 0;
      if (isSelf) return floor10(ctx.excessKg * pollUnit * y.index * regionCoef);
      return floor10(ctx.excessKg * pollUnit * y.index * regionCoef * brCoef * vCoef);
    }

    // 표 — 초과율 구간별 민감도(일반 모드 8구간)
    var bracketTable = [];
    if (!isSelf && !ctx.noCharge) {
      bracketTable = RATE_BRACKETS.map(function (b) {
        var amt = amountFor(poll.unit, ctx.region.coef, b.coef, ctx.violCoef);
        return {
          label: b.label, min: b.min, max: b.max, coef: b.coef,
          charge: amt, selected: !!bracket && bracket.min === b.min
        };
      });
    }

    // 표 — 지역별 비교(3행)
    var regionTable = [];
    if (!ctx.noCharge) {
      regionTable = REGION_ORDER.map(function (k) {
        var r = REGIONS[k];
        var amt = amountFor(poll.unit, r.coef, bracketCoef, ctx.violCoef);
        return { key: r.key, label: r.label, short: r.short, coef: r.coef, charge: amt, selected: r.key === ctx.region.key };
      });
    }

    // 표 — 위반횟수 1~5회차 누적 계수(일반 모드)
    var countTable = [];
    if (!isSelf && !ctx.noCharge) {
      for (var c = 1; c <= 5; c++) {
        var vc2 = violCoefFor(c);
        countTable.push({ count: c, violCoef: vc2, charge: amountFor(poll.unit, ctx.region.coef, bracketCoef, vc2), selected: c === ctx.violationCount });
      }
    }

    // 표 — 연도별 산정지수 비교(3행)
    var yearTable = YEAR_ORDER.map(function (k) {
      var yy = INDEX_YEARS[k];
      var amt3;
      if (ctx.noCharge) amt3 = 0;
      else if (isSelf) amt3 = floor10(ctx.excessKg * poll.unit * yy.index * ctx.region.coef);
      else amt3 = floor10(ctx.excessKg * poll.unit * yy.index * ctx.region.coef * bracketCoef * ctx.violCoef);
      return {
        year: yy.year, index: yy.index, notice: yy.notice, priceIndex: yy.priceIndex, priceIndexYear: yy.priceIndexYear,
        charge: amt3, selected: y.key === k
      };
    });

    // 표 — 오염물질 9종 단가 비교(같은 기준초과배출량 기준)
    var pollutantTable = [];
    if (!ctx.noCharge) {
      pollutantTable = POLLUTANTS.map(function (p) {
        var amt4 = isSelf
          ? floor10(ctx.excessKg * p.unit * y.index * ctx.region.coef)
          : floor10(ctx.excessKg * p.unit * y.index * ctx.region.coef * bracketCoef * ctx.violCoef);
        return { key: p.key, label: p.label, short: p.short, unit: p.unit, group: p.group, concUnit: p.concUnit, mol: p.mol,
                 charge: amt4, selected: p.key === poll.key };
      });
    }

    var out = {
      ok: true, mode: ctx.mode, amountMode: ctx.amountMode,
      poll: { key: poll.key, name: poll.name, label: poll.label, short: poll.short, unit: poll.unit, group: poll.group,
              concUnit: poll.concUnit, mol: poll.mol, specific: poll.group === 'specific', basis: poll.basis },
      region: { key: ctx.region.key, label: ctx.region.label, short: ctx.region.short, coef: ctx.region.coef, note: ctx.region.note },
      regionKey: ctx.region.key, regionLabel: ctx.region.label, regionShort: ctx.region.short, regionCoef: ctx.region.coef, regionNote: ctx.region.note,
      yr: { key: y.key, year: y.year, index: y.index, notice: y.notice, priceIndex: y.priceIndex },
      pollutantKey: poll.key, pollutantLabel: poll.label, pollutantShort: poll.short, pollutantUnit: poll.unit,
      pollutantGroup: poll.group, pollutantSpecific: poll.group === 'specific', pollutantConcUnit: poll.concUnit, pollutantMol: poll.mol,
      concOut: ctx.concOut, concStd: ctx.concStd, flow: ctx.flow, hours: ctx.hours, days: ctx.days,
      dailyFlow: ctx.dailyFlow, dailyRaw: ctx.dailyRaw, dailyExcess: ctx.dailyExcess, roundDigits: ctx.roundDigits,
      excessKg: ctx.excessKg,
      pctRaw: ctx.pctRaw == null ? null : pct4(ctx.pctRaw), pct: ctx.pctRaw == null ? null : pct(ctx.pctRaw),
      noCharge: ctx.noCharge, bracket: bracket ? { min: bracket.min, max: bracket.max, coef: bracket.coef } : null,
      bracketLabel: bracket ? bracket.label : (isSelf ? '개선계획서 제출 — 미적용' : '해당 없음'),
      bracketCoef: bracketCoef,
      rateCoef: isSelf ? 1 : bracketCoef,
      violationCount: ctx.violationCount, violCoef: ctx.violCoef, violationCapApplied: ctx.violCoef >= RULES.violationCap,
      selfPlan: isSelf, special: isSelf,
      yearKey: y.key, year: y.year, index: y.index, indexNotice: y.notice, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear,
      baseRaw: baseRaw, chargeBeforeSmallExempt: chargeBeforeSmallExempt,
      smallExempt: smallExempt, charge: charge,
      overdueDays: ctx.overdueDays, overdueCapped: ctx.overdueCapped, surcharge: surcharge,
      middleApplied: middleApplied, middle: middle, dueTotal: dueTotal,
      surchargeRate: RULES.surchargeRate, middleRatePerDay: RULES.middleRatePerDay,
      bracketTable: bracketTable, regionTable: regionTable, countTable: countTable, yearTable: yearTable, pollutantTable: pollutantTable,
      tableNotes: {
        checksCaption: '적용 기준 확인 — 대기환경보전법 제35조 · 시행령 제23조~제27조·제33조~제36조 · 별표 4·5 · 사무처리규정 제8조·제12조·제13조 (2026-12-27 원문 대조)',
        bracketCaption: '배출허용기준 초과율 구간별 민감도 — 시행령 별표 4 8구간 (다른 입력은 그대로)',
        regionCaption: '지역별 부과계수 비교 — 시행령 별표 4 (Ⅰ지역 2 · Ⅱ지역 1 · Ⅲ지역 1.5)',
        countCaption: '위반횟수별 누적 부과계수 1~5회차 — 시행령 제26조② (처음 1.05, 다음 위반부터 직전 계수 × 1.05)',
        yearCaption: '연도별 대기 초과배출부과금 산정지수 비교 — 시행령 제26조① · 기후에너지환경부고시 제2025-58호(2026)·환경부고시 제2024-280호(2025)·제2024-4호(2024)',
        pollutantCaption: '오염물질 9종 단가 비교 — 같은 기준초과배출량·초과율·지역·위반횟수 기준 (오염물질별 배출량은 따로 산정)'
      }
    };
    out.checks = buildChecks(out);
    out.warnings = buildWarnings(out);
    return out;
  }

  function compute(inp) {
    inp = inp || {};
    var mode = inp.mode === 'self' ? 'self' : 'general';
    var errors = [];

    var pollKey = inp.pollutant && POLL_BY_KEY[inp.pollutant] ? inp.pollutant : 'dust';
    var poll = POLL_BY_KEY[pollKey];
    var roundDigits = poll.group === 'specific' ? RULES.specificDigits : RULES.generalDigits;

    var yr = resolveYear(inp);
    if (yr.error) errors.push(yr.error);

    var violationCount = Math.floor(n(inp.violationCount));
    if (violationCount < 1) violationCount = 1;
    var vcTooBig = false;
    if (violationCount > RULES.maxViolations) { violationCount = RULES.maxViolations; vcTooBig = true; }

    var overdueDays = Math.floor(n(inp.overdueDays));
    if (overdueDays < 0) errors.push('납부기한 경과 일수는 0 이상으로 입력하세요.');
    var overdueCapped = false;
    if (overdueDays > RULES.middleMaxDays) { overdueDays = RULES.middleMaxDays; overdueCapped = true; }

    var amountMode = inp.amountMode === 'kg' ? 'kg' : 'conc';

    var concOut = 0, concStd = 0, flow = 0, hours = 0, days = 0;
    var dailyFlow = 0, dailyRaw = 0, dailyExcess = 0, excessKg = 0, pctRaw = null, noCharge = false;

    var regionKey = inp.region && REGIONS[inp.region] ? inp.region : 'III';
    var region = REGIONS[regionKey];

    if (amountMode === 'kg') {
      excessKg = n(inp.excessKg);
      pctRaw = n(inp.ratePct);
      if (!(excessKg > 0)) errors.push('기준초과배출량을 0보다 크게 입력하세요. (kg)');
      if (!(pctRaw > 0)) errors.push('배출허용기준 초과율을 0보다 크게 입력하세요. (%)');
    } else {
      concOut = n(inp.concOut); concStd = n(inp.concStd); flow = n(inp.flow); hours = n(inp.hours); days = Math.floor(n(inp.days));
      if (concOut < 0) errors.push('배출농도는 0 이상으로 입력하세요. (' + poll.concUnit + ')');
      if (!(concStd > 0)) errors.push('배출허용기준농도를 0보다 크게 입력하세요. (' + poll.concUnit + ')');
      if (!(flow > 0)) errors.push('측정유량을 0보다 크게 입력하세요. (㎥/h)');
      if (!(hours > 0)) errors.push('일일조업시간을 0보다 크게 입력하세요. (시간)');
      if (!(days > 0)) errors.push('배출기간(일수)을 0보다 큰 정수로 입력하세요. (일)');
      if (concStd > 0 && concOut >= 0 && flow > 0 && hours > 0 && days > 0) {
        pctRaw = (concOut - concStd) / concStd * 100;
        if (!(pctRaw > 0)) {
          noCharge = true;
          dailyFlow = 0; dailyRaw = 0; dailyExcess = 0; excessKg = 0;
        } else {
          dailyFlow = flow * hours;
          dailyRaw = dailyExcessRaw(dailyFlow, concOut - concStd, poll);
          dailyExcess = roundTo(dailyRaw, roundDigits);
          excessKg = round6(dailyExcess * days);
        }
      }
    }
    if (errors.length) return { ok: false, errors: errors, mode: mode, amountMode: amountMode };

    var bracket = bracketOf(pctRaw);
    var violCoef = mode === 'self' ? 1 : violCoefFor(violationCount);

    return assemble({
      mode: mode, amountMode: amountMode, poll: poll, roundDigits: roundDigits,
      yr: yr, region: region, violationCount: violationCount, violCoef: violCoef, bracket: bracket,
      concOut: concOut, concStd: concStd, flow: flow, hours: hours, days: days,
      dailyFlow: dailyFlow, dailyRaw: dailyRaw, dailyExcess: dailyExcess, excessKg: excessKg,
      pctRaw: pctRaw, noCharge: noCharge, overdueDays: overdueDays, overdueCapped: overdueCapped
    });
  }

  return {
    compute: compute,
    RULES: RULES,
    POLLUTANTS: POLLUTANTS,
    INDEX_YEARS: INDEX_YEARS,
    YEAR_ORDER: YEAR_ORDER,
    RATE_BRACKETS: RATE_BRACKETS,
    REGIONS: REGIONS,
    REGION_ORDER: REGION_ORDER,
    bracketOf: bracketOf,
    violCoefFor: violCoefFor,
    pollutantList: pollutantList,
    regionList: regionList,
    bracketList: bracketList,
    yearList: yearList,
    floor10: floor10
  };
});
