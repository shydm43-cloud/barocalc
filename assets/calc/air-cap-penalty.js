/* 대기 총량초과과징금 계산 엔진 — 2026-12-27 기준.
   근거 (원문 대조, 2026-12-27):
     · 「대기관리권역의 대기환경개선에 관한 특별법」 [시행 2025. 10. 1.] [법률 제21065호, 2025. 10. 1., 타법개정]
       제17조① 배출허용총량을 할당받은 사업자(총량관리사업자), ④ 해당 연도 배출허용총량 초과 배출 금지
       제22조① 총량관리사업자가 할당받은 배출허용총량을 초과하여 총량관리대상 오염물질을 배출하면
         기후에너지환경부장관이 총량초과과징금(이하 "과징금")을 부과·징수할 수 있음
       ② 과징금을 부과할 때 「대기환경보전법」 제35조에 따른 배출부과금이 부과된 경우에는 그에 해당하는 금액을 감액하여야 함
       ③ 납부기한까지 내지 아니하면 가산금 징수, ④ 가산금에 관하여는 「국세기본법」 제47조의4를 준용(이 경우 "국세"는 "과징금"으로 봄)
       ⑤ 과징금·가산금은 환경개선특별회계 세입, ⑥ 시·도지사 위임 시 징수비용 지급(특별회계 설치 시 50% 이내 사업비),
       ⑦ 미납 시 국세 체납처분의 예 또는 「지방행정제재·부과금의 징수 등에 관한 법률」에 따라 징수
       제23조① 과징금 = 배출허용총량 초과배출량 × 오염물질 1킬로그램당 부과금액 × 지역별 부과계수 × 연도별 과징금 산정지수
         × 배출허용총량 초과율별 부과계수 × 위반횟수별 부과계수
       ② 1kg당 부과금액·지역별·초과율별·위반횟수별 부과계수는 시행령 별표 6
       ③ 연도별 과징금 산정지수 = 전년도 과징금 산정지수 × 기후에너지환경부장관이 고시하는 가격변동지수
       제25조①2호 자발적 협약 이행 시 전년도에 할당된 배출허용총량보다 더 줄인 양에 해당하는 금액 감액 가능
       제21조②·제26조 · 별표 5 다음 연도 배출허용총량 감량(초과배출량 × 위반횟수별 위반계수 1회 0.0·2회 1.0·3회 1.2·4회 1.5)
     · 「대기관리권역의 대기환경개선에 관한 특별법 시행령」 [시행 2026. 7. 1.] [대통령령 제36423호, 2026. 6. 23., 타법개정]
       제28조 과징금의 산정기준 → 별표 6
       제29조① 과징금은 부과사유가 발생한 날부터 60일 이내에 납부통지, ② 납부기간은 납부통지서를 발급한 날부터 30일
       제23조①① 총량관리사업자에게 「대기환경보전법」 제35조②1호 기본부과금을 면제(할당받은 오염물질별)
       제35조①7호 법 제22조① 과징금·제3항 가산금의 부과·징수 권한을 시·도지사에 위임
       별표 6 과징금의 산정기준(제28조 관련)
         — 오염물질 3종(황산화물·질소산화물·먼지) 1킬로그램당 부과금액 = 「대기환경보전법 시행령」 별표 4의
           해당 오염물질 1킬로그램당 부과금액의 5배
           (황산화물 500×5 = 2,500원 · 질소산화물 2,130×5 = 10,650원 · 먼지 770×5 = 3,850원)
         — 지역별 부과계수 Ⅰ지역 2 · Ⅱ지역 1 · Ⅲ지역 1.5
         — 배출허용총량 초과율별 부과계수 8구간
           2% 미만 1.20 / 2% 이상 4% 미만 1.45 / 4% 이상 8% 미만 1.70 / 8% 이상 10% 미만 2.00 /
           10% 이상 20% 미만 2.50 / 20% 이상 30% 미만 3.50 / 30% 이상 40% 미만 5.00 / 40% 이상 7.00
         — 위반횟수별 부과계수 1회 1.0 / 2회 1.2 / 3회 1.4 / 4회 1.6 / 5회 1.8
         비고 1 배출허용총량 초과율(%) = (연간 배출량 − 배출허용총량) ÷ 배출허용총량 × 100
         비고 2 위반횟수는 법 제17조①에 따른 연도별 배출허용총량이 할당된 기간 동안 연도별 배출허용총량을 초과하여
           오염물질을 배출한 누적 횟수
         비고 3 Ⅰ·Ⅱ·Ⅲ지역 구분은 「대기환경보전법 시행령」 별표 4 비고 2부터 4까지의 규정에 따름
     · 「대기관리권역의 대기환경개선에 관한 특별법 시행규칙」 [시행 2026. 6. 22.] [기후에너지환경부령 제42호]
       제23조 총량초과과징금 납부통지서(별지 제6호서식)에 총량초과과징금 산정명세서(별지 제7호서식)를 첨부하여 통지
       별지 제7호서식 가산금: 총량초과과징금 × 3/100, 납기 후 부과금: 총량초과과징금 + 가산금
     · 「2025년도 가격변동지수 및 2026년도 부과금(과징금) 산정지수」 [기후에너지환경부고시 제2025-58호, 2025. 12. 12., 시행 2026. 1. 1.]
       ① 2025년도 수질배출부과금, 대기배출부과금 및 대기총량초과과징금의 가격변동지수 1.0155
       ⑤ 2026년도 대기 총량초과과징금 과징금산정지수 1.7480
     · 환경부고시 제2024-280호(2024. 12. 27., 시행 2025. 1. 1.) 2024년도 가격변동지수 1.0207 → 2025년 지수 1.7213(1.6864 × 1.0207 = 1.72131…, 1.7480 ÷ 1.0155로도 확인)
     · 환경부고시 제2024-4호(2024. 1. 3.) ⑤ 2024년도 대기 총량초과과징금 과징금산정지수 1.6864 (2023년도 가격변동지수 1.0319)
     · 「국세기본법」 [시행 2026. 10. 2.] [법률 제21987호] 제47조의4(납부지연가산세) — 법 제22조④ 준용
       ①1호 미납 세액 × 법정납부기한 다음 날부터 납부고지일(납부 전 납부 시 납부일) 전날까지의 기간 × 1일 10만분의 22
       ①1호의2(2026. 1. 1. 신설) 지정납부기한까지 납부하지 아니한 세액 × 지정납부기한 다음 날부터 납부일 전날까지 경과한 개월 수 × 월 1만분의 67
       ①3호 법정납부기한까지 납부하여야 할 세액 중 지정납부기한까지 납부하지 아니한 세액 × 100분의 3
       ①4호 독촉 비용, ⑦ 5년 상한, ⑧ 납부고지서별·세목별 세액 150만원 미만이면 ①1호의2·②2호의2·④호 미적용
       시행령 제27조의4① "대통령령으로 정하는 이자율" 1일 10만분의 22, ② 월 1만분의 67
     · 「국고금 관리법」 [시행 2026. 1. 2.] [법률 제21065호] 제47조① 국고금의 수입 또는 지출에서 10원 미만의 끝수는
       계산하지 아니하고, 전액이 10원 미만일 때에도 그 전액을 계산하지 아니함
     · 「대기환경보전법 시행령」 [시행 2026. 12. 22.] [대통령령 제36958호] 별표 4 — 황산화물 500·먼지 770·질소산화물 2,130원/kg
       (질소산화물은 부칙(대통령령 제29452호) 제2조에 따라 2020년 1,490원·2021년 1,810원, 2022년 1월 1일부터 2,130원)
     · 「사업장 대기오염물질 총량관리제도 업무편람」(기후에너지환경부·한국환경공단, 2026. 6.) 186~188쪽 —
       오염물질 1kg당 부과금액 = 「대기환경보전법 시행령」 별표 4의 해당 오염물질 1kg당 부과금액의 5배,
       부과사유가 발생한 날 = 배출량이 확정된 날(이의신청 기간 포함), 총량초과과징금과 초과부과금 비교표
     · 이 계산기는 참고값을 산정한다. 실제 부과액은 관할 기관(기후에너지환경부장관·시·도지사)의 납부통지서와
       총량초과과징금 산정명세서(시행규칙 별지 제7호서식)가 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcAirCapPenalty = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    cutUnit: 10,              // 10원 미만 끝수 계산하지 않음 — 국고금 관리법 제47조①
    surchargeRate: 0.03,      // 가산금 100분의 3 — 국세기본법 제47조의4①3호 · 시행규칙 별지 제7호서식
    dailyRate: 0.00022,       // 납부지연가산금 1일 10만분의 22 — 국세기본법 제47조의4①1호 · 시행령 제27조의4①
    maxDays: 1825,            // 5년 상한 — 국세기본법 제47조의4⑦
    monthlyRate: 0.0067,      // 월 1만분의 67 — 국세기본법 제47조의4①1호의2 (2026. 1. 1. 신설, 참고)
    monthlyMin: 1500000,      // 150만원 미만 ①1호의2 미적용 — 국세기본법 제47조의4⑧
    maxViolations: 5,         // 별표 6 위반횟수별 부과계수 1회~5회 (할당기간 5년의 연도별 초과 누적)
    multiplier: 5,            // 별표 6 — 대기환경보전법 시행령 별표 4 1kg당 부과금액의 5배
    noticeDeadlineDays: 60,   // 부과사유가 발생한 날부터 60일 이내 납부통지 — 시행령 제29조①
    payPeriodDays: 30         // 납부통지서 발급일부터 30일 — 시행령 제29조②
  };

  // 총량관리대상 오염물질 3종 — 시행령 별표 6 (1kg당 부과금액 = 대기환경보전법 시행령 별표 4의 5배)
  var POLLUTANTS = [
    { key: 'sox', name: '황산화물', label: '황산화물(SOx)', short: '황산화물', baseUnit: 500, unit: 2500,
      basis: '별표 6 — 「대기환경보전법 시행령」 별표 4 황산화물 500원/kg × 5 = 2,500원/kg' },
    { key: 'nox', name: '질소산화물', label: '질소산화물(NOx)', short: '질소산화물', baseUnit: 2130, unit: 10650,
      basis: '별표 6 — 「대기환경보전법 시행령」 별표 4 질소산화물 2,130원/kg × 5 = 10,650원/kg (부칙 제2조: 2020년 1,490·2021년 1,810원 → 2022. 1. 1.부터 2,130원)' },
    { key: 'dust', name: '먼지', label: '먼지', short: '먼지', baseUnit: 770, unit: 3850,
      basis: '별표 6 — 「대기환경보전법 시행령」 별표 4 먼지 770원/kg × 5 = 3,850원/kg' }
  ];
  var POLL_BY_KEY = {};
  for (var pi = 0; pi < POLLUTANTS.length; pi++) POLL_BY_KEY[POLLUTANTS[pi].key] = POLLUTANTS[pi];

  // 연도별 대기 총량초과과징금 과징금산정지수 — 법 제23조③ · 매년 고시
  var INDEX_YEARS = {
    '2026': { year: 2026, index: 1.7480, priceIndex: 1.0155, priceIndexYear: 2025,
              notice: '기후에너지환경부고시 제2025-58호(2025. 12. 12., 시행 2026. 1. 1.) ⑤' },
    '2025': { year: 2025, index: 1.7213, priceIndex: 1.0207, priceIndexYear: 2024,
              notice: '환경부고시 제2024-280호(2024. 12. 27., 시행 2025. 1. 1.) — 2024년도 가격변동지수 1.0207 반영(1.6864 × 1.0207 = 1.7213)' },
    '2024': { year: 2024, index: 1.6864, priceIndex: 1.0319, priceIndexYear: 2023,
              notice: '환경부고시 제2024-4호(2024. 1. 3.) ⑤' }
  };
  var YEAR_ORDER = ['2026', '2025', '2024'];

  // 배출허용총량 초과율별 부과계수 — 시행령 별표 6 (8구간 · 3종 공통)
  var RATE_BRACKETS = [
    { min: 0,  max: 2,    coef: 1.20, label: '2% 미만' },
    { min: 2,  max: 4,    coef: 1.45, label: '2% 이상 4% 미만' },
    { min: 4,  max: 8,    coef: 1.70, label: '4% 이상 8% 미만' },
    { min: 8,  max: 10,   coef: 2.00, label: '8% 이상 10% 미만' },
    { min: 10, max: 20,   coef: 2.50, label: '10% 이상 20% 미만' },
    { min: 20, max: 30,   coef: 3.50, label: '20% 이상 30% 미만' },
    { min: 30, max: 40,   coef: 5.00, label: '30% 이상 40% 미만' },
    { min: 40, max: null, coef: 7.00, label: '40% 이상' }
  ];

  // 지역별 부과계수 — 시행령 별표 6 (비고 3: 대기환경보전법 시행령 별표 4 비고 2~4의 구분)
  var REGIONS = {
    I:   { key: 'I',   label: 'Ⅰ지역 — 주거지역·상업지역·취락지구·택지개발지구', coef: 2.0,
           short: 'Ⅰ지역', note: '별표 6 비고 3 · 대기환경보전법 시행령 별표 4 비고 2 — 주거지역·상업지역·취락지구·택지개발지구' },
    II:  { key: 'II',  label: 'Ⅱ지역 — 공업지역·개발진흥지구(관광·휴양 제외)·수산자원보호구역·산업단지·전원개발사업구역', coef: 1.0,
           short: 'Ⅱ지역', note: '별표 6 비고 3 · 대기환경보전법 시행령 별표 4 비고 3 — 공업지역·개발진흥지구(관광·휴양 제외)·수산자원보호구역·국가·일반·도시첨단산업단지·전원개발사업구역' },
    III: { key: 'III', label: 'Ⅲ지역 — 녹지지역·관리지역·농림지역·자연환경보전지역·관광·휴양개발진흥지구', coef: 1.5,
           short: 'Ⅲ지역', note: '별표 6 비고 3 · 대기환경보전법 시행령 별표 4 비고 4 — 녹지지역·관리지역·농림지역·자연환경보전지역·관광·휴양개발진흥지구' }
  };
  var REGION_ORDER = ['I', 'II', 'III'];

  // 위반횟수별 부과계수 — 시행령 별표 6: 1회 1.0, 2회 1.2, 3회 1.4, 4회 1.6, 5회 1.8
  var VIOL_COEFS = [1.0, 1.2, 1.4, 1.6, 1.8];

  function n(v) {
    var x = Number(v);
    return isFinite(x) ? x : 0;
  }
  function floor10(x) {
    if (!(x > 0)) return 0;
    // 부동소수점 곱셈 오차(예: 977,350,500이 977,350,499.9999999로 계산)가 10원 절사에서 금액을 떨어뜨리지 않게 1e-6원을 더한다.
    return Math.floor((x + 1e-6) / 10) * 10;
  }
  function roundTo(x, d) {
    if (!isFinite(x)) return 0;
    var p = Math.pow(10, d);
    var eps = x >= 0 ? 1e-9 : -1e-9;
    return Math.round(x * p + eps) / p;
  }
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

  // 위반횟수별 부과계수 — 시행령 별표 6 (1회 1.0 → 5회 1.8). 입력 상한 5회.
  function violCoefFor(count) {
    var c = Math.floor(n(count));
    if (c < 1) c = 1;
    if (c > RULES.maxViolations) c = RULES.maxViolations;
    return VIOL_COEFS[c - 1];
  }

  function pollutantList() {
    return POLLUTANTS.map(function (p) {
      return { key: p.key, name: p.name, label: p.label, short: p.short, baseUnit: p.baseUnit, unit: p.unit, basis: p.basis };
    });
  }
  function regionList() {
    return REGION_ORDER.map(function (k) { var r = REGIONS[k]; return { key: r.key, label: r.label, short: r.short, coef: r.coef, note: r.note }; });
  }
  function bracketList() {
    return RATE_BRACKETS.map(function (b) { return { min: b.min, max: b.max, coef: b.coef, label: b.label }; });
  }
  function violList() {
    return VIOL_COEFS.map(function (c, i) { return { count: i + 1, coef: c }; });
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
      if (!(idx > 0)) return { error: '과징금산정지수를 0보다 큰 값으로 입력하세요.' };
      return { key: 'custom', year: null, index: idx, notice: '직접 입력', priceIndex: null, priceIndexYear: null };
    }
    if (!INDEX_YEARS[key]) key = '2026';
    var y = INDEX_YEARS[key];
    return { key: key, year: y.year, index: y.index, notice: y.notice, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear };
  }

  function buildChecks(ctx) {
    var checks = [];
    var y = ctx.yr;
    var poll = ctx.poll;

    checks.push({ label: '부과 구분',
      detail: '대기관리권역법 제22조① 총량초과과징금 — 총량관리사업자가 제17조①에 따라 할당받은 배출허용총량을 초과하여 총량관리대상 오염물질(질소산화물·황산화물·먼지)을 배출한 경우 기후에너지환경부장관(권한 위임 시 시·도지사)이 부과·징수합니다.',
      badge: '법 제22조①' });

    checks.push({ label: '오염물질 · 1kg당 부과금액',
      detail: poll.label + ' → ' + comma(poll.unit) + '원/kg = 「대기환경보전법 시행령」 별표 4 ' + comma(poll.baseUnit) + '원/kg의 5배 (' + poll.basis + ')',
      badge: '별표 6' });

    if (ctx.noCharge) {
      checks.push({ label: '배출허용총량 초과 여부',
        detail: '연간 배출량 ' + fmtNum(ctx.emitted) + 'kg ≤ 배출허용총량 ' + fmtNum(ctx.allocated) + 'kg — 배출허용총량을 초과하지 않아 총량초과과징금 부과 대상이 아닙니다(법 제22조①).',
        badge: '대상 아님' });
    } else if (ctx.amountMode === 'kg') {
      checks.push({ label: '배출허용총량 초과배출량',
        detail: '직접 입력 ' + fmtNum(ctx.excessKg) + 'kg — 배출허용총량 초과배출량(배출량 − 배출허용총량, 시행규칙 별지 제7호서식)', badge: '직접 입력' });
      checks.push({ label: '배출허용총량 초과율',
        detail: '직접 입력 ' + pct4(ctx.pctRaw) + '% = (연간 배출량 − 배출허용총량) ÷ 배출허용총량 × 100 (별표 6 비고 1)', badge: '직접 입력' });
    } else {
      checks.push({ label: '배출허용총량 초과배출량',
        detail: '연간 배출량 ' + fmtNum(ctx.emitted) + 'kg − 배출허용총량 ' + fmtNum(ctx.allocated) + 'kg = ' + fmtNum(ctx.excessKg) + 'kg (양의 정수, 시행규칙 별지 제7호서식 · 업무편람 186쪽)',
        badge: '초과배출량' });
      checks.push({ label: '배출허용총량 초과율',
        detail: '(' + fmtNum(ctx.emitted) + ' − ' + fmtNum(ctx.allocated) + ') ÷ ' + fmtNum(ctx.allocated) + ' × 100 = ' + pct4(ctx.pctRaw) + '% (별표 6 비고 1)',
        badge: '초과율' });
    }

    if (!ctx.noCharge) {
      checks.push({ label: '배출허용총량 초과율별 부과계수',
        detail: '초과율 ' + pct4(ctx.pctRaw) + '% → ' + ctx.bracketLabel + ' → ' + fmtCoef(ctx.bracketCoef) + ' (시행령 별표 6)', badge: '별표 6' });
    }
    checks.push({ label: '지역별 부과계수',
      detail: ctx.region.label + ' → ' + fmtCoef(ctx.region.coef) + ' (' + ctx.region.note + ')', badge: '별표 6' });
    checks.push({ label: '위반횟수별 부과계수',
      detail: ctx.violationCount + '회차 → ' + fmtCoef(ctx.violCoef) + ' — 별표 6 비고 2: 법 제17조①에 따른 연도별 배출허용총량이 할당된 기간 동안 연도별 배출허용총량을 초과하여 오염물질을 배출한 누적 횟수(1회 1.0 · 2회 1.2 · 3회 1.4 · 4회 1.6 · 5회 1.8)',
      badge: '별표 6' });
    checks.push({ label: '연도별 과징금 산정지수',
      detail: y.index + ' — ' + y.notice + (y.priceIndex ? ' · 전년도 가격변동지수 ' + y.priceIndex : ''),
      badge: y.key === 'custom' ? '직접 입력' : (y.key + '년') });

    if (ctx.noCharge) {
      checks.push({ label: '산정 결과', detail: '총량초과과징금 0원 — 부과 대상 아님', badge: '0원' });
    } else {
      checks.push({ label: '산정 금액',
        detail: fmtNum(ctx.excessKg) + 'kg × ' + comma(poll.unit) + '원 × ' + y.index + ' × ' + fmtCoef(ctx.region.coef) + '(지역) × ' + fmtNum(ctx.bracketCoef) + '(초과율) × ' + fmtNum(ctx.violCoef) + '(위반횟수) = ' + fmtNum(ctx.grossRaw) + '원',
        badge: '산정' });
      checks.push({ label: '10원 미만 절사',
        detail: fmtNum(ctx.grossRaw) + '원 → ' + comma(ctx.gross) + '원 (국고금 관리법 제47조① — 10원 미만의 끝수는 계산하지 않음)',
        badge: '절사' });
      checks.push({ label: '감액 — 「대기환경보전법」 제35조 배출부과금',
        detail: ctx.deduction > 0
          ? (ctx.deductionCapped
              ? '배출부과금 부과액 ' + comma(ctx.deduction) + '원이 산정 과징금 ' + comma(ctx.gross) + '원을 넘어 감액 후 0원입니다(법 제22조②).'
              : '산정 과징금 ' + comma(ctx.gross) + '원 − 배출부과금 부과액 ' + comma(ctx.deduction) + '원 = ' + comma(ctx.chargeBeforeFloor) + '원 (법 제22조②)')
          : '감액 없음 — 배출부과금 부과액 0원 (배출부과금이 부과된 경우 그에 해당하는 금액을 감액, 법 제22조②)',
        badge: ctx.deduction > 0 ? '감액' : '해당 없음' });
      if (ctx.deduction > 0 && !ctx.deductionCapped) {
        checks.push({ label: '감액 후 10원 미만 절사',
          detail: comma(ctx.chargeBeforeFloor) + '원 → ' + comma(ctx.charge) + '원 (국고금 관리법 제47조①)', badge: '절사' });
      }
      checks.push({ label: '총량초과과징금 (납기 내)', detail: comma(ctx.charge) + '원', badge: '과징금' });
    }

    checks.push({ label: '3천원 미만 면제 여부',
      detail: '해당 규정 없음 — 총량초과과징금에는 「배출부과금 사무처리규정」 제8조②의 3천원 미만 면제 규정이 적용되지 않습니다. 국고금 관리법 제47조①의 10원 미만 끝수 계산만 적용합니다.',
      badge: '면제 없음' });

    if (ctx.overdueDays > 0 && ctx.charge > 0) {
      checks.push({ label: '가산금 (100분의 3)',
        detail: '납부기한 경과 ' + ctx.overdueDays + '일 → ' + comma(ctx.charge) + '원 × 3% = ' + comma(ctx.surcharge) + '원 (국세기본법 제47조의4①3호 · 법 제22조③④ 준용 · 시행규칙 별지 제7호서식 "총량초과과징금 × 3/100")',
        badge: '가산금' });
      checks.push({ label: '납부지연가산금 (1일 10만분의 22)',
        detail: comma(ctx.charge) + '원 × 0.022% × ' + ctx.overdueDays + '일 = ' + comma(ctx.lateFee) + '원 (국세기본법 제47조의4①1호 · 같은 법 시행령 제27조의4①)',
        badge: '납부지연' });
    } else {
      checks.push({ label: '가산금·납부지연가산금',
        detail: '납부기한 경과 일수 0일 — 납기 내 납부로 가산금 없음 (법 제22조③④ · 국세기본법 제47조의4)',
        badge: '해당 없음' });
    }
    checks.push({ label: '납부통지·납부기간',
      detail: '부과사유가 발생한 날(배출량이 확정된 날 — 이의신청 기간 포함)부터 60일 이내 납부통지 · 납부기간은 납부통지서를 발급한 날부터 30일 (시행령 제29조①②). 납부통지서(시행규칙 별지 제6호서식)에 총량초과과징금 산정명세서(별지 제7호서식)를 첨부합니다(시행규칙 제23조).',
      badge: '제29조' });
    return checks;
  }

  function buildWarnings(ctx) {
    var w = [];

    w.push(
      { label: '총량관리사업자만 해당', detail: '대기관리권역법 제17조①에 따라 사업장별·연도별로 배출허용총량을 할당받은 총량관리사업자(대기관리권역 내 총량관리 대상 사업장)만 대상입니다. 총량관리대상 오염물질은 질소산화물·황산화물·먼지 3종입니다. 배출허용총량의 이전(제20조)·이월·차입(제20조의2)·외부 감축활동 인정(제20조의3)·조정(제21조)이 있으면 조정된 할당량을 입력하세요.' },
      { label: '감액 — 「대기환경보전법」 제35조 배출부과금', detail: '법 제22조②: 과징금을 부과할 때 「대기환경보전법」 제35조에 따른 배출부과금(기본배출부과금·초과배출부과금)이 부과된 경우에는 그에 해당하는 금액을 감액하여야 합니다. 업무편람 197쪽(“초과부과금과 총량초과과징금을 모두 납부해야 하는지” 질문 10-4)도 “총량초과과징금을 부과할 때 배출부과금이 부과된 경우 그에 해당하는 금액을 감액한다”고 안내합니다. 대기 기본배출부과금(42호)·대기 초과배출부과금(48호) 계산기로 고지 금액을 확인해 입력하세요. 감액 범위·순서는 관할 기관의 산정명세서(시행규칙 별지 제7호서식)를 확인하세요.' },
      { label: '위반횟수 — 할당기간 5년의 연도별 초과 누적', detail: '시행령 별표 6 비고 2: 위반횟수는 법 제17조①에 따른 연도별 배출허용총량이 할당된 기간(5년) 동안 연도별 배출허용총량을 초과하여 오염물질을 배출한 누적 횟수입니다. 부과계수는 1회 1.0 · 2회 1.2 · 3회 1.4 · 4회 1.6 · 5회 1.8이며, 별표 6은 5회까지 정하고 있습니다. 이 계산기는 5회를 넘는 입력을 5회(1.8)로 맞춥니다. 오염물질별로 따로 셉니다.' },
      { label: '배출허용총량 초과율 — 비고 1', detail: '배출허용총량 초과율(%) = (연간 배출량 − 배출허용총량) ÷ 배출허용총량 × 100 (별표 6 비고 1). 8구간은 2% 미만 1.20 · 2~4% 1.45 · 4~8% 1.70 · 8~10% 2.00 · 10~20% 2.50 · 20~30% 3.50 · 30~40% 5.00 · 40% 이상 7.00입니다. 경계값(예: 정확히 10%)은 상위 구간의 “이상”에 들어갑니다.' },
      { label: '1kg당 부과금액은 대기 초과배출부과금의 5배', detail: '시행령 별표 6: 오염물질 1킬로그램당 부과금액은 「대기환경보전법 시행령」 별표 4의 해당 오염물질 1킬로그램당 부과금액의 5배입니다(황산화물 500×5 = 2,500원 · 질소산화물 2,130×5 = 10,650원 · 먼지 770×5 = 3,850원). 질소산화물은 대기환경보전법 시행령 부칙(대통령령 제29452호) 제2조에 따라 2020년 1,490원·2021년 1,810원을 거쳐 2022년 1월 1일부터 2,130원이 적용되므로 5배는 10,650원입니다. 업무편람 186쪽도 같은 방식을 안내합니다.' },
      { label: '지역 구분 — 대기 초과부과금과 같은 Ⅰ·Ⅱ·Ⅲ지역', detail: '시행령 별표 6 비고 3: Ⅰ지역(2.0)·Ⅱ지역(1.0)·Ⅲ지역(1.5) 구분은 「대기환경보전법 시행령」 별표 4 비고 2부터 4까지의 규정에 따릅니다. 대기 초과배출부과금과 지역 구분·계수가 같고, 대기 기본배출부과금(별표 7: Ⅰ 1.5·Ⅱ 0.5·Ⅲ 1.0)과는 다릅니다.' },
      { label: '10원 미만 절사 — 3천원 미만 면제는 없음', detail: '국고금 관리법 제47조①: 국고금의 수입에서 10원 미만의 끝수는 계산하지 아니하고, 전액이 10원 미만일 때에도 그 전액을 계산하지 않습니다. 반면 「배출부과금 사무처리규정」 제8조②의 3천원 미만 면제는 배출부과금(물환경보전법·대기환경보전법 제35조)에 적용되는 규정이고, 대기관리권역법에는 같은 면제 조항이 없습니다(오염총량초과과징금 사무처리규정 제6조②도 삭제).' },
      { label: '가산금 — 국세기본법 제47조의4 준용', detail: '법 제22조③④: 납부기한까지 내지 아니하면 가산금을 징수하고, 가산금에 관하여는 「국세기본법」 제47조의4를 준용합니다(이 경우 "국세"는 "과징금"). 이 계산기는 시행규칙 별지 제7호서식의 “가산금 = 총량초과과징금 × 3/100”(국세기본법 제47조의4①3호)과 같은 조 제1항제1호의 1일 10만분의 22(같은 법 시행령 제27조의4①)를 기간 일수만큼 곱해 단순 계산합니다. 2026년 1월 1일 신설된 제47조의4①1호의2(지정납부기한 경과 후 매 1개월 월 1만분의 67, 납부고지서별 세액 150만원 미만이면 미적용 — ⑧)와 제1항제4호(독촉 비용), ⑦의 5년 상한은 반영하지 않았습니다. 실제 가산금은 관할 기관의 고지서를 확인하세요.' },
      { label: '납부통지 60일 · 납부기간 30일', detail: '시행령 제29조①: 총량초과과징금은 부과사유가 발생한 날부터 60일 이내에 납부통지해야 합니다. 부과사유가 발생한 날은 배출량이 확정된 날(이의신청 기간 포함)입니다(업무편람 188쪽). ② 납부기간은 납부통지서를 발급한 날부터 30일입니다. 기후에너지환경부장관은 법 제44조·시행령 제35조①7호에 따라 과징금과 가산금의 부과·징수 권한을 시·도지사에게 위임합니다.' },
      { label: '다음 연도 배출허용총량 감량 — 별개 제재', detail: '법 제21조②·시행령 제26조: 배출허용총량을 초과한 경우에는 그 초과배출량의 2배 범위에서 다음 연도의 배출허용총량을 줄일 수 있으며, 시행령 제26조는 초과배출량에 별표 5의 위반횟수별 위반계수(1회 0.0 · 2회 1.0 · 3회 1.2 · 4회 1.5)를 곱한 값을 다음 연도 배출허용총량에서 줄입니다. 과징금과 별개로 적용됩니다.' },
      { label: '자발적 협약 감액 — 법 제25조①2호', detail: '법 제25조①2호: 자발적 협약을 체결한 총량관리사업자가 협약을 이행하면 “과징금을 부과하는 경우 전년도에 할당된 배출허용총량보다 더 줄인 양에 해당하는 금액의 감액”을 받을 수 있습니다. 이 계산기는 이 감액을 자동으로 반영하지 않으므로 관할 기관이 안내한 금액을 감액 칸에 입력하세요.' },
      { label: '이의신청·행정심판·행정소송', detail: '납부통지서(시행규칙 별지 제6호서식) 안내: 통지서에 이의가 있는 경우 「행정기본법」 제36조에 따라 처분서를 받은 날부터 30일 이내에 이의신청을 할 수 있으며, 이의신청과 관계없이 통지서를 받은 날부터 90일 이내에 행정심판을 청구하거나 행정소송을 제기할 수 있습니다. 납부기한까지 내지 않으면 국세 체납처분의 예 또는 「지방행정제재·부과금의 징수 등에 관한 법률」에 따라 징수합니다(법 제22조⑦).' },
      { label: '실제 금액은 관할 고지서가 우선', detail: '실제 총량초과과징금은 기후에너지환경부장관(또는 시·도지사)의 납부통지서와 총량초과과징금 산정명세서(시행규칙 별지 제7호서식)가 우선합니다. 배출허용총량·연간 배출량(확정배출량)·지역 구분·위반횟수·산정지수·감액 입력값을 다시 확인하세요. 이 계산기는 참고값입니다.' }
    );
    return w;
  }

  function assemble(ctx) {
    var y = ctx.yr;
    var poll = ctx.poll;
    var bracket = ctx.bracket;
    var bracketCoef = bracket ? bracket.coef : 0;

    var grossRaw, gross, deductionApplied, deductionCapped, chargeBeforeFloor, charge;
    if (ctx.noCharge) {
      grossRaw = 0; gross = 0; deductionApplied = 0; deductionCapped = false; chargeBeforeFloor = 0; charge = 0;
    } else {
      grossRaw = ctx.excessKg * poll.unit * y.index * ctx.region.coef * bracketCoef * ctx.violCoef;
      gross = floor10(grossRaw);
      deductionCapped = ctx.deduction > gross;
      deductionApplied = Math.min(ctx.deduction, gross);
      chargeBeforeFloor = gross - deductionApplied;
      charge = floor10(chargeBeforeFloor);
    }

    var surcharge = 0, lateFee = 0;
    if (charge > 0 && ctx.overdueDays > 0) {
      surcharge = floor10(charge * RULES.surchargeRate);
      lateFee = floor10(charge * RULES.dailyRate * ctx.overdueDays);
    }
    var dueTotal = charge + surcharge + lateFee;

    function amountFor(pollUnit, regionCoef, brCoef, vCoef) {
      if (ctx.noCharge) return 0;
      var raw = ctx.excessKg * pollUnit * y.index * regionCoef * brCoef * vCoef;
      var g = floor10(raw);
      return floor10(Math.max(0, g - Math.min(ctx.deduction, g)));
    }

    // 표 — 초과율 구간별 민감도(8구간)
    var bracketTable = [];
    if (!ctx.noCharge) {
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

    // 표 — 위반횟수 1~5회차
    var countTable = [];
    if (!ctx.noCharge) {
      for (var c = 1; c <= RULES.maxViolations; c++) {
        var vc = violCoefFor(c);
        countTable.push({ count: c, violCoef: vc, charge: amountFor(poll.unit, ctx.region.coef, bracketCoef, vc), selected: c === ctx.violationCount });
      }
    }

    // 표 — 연도별 산정지수 비교(3행)
    var yearTable = YEAR_ORDER.map(function (k) {
      var yy = INDEX_YEARS[k];
      var amt3;
      if (ctx.noCharge) amt3 = 0;
      else {
        var gg = floor10(ctx.excessKg * poll.unit * yy.index * ctx.region.coef * bracketCoef * ctx.violCoef);
        amt3 = floor10(Math.max(0, gg - Math.min(ctx.deduction, gg)));
      }
      return {
        year: yy.year, index: yy.index, notice: yy.notice, priceIndex: yy.priceIndex, priceIndexYear: yy.priceIndexYear,
        charge: amt3, selected: y.key === k
      };
    });

    // 표 — 오염물질 3종 단가 비교(같은 초과배출량·초과율 기준)
    var pollutantTable = [];
    if (!ctx.noCharge) {
      pollutantTable = POLLUTANTS.map(function (p) {
        var g4 = floor10(ctx.excessKg * p.unit * y.index * ctx.region.coef * bracketCoef * ctx.violCoef);
        var amt4 = floor10(Math.max(0, g4 - Math.min(ctx.deduction, g4)));
        return { key: p.key, label: p.label, short: p.short, baseUnit: p.baseUnit, unit: p.unit,
                 charge: amt4, selected: p.key === poll.key };
      });
    }

    var out = {
      ok: true, amountMode: ctx.amountMode,
      poll: { key: poll.key, name: poll.name, label: poll.label, short: poll.short, baseUnit: poll.baseUnit, unit: poll.unit, basis: poll.basis },
      region: { key: ctx.region.key, label: ctx.region.label, short: ctx.region.short, coef: ctx.region.coef, note: ctx.region.note },
      regionKey: ctx.region.key, regionLabel: ctx.region.label, regionShort: ctx.region.short, regionCoef: ctx.region.coef, regionNote: ctx.region.note,
      yr: { key: y.key, year: y.year, index: y.index, notice: y.notice, priceIndex: y.priceIndex },
      pollutantKey: poll.key, pollutantLabel: poll.label, pollutantShort: poll.short,
      pollutantBaseUnit: poll.baseUnit, pollutantUnit: poll.unit, pollutantBasis: poll.basis,
      allocated: ctx.allocated, emitted: ctx.emitted, excessKg: ctx.excessKg,
      pctRaw: ctx.pctRaw == null ? null : pct4(ctx.pctRaw), pct: ctx.pctRaw == null ? null : pct(ctx.pctRaw),
      noCharge: ctx.noCharge, bracket: bracket ? { min: bracket.min, max: bracket.max, coef: bracket.coef } : null,
      bracketLabel: bracket ? bracket.label : '해당 없음',
      bracketCoef: bracketCoef,
      violationCount: ctx.violationCount, violCoef: ctx.violCoef, violationCapped: !!ctx.violationCapped,
      yearKey: y.key, year: y.year, index: y.index, indexNotice: y.notice, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear,
      grossRaw: grossRaw, gross: gross, deduction: ctx.deduction, deductionApplied: deductionApplied, deductionCapped: deductionCapped,
      chargeBeforeFloor: chargeBeforeFloor, charge: charge,
      overdueDays: ctx.overdueDays, overdueCapped: ctx.overdueCapped,
      surcharge: surcharge, lateFee: lateFee, dueTotal: dueTotal,
      surchargeRate: RULES.surchargeRate, dailyRate: RULES.dailyRate,
      bracketTable: bracketTable, regionTable: regionTable, countTable: countTable, yearTable: yearTable, pollutantTable: pollutantTable,
      tableNotes: {
        checksCaption: '적용 기준 확인 — 대기관리권역법 제22조·제23조 · 시행령 제28조·제29조·별표 6 · 시행규칙 제23조 · 국고금 관리법 제47조① · 국세기본법 제47조의4 (2026-12-27 원문 대조)',
        bracketCaption: '배출허용총량 초과율 구간별 민감도 — 시행령 별표 6 8구간 (다른 입력·감액은 그대로)',
        regionCaption: '지역별 부과계수 비교 — 시행령 별표 6 (Ⅰ지역 2 · Ⅱ지역 1 · Ⅲ지역 1.5)',
        countCaption: '위반횟수별 부과계수 1~5회차 — 시행령 별표 6 (1회 1.0 · 2회 1.2 · 3회 1.4 · 4회 1.6 · 5회 1.8)',
        yearCaption: '연도별 대기 총량초과과징금 과징금산정지수 비교 — 기후에너지환경부고시 제2025-58호(2026)·환경부고시 제2024-280호(2025)·제2024-4호(2024)',
        pollutantCaption: '오염물질 3종 단가 비교 — 같은 초과배출량·초과율·지역·위반횟수 기준 (오염물질별 배출량은 따로 산정)'
      }
    };
    out.checks = buildChecks(out);
    out.warnings = buildWarnings(out);
    return out;
  }

  function compute(inp) {
    inp = inp || {};
    var errors = [];
    var amountMode = inp.amountMode === 'kg' ? 'kg' : 'total';

    var pollKey = inp.pollutant && POLL_BY_KEY[inp.pollutant] ? inp.pollutant : 'nox';
    var poll = POLL_BY_KEY[pollKey];

    var yr = resolveYear(inp);
    if (yr.error) errors.push(yr.error);

    var violationCount = Math.floor(n(inp.violationCount));
    if (violationCount < 1) violationCount = 1;
    var violationCapped = false;
    if (violationCount > RULES.maxViolations) { violationCount = RULES.maxViolations; violationCapped = true; }

    var overdueDays = Math.floor(n(inp.overdueDays));
    if (overdueDays < 0) errors.push('납부기한 경과 일수는 0 이상으로 입력하세요.');
    var overdueCapped = false;
    if (overdueDays > RULES.maxDays) { overdueDays = RULES.maxDays; overdueCapped = true; }

    var deduction = n(inp.deduction);
    if (deduction < 0) errors.push('감액(배출부과금 부과액)은 0 이상으로 입력하세요.');

    var regionKey = inp.region && REGIONS[inp.region] ? inp.region : 'III';
    var region = REGIONS[regionKey];

    var allocated = 0, emitted = 0, excessKg = 0, pctRaw = null, noCharge = false;

    if (amountMode === 'kg') {
      excessKg = n(inp.excessKg);
      pctRaw = n(inp.ratePct);
      if (!(excessKg > 0)) errors.push('배출허용총량 초과배출량을 0보다 크게 입력하세요. (kg)');
      if (!(pctRaw > 0)) errors.push('배출허용총량 초과율을 0보다 크게 입력하세요. (%)');
    } else {
      allocated = n(inp.allocated);
      emitted = n(inp.emitted);
      if (!(allocated > 0)) errors.push('배출허용총량을 0보다 크게 입력하세요. (kg/년)');
      if (emitted < 0) errors.push('연간 배출량은 0 이상으로 입력하세요. (kg/년)');
      if (allocated > 0 && emitted >= 0) {
        excessKg = emitted - allocated;
        if (!(excessKg > 0)) {
          noCharge = true; excessKg = 0;
        } else {
          pctRaw = excessKg / allocated * 100;
        }
      }
    }
    if (errors.length) return { ok: false, errors: errors, amountMode: amountMode };

    var bracket = noCharge ? null : bracketOf(pctRaw);
    var violCoef = violCoefFor(violationCount);

    return assemble({
      amountMode: amountMode, poll: poll, yr: yr, region: region,
      violationCount: violationCount, violCoef: violCoef, violationCapped: violationCapped, bracket: bracket,
      allocated: allocated, emitted: emitted, excessKg: excessKg,
      pctRaw: pctRaw, noCharge: noCharge, deduction: deduction,
      overdueDays: overdueDays, overdueCapped: overdueCapped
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
    VIOL_COEFS: VIOL_COEFS,
    bracketOf: bracketOf,
    violCoefFor: violCoefFor,
    pollutantList: pollutantList,
    regionList: regionList,
    bracketList: bracketList,
    violList: violList,
    yearList: yearList,
    floor10: floor10
  };
});
