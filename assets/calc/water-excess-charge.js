/* 수질 초과배출부과금 계산 엔진 — 2026-12-26 기준.
   근거 (원문 대조, 2026-12-26):
     · 「물환경보전법」 [시행 2026. 2. 19.] [법률 제21368호, 2026. 2. 19., 일부개정]
       제41조①2호 가목(수질오염물질이 제32조 배출허용기준을 초과하여 배출되는 경우)·
       나목(수질오염물질이 공공수역에 배출되는 경우 — 폐수무방류배출시설로 한정),
       ④ 가산금, ⑤ 가산금에 국세기본법 제47조의4 준용, ⑥ 환경개선특별회계 세입, ⑧ 체납처분
     · 「물환경보전법 시행령」 [시행 2026. 3. 24.] [대통령령 제36220호, 2026. 3. 24., 타법개정]
       제45조① 초과배출부과금 = 기준초과배출량 × 수질오염물질 1킬로그램당 부과금액 × 연도별 부과금산정지수
         × 지역별 부과계수 × 배출허용기준초과율별 부과계수(나목은 유출계수·누출계수) × 배출허용기준 위반횟수별 부과계수
         + 제3항 각 호 금액. 단서: 가목에서 배출허용기준을 경미하게 초과하여 개선명령을 받지 아니한
         측정기기부착사업자등에게 부과하거나 제40조①2호에 따라 개선계획서를 제출하고 개선하는 사업자에게 부과하는 경우
         초과율별·위반횟수별 부과계수를 적용하지 아니하고 제3항1호 금액을 더하지 아니함.
       ② 제40조①1호 개선계획서 제출·개선 사업자는 개선명령을 받은 것으로 봄.
       ③1호 가목: 별표 13 제1종 400만원 · 제2종 300만원 · 제3종 200만원 · 제4종 100만원 · 제5종 50만원
       ③2호 나목: 500만원
       ④ 기준초과배출량: 가목 = 배출허용기준을 초과한 양, 나목 = 수질오염물질을 배출한 양
       ⑤ 별표 14(1kg당 부과금액·배출허용기준초과율별 부과계수·유출·누출계수·지역별 부과계수)
       ⑥ 공동방지시설은 사업장별로 산정하여 더한 금액, ⑦ TMS는 제41조⑤ 준용
       제46조 초과배출부과금 부과 대상 수질오염물질 19종
       제47조① 가목 기준초과배출량 = 일일기준초과배출량 × 배출기간 일수. TMS는 24시간 평균치 초과농도 × 평균배출유량.
         배출기간 1호(제40조①1호 개선계획서: 배출 시작일~가동중지일·위탁처리일·개선기간 만료일),
         2호(제40조①2호 개선계획서: 배출허용기준 초과일~개선기간 만료일),
         3호(그 밖: 배출 시작일·채취일~개선명령등 이행완료 예정일·허가취소일·위반행위 중지일)
       ② 일일기준초과배출량 = 배출허용기준 초과농도 × 측정유량에 따른 일일유량(kg)
       ③ 배출기간은 일수 표시, 「민법」을 따르되 첫날을 산입
       ④ 일일기준초과배출량·일일유량은 별표 15. 측정유량: 적산유량계 → 최근 조업 30일 평균유량 → 물 사용량에서 차감
       제48조① 나목 기준초과배출량 = 법 제38조② 위반으로 유출·누출된 양, 배출 시작일(모르면 채취일)~행위 중지일
       ② 일일기준초과배출량 = 배출농도 × 일일유량(kg), ③ 제47조③·④ 준용
       제49조① 연도별 부과금산정지수 = 전년도 산정지수 × 가격변동지수(매년 고시) ② 위반횟수별 부과계수 = 별표 16
       제53조①2호 초과배출부과금은 부과사유가 발생하였을 때 납부통지(단서: TMS는 분기별 합산 가능) ② 납부기간 30일
       제54조 조정, 제55조 조정신청(납부통지서 받은 날부터 60일, 30일 이내 처리), 제56조 징수유예·분할납부
       별표 13 사업장의 규모별 구분 — 1종 2,000㎥/일 이상, 2종 700~2,000, 3종 200~700, 4종 50~200, 5종 그 밖
       별표 14 초과부과금의 산정기준 — 19종 단가(유기물질 BOD/COD 250·TOC 450, 부유물질 250, 총질소·총인 500,
         크롬 75,000, 망간·아연 30,000, 페놀류·시안화합물·유기인화합물·납 150,000, 구리 50,000, 카드뮴 500,000,
         수은·폴리염화비페닐 1,250,000, 비소 100,000, 6가크롬·트리클로로에틸렌·테트라클로로에틸렌 300,000)
         배출허용기준초과율별 부과계수 8구간(20% 미만 3.0 / 20~40 4.0 / 40~80 4.5 / 80~100 5.0 /
         100~200 5.5 / 200~300 6.0 / 300~400 6.5 / 400% 이상 7.0)
         지역별 부과계수(청정지역 및 가 지역 2, 나 지역 1.5, 특례지역 1)
         비고 1 초과율 = (배출농도 − 배출허용기준농도) ÷ 배출허용기준농도 × 100
         비고 2 희석 배출 시 초과율은 희석수를 제외한 폐수 농도 기준
         비고 3(2019년 이전 표기 비고 4) 폐수무방류배출시설의 유출·누출계수는 배출허용기준초과율별 부과계수 400% 이상,
           지역별 부과계수는 청정지역 및 가 지역 적용
         유기물질 초과부과금은 BOD·TOC별로 산정한 금액 중 높은 금액
       별표 15 일일기준초과배출량 = 일일유량 × 배출허용기준 초과농도 × 10^-6(가목: 배출농도 − 배출허용기준농도, 나목: 배출농도)
         비고 2 특정수질유해물질은 소수점 이하 넷째 자리까지, 그 밖의 수질오염물질은 첫째 자리까지 계산
         일일유량 = 측정유량(L/min) × 일일조업시간(최근 조업 30일 평균, 분)
       별표 16 위반횟수별 부과계수 — 1.가 위반횟수는 사업장별로 최근 2년간의 위반행위 횟수(개선명령등을 받은 경우)
         1.나 둘 이상의 위반행위로 하나의 개선명령등을 받으면 하나의 위반행위(가장 최근 위반일 기준)
         2. 제1종: 처음 1.5(2,000~4,000㎥/일)/1.6(4,000~7,000)/1.7(7,000~10,000)/1.8(10,000 이상), 다음 위반부터 직전 계수 × 1.5
            제2종 1.4·×1.4, 제3종 1.3·×1.3, 제4종 1.2·×1.2, 제5종 1.1·×1.1
         3. 폐수무방류배출시설: 처음 1.8, 다음 위반부터 직전 계수 × 1.5
     · 「물환경보전법 시행규칙」 [시행 2026. 6. 22.] [기후에너지환경부령 제42호]
       제4조·별표 3 특정수질유해물질(초과배출부과금 대상 중 12종이 해당), 별표 13 수질오염물질의 배출허용기준,
       제58조 배출부과금 산정명세서(별지 제25호서식)
     · 「2025년도 가격변동지수 및 2026년도 부과금(과징금) 산정지수」 [기후에너지환경부고시 제2025-58호, 2025. 12. 12., 시행 2026. 1. 1.]
       ① 2025년도 수질배출부과금 가격변동지수 1.0155 ② 2026년도 수질 기본·초과 배출부과금 산정지수 6.8876
     · 환경부고시 제2024-280호(2025년 6.7825·가격변동지수 1.0207)·제2024-4호(2024년 6.6451·1.0319)
     · 「배출부과금 사무처리규정」 [시행 2025. 11. 11.] [기후에너지환경부훈령 제4호]
       제8조① 10원 미만 단수 미계산 ② 고지할 합계액 3천원 미만 전액 미계산
       제10조①1호·2호 개선 확인일·행정처분 이행 확인일부터 5일 이내 고지, 4호 기본부과금 60일 이내
       제12조① 가산금 100분의 3 ② 국가·지자체 면제
       제13조① 중가산금 1일 10만분의 22·60개월 상한 ② 체납 부과금 100만원 미만 미징수 ③ 국가·지자체 면제
       제14조 독촉(납부기한 경과 후 15일 내, 납부기한 10일 이내)
     · 「국고금 관리법」 제47조① 국고금 10원 미만 끝수 미계산.
     · 이 계산기는 참고값을 산정한다. 실제 부과액은 관할 시·도지사(또는 유역환경청) 고지서가 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcWaterExcessCharge = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    cutUnit: 10,               // 10원 미만 절사 — 사무처리규정 제8조①, 국고금 관리법 제47조①
    minNotice: 3000,           // 3천원 미만 징수 면제 — 사무처리규정 제8조②
    surchargeRate: 0.03,       // 가산금 100분의 3 — 사무처리규정 제12조①
    middleRatePerDay: 0.00022, // 중가산금 1일 10만분의 22 — 제13조①
    middleMin: 1000000,        // 체납 부과금 100만원 미만 중가산금 미징수 — 제13조②
    middleMaxDays: 1825,       // 60개월 상한(5년 = 1,825일 기준) — 제13조①
    noticeDeadlineDays: 30,    // 납부기간 — 납부통지서 발급일부터 30일 — 시행령 제53조②
    adjustDays: 60,            // 조정신청 — 납부통지서를 받은 날부터 60일 — 제55조②
    adjustReplyDays: 30,       // 조정신청 처리 — 30일 이내 — 제55조③
    maxViolations: 10,         // 입력 상한(법정 상한 아님 — 직전 계수에 규모별 계수를 계속 곱함)
    specificDigits: 4,         // 특정수질유해물질 일일기준초과배출량 소수점 자리 — 별표 15 비고 2
    generalDigits: 1           // 그 밖의 수질오염물질 — 별표 15 비고 2
  };

  // 초과배출부과금 부과 대상 수질오염물질 19종 — 시행령 제46조 · 별표 14 제1호
  // specific: 시행규칙 별표 3 특정수질유해물질 여부(별표 15 비고 2 자리수 구분)
  var POLLUTANTS = [
    { key: 'obod',   name: '유기물질',            label: '유기물질 — BOD/COD 측정', short: '유기물질(BOD/COD)', unit: 250,     specific: false,
      basis: '별표 14 제1호 — 배출농도를 생물화학적 산소요구량 또는 화학적 산소요구량으로 측정한 경우 250원/kg' },
    { key: 'otoc',   name: '유기물질',            label: '유기물질 — TOC 측정',     short: '유기물질(TOC)',    unit: 450,     specific: false,
      basis: '별표 14 제1호 — 배출농도를 총유기탄소량으로 측정한 경우 450원/kg' },
    { key: 'ss',     name: '부유물질',            label: '부유물질(SS)',            short: '부유물질(SS)',      unit: 250,     specific: false, basis: '별표 14 제1호 — 250원/kg' },
    { key: 'cr',     name: '크롬 및 그 화합물',    label: '크롬 및 그 화합물',        short: '크롬',              unit: 75000,   specific: false, basis: '별표 14 제1호 — 75,000원/kg' },
    { key: 'mn',     name: '망간 및 그 화합물',    label: '망간 및 그 화합물',        short: '망간',              unit: 30000,   specific: false, basis: '별표 14 제1호 — 30,000원/kg' },
    { key: 'zn',     name: '아연 및 그 화합물',    label: '아연 및 그 화합물',        short: '아연',              unit: 30000,   specific: false, basis: '별표 14 제1호 — 30,000원/kg' },
    { key: 'phenol', name: '페놀류',              label: '페놀류',                  short: '페놀류',            unit: 150000,  specific: true,  basis: '별표 14 제1호 — 150,000원/kg · 특정수질유해물질(별표 3)' },
    { key: 'cn',     name: '시안화합물',          label: '시안화합물',              short: '시안화합물',        unit: 150000,  specific: true,  basis: '별표 14 제1호 — 150,000원/kg · 특정수질유해물질(별표 3)' },
    { key: 'cu',     name: '구리 및 그 화합물',    label: '구리 및 그 화합물',        short: '구리',              unit: 50000,   specific: true,  basis: '별표 14 제1호 — 50,000원/kg · 특정수질유해물질(별표 3)' },
    { key: 'cd',     name: '카드뮴 및 그 화합물',  label: '카드뮴 및 그 화합물',      short: '카드뮴',            unit: 500000,  specific: true,  basis: '별표 14 제1호 — 500,000원/kg · 특정수질유해물질(별표 3)' },
    { key: 'hg',     name: '수은 및 그 화합물',    label: '수은 및 그 화합물',        short: '수은',              unit: 1250000, specific: true,  basis: '별표 14 제1호 — 1,250,000원/kg · 특정수질유해물질(별표 3)' },
    { key: 'op',     name: '유기인화합물',        label: '유기인화합물',            short: '유기인화합물',      unit: 150000,  specific: true,  basis: '별표 14 제1호 — 150,000원/kg · 특정수질유해물질(별표 3)' },
    { key: 'as',     name: '비소 및 그 화합물',    label: '비소 및 그 화합물',        short: '비소',              unit: 100000,  specific: true,  basis: '별표 14 제1호 — 100,000원/kg · 특정수질유해물질(별표 3)' },
    { key: 'pb',     name: '납 및 그 화합물',      label: '납 및 그 화합물',          short: '납',                unit: 150000,  specific: true,  basis: '별표 14 제1호 — 150,000원/kg · 특정수질유해물질(별표 3)' },
    { key: 'cr6',    name: '6가크롬화합물',        label: '6가크롬화합물',            short: '6가크롬',           unit: 300000,  specific: true,  basis: '별표 14 제1호 — 300,000원/kg · 특정수질유해물질(별표 3)' },
    { key: 'pcb',    name: '폴리염화비페닐',        label: '폴리염화비페닐(PCB)',      short: 'PCB',               unit: 1250000, specific: true,  basis: '별표 14 제1호 — 1,250,000원/kg · 특정수질유해물질(별표 3)' },
    { key: 'tce',    name: '트리클로로에틸렌',      label: '트리클로로에틸렌',        short: '트리클로로에틸렌',  unit: 300000,  specific: true,  basis: '별표 14 제1호 — 300,000원/kg · 특정수질유해물질(별표 3)' },
    { key: 'pce',    name: '테트라클로로에틸렌',    label: '테트라클로로에틸렌',      short: '테트라클로로에틸렌', unit: 300000, specific: true,  basis: '별표 14 제1호 — 300,000원/kg · 특정수질유해물질(별표 3)' },
    { key: 'tn',     name: '총질소',              label: '총질소(T-N)',             short: '총질소',            unit: 500,     specific: false, basis: '별표 14 제1호 — 500원/kg' },
    { key: 'tp',     name: '총인',                label: '총인(T-P)',               short: '총인',              unit: 500,     specific: false, basis: '별표 14 제1호 — 500원/kg' }
  ];
  var POLL_BY_KEY = {};
  for (var pi = 0; pi < POLLUTANTS.length; pi++) POLL_BY_KEY[POLLUTANTS[pi].key] = POLLUTANTS[pi];

  // 연도별 부과금산정지수 — 시행령 제49조①에 따라 매년 고시(기본·초과 공통)
  var INDEX_YEARS = {
    '2026': { year: 2026, index: 6.8876, priceIndex: 1.0155, priceIndexYear: 2025,
              notice: '기후에너지환경부고시 제2025-58호(2025. 12. 12., 시행 2026. 1. 1.)' },
    '2025': { year: 2025, index: 6.7825, priceIndex: 1.0207, priceIndexYear: 2024,
              notice: '환경부고시 제2024-280호(2024. 12. 27., 시행 2025. 1. 1.)' },
    '2024': { year: 2024, index: 6.6451, priceIndex: 1.0319, priceIndexYear: 2023,
              notice: '환경부고시 제2024-4호' }
  };
  var YEAR_ORDER = ['2026', '2025', '2024'];

  // 배출허용기준초과율별 부과계수 — 시행령 별표 14 제2호 (8구간)
  var RATE_BRACKETS = [
    { min: 0,   max: 20,  coef: 3.0, label: '20% 미만' },
    { min: 20,  max: 40,  coef: 4.0, label: '20% 이상 40% 미만' },
    { min: 40,  max: 80,  coef: 4.5, label: '40% 이상 80% 미만' },
    { min: 80,  max: 100, coef: 5.0, label: '80% 이상 100% 미만' },
    { min: 100, max: 200, coef: 5.5, label: '100% 이상 200% 미만' },
    { min: 200, max: 300, coef: 6.0, label: '200% 이상 300% 미만' },
    { min: 300, max: 400, coef: 6.5, label: '300% 이상 400% 미만' },
    { min: 400, max: null, coef: 7.0, label: '400% 이상' }
  ];

  // 지역별 부과계수 — 시행령 별표 14 제2호 (가목)
  var REGIONS = {
    clean:   { key: 'clean',   label: '청정지역 및 가 지역', coef: 2.0, note: '별표 14 제2호 — 청정지역 및 가 지역 2' },
    na:      { key: 'na',      label: '나 지역',             coef: 1.5, note: '별표 14 제2호 — 나 지역 1.5' },
    special: { key: 'special', label: '특례지역',            coef: 1.0, note: '별표 14 제2호 — 특례지역 1 (공공폐수처리구역·농공단지)' }
  };
  var REGION_ORDER = ['clean', 'na', 'special'];

  // 위반횟수별 부과계수(가목) — 시행령 별표 16 제2호 · 정액부과금 제45조③1호 · 규모별 구분 별표 13
  var VIOL_SCALES = [
    { key: 't1_10000', group: '1종', label: '1종 — 10,000㎥/일 이상',        range: '10,000㎥/일 이상',                first: 1.8, mult: 1.5, fixed: 4000000 },
    { key: 't1_7000',  group: '1종', label: '1종 — 7,000~10,000㎥/일 미만',  range: '7,000㎥/일 이상 10,000㎥/일 미만', first: 1.7, mult: 1.5, fixed: 4000000 },
    { key: 't1_4000',  group: '1종', label: '1종 — 4,000~7,000㎥/일 미만',   range: '4,000㎥/일 이상 7,000㎥/일 미만',  first: 1.6, mult: 1.5, fixed: 4000000 },
    { key: 't1_2000',  group: '1종', label: '1종 — 2,000~4,000㎥/일 미만',   range: '2,000㎥/일 이상 4,000㎥/일 미만',  first: 1.5, mult: 1.5, fixed: 4000000 },
    { key: 't2',       group: '2종', label: '2종 — 700~2,000㎥/일 미만',     range: '700㎥/일 이상 2,000㎥/일 미만',    first: 1.4, mult: 1.4, fixed: 3000000 },
    { key: 't3',       group: '3종', label: '3종 — 200~700㎥/일 미만',       range: '200㎥/일 이상 700㎥/일 미만',      first: 1.3, mult: 1.3, fixed: 2000000 },
    { key: 't4',       group: '4종', label: '4종 — 50~200㎥/일 미만',        range: '50㎥/일 이상 200㎥/일 미만',       first: 1.2, mult: 1.2, fixed: 1000000 },
    { key: 't5',       group: '5종', label: '5종 — 50㎥/일 미만',            range: '50㎥/일 미만',                     first: 1.1, mult: 1.1, fixed: 500000 }
  ];
  var SCALE_BY_KEY = {};
  for (var si = 0; si < VIOL_SCALES.length; si++) SCALE_BY_KEY[VIOL_SCALES[si].key] = VIOL_SCALES[si];

  // 폐수무방류배출시설(나목) — 별표 14 비고(유출·누출계수 400% 이상 7.0, 청정지역 및 가 지역 2),
  // 별표 16 제3호(처음 1.8, 다음 위반부터 직전 계수 × 1.5), 제45조③2호 정액부과금 500만원
  var NORUN = {
    key: 'norun', label: '폐수무방류배출시설 — 유출·누출',
    outCoef: 7.0,              // 유출·누출계수 — 배출허용기준초과율별 부과계수 400% 이상 7.0
    regionCoef: 2.0,           // 청정지역 및 가 지역
    first: 1.8, mult: 1.5,     // 별표 16 제3호
    fixed: 5000000             // 제45조③2호
  };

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
  function fmtCoef(x) { var v = Number(x) || 0; return (Math.abs(v - Math.round(v)) < 1e-9) ? v.toFixed(1) : String(v); }

  function bracketOf(p) {
    if (!(p > 0)) return null;
    for (var i = 0; i < RATE_BRACKETS.length; i++) {
      var b = RATE_BRACKETS[i];
      if (b.max == null || p < b.max) return b;
    }
    return RATE_BRACKETS[RATE_BRACKETS.length - 1];
  }

  function violCoefFor(scale, count) {
    var c = count < 1 ? 1 : count;
    return round6(scale.first * Math.pow(scale.mult, c - 1));
  }

  function pollutantList() {
    return POLLUTANTS.map(function (p) {
      return { key: p.key, name: p.name, label: p.label, short: p.short, unit: p.unit, specific: p.specific, basis: p.basis };
    });
  }
  function scaleList() {
    return VIOL_SCALES.map(function (s) {
      return { key: s.key, group: s.group, label: s.label, range: s.range, first: s.first, mult: s.mult, fixed: s.fixed };
    });
  }
  function regionList() {
    return REGION_ORDER.map(function (k) { var r = REGIONS[k]; return { key: r.key, label: r.label, coef: r.coef, note: r.note }; });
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

  function buildChecks(ctx) {
    var checks = [];
    var isNorun = ctx.mode === 'norun';
    var y = ctx.yr;

    if (isNorun) {
      checks.push({ label: '부과 구분', detail: '법 제41조①2호나목 — 수질오염물질이 공공수역에 배출되는 경우(폐수무방류배출시설로 한정). 기준초과배출량 = 폐수무방류배출시설에서 유출·누출로 배출된 수질오염물질의 양(시행령 제48조①·④2호).', badge: '나목' });
    } else {
      checks.push({ label: '부과 구분', detail: '법 제41조①2호가목 — 수질오염물질이 제32조 배출허용기준을 초과하여 배출되는 경우. 기준초과배출량 = 배출허용기준을 초과한 양(시행령 제45조④1호).', badge: '가목' });
    }

    checks.push({ label: '수질오염물질 · 1kg당 부과금액', detail: ctx.poll.label + ' → ' + comma(ctx.poll.unit) + '원/kg' + (ctx.poll.specific ? ' · 특정수질유해물질(시행규칙 별표 3)' : ' · 그 밖의 수질오염물질') + ' (' + ctx.poll.basis + ')', badge: '별표 14' });

    if (isNorun) {
      if (ctx.amountMode === 'kg') {
        checks.push({ label: '배출된 수질오염물질 양', detail: '직접 입력 ' + fmtNum(ctx.excessKg) + ' kg — 기준초과배출량 = 수질오염물질을 배출한 양(제45조④2호)', badge: '직접 입력' });
      } else {
        checks.push({ label: '일일기준초과배출량', detail: '배출농도 ' + fmtNum(ctx.nConc) + 'mg/L × 일일유량 ' + fmtNum(ctx.nFlow) + '㎥/일 ÷ 1,000 = ' + fmtNum(ctx.dailyRaw) + 'kg/일 → 소수점 ' + ctx.roundDigits + '자리 ' + fmtNum(ctx.dailyExcess) + 'kg/일 (배출농도 = 초과농도, 별표 15 비고 1나)', badge: '산출' });
        checks.push({ label: '기준초과배출량', detail: fmtNum(ctx.dailyExcess) + 'kg/일 × 배출기간 ' + fmtNum(ctx.nDays) + '일 = ' + fmtNum(ctx.excessKg) + 'kg (시행령 제48조①, 제47조③ 첫날 산입)', badge: '기준초과배출량' });
      }
      checks.push({ label: '유출·누출계수', detail: '폐수무방류배출시설 유출·누출계수 → 400% 이상 구간 7.0 (별표 14 비고 — 배출허용기준초과율별 부과계수 400% 이상 적용)', badge: '7.0' });
      checks.push({ label: '지역별 부과계수', detail: '청정지역 및 가 지역 → 2.0 (별표 14 비고 — 폐수무방류배출시설은 청정지역 및 가 지역 적용)', badge: '2.0' });
    } else {
      if (ctx.noCharge) {
        checks.push({ label: '기준초과배출량', detail: '배출농도 ' + fmtNum(ctx.concOut) + 'mg/L ≤ 배출허용기준농도 ' + fmtNum(ctx.concStd) + 'mg/L — 배출허용기준을 초과하지 않아 초과배출부과금 부과 대상이 아닙니다(법 제41조①2호가목).', badge: '대상 아님' });
      } else if (ctx.amountMode === 'kg') {
        checks.push({ label: '기준초과배출량', detail: '직접 입력 ' + fmtNum(ctx.excessKg) + 'kg — 배출허용기준을 초과한 양(시행령 제45조④1호)', badge: '직접 입력' });
        checks.push({ label: '배출허용기준 초과율', detail: '직접 입력 ' + pct(ctx.pctRaw) + '% = (배출농도 − 배출허용기준농도) ÷ 배출허용기준농도 × 100 (별표 14 비고 1)', badge: '직접 입력' });
      } else {
        checks.push({ label: '일일기준초과배출량', detail: '(배출농도 ' + fmtNum(ctx.concOut) + ' − 배출허용기준농도 ' + fmtNum(ctx.concStd) + ') mg/L × 일일유량 ' + fmtNum(ctx.flow) + '㎥/일 ÷ 1,000 = ' + fmtNum(ctx.dailyRaw) + 'kg/일 → 소수점 ' + ctx.roundDigits + '자리 ' + fmtNum(ctx.dailyExcess) + 'kg/일 (별표 15)', badge: '산출' });
        checks.push({ label: '기준초과배출량', detail: fmtNum(ctx.dailyExcess) + 'kg/일 × 배출기간 ' + fmtNum(ctx.days) + '일 = ' + fmtNum(ctx.excessKg) + 'kg (시행령 제47조①·③ 첫날 산입)', badge: '기준초과배출량' });
        checks.push({ label: '배출허용기준 초과율', detail: '(' + fmtNum(ctx.concOut) + ' − ' + fmtNum(ctx.concStd) + ') ÷ ' + fmtNum(ctx.concStd) + ' × 100 = ' + pct4(ctx.pctRaw) + '% (별표 14 비고 1 · 희석수 제외 폐수 농도 기준)', badge: '초과율' });
      }
      if (ctx.special) {
        checks.push({ label: '배출허용기준초과율별 부과계수', detail: '특례 적용 — 시행령 제45조① 단서로 초과율별 부과계수를 적용하지 않습니다(초과율 ' + pct4(ctx.pctRaw) + '%, 구간 ' + ctx.bracketLabel + ' → ' + fmtCoef(ctx.bracketCoef) + ' 미적용).', badge: '미적용' });
      } else {
        checks.push({ label: '배출허용기준초과율별 부과계수', detail: '초과율 ' + pct4(ctx.pctRaw) + '% → ' + ctx.bracketLabel + ' → ' + fmtCoef(ctx.bracketCoef) + ' (별표 14 제2호)', badge: '별표 14' });
      }
      checks.push({ label: '지역별 부과계수', detail: ctx.region.label + ' → ' + fmtCoef(ctx.region.coef) + ' (' + ctx.region.note + ')', badge: '별표 14' });
    }

    if (isNorun) {
      checks.push({ label: '위반횟수별 부과계수', detail: '폐수무방류배출시설 — 처음 위반 1.8, 다음 위반부터 직전 계수 × 1.5(별표 16 제3호) · ' + ctx.violationCount + '회차 → ' + fmtNum(ctx.violCoef), badge: '별표 16' });
      checks.push({ label: '정액부과금', detail: '폐수무방류배출시설(나목) 500만원 (시행령 제45조③2호)', badge: '500만원' });
    } else {
      checks.push({ label: '사업장 규모', detail: ctx.scale.label + ' — 별표 13 규모별 구분 · 별표 16 제2호', badge: ctx.scale.group });
      if (ctx.special) {
        checks.push({ label: '위반횟수별 부과계수', detail: '특례 적용 — 시행령 제45조① 단서로 위반횟수별 부과계수를 적용하지 않습니다(처음 위반 ' + fmtCoef(ctx.scale.first) + ', ' + ctx.violationCount + '회차 ' + fmtNum(ctx.violCoef) + ' 미적용).', badge: '미적용' });
        checks.push({ label: '정액부과금', detail: '특례 적용 — ' + ctx.scale.label.split(' — ')[0] + ' 정액부과금 ' + comma(ctx.scale.fixed) + '원을 더하지 않습니다(시행령 제45조① 단서).', badge: '미가산' });
      } else {
        checks.push({ label: '위반횟수별 부과계수', detail: '처음 위반 ' + fmtCoef(ctx.scale.first) + ', 다음 위반부터 직전 계수 × ' + fmtCoef(ctx.scale.mult) + ' (별표 16 제2호) → ' + ctx.violationCount + '회차 = ' + fmtCoef(ctx.scale.first) + ' × ' + fmtCoef(ctx.scale.mult) + '^' + (ctx.violationCount - 1) + ' = ' + fmtNum(ctx.violCoef), badge: '별표 16' });
        checks.push({ label: '정액부과금', detail: ctx.scale.label.split(' — ')[0] + ' ' + comma(ctx.scale.fixed) + '원 (시행령 제45조③1호 — 별표 13 제1종 400만·제2종 300만·제3종 200만·제4종 100만·제5종 50만원)', badge: '가산' });
      }
      checks.push({ label: '특례 (제45조① 단서)', detail: ctx.special ? '적용 — 배출허용기준을 경미하게 초과하여 개선명령을 받지 아니한 측정기기부착사업자등에게 부과하거나 제40조①2호에 따라 개선계획서를 제출하고 개선하는 사업자에게 부과하는 경우로 보아 초과율별·위반횟수별 부과계수를 적용하지 않고 정액부과금을 더하지 않았습니다. 개선계획서 제출·개선 사실과 "경미하게 초과" 해당 여부는 관할 기관이 확인합니다.' : '해당 없음 — 초과율별·위반횟수별 부과계수와 정액부과금을 모두 적용합니다.', badge: ctx.special ? '적용' : '해당 없음' });
    }

    checks.push({ label: '연도별 부과금산정지수', detail: y.index + ' — ' + y.notice + (y.priceIndex ? ' (전년도 가격변동지수 ' + y.priceIndex + ')' : ''), badge: y.key === 'custom' ? '직접 입력' : (y.key + '년') });

    if (ctx.noCharge) {
      checks.push({ label: '산정 결과', detail: '초과배출부과금 0원 — 부과 대상 아님', badge: '0원' });
    } else {
      var formula;
      if (isNorun) {
        formula = fmtNum(ctx.excessKg) + 'kg × ' + comma(ctx.poll.unit) + '원 × ' + y.index + ' × 2.0(지역) × 7.0(유출·누출) × ' + fmtNum(ctx.violCoef) + '(위반횟수) = ' + fmtNum(ctx.baseRaw) + '원';
      } else if (ctx.special) {
        formula = fmtNum(ctx.excessKg) + 'kg × ' + comma(ctx.poll.unit) + '원 × ' + y.index + ' × ' + fmtCoef(ctx.region.coef) + '(지역) = ' + fmtNum(ctx.baseRaw) + '원 (초과율별·위반횟수별 계수 미적용, 정액부과금 미가산)';
      } else {
        formula = fmtNum(ctx.excessKg) + 'kg × ' + comma(ctx.poll.unit) + '원 × ' + y.index + ' × ' + fmtCoef(ctx.region.coef) + '(지역) × ' + fmtCoef(ctx.bracketCoef) + '(초과율) × ' + fmtNum(ctx.violCoef) + '(위반횟수) = ' + fmtNum(ctx.baseRaw) + '원';
      }
      checks.push({ label: '산정 금액', detail: formula + ' + 정액부과금 ' + comma(ctx.fixedAmount) + '원 = ' + fmtNum(ctx.baseRaw + ctx.fixedAmount) + '원', badge: '산정' });
    }

    checks.push({ label: '10원 미만 절사', detail: ctx.chargeBeforeSmallExempt > 0 ? comma(Math.round(ctx.chargeBeforeSmallExempt)) + '원 (배출부과금 사무처리규정 제8조① · 국고금 관리법 제47조①)' : '0원', badge: '절사' });
    checks.push({ label: '3천원 미만 징수 면제', detail: ctx.smallExempt ? comma(ctx.chargeBeforeSmallExempt) + '원 < 3,000원 → 전액 면제(사무처리규정 제8조②)' : (ctx.chargeBeforeSmallExempt > 0 ? comma(ctx.chargeBeforeSmallExempt) + '원 ≥ 3,000원 → 해당 없음' : '부과금 없음'), badge: ctx.smallExempt ? '면제' : '해당 없음' });
    if (ctx.overdueDays > 0) {
      checks.push({ label: '가산금 (100분의 3)', detail: '납부기한 경과 ' + ctx.overdueDays + '일 → ' + comma(ctx.charge) + '원 × 3% = ' + comma(ctx.surcharge) + '원 (사무처리규정 제12조①)', badge: '가산금' });
      checks.push({ label: '중가산금 (1일 10만분의 22)', detail: ctx.middleApplied ? '체납 부과금 ' + comma(ctx.charge) + '원(100만원 이상) × 0.022% × ' + ctx.overdueDays + '일 = ' + comma(ctx.middle) + '원 (제13조①)' : '체납 부과금 ' + comma(ctx.charge) + '원 < 100만원 → 중가산금 미징수(제13조②)', badge: ctx.middleApplied ? '중가산금' : '미징수' });
    } else {
      checks.push({ label: '가산금·중가산금', detail: '납부기한 경과 일수 0일 — 납기 내 납부로 가산금 없음 (사무처리규정 제12조·제13조)', badge: '해당 없음' });
    }
    checks.push({ label: '납부통지·납부기간', detail: '초과배출부과금은 부과사유가 발생하였을 때 납부통지(시행령 제53조①2호, TMS는 분기별 합산 가능). 납부기간은 납부통지서 발급일부터 30일(제53조②). 사무처리규정 제10조①1호·2호는 개선 확인일·행정처분 이행 확인일부터 5일 이내 고지를 정합니다.', badge: '제53조' });
    return checks;
  }

  function buildWarnings(ctx) {
    var w = [];
    var isNorun = ctx.mode === 'norun';

    if (!isNorun) {
      if (ctx.special) {
        w.push({ label: '특례 적용 — 제45조① 단서', detail: '시행령 제45조① 단서는 배출허용기준을 "경미하게 초과"하여 개선명령을 받지 아니한 측정기기부착사업자등에게 부과하는 경우 또는 제40조①2호에 따라 개선계획서를 제출하고 개선하는 사업자에게 부과하는 경우 초과율별·위반횟수별 부과계수를 적용하지 않고 정액부과금을 더하지 않습니다. 법령에 "경미하게 초과"의 수치 기준은 없으므로 관할 기관의 확인이 필요합니다. 제40조①1호(채취 후 응급조치)로 개선계획서를 제출·개선한 사업자는 개선명령을 받은 것으로 보아(제45조②) 이 특례 대신 통상 산식이 적용됩니다.' });
      }
      if (ctx.poll.key === 'obod' || ctx.poll.key === 'otoc') {
        w.push({ label: '유기물질 — BOD와 TOC 중 높은 금액', detail: '별표 14 비고: 유기물질 초과부과금은 생물화학적 산소요구량(BOD) 및 총유기탄소량(TOC)별로 산정한 금액 중 높은 금액으로 합니다. BOD/COD 측정은 250원/kg, TOC 측정은 450원/kg이며, 실제 측정방식 하나를 골라 계산하세요. 두 방식의 금액을 비교하려면 오염물질을 바꿔 두 번 계산해 보세요.' });
      }
      if (ctx.amountMode !== 'kg' && !ctx.noCharge) {
        w.push({ label: '희석 배출 — 희석수 제외', detail: '별표 14 비고 2: 희석하여 배출하는 경우 배출허용기준초과율은 희석수를 제외한 폐수의 배출농도를 기준으로 합니다. 입력한 배출농도가 희석 전 농도인지 확인하세요.' });
      }
    } else {
      w.push({ label: '폐수무방류배출시설 — 유출·누출계수·지역 고정', detail: '별표 14 비고: 폐수무방류배출시설의 유출·누출계수는 배출허용기준초과율별 부과계수 400% 이상(7.0)을, 지역별 부과계수는 청정지역 및 가 지역(2.0)을 적용합니다. 기준초과배출량은 폐수무방류배출시설에서 유출·누출로 배출된 수질오염물질의 양(배출농도 × 일일유량 × 기간)입니다(시행령 제48조). 위반횟수별 부과계수는 처음 1.8, 다음 위반부터 직전 계수 × 1.5(별표 16 제3호)이고 정액부과금은 500만원(제45조③2호)입니다.' });
    }

    w.push({ label: '일일기준초과배출량 자리수 — 별표 15 비고 2', detail: (ctx.poll.specific ? '특정수질유해물질(시행규칙 별표 3)에 해당하므로 일일기준초과배출량을 소수점 이하 넷째 자리까지 계산했습니다.' : '특정수질유해물질이 아닌 그 밖의 수질오염물질이므로 일일기준초과배출량을 소수점 이하 첫째 자리까지 계산했습니다.') + ' 일일유량 = 측정유량(L/min) × 일일조업시간(최근 조업 30일 평균, 분)이며, 측정이 곤란하면 적산유량계 → 최근 30일 평균유량 → 물 사용량에서 생활용수·제품함유량 등을 뺀 값 순으로 산정합니다(시행령 제47조④).' });

    if (ctx.violationCount > 1) {
      w.push({ label: '위반횟수 ' + ctx.violationCount + '회차', detail: '별표 16 1.가: 위반횟수는 사업장별로 초과배출부과금 부과 대상 수질오염물질을 배출함으로써 개선명령·조업정지명령·허가취소·사용중지명령·폐쇄명령을 받은 경우 그 위반행위의 횟수로 하되, 부과금 부과의 원인이 되는 위반행위를 한 날을 기준으로 최근 2년간의 위반횟수입니다. 1.나: 둘 이상의 위반행위로 하나의 개선명령등을 받은 경우 하나의 위반행위로 보되 위반일은 가장 최근에 위반한 날을 기준으로 합니다. 다음 위반부터는 직전 부과계수에 사업장 규모별 계수(1종 1.5 · 2종 1.4 · 3종 1.3 · 4종 1.2 · 5종 1.1, 폐수무방류 1.5)를 곱하므로 위반횟수가 늘면 부과계수와 부과금이 빠르게 커집니다.' });
    }

    w.push(
      { label: '배출허용기준농도 확인', detail: '배출허용기준은 「물환경보전법 시행규칙」 별표 13 수질오염물질의 배출허용기준을 적용합니다(청정지역·가 지역·나 지역·특례지역, 공공하수처리시설에 연결한 사업장은 나 지역 기준 등). 실제 적용 기준은 사업장의 지역 구분과 업종·배출규모에 따라 관할 기관이 확인합니다.' },
      { label: '측정기기부착사업장(TMS)', detail: '측정기기부착사업장등의 기준초과배출량은 24시간 평균치가 배출허용기준을 초과한 그 24시간의 초과농도(24시간 평균치 − 배출허용기준농도) × 해당 24시간의 평균배출유량으로 산정합니다(시행령 제47조① 단서, 제45조⑦·제41조⑤ 준용). 이 계산기는 입력한 평균농도·유량·기간 기준의 참고값입니다.' },
      { label: '배출기간 — 첫날 산입', detail: '배출기간은 일수로 표시하며 「민법」을 따르되 첫날을 산입합니다(시행령 제47조③). 가목은 배출이 시작된 날(모르면 채취일)부터 개선명령등의 이행완료 예정일·허가취소일·위반행위 중지일까지(제47조①3호), 제40조①2호 개선계획서 제출자는 초과일부터 개선기간 만료일까지(2호)입니다. 나목은 유출·누출로 배출되기 시작한 날(모르면 채취일)부터 행위를 중지한 날까지입니다(제48조①).' },
      { label: '기본배출부과금과 별도', detail: '배출허용기준 이하로 배출하나 방류수 수질기준을 초과하면 기본배출부과금(법 제41조①1호)이 따로 부과됩니다. 두 부과금이 함께 부과될 수 있으므로 방류수수질기준 초과 여부도 확인하세요(수질 기본배출부과금 계산기 참고).' },
      { label: '공동방지시설·조정·조정신청', detail: '공동방지시설에 대한 초과배출부과금은 사업장별로 산정하여 더한 금액으로 합니다(시행령 제45조⑥). 부과 후 개선·명령 이행으로 배출기간이 달라지거나 재점검 결과 배출량이 다르면 조정합니다(제54조). 납부통지서를 받은 날부터 60일 이내 조정을 신청할 수 있고 30일 이내 처리 결과를 통지합니다(제55조). 징수유예·분할납부는 제56조.' },
      { label: '10원 미만 절사 · 3천원 미만 징수 면제', detail: '배출부과금 사무처리규정 제8조: 부과금·가산금을 부과할 때 10원 미만 단수는 계산하지 않고(①, 국고금 관리법 제47조①), 고지할 부과금·가산금·체납처분비 합계액이 3천원 미만이면 전액 계산하지 않습니다(②).' },
      { label: '가산금·중가산금 — 국가·지방자치단체 면제', detail: '가산금 3%와 중가산금 1일 10만분의 22(사무처리규정 제12조·제13조)는 국가와 지방자치단체에 대해서는 징수하지 않습니다(제12조②·제13조③). 납부기한 경과 후 15일 내 독촉장을 발부하며(제14조) 납부하지 않으면 국세 체납처분의 예 등에 따라 징수합니다(법 제41조⑧).' },
      { label: '실제 금액은 관할 고지서가 우선', detail: '초과배출부과금은 관할 시·도지사(또는 유역환경청)가 부과·징수하며(법 제41조⑦·제74조, 시행령 제53조), 실제 부과액은 납부통지서와 배출부과금 산정명세서(시행규칙 별지 제25호서식)가 우선합니다. 이 계산기는 참고값입니다.' }
    );
    return w;
  }

  function assemble(ctx) {
    var y = ctx.yr;
    var isNorun = ctx.mode === 'norun';
    var poll = ctx.poll;
    var bracket = ctx.bracket;
    var bracketCoef = bracket ? bracket.coef : 0;

    var baseRaw, fixedAmount, chargeBeforeSmallExempt, smallExempt, charge;

    if (ctx.noCharge) {
      baseRaw = 0; fixedAmount = 0; chargeBeforeSmallExempt = 0; smallExempt = false; charge = 0;
    } else {
      if (isNorun) {
        baseRaw = ctx.excessKg * poll.unit * y.index * NORUN.regionCoef * NORUN.outCoef * ctx.violCoef;
        fixedAmount = NORUN.fixed;
      } else if (ctx.special) {
        baseRaw = ctx.excessKg * poll.unit * y.index * ctx.region.coef;
        fixedAmount = 0;
      } else {
        baseRaw = ctx.excessKg * poll.unit * y.index * ctx.region.coef * bracketCoef * ctx.violCoef;
        fixedAmount = ctx.scale.fixed;
      }
      chargeBeforeSmallExempt = floor10(baseRaw) + fixedAmount;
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

    // 표 — 초과율 구간별 민감도(가목 8구간)
    var bracketTable = [];
    if (!isNorun && !ctx.noCharge) {
      bracketTable = RATE_BRACKETS.map(function (b) {
        var amt;
        if (ctx.special) amt = floor10(ctx.excessKg * poll.unit * y.index * ctx.region.coef) + 0;
        else amt = floor10(ctx.excessKg * poll.unit * y.index * ctx.region.coef * b.coef * ctx.violCoef) + fixedAmount;
        return {
          label: b.label, min: b.min, max: b.max, coef: b.coef,
          charge: amt, selected: !ctx.special && !!bracket && bracket.min === b.min
        };
      });
    }

    // 표 — 사업장 규모별 비교(가목 8행)
    var scaleTable = [];
    if (!isNorun && !ctx.noCharge) {
      scaleTable = VIOL_SCALES.map(function (sc) {
        var vc = ctx.special ? 1 : violCoefFor(sc, ctx.violationCount);
        var fx = ctx.special ? 0 : sc.fixed;
        var amt = floor10(ctx.excessKg * poll.unit * y.index * ctx.region.coef * (ctx.special ? 1 : bracketCoef) * vc) + fx;
        return {
          key: sc.key, group: sc.group, label: sc.label, range: sc.range, first: sc.first, mult: sc.mult,
          violCoef: vc, fixed: sc.fixed, charge: amt, selected: sc.key === ctx.scale.key
        };
      });
    }

    // 표 — 지역별 비교(가목 3행 / 나목은 고정 1행)
    var regionTable = [];
    if (!ctx.noCharge) {
      if (isNorun) {
        var nr = floor10(ctx.excessKg * poll.unit * y.index * NORUN.regionCoef * NORUN.outCoef * ctx.violCoef) + NORUN.fixed;
        regionTable = [{ key: 'clean', label: '청정지역 및 가 지역 (폐수무방류 고정)', coef: NORUN.regionCoef, charge: nr, selected: true }];
      } else {
        regionTable = REGION_ORDER.map(function (k) {
          var r = REGIONS[k];
          var amt = ctx.special ? floor10(ctx.excessKg * poll.unit * y.index * r.coef) : floor10(ctx.excessKg * poll.unit * y.index * r.coef * bracketCoef * ctx.violCoef) + fixedAmount;
          return { key: r.key, label: r.label, coef: r.coef, charge: amt, selected: r.key === ctx.region.key };
        });
      }
    }

    // 표 — 위반횟수 1~5회차 누적 계수(현재 규모 기준)
    var countTable = [];
    if (!ctx.noCharge) {
      var baseScale = isNorun ? NORUN : ctx.scale;
      for (var c = 1; c <= 5; c++) {
        var vc2 = ctx.special && !isNorun ? 1 : violCoefFor(baseScale, c);
        var amt2;
        if (isNorun) amt2 = floor10(ctx.excessKg * poll.unit * y.index * NORUN.regionCoef * NORUN.outCoef * vc2) + NORUN.fixed;
        else if (ctx.special) amt2 = floor10(ctx.excessKg * poll.unit * y.index * ctx.region.coef);
        else amt2 = floor10(ctx.excessKg * poll.unit * y.index * ctx.region.coef * bracketCoef * vc2) + fixedAmount;
        countTable.push({ count: c, violCoef: vc2, charge: amt2, selected: c === ctx.violationCount });
      }
    }

    // 표 — 연도별 산정지수 비교(3행)
    var yearTable = YEAR_ORDER.map(function (k) {
      var yy = INDEX_YEARS[k];
      var amt3;
      if (ctx.noCharge) amt3 = 0;
      else if (isNorun) amt3 = floor10(ctx.excessKg * poll.unit * yy.index * NORUN.regionCoef * NORUN.outCoef * ctx.violCoef) + NORUN.fixed;
      else if (ctx.special) amt3 = floor10(ctx.excessKg * poll.unit * yy.index * ctx.region.coef);
      else amt3 = floor10(ctx.excessKg * poll.unit * yy.index * ctx.region.coef * bracketCoef * ctx.violCoef) + fixedAmount;
      return {
        year: yy.year, index: yy.index, notice: yy.notice, priceIndex: yy.priceIndex, priceIndexYear: yy.priceIndexYear,
        charge: amt3, selected: y.key === k
      };
    });

    var out = {
      ok: true, mode: ctx.mode, amountMode: ctx.amountMode,
      poll: { key: poll.key, name: poll.name, label: poll.label, short: poll.short, unit: poll.unit, specific: poll.specific, basis: poll.basis },
      scale: isNorun
        ? { key: 'norun', group: '나목', label: NORUN.label, first: NORUN.first, mult: NORUN.mult, fixed: NORUN.fixed }
        : { key: ctx.scale.key, group: ctx.scale.group, label: ctx.scale.label, first: ctx.scale.first, mult: ctx.scale.mult, fixed: ctx.scale.fixed },
      region: isNorun
        ? { key: 'clean', label: '청정지역 및 가 지역', coef: NORUN.regionCoef, note: '별표 14 — 청정지역 및 가 지역 2' }
        : { key: ctx.region.key, label: ctx.region.label, coef: ctx.region.coef, note: ctx.region.note },
      yr: { key: y.key, year: y.year, index: y.index, notice: y.notice, priceIndex: y.priceIndex },
      pollutantKey: poll.key, pollutantLabel: poll.label, pollutantShort: poll.short, pollutantUnit: poll.unit,
      pollutantSpecific: poll.specific, pollutantBasis: poll.basis,
      concOut: ctx.concOut, concStd: ctx.concStd, flow: ctx.flow, days: ctx.days,
      nConc: ctx.nConc, nFlow: ctx.nFlow, nDays: ctx.nDays,
      dailyRaw: ctx.dailyRaw, dailyExcess: ctx.dailyExcess, roundDigits: ctx.roundDigits, excessKg: ctx.excessKg,
      pctRaw: ctx.pctRaw == null ? null : pct4(ctx.pctRaw), pct: ctx.pctRaw == null ? null : pct(ctx.pctRaw),
      noCharge: ctx.noCharge, bracket: bracket ? { min: bracket.min, max: bracket.max, coef: bracket.coef } : null,
      bracketLabel: bracket ? bracket.label : (isNorun ? '유출·누출계수 400% 이상' : '해당 없음'),
      bracketCoef: isNorun ? NORUN.outCoef : bracketCoef,
      rateCoef: isNorun ? NORUN.outCoef : (ctx.special ? 1 : bracketCoef),
      rateKind: isNorun ? '유출·누출계수' : '배출허용기준초과율별 부과계수',
      regionKey: isNorun ? 'clean' : ctx.region.key, regionLabel: isNorun ? '청정지역 및 가 지역' : ctx.region.label,
      regionCoef: isNorun ? NORUN.regionCoef : ctx.region.coef,
      scaleKey: isNorun ? 'norun' : ctx.scale.key, scaleLabel: isNorun ? NORUN.label : ctx.scale.label,
      scaleGroup: isNorun ? '나목' : ctx.scale.group, scaleFirst: isNorun ? NORUN.first : ctx.scale.first,
      scaleMult: isNorun ? NORUN.mult : ctx.scale.mult, scaleFixed: isNorun ? NORUN.fixed : ctx.scale.fixed,
      violationCount: ctx.violationCount, violCoef: ctx.violCoef, special: ctx.special,
      yearKey: y.key, year: y.year, index: y.index, indexNotice: y.notice, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear,
      baseRaw: baseRaw, fixedAmount: fixedAmount, chargeBeforeSmallExempt: chargeBeforeSmallExempt,
      smallExempt: smallExempt, charge: charge,
      overdueDays: ctx.overdueDays, overdueCapped: ctx.overdueCapped, surcharge: surcharge,
      middleApplied: middleApplied, middle: middle, dueTotal: dueTotal,
      bracketTable: bracketTable, scaleTable: scaleTable, regionTable: regionTable, countTable: countTable, yearTable: yearTable,
      tableNotes: {
        checksCaption: '적용 기준 확인 — 물환경보전법 제41조 · 시행령 제45조~제49조·제53조 · 별표 13~16 · 사무처리규정 제8조·제12조·제13조 (2026-12-26 원문 대조)',
        bracketCaption: '배출허용기준 초과율 구간별 민감도 — 시행령 별표 14 제2호 8구간 (다른 입력은 그대로)',
        scaleCaption: '사업장 규모·위반횟수별 비교 — 시행령 별표 16 제2호 위반횟수별 부과계수 · 제45조③1호 정액부과금 (다른 입력은 그대로)',
        regionCaption: '지역별 부과계수 비교 — 시행령 별표 14 제2호 (청정지역·가 지역 2 · 나 지역 1.5 · 특례지역 1)',
        countCaption: '위반횟수별 누적 부과계수 1~5회차 — 별표 16 (다음 위반부터 직전 계수에 규모별 계수를 곱함)',
        yearCaption: '연도별 부과금산정지수 비교 — 시행령 제49조① · 기후에너지환경부고시 제2025-58호(2026)·환경부고시 제2024-280호(2025)·제2024-4호(2024)'
      }
    };
    out.checks = buildChecks(out);
    out.warnings = buildWarnings(out);
    return out;
  }

  function compute(inp) {
    inp = inp || {};
    var mode = inp.mode === 'norun' ? 'norun' : 'allow';
    var errors = [];

    var pollKey = inp.pollutant && POLL_BY_KEY[inp.pollutant] ? inp.pollutant : 'obod';
    var poll = POLL_BY_KEY[pollKey];
    var roundDigits = poll.specific ? RULES.specificDigits : RULES.generalDigits;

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

    var amountMode = mode === 'norun'
      ? (inp.nAmountMode === 'kg' ? 'kg' : 'conc')
      : (inp.amountMode === 'kg' ? 'kg' : 'conc');

    var concOut = 0, concStd = 0, flow = 0, days = 0, nConc = 0, nFlow = 0, nDays = 0;
    var excessKg = 0, pctRaw = null, dailyRaw = 0, dailyExcess = 0, noCharge = false;

    if (mode === 'norun') {
      if (amountMode === 'kg') {
        excessKg = n(inp.nKg);
        if (!(excessKg > 0)) errors.push('배출된 수질오염물질 양을 0보다 크게 입력하세요. (kg)');
      } else {
        nConc = n(inp.nConc); nFlow = n(inp.nFlow); nDays = Math.floor(n(inp.nDays));
        if (!(nConc > 0)) errors.push('배출농도를 0보다 크게 입력하세요. (mg/L)');
        if (!(nFlow > 0)) errors.push('일일유량을 0보다 크게 입력하세요. (㎥/일)');
        if (!(nDays > 0)) errors.push('배출기간(일수)을 0보다 큰 정수로 입력하세요. (일)');
        if (nConc > 0 && nFlow > 0 && nDays > 0) {
          dailyRaw = nConc * nFlow / 1000;
          dailyExcess = roundTo(dailyRaw, roundDigits);
          excessKg = round6(dailyExcess * nDays);
        }
      }
    } else {
      var special = inp.special === 'mitig';
      var scaleKey = inp.scale && SCALE_BY_KEY[inp.scale] ? inp.scale : 't3';
      var scale = SCALE_BY_KEY[scaleKey];
      var regionKey = inp.region && REGIONS[inp.region] ? inp.region : 'na';
      var region = REGIONS[regionKey];

      if (amountMode === 'kg') {
        excessKg = n(inp.excessKg);
        pctRaw = n(inp.ratePct);
        if (!(excessKg > 0)) errors.push('기준초과배출량을 0보다 크게 입력하세요. (kg)');
        if (!(pctRaw > 0)) errors.push('배출허용기준 초과율을 0보다 크게 입력하세요. (%)');
      } else {
        concOut = n(inp.concOut); concStd = n(inp.concStd); flow = n(inp.flow); days = Math.floor(n(inp.days));
        if (concOut < 0) errors.push('배출농도는 0 이상으로 입력하세요. (mg/L)');
        if (!(concStd > 0)) errors.push('배출허용기준농도를 0보다 크게 입력하세요. (mg/L)');
        if (!(flow > 0)) errors.push('일일유량을 0보다 크게 입력하세요. (㎥/일)');
        if (!(days > 0)) errors.push('배출기간(일수)을 0보다 큰 정수로 입력하세요. (일)');
        if (concStd > 0 && concOut >= 0 && flow > 0 && days > 0) {
          pctRaw = (concOut - concStd) / concStd * 100;
          if (!(pctRaw > 0)) {
            noCharge = true;
            dailyRaw = 0; dailyExcess = 0; excessKg = 0;
          } else {
            dailyRaw = (concOut - concStd) * flow / 1000;
            dailyExcess = roundTo(dailyRaw, roundDigits);
            excessKg = round6(dailyExcess * days);
          }
        }
      }
      if (errors.length) return { ok: false, errors: errors, mode: mode, amountMode: amountMode };
      var bracket = bracketOf(pctRaw);
      var violCoef = special ? 1 : violCoefFor(scale, violationCount);
      return assemble({
        mode: mode, amountMode: amountMode, poll: poll, roundDigits: roundDigits,
        yr: yr, scale: scale, region: region, special: special, violationCount: violationCount,
        violCoef: violCoef, bracket: bracket,
        concOut: concOut, concStd: concStd, flow: flow, days: days,
        nConc: 0, nFlow: 0, nDays: 0,
        dailyRaw: dailyRaw, dailyExcess: dailyExcess, excessKg: excessKg, pctRaw: pctRaw,
        noCharge: noCharge, overdueDays: overdueDays, overdueCapped: overdueCapped
      });
    }

    if (errors.length) return { ok: false, errors: errors, mode: mode, amountMode: amountMode };
    var violCoef2 = violCoefFor(NORUN, violationCount);
    return assemble({
      mode: mode, amountMode: amountMode, poll: poll, roundDigits: roundDigits,
      yr: yr, scale: VIOL_SCALES[5], region: REGIONS.clean, special: false, violationCount: violationCount,
      violCoef: violCoef2, bracket: null,
      concOut: 0, concStd: 0, flow: 0, days: 0,
      nConc: nConc, nFlow: nFlow, nDays: nDays,
      dailyRaw: dailyRaw, dailyExcess: dailyExcess, excessKg: excessKg, pctRaw: null,
      noCharge: false, overdueDays: overdueDays, overdueCapped: overdueCapped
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
    VIOL_SCALES: VIOL_SCALES,
    NORUN: NORUN,
    bracketOf: bracketOf,
    violCoefFor: violCoefFor,
    pollutantList: pollutantList,
    scaleList: scaleList,
    regionList: regionList,
    bracketList: bracketList,
    yearList: yearList,
    floor10: floor10
  };
});
