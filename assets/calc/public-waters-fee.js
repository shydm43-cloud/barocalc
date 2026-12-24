/* 공유수면 점용·사용료 계산 엔진 — 2026-12-25 기준.
   근거 (원문 대조, 2026-12-25):
     · 「공유수면 관리 및 매립에 관한 법률」(약칭 공유수면법, 시행 2026. 9. 18., 법률 제21467호, 2026. 3. 17. 타법개정)
       제8조①(점용·사용허가 대상 11호: 1호 인공구조물 신축·개축·증축·변경·제거, 2호 접한 토지 굴착, 3호 준설·굴착, 4호 포락지·간석지 조성,
       5호 물 끌어들이기·내보내기, 6호 흙·모래·돌 채취, 7호 식물 재배·벌채, 8호 흙·돌 버리기, 9호 국가·지자체 소유 시설물 점용,
       10호 광물 채취, 11호 그 밖의 점용·사용), 제13조①(매년 점용료·사용료 징수, 해양수산부장관 관리 외 공유수면은 대통령령 범위에서 지자체 조례, 감면 15호),
       ⑥(분할납부, 연간이 대통령령 금액 이상이면 보증금 예치·이행보증), ⑦(납부기한 미납 시 100분의 3 범위 가산금), ⑧(국세·지방세 체납처분 예),
       제14조(동일인·같은 공유수면 2년 이상 계속 점용·사용 + 해당 연도 연간 점용료·사용료가 전년도보다 100분의 10 이상 증가 → 대통령령 계산식 조정),
       제15조①(무허가·기간초과 점용·사용 → 점용료·사용료에 해당하는 금액의 100분의 120 변상금, 체납 시 100분의 3 이내 가산금), ②(제13조⑥ 전단·⑧ 준용)
     · 「공유수면법 시행령」(시행 2026. 9. 17., 대통령령 제36686호, 2026. 9. 15. 일부개정)
       제13조①(산정기준: 1호·2호 나목·4호 7~9호·11호 인접 토지가격, 2호 가목 준설토 시장가격, 3호 가목 전기사업용수는 인수·배수펌프 용량,
       나목 그 외는 인수관·배수관 지름, 4호 흙·돌·모래 시장가격, 5호 광물은 인접 토지가격 + 시장가격), ②(인접한 토지 가격 — 접한 토지, 없으면
       가장 가까운 토지, 공공용 토지면 그 공공용 토지에 접한 토지), ③(지자체 조례), ④(1년 이상 허가자는 매년 계획·부과요청서), ⑤⑥
       제14조①(감면: 1호 법 제13조①1~10호·13호 전액 감면[제2항제7호 공익단체는 50% 감면], 2호 제11호 50%, 3호 제12호·14호 50%,
       4호 제15호 관리청 고시 비율), ②(대통령령으로 정하는 자 7호), ③
       제15조①(연간 점용료·사용료가 30만원을 초과하면 연 4회 이내 분할납부, 납부 잔액에 국유재산법 시행령 제30조⑤ 후단 이자 가산),
       ②(연간 1천만원 이상 → 보증금 예치, 연간의 100분의 10 이하), 제15조의2①(납입기한 미납 시 100분의 3 가산금),
       제16조(과오납 정산, 국유재산법 시행령 제73조 이자), 제17조(조정산식은 별표 1), 제18조(변상금: 20일 이내 납부, 회계연도별 합산,
       미납 시 100분의 3 가산금, 분할납부·과오납 준용)
       [별표 1] <개정 2024. 5. 28.> 점용료·사용료의 조정산식 6구간:
         10% 이상 20% 미만: 전년도 + [전년도 × {10/100 + (증가율 − 10/100) × 3/20}]
         20% 이상 50% 미만: 전년도 + [전년도 × {115/1,000 + (증가율 − 20/100) × 1/20}]
         50% 이상 100% 미만: 전년도 + [전년도 × {13/100 + (증가율 − 50/100) × 3/100}]
         100% 이상 200% 미만: 전년도 + [전년도 × {145/1,000 + (증가율 − 100/100) × 3/200}]
         200% 이상 500% 미만: 전년도 + [전년도 × {16/100 + (증가율 − 200/100) × 1/200}]
         500% 이상: 전년도 + [전년도 × {175/1,000 + (증가율 − 500/100) × 5/2,000}]
     · 「공유수면법 시행규칙」(시행 2026. 9. 29., 해양수산부령 제827호)
       제11조①(1년 미만 허가: 허가할 때 징수 / 1년 이상: 최초로 도래하는 5월 31일까지의 기간분을 허가할 때, 이후 매년 6월 1일 기준 매 1년마다,
       징수기간은 6월 1일부터 3개월 이내), ②(별표 2), ③(별지 제10호서식 납입고지서), ④(납입기한은 납입고지일부터 20일)
       제13조(분할납부: 매 회분 개시 후 1개월 이내 징수, 납입기한은 납입고지서 받은 날부터 15일 이내)
       [별표 2] <개정 2025. 12. 31.> 점용료·사용료의 산정방식 1~10호·비고 1~6:
         1. 잔교·호안·소형선 부두(야적장 포함)·방파제·건축물, 그 밖의 인공구조물의 설치(관로 매설 포함)[하천·구거 부지를 주거용으로 점용·사용하는 경우 제외]
            가. 나목·다목 외 인공구조물 3/100 (도로법 제68조제3호 사업(공공기관 시행)은 1.5/100)
            나. 해상 교량의 교각 상판(교각 면적 제외), 해저터널(도로법 제2조제1호 도로만), 해저케이블 0.5/100
            다. 케이블카, 전력선, 로프형 레저시설 등 공유수면과 맞닿지 않는 수면 상부 1.5/100
         2. 조선용 선가대 또는 선박 수리만을 목적으로 하는 의장안벽·선거 등 1/100
         3. 물을 끌어 들이기 위한 점용·사용
            가. 전기사업용수: ㎥/초당 연액 20만원
            나. 가목 외 용수: 관 지름 100mm 이하 10mm당 월 1만원 / 100~200 12만원 / 200~300 16만원 / 300~400 22만원 / 400~500 28만원 /
               500~600 38만원 / 600~700 50만원 / 700~800 60만원 / 800mm 초과: 월 최대 취수 가능량 × 1천㎥당 200원
               (초당 끌어들이는 물의 양 = 관의 지름² × 관내유속(m/sec) ÷ (146² × 60))
         4. 흙·돌·모래·자갈 또는 준설토(매립용·성토용·골재용) 채취: 가. 도매가격 평균치의 30/100 / 나. 배타적 경제수역 30/100 /
            다. 어장·어항·항만구역 준설 목적 동시 수반 시 가목 가격 평균치의 10/100
         5. 식물의 재배 또는 벌채 0.5/100 (인접 토지가 유사 목적으로 이용되지 않으면 0.25/100까지 낮출 수 있음)
         6. 자재를 물에 띄우기 1/100 (원자재의 50% 이상 수출 시 0.5/100)
         7. 광물의 채취·탐사 15/100 (어장·어항·항만구역 준설 목적 동시 수반 시 5/100, 골재로 활용 시 제4호 가산)
         8. 준설토 해양 배출(해양폐기물법 제7조② 지정 폐기물배출해역 제외): 배출량(㎥)당 100원
         9. 그 밖의 점용·사용: 가. 스케이트장·운동장·수영장·대기장·탈의장·골프장 5/100 / 나. 그 밖의 경우 0.5/100
         10. 간접 점용: 0.5/100
         비고 1. 토지가격 = 개별공시지가(부동산 가격공시에 관한 법률 제10조), 공시되지 않으면 관리청 결정
              2. 접한 토지가 여러 필지면 산술평균, 지목이 다르면 접한 길이로 가중평균
              3. 제4호가목 도매가격은 채취지역 도매가격, 둘 이상 지역 조사, 매년 초 시·도지사 조정 거쳐 고시
              4. 1년 미만의 끝수가 있으면 일할(日割) 계산
              5. 점용면적에 1㎡ 미만 끝수가 있으면 계산하지 않는다. 다만 총 점용면적이 1㎡ 미만이면 그러하지 아니하다.
              6. 산정 결과 점용료·사용료가 2천원 미만이면 징수하지 않는다.
     · 800mm 초과 취수관: 법문에 '월'의 일수 기준이 없어 이 계산기는 30일(24시간)으로 가정해 월 최대 취수 가능량을 산출한다(고지서 금액 우선).
     · 원 미만 절사한 참고값. 실제 부과액은 관할 공유수면관리청(해양수산부장관·광역시장·도지사·시장·군수·구청장)의 고지서와 지자체 조례에 따른다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcPublicWatersFee = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    minFee: 2000,                    // [별표 2] 비고 6
    adjustThreshold: 0.10,           // 법 제14조 — 전년도보다 10% 이상 증가
    adjustMinYears: 2,               // 법 제14조 — 같은 공유수면 2년 이상 계속
    splitThreshold: 300000,          // 시행령 제15조① — 연간 30만원 초과
    splitMax: 4,                     // 연 4회 이내
    depositThreshold: 10000000,      // 시행령 제15조② — 연간 1천만원 이상
    depositMaxRate: 0.10,            // 연간의 100분의 10 이하
    latePenaltyRate: 0.03,           // 시행령 제15조의2① — 100분의 3
    unauthorizedRate: 1.2,           // 법 제15조① — 100분의 120
    aggregateRate: 0.30,             // [별표 2] 제4호 가목
    aggregateDredgeRate: 0.10,       // [별표 2] 제4호 다목
    mineralRate: 0.15,               // [별표 2] 제7호
    mineralDredgeRate: 0.05,         // [별표 2] 제7호 단서
    dischargePerCubic: 100,          // [별표 2] 제8호
    electricPerCms: 200000,          // [별표 2] 제3호 가목 — ㎥/초당 연액 20만원
    pipeOverVolumeRate: 200,         // [별표 2] 제3호 나목 — 1천㎥당 200원
    pipeOverConstant: 146 * 146 * 60,
    pipeOverMonthDays: 30
  };

  var PURPOSES = {
    structure: { key: 'structure', label: '잔교·호안·소형선 부두(야적장 포함)·방파제·건축물, 그 밖의 인공구조물의 설치(관로 매설 포함)',
                 short: '인공구조물·관로', rate: 3, rateText: '3/100', note: '[별표 2] 제1호 가목' },
    structureRoad: { key: 'structureRoad', label: '「도로법」 제68조제3호 사업(공공기관이 시행하는 사업)을 위한 인공구조물',
                     short: '도로법 사업 인공구조물', rate: 1.5, rateText: '1.5/100', note: '[별표 2] 제1호 가목 단서' },
    bridgeDeck: { key: 'bridgeDeck', label: '해상 교량의 교각 상판(교각 면적 제외)·해저터널·해저케이블',
                  short: '교각 상판·해저터널·해저케이블', rate: 0.5, rateText: '0.5/100', note: '[별표 2] 제1호 나목' },
    overWater: { key: 'overWater', label: '케이블카·전력선·로프형 레저시설 등 공유수면과 맞닿지 않는 수면 상부',
                 short: '수면 상부(케이블카·전력선 등)', rate: 1.5, rateText: '1.5/100', note: '[별표 2] 제1호 다목' },
    shipyard: { key: 'shipyard', label: '조선용 선가대 또는 선박의 수리만을 목적으로 하는 의장안벽·선거 등 시설물',
                short: '조선용 선가대·의장안벽·선거', rate: 1, rateText: '1/100', note: '[별표 2] 제2호' },
    plant: { key: 'plant', label: '식물의 재배 또는 벌채', short: '식물 재배·벌채', rate: 0.5, rateText: '0.5/100', note: '[별표 2] 제5호' },
    plantLow: { key: 'plantLow', label: '식물의 재배 또는 벌채 — 인접 토지가 유사 목적으로 이용되지 않은 경우(0.25까지 낮출 수 있음)',
                short: '식물 재배·벌채(0.25 인하)', rate: 0.25, rateText: '0.25/100', note: '[별표 2] 제5호 단서' },
    floating: { key: 'floating', label: '자재를 물에 띄우기 위한 점용·사용', short: '자재 부유', rate: 1, rateText: '1/100', note: '[별표 2] 제6호' },
    floatingExport: { key: 'floatingExport', label: '자재를 물에 띄우기 — 원자재의 50% 이상을 수출하는 경우',
                      short: '자재 부유(수출 50% 이상)', rate: 0.5, rateText: '0.5/100', note: '[별표 2] 제6호 단서' },
    mineral: { key: 'mineral', label: '「광업법」·「해저광물자원 개발법」에 따른 광물의 채취 및 탐사',
               short: '광물 채취·탐사', rate: 15, rateText: '15/100', note: '[별표 2] 제7호' },
    mineralDredge: { key: 'mineralDredge', label: '광물의 채취·탐사 — 어장·어항·항만구역 준설 목적을 동시에 갖는 경우',
                     short: '광물 채취(준설 동시)', rate: 5, rateText: '5/100', note: '[별표 2] 제7호 단서' },
    leisure: { key: 'leisure', label: '스케이트장·운동장·수영장·대기장·탈의장·골프장',
               short: '유원·체육시설', rate: 5, rateText: '5/100', note: '[별표 2] 제9호 가목' },
    other: { key: 'other', label: '그 밖의 경우(제1호부터 제8호까지 목적 외의 점용·사용)',
             short: '그 밖의 점용', rate: 0.5, rateText: '0.5/100', note: '[별표 2] 제9호 나목' },
    indirect: { key: 'indirect', label: '제1호부터 제9호까지의 점용·사용에 따른 간접 점용',
                short: '간접 점용', rate: 0.5, rateText: '0.5/100', note: '[별표 2] 제10호' }
  };
  var PURPOSE_ORDER = ['structure', 'structureRoad', 'bridgeDeck', 'overWater', 'shipyard', 'plant', 'plantLow',
                       'floating', 'floatingExport', 'mineral', 'mineralDredge', 'leisure', 'other', 'indirect'];

  var RELIEFS = {
    none: { key: 'none', label: '해당 없음', kind: 'none', rate: 1 },
    full: { key: 'full', label: '전액 감면 — 국가·지방자치단체, 대통령령으로 정하는 자(공익단체 제외)가 공익목적의 비영리사업을 위해 직접 점용·사용 등 (법 제13조①1~10호·13호, 시행령 제14조①1호)',
            kind: 'exempt', rate: 0 },
    publicOrg: { key: 'publicOrg', label: '100분의 50 감면 — 그 밖의 공익단체의 공익목적 비영리사업 (시행령 제14조①1호 괄호·②7호)',
                 kind: 'half', rate: 0.5 },
    half: { key: 'half', label: '100분의 50 감면 — 마리나항만구역·신·재생에너지 설비·산업위기대응특별지역 등 (법 제13조①11호·12호·14호, 시행령 제14조①2호·3호)',
            kind: 'half', rate: 0.5 },
    special: { key: 'special', label: '관리청 고시 비율 감면 — 재해 등 특별한 사정 (법 제13조①15호, 시행령 제14조①4호)',
               kind: 'special', rate: null }
  };

  // [별표 1] <개정 2024. 5. 28.> 점용료·사용료의 조정산식 (제17조 관련) — 증가율은 소수(0.10 = 10%).
  var ADJUST_BRACKETS = [
    { key: 'b10', min: 0.10, max: 0.20, label: '10퍼센트 이상 20퍼센트 미만',
      base: 0.10, slope: 0.15,   // 10/100 + (증가율 − 10/100) × 3/20
      formula: '전년도 + [전년도 × {10/100 + (증가율 − 10/100) × 3/20}]' },
    { key: 'b20', min: 0.20, max: 0.50, label: '20퍼센트 이상 50퍼센트 미만',
      base: 0.115, slope: 0.05,  // 115/1,000 + (증가율 − 20/100) × 1/20
      formula: '전년도 + [전년도 × {115/1,000 + (증가율 − 20/100) × 1/20}]' },
    { key: 'b50', min: 0.50, max: 1.00, label: '50퍼센트 이상 100퍼센트 미만',
      base: 0.13, slope: 0.03,   // 13/100 + (증가율 − 50/100) × 3/100
      formula: '전년도 + [전년도 × {13/100 + (증가율 − 50/100) × 3/100}]' },
    { key: 'b100', min: 1.00, max: 2.00, label: '100퍼센트 이상 200퍼센트 미만',
      base: 0.145, slope: 0.015, // 145/1,000 + (증가율 − 100/100) × 3/200
      formula: '전년도 + [전년도 × {145/1,000 + (증가율 − 100/100) × 3/200}]' },
    { key: 'b200', min: 2.00, max: 5.00, label: '200퍼센트 이상 500퍼센트 미만',
      base: 0.16, slope: 0.005,  // 16/100 + (증가율 − 200/100) × 1/200
      formula: '전년도 + [전년도 × {16/100 + (증가율 − 200/100) × 1/200}]' },
    { key: 'b500', min: 5.00, max: Infinity, label: '500퍼센트 이상',
      base: 0.175, slope: 0.0025, // 175/1,000 + (증가율 − 500/100) × 5/2,000
      formula: '전년도 + [전년도 × {175/1,000 + (증가율 − 500/100) × 5/2,000}]' }
  ];

  // [별표 2] 제3호 나목 — 관의 지름 구간별 월액 (단위: 원/월)
  var PIPE_BRACKETS = [
    { min: 0, max: 100, monthly: null, perTen: 10000, label: '관의 지름 100mm 이하 — 10mm당 월 1만원' },
    { min: 100, max: 200, monthly: 120000, label: '100mm 초과 ~ 200mm 이하 — 월 12만원' },
    { min: 200, max: 300, monthly: 160000, label: '200mm 초과 ~ 300mm 이하 — 월 16만원' },
    { min: 300, max: 400, monthly: 220000, label: '300mm 초과 ~ 400mm 이하 — 월 22만원' },
    { min: 400, max: 500, monthly: 280000, label: '400mm 초과 ~ 500mm 이하 — 월 28만원' },
    { min: 500, max: 600, monthly: 380000, label: '500mm 초과 ~ 600mm 이하 — 월 38만원' },
    { min: 600, max: 700, monthly: 500000, label: '600mm 초과 ~ 700mm 이하 — 월 50만원' },
    { min: 700, max: 800, monthly: 600000, label: '700mm 초과 ~ 800mm 이하 — 월 60만원' }
  ];
  // [별표 2] 제3호 나목 — 800mm 초과: 초당 끌어들이는 물의 양 = 관의 지름² × 관내유속 ÷ (146² × 60), 월 최대 취수 가능량 × 1천㎥당 200원

  // ---------------------------------------------------------------- 도우미
  function toNum(v, dflt) {
    if (v === null || v === undefined || v === '') return dflt;
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return n;
  }
  function floorWon(x) { return Math.floor(x + 1e-9); }
  function round2(x) { return Math.round(x * 100) / 100; }
  function round4(x) { return Math.round(x * 10000) / 10000; }
  function comma(n) {
    var r = Math.round(Number(n) || 0);
    var neg = r < 0;
    var s = String(Math.abs(r)).replace(/\B(?=(?:\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + s;
  }
  function pctText(g) { return (Math.round(g * 10000) / 100).toFixed(2) + '%'; }
  function numText(x) {
    var n = Number(x) || 0;
    if (Math.abs(n - Math.round(n)) < 1e-9) return comma(n);
    var s = String(round4(n));
    var parts = s.split('.');
    return parts[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, ',') + '.' + parts[1];
  }

  function purposeList() {
    return PURPOSE_ORDER.map(function (k) {
      var p = PURPOSES[k];
      return { key: p.key, label: p.label, short: p.short, rate: p.rate, rateText: p.rateText, note: p.note };
    });
  }

  function adjustBrackets() {
    return ADJUST_BRACKETS.map(function (b) {
      return { key: b.key, label: b.label, min: b.min, max: b.max === Infinity ? null : b.max, base: b.base, slope: b.slope, formula: b.formula };
    });
  }

  function pipeBrackets() {
    return PIPE_BRACKETS.map(function (b) {
      return { min: b.min, max: b.max, monthly: b.monthly, label: b.label };
    });
  }

  // ---------------------------------------------------------------- 조정산식
  // 법 제14조: 동일인·같은 공유수면 2년 이상 계속 + 전년도보다 10% 이상 증가.
  function bracketFor(g) {
    for (var i = 0; i < ADJUST_BRACKETS.length; i++) {
      var b = ADJUST_BRACKETS[i];
      if (g >= b.min && g < b.max) return b;
    }
    return ADJUST_BRACKETS[ADJUST_BRACKETS.length - 1];
  }

  function adjustWithRate(prev, g) {
    if (!(prev > 0)) return { applied: false, adjusted: null, growth: null, bracket: null, coeff: null };
    if (!(g >= RULES.adjustThreshold - 1e-12)) {
      return { applied: false, adjusted: null, growth: g, bracket: null, coeff: null };
    }
    var b = bracketFor(g);
    var coeff = b.base + (Math.max(g, b.min) - b.min) * b.slope;
    var adjusted = floorWon(prev + prev * coeff);
    return { applied: true, adjusted: adjusted, growth: g, bracket: b, coeff: coeff };
  }

  function adjustFee(prev, current, continued) {
    var p = toNum(prev, 0);
    var c = toNum(current, 0);
    var isContinued = (continued === true || continued === 'yes');
    if (!(p > 0)) {
      return { applied: false, adjusted: c, growth: null, bracket: null, coeff: null, reason: '전년도 납부액 미입력' };
    }
    if (!isContinued) {
      return { applied: false, adjusted: c, growth: null, bracket: null, coeff: null,
               reason: '같은 공유수면을 2년 이상 계속 점용·사용한 경우가 아님' };
    }
    var g = (c - p) / p;
    if (!(g >= RULES.adjustThreshold - 1e-12)) {
      return { applied: false, adjusted: c, growth: g, bracket: null, coeff: null,
               reason: '전년도 대비 증가율 10% 미만' };
    }
    var r = adjustWithRate(p, g);
    r.reason = '전년도 대비 ' + pctText(g) + ' 증가 — 별표 1 조정산식 적용';
    return r;
  }

  // ---------------------------------------------------------------- 취수(물 끌어들이기)
  function pipeMonthly(diameter, velocity) {
    var d = toNum(diameter, 0);
    if (!(d > 0)) return { monthly: 0, label: '', kind: 'none' };
    if (d <= 100) {
      return { monthly: floorWon(d * (10000 / 10)), kind: 'perTen', label: '관의 지름 100mm 이하 — 10mm당 월 1만원' };
    }
    for (var i = 1; i < PIPE_BRACKETS.length; i++) {
      var b = PIPE_BRACKETS[i];
      if (d > b.min && d <= b.max) return { monthly: b.monthly, kind: 'bracket', label: b.label };
    }
    // 800mm 초과 — 공식으로 월 최대 취수 가능량 산정
    var v = toNum(velocity, 1);
    var perSec = (d * d * v) / RULES.pipeOverConstant;      // ㎥/초
    var monthVolume = perSec * 60 * 60 * 24 * RULES.pipeOverMonthDays;  // 30일 가정
    var monthly = floorWon((monthVolume / 1000) * RULES.pipeOverVolumeRate);
    return {
      monthly: monthly, kind: 'over', perSec: perSec, monthVolume: monthVolume,
      label: '관의 지름 800mm 초과 — 월 최대 취수 가능량 × 1천㎥당 200원'
    };
  }

  function electricMonthly(flowRate) {
    var q = toNum(flowRate, 0);
    return floorWon(q * RULES.electricPerCms / 12);
  }

  // ---------------------------------------------------------------- 면적 절사 (비고 5)
  function appliedArea(areaIn) {
    if (areaIn >= 1) return { applied: Math.floor(areaIn + 1e-9), floored: Math.floor(areaIn + 1e-9) !== areaIn };
    return { applied: areaIn, floored: false };  // 총 점용면적 1㎡ 미만은 그대로
  }

  // ---------------------------------------------------------------- 계산
  function compute(input) {
    var o = input || {};
    var errors = [];
    var warnings = [];
    var modeKey = (o.mode === 'water' || o.mode === 'soil') ? o.mode : 'land';

    var reliefKey = RELIEFS[o.relief] ? o.relief : 'none';
    var relief = RELIEFS[reliefKey];
    var reliefPct = toNum(o.reliefPct, 0);
    var localRatio = toNum(o.localRatio, 100);
    var prevFee = toNum(o.prevFee, 0);
    var continued = (o.continued === 'yes' || o.continued === true);

    if (localRatio < 0 || localRatio > 100) errors.push('조례·지자체 반영 비율은 0~100%로 입력하세요.');
    if (prevFee < 0) errors.push('전년도 점용료·사용료는 0원 이상으로 입력하세요.');
    if (reliefKey === 'special' && (reliefPct < 0 || reliefPct > 100)) errors.push('관리청 고시 감면율은 0~100%로 입력하세요.');

    var base = {
      ok: false, errors: errors, warnings: warnings, mode: modeKey,
      relief: reliefKey, reliefLabel: relief.label, reliefKind: relief.kind, reliefPct: reliefPct,
      localRatio: localRatio, localReduced: localRatio < 100,
      continued: continued, prevFee: prevFee,
      minFee: RULES.minFee, adjustThreshold: RULES.adjustThreshold,
      amountBeforeRelief: 0, amountBeforeLocal: 0, amountAfterRelief: 0,
      growthRate: null, adjustApplied: false, adjustBracket: null, adjustBracketLabel: '', adjustCoeff: null,
      adjustReason: '', adjustedAmount: 0, preSmall: 0, smallExempted: false,
      final: 0, yearBasis: 0, splitEligible: false, splitReason: '', splitMax: RULES.splitMax,
      depositEligible: false, depositMax: 0,
      latePenalty: 0, penalty: 0, penaltyLate: 0,
      termFactor: 1, termLabel: '1년',
      checks: [], termsTable: [], remainTable: [], adjustTable: [], tableNotes: {}
    };

    var preRelief = 0;      // 조례 비율 반영 후, 감면 전
    var annualBase = 0;     // 기간 환산 전 연간 기준액 (조례·감면 전)

    // ------------------------------------------------------------ ① 토지·구조물·기타 점용
    if (modeKey === 'land') {
      var purposeKey = PURPOSES[o.purpose] ? o.purpose : 'structure';
      var p = PURPOSES[purposeKey];
      var landPrice = toNum(o.landPrice, 100000);
      var areaIn = toNum(o.area, 100);
      var termMode = o.termMode === 'custom' ? 'custom' : 'year';
      var years = 1, months = 0, days = 0;

      if (!(landPrice > 0)) errors.push('인접 토지가격(원/㎡)을 0보다 큰 값으로 입력하세요.');
      if (!(areaIn > 0)) errors.push('점용면적(㎡)을 0보다 큰 값으로 입력하세요.');

      if (termMode === 'year') {
        years = 1; months = 0; days = 0;
      } else {
        years = toNum(o.years, 0);
        months = toNum(o.months, 0);
        days = toNum(o.days, 0);
        if (years < 0 || months < 0 || days < 0) errors.push('기간(년·개월·일)은 0 이상으로 입력하세요.');
        if (years > 100) errors.push('기간은 100년 이하로 입력하세요.');
        if (months > 11) errors.push('개월은 0~11개월로 입력하세요. 12개월 이상은 「년」에 넣으세요.');
        if (days > 30) errors.push('일수는 0~30일로 입력하세요.');
        if (years === 0 && months === 0 && days === 0) errors.push('점용기간(년·개월·일)을 입력하세요.');
      }
      var factor = years + months / 12 + days / 365;
      var aa = appliedArea(areaIn);
      var areaApplied = aa.applied;
      var areaFloored = aa.floored;

      var annualRaw = floorWon(areaApplied * landPrice * p.rate / 100);
      var baseFee = floorWon(annualRaw * factor);
      var localFee = floorWon(baseFee * localRatio / 100);

      annualBase = annualRaw;
      preRelief = localFee;

      base.purpose = purposeKey; base.purposeLabel = p.label; base.purposeShort = p.short;
      base.rate = p.rate; base.rateText = p.rateText; base.purposeNote = p.note;
      base.landPrice = landPrice; base.areaIn = round2(areaIn); base.areaApplied = areaApplied; base.areaFloored = areaFloored;
      base.termMode = termMode; base.years = years; base.months = months; base.days = days;
      base.termFactor = round4(factor);
      base.termLabel = (termMode === 'year') ? '1년' : (years + '년 ' + months + '개월 ' + days + '일');
      base.annualRaw = annualRaw; base.baseFee = baseFee; base.localFee = localFee;

      base.termsTable = PURPOSE_ORDER.map(function (k) {
        var q = PURPOSES[k];
        return {
          key: q.key, label: q.short, rateText: q.rateText, rate: q.rate,
          annual: floorWon(areaApplied * landPrice * q.rate / 100),
          selected: k === purposeKey
        };
      });
      base.remainTable = [1, 3, 6, 12].map(function (m) {
        return {
          months: m, label: (m === 12 ? '1년(12개월)' : m + '개월'),
          factor: round4(m / 12), fee: floorWon(annualRaw * m / 12),
          selected: termMode === 'year' ? m === 12 : false
        };
      });
      base.tableNotes = {
        termsCaption: '같은 면적 ' + comma(areaApplied) + '㎡ · 토지가격 ' + comma(landPrice) + '원/㎡ 기준 목적별 연간 점용료 (조례 비율·감면 전)',
        remainCaption: '같은 조건에서 기간만 바꾼 점용료 (연액 × 개월/12 — 비고 4)'
      };

      if (purposeKey === 'structure' || purposeKey === 'shipyard' || purposeKey === 'overWater' || purposeKey === 'bridgeDeck') {
        warnings.push({
          label: '점용 목적 분류 — 별표 2 제1호·제2호',
          detail: '제1호는 잔교·호안·소형선 부두(야적장 포함)·방파제·건축물, 그 밖의 인공구조물의 설치(관로 매설 포함)이며 하천·구거 부지를 주거용으로 점용·사용하는 경우는 제외합니다. 해상 교량의 교각 상판(교각 면적 제외)·해저터널(도로법 제2조제1호 도로만)·해저케이블은 0.5/100, 케이블카·전력선·로프형 레저시설 등 수면 상부는 1.5/100입니다. 실제 적용 요율은 공유수면관리청의 허가 목적 분류로 확정됩니다.'
        });
      }
      if (areaFloored) {
        warnings.push({
          label: '점용면적 1㎡ 미만 끝수 절사', detail: '별표 2 비고 5: 점용면적에 1㎡ 미만의 끝수가 있으면 이를 계산하지 않습니다(총 점용면적이 1㎡ 미만인 경우에는 그러하지 아니합니다). 입력 ' + numText(areaIn) + '㎡ → 적용 ' + comma(areaApplied) + '㎡.'
        });
      }
      if (areaIn < 1) {
        warnings.push({
          label: '총 점용면적 1㎡ 미만 — 면적을 그대로 계산', detail: '별표 2 비고 5 단서: 총 점용면적이 1㎡ 미만인 경우에는 1㎡ 미만 끝수를 버리지 않습니다. 입력 ' + numText(areaIn) + '㎡ 그대로 계산합니다(하천법과 달리 1㎡로 올리지 않습니다).'
        });
      }
      if (termMode === 'custom' && (months > 0 || days > 0)) {
        warnings.push({
          label: '1년 미만 끝수 일할(日割) 계산', detail: '별표 2 비고 4: 점용료·사용료를 정할 때에 1년 미만의 끝수가 있으면 일할로 계산합니다. 이 계산기는 1개월을 1/12년, 1일을 1/365년으로 환산했습니다(입력 ' + years + '년 ' + months + '개월 ' + days + '일 → ' + round4(factor) + '년).'
        });
      }
      warnings.push({
        label: '토지가격 — 개별공시지가', detail: '별표 2 비고 1: 「부동산 가격공시에 관한 법률」 제10조에 따라 결정·공시된 개별공시지가(부과·징수 당시 기준)를 씁니다. 공시되지 않은 경우 인근 유사토지 가격 등을 고려해 공유수면관리청이 결정합니다.'
      });
      warnings.push({
        label: '인접 토지가 여러 필지 — 산술평균·가중평균', detail: '별표 2 비고 2: 점용·사용허가를 받은 공유수면에 접한 토지가 여러 필지이면 접한 토지 가격을 산술평균합니다. 필지별 지목이 서로 다르면 공유수면에 접한 길이를 고려해 가중평균합니다. 시행령 제13조②: 접한 토지가 없으면 가장 가까운 토지, 그 토지가 도로·하천·제방 등 공공용 토지면 그 공공용 토지에 접한 토지의 가격을 씁니다.'
      });
    }

    // ------------------------------------------------------------ ② 취수(물 끌어들이기)
    else if (modeKey === 'water') {
      var waterType = o.waterType === 'electric' ? 'electric' : 'pipe';
      var wMonths = toNum(o.wMonths, 12);
      var wDays = toNum(o.wDays, 0);
      if (!(wMonths >= 0)) errors.push('기간(개월)은 0 이상으로 입력하세요.');
      if (wMonths > 120) errors.push('기간은 120개월 이하로 입력하세요.');
      if (wDays < 0 || wDays > 30) errors.push('일수는 0~30일로 입력하세요.');
      if (wMonths === 0 && wDays === 0) errors.push('점용·사용기간(개월·일)을 입력하세요.');
      var wFactor = wMonths / 12 + wDays / 365;

      var monthlyRaw = 0, monthlyLabel = '', flowRate = 0, pipeDia = 0, velocity = 1, perSec = 0, monthVolume = 0;
      var wAnnualRaw = 0;
      if (waterType === 'electric') {
        flowRate = toNum(o.flowRate, 0.5);
        if (!(flowRate > 0)) errors.push('초당 취수량(㎥/초)을 0보다 큰 값으로 입력하세요.');
        wAnnualRaw = floorWon(flowRate * RULES.electricPerCms);
        monthlyRaw = floorWon(wAnnualRaw / 12);
        monthlyLabel = '전기사업용수 — ㎥/초당 연액 20만원';
      } else {
        pipeDia = toNum(o.pipeDia, 100);
        velocity = toNum(o.velocity, 1);
        if (!(pipeDia > 0)) errors.push('관의 지름(mm)을 0보다 큰 값으로 입력하세요.');
        if (pipeDia > 800 && !(velocity > 0)) errors.push('관의 지름이 800mm를 넘으면 관내유속(m/sec)을 0보다 큰 값으로 입력하세요.');
        var pm = pipeMonthly(pipeDia, velocity);
        monthlyRaw = pm.monthly; monthlyLabel = pm.label; perSec = pm.perSec || 0; monthVolume = pm.monthVolume || 0;
        wAnnualRaw = floorWon(monthlyRaw * 12);
      }
      var wBaseFee = floorWon(wAnnualRaw * wFactor);
      var wLocalFee = floorWon(wBaseFee * localRatio / 100);

      annualBase = wAnnualRaw;
      preRelief = wLocalFee;

      base.waterType = waterType; base.waterLabel = monthlyLabel;
      base.flowRate = flowRate; base.pipeDia = pipeDia; base.velocity = velocity;
      base.perSec = perSec; base.monthVolume = monthVolume;
      base.wMonthly = monthlyRaw; base.wMonths = wMonths; base.wDays = wDays;
      base.wAnnualRaw = wAnnualRaw; base.baseFee = wBaseFee; base.localFee = wLocalFee;
      base.termFactor = round4(wFactor);
      base.termLabel = wMonths + '개월 ' + wDays + '일';

      // 관 지름 구간별 월액표 (+ 전기사업용수)
      base.termsTable = [{
        key: 'electric', label: '전기사업용수 — ㎥/초당 연액 20만원', col1: '㎥/초 연 200,000원',
        col2: '', annual: RULES.electricPerCms, selected: waterType === 'electric'
      }].concat(PIPE_BRACKETS.map(function (b) {
        var m = b.monthly === null ? null : b.monthly;
        return {
          key: 'pipe' + b.min, label: b.label.replace(' — ', ' | ').split(' | ')[0],
          col1: b.monthly === null ? '10mm당 월 1만원' : comma(b.monthly) + '원/월',
          col2: b.monthly === null ? '—' : comma(b.monthly * 12) + '원/년',
          annual: b.monthly === null ? 0 : b.monthly * 12,
          selected: waterType === 'pipe' && ((b.monthly === null && pipeDia <= 100 && pipeDia > 0) ||
            (b.monthly !== null && pipeDia > b.min && pipeDia <= b.max))
        };
      }));
      base.termsTable.push({
        key: 'pipeOver', label: '관의 지름 800mm 초과', col1: '월 최대 취수 가능량 × 1천㎥당 200원',
        col2: '공식 산정', annual: 0, selected: waterType === 'pipe' && pipeDia > 800
      });

      base.remainTable = [1, 3, 6, 12].map(function (m) {
        return {
          months: m, label: (m === 12 ? '1년(12개월)' : m + '개월'),
          factor: round4(m / 12),
          fee: waterType === 'electric' ? floorWon(wAnnualRaw * m / 12) : floorWon(monthlyRaw * m),
          selected: wMonths === m && wDays === 0
        };
      });
      base.tableNotes = {
        termsCaption: '별표 2 제3호 — 물을 끌어 들이기 위한 점용·사용 산정방식 (관 지름 구간별 월액 · 전기사업용수는 ㎥/초당 연액)',
        remainCaption: '같은 조건에서 기간만 바꾼 점용료 (월액 × 개월 — 1년 미만 끝수는 일할)' + (waterType === 'electric' ? ' · 전기사업용수는 연액 × 개월/12' : '')
      };

      if (waterType === 'pipe' && pipeDia > 800) {
        warnings.push({
          label: '800mm 초과 — 월 최대 취수 가능량 공식', detail: '별표 2 제3호 나목: 관의 지름 800mm 초과는 월 최대 취수 가능량을 공식(초당 끌어들이는 물의 양 = 관의 지름² × 관내유속(m/sec) ÷ (146² × 60))에 따라 산정하여 1천㎥당 200원을 적용합니다. 법문에 월의 일수 기준이 없어 이 계산기는 30일·24시간으로 가정했습니다(월 약 ' + comma(Math.round(monthVolume)) + '㎥ · 초당 ' + round4(perSec) + '㎥). 관할 공유수면관리청 고지서 금액을 확인하세요.'
        });
      }
      if (waterType === 'pipe' && pipeDia <= 100) {
        warnings.push({
          label: '관의 지름 100mm 이하 — 10mm당 월 1만원', detail: '별표 2 제3호 나목: 관의 지름 100mm 이하는 관의 지름 10mm당 월액 1만원입니다. 이 계산기는 지름 × 1,000원(월)으로 계산했습니다(100mm → 월 100,000원).'
        });
      }
      warnings.push({
        label: '물을 내보내는 행위만 있는 경우', detail: '별표 2 제3호는 "물을 끌어 들이기 위한 점용·사용"을 정합니다. 공유수면으로 물을 내보내는 행위만 있고 끌어들이지 않는다면 제9호 나목(0.5/100) 해당 여부 등을 공유수면관리청에 확인하세요.'
      });
    }

    // ------------------------------------------------------------ ③ 토석·준설토·배출
    else {
      var soilType = o.soilType || 'aggregate';
      if (['aggregate', 'aggregateDredge', 'discharge', 'mineral', 'mineralDredge', 'mineralPlus'].indexOf(soilType) < 0) soilType = 'aggregate';
      var unitPrice = toNum(o.unitPrice, 20000);
      var qty = toNum(o.qty, 1000);
      var dischargeQty = toNum(o.dischargeQty, 10000);
      var soilLandPrice = toNum(o.soilLandPrice, 100000);
      var soilAreaIn = toNum(o.soilArea, 100);
      var sa = appliedArea(soilAreaIn);
      var soilAreaApplied = sa.applied, soilAreaFloored = sa.floored;
      var soilAmount = 0, aggPart = 0, landPart = 0, rateText = '', soilLabel = '';

      if (soilType === 'aggregate' || soilType === 'aggregateDredge' || soilType === 'mineralPlus') {
        if (!(unitPrice > 0)) errors.push('도매가격 평균치(원/㎥)를 0보다 큰 값으로 입력하세요.');
        if (!(qty > 0)) errors.push('채취량(㎥)을 0보다 큰 값으로 입력하세요.');
      }
      if (soilType === 'discharge') {
        if (!(dischargeQty > 0)) errors.push('준설토 배출량(㎥)을 0보다 큰 값으로 입력하세요.');
      }
      if (soilType === 'mineral' || soilType === 'mineralDredge' || soilType === 'mineralPlus') {
        if (!(soilLandPrice > 0)) errors.push('인접 토지가격(원/㎡)을 0보다 큰 값으로 입력하세요.');
        if (!(soilAreaIn > 0)) errors.push('점용면적(㎡)을 0보다 큰 값으로 입력하세요.');
      }

      if (soilType === 'aggregate') {
        soilAmount = floorWon(unitPrice * qty * RULES.aggregateRate);
        rateText = '30/100'; soilLabel = '흙·돌·모래·자갈·준설토 채취 (제4호 가목)';
      } else if (soilType === 'aggregateDredge') {
        soilAmount = floorWon(unitPrice * qty * RULES.aggregateDredgeRate);
        rateText = '10/100'; soilLabel = '어장·어항·항만구역 준설 목적 동시 수반 (제4호 다목)';
      } else if (soilType === 'discharge') {
        soilAmount = floorWon(dischargeQty * RULES.dischargePerCubic);
        rateText = '100원/㎥'; soilLabel = '준설토 해양 배출 (제8호)';
      } else if (soilType === 'mineral') {
        landPart = floorWon(soilAreaApplied * soilLandPrice * RULES.mineralRate);
        soilAmount = landPart; rateText = '15/100'; soilLabel = '광물 채취·탐사 (제7호)';
      } else if (soilType === 'mineralDredge') {
        landPart = floorWon(soilAreaApplied * soilLandPrice * RULES.mineralDredgeRate);
        soilAmount = landPart; rateText = '5/100'; soilLabel = '광물 채취·탐사 — 준설 목적 동시 수반 (제7호 단서)';
      } else { // mineralPlus
        landPart = floorWon(soilAreaApplied * soilLandPrice * RULES.mineralRate);
        aggPart = floorWon(unitPrice * qty * RULES.aggregateRate);
        soilAmount = landPart + aggPart; rateText = '15/100 + 제4호 가목 30/100 가산';
        soilLabel = '광물 채취 + 부가 골재 제4호 가산 (제7호 단서)';
      }
      var sLocalFee = floorWon(soilAmount * localRatio / 100);
      annualBase = soilAmount;
      preRelief = sLocalFee;

      base.soilType = soilType; base.soilLabel = soilLabel; base.soilRateText = rateText;
      base.unitPrice = unitPrice; base.qty = qty; base.dischargeQty = dischargeQty;
      base.soilLandPrice = soilLandPrice; base.soilArea = round2(soilAreaIn); base.soilAreaApplied = soilAreaApplied; base.soilAreaFloored = soilAreaFloored;
      base.aggPart = aggPart; base.landPart = landPart; base.soilAmount = soilAmount; base.localFee = sLocalFee;

      // 유형별 비교표
      var cmp = [];
      function pushCmp(key, label, amount, selected) {
        cmp.push({ key: key, label: label, rateText: '', annual: amount, selected: selected });
      }
      if (soilType === 'aggregate' || soilType === 'aggregateDredge') {
        pushCmp('aggregate', '제4호 가목 흙·돌·모래·자갈·준설토 채취 30/100', floorWon(unitPrice * qty * RULES.aggregateRate), soilType === 'aggregate');
        pushCmp('aggregateDredge', '제4호 다목 준설 목적 동시 수반 10/100', floorWon(unitPrice * qty * RULES.aggregateDredgeRate), soilType === 'aggregateDredge');
      } else if (soilType === 'discharge') {
        pushCmp('discharge', '제8호 준설토 해양 배출 — 배출량(㎥)당 100원', floorWon(dischargeQty * RULES.dischargePerCubic), true);
      } else {
        pushCmp('mineral', '제7호 광물 채취·탐사 15/100', floorWon(soilAreaApplied * soilLandPrice * RULES.mineralRate), soilType === 'mineral');
        pushCmp('mineralDredge', '제7호 단서 준설 목적 동시 수반 5/100', floorWon(soilAreaApplied * soilLandPrice * RULES.mineralDredgeRate), soilType === 'mineralDredge');
        pushCmp('mineralPlus', '제7호 + 제4호 가목 30/100 골재 가산', floorWon(soilAreaApplied * soilLandPrice * RULES.mineralRate) + floorWon(unitPrice * qty * RULES.aggregateRate), soilType === 'mineralPlus');
      }
      base.termsTable = cmp;

      // 수량·면적별 표
      if (soilType === 'aggregate' || soilType === 'aggregateDredge') {
        var r0 = soilType === 'aggregate' ? RULES.aggregateRate : RULES.aggregateDredgeRate;
        base.remainTable = [100, 500, 1000, 5000, 10000].map(function (q) {
          return { key: String(q), label: comma(q) + '㎥', fee: floorWon(unitPrice * q * r0), selected: q === qty };
        });
        base.tableNotes = {
          termsCaption: '같은 도매가격 ' + comma(unitPrice) + '원/㎥ · 채취량 ' + comma(qty) + '㎥ 기준 — 제4호 산정방식 비교 (조례 비율·감면 전)',
          remainCaption: '채취량별 점용료 (' + (soilType === 'aggregate' ? '30/100' : '10/100') + ' · 조례 비율·감면 전)'
        };
      } else if (soilType === 'discharge') {
        base.remainTable = [1000, 5000, 10000, 50000, 100000].map(function (q) {
          return { key: String(q), label: comma(q) + '㎥', fee: floorWon(q * RULES.dischargePerCubic), selected: q === dischargeQty };
        });
        base.tableNotes = {
          termsCaption: '준설토 해양 배출 — 배출량(㎥)당 100원 (제8호)',
          remainCaption: '배출량별 사용료 (1㎥당 100원)'
        };
      } else {
        base.remainTable = [100, 500, 1000, 5000, 10000].map(function (a) {
          var f = soilType === 'mineralDredge' ? RULES.mineralDredgeRate : RULES.mineralRate;
          var amt = floorWon(a * soilLandPrice * f);
          if (soilType === 'mineralPlus') amt += floorWon(unitPrice * qty * RULES.aggregateRate);
          return { key: String(a), label: comma(a) + '㎡', fee: amt, selected: a === soilAreaApplied };
        });
        base.tableNotes = {
          termsCaption: '같은 토지가격 ' + comma(soilLandPrice) + '원/㎡ · 면적 ' + comma(soilAreaApplied) + '㎡ 기준 — 제7호 산정방식 비교 (조례 비율·감면 전)',
          remainCaption: '점용면적별 점용료 (' + (soilType === 'mineralDredge' ? '5/100' : '15/100') + (soilType === 'mineralPlus' ? ' + 골재 가산' : '') + ' · 조례 비율·감면 전)'
        };
      }
      base.termFactor = 1; base.termLabel = '수량·면적 기준 (기간 비례 없음)';

      if (soilType === 'aggregate' || soilType === 'aggregateDredge') {
        warnings.push({
          label: '도매가격 평균치 — 전년도 10월 중 2회 이상 조사', detail: '별표 2 제4호 가목: 해당 특별자치시장·시장·군수·구청장이 전년도 10월 중에 2회 이상 조사한 가격을 시·도지사의 조정을 거쳐 고시한 흙·돌·모래·자갈 또는 준설토의 도매가격 평균치의 30/100입니다. 조사가격이 없는 지역은 담당 공무원·골재협회·골재 관련 가격조사기관 2개 이상의 산술평균치 등을 씁니다.'
        });
        warnings.push({
          label: '준설토 채취 — 매립용·성토용·골재용만 해당', detail: '별표 2 제4호는 흙·돌·모래·자갈 또는 준설토(매립용·성토용 또는 골재용으로 활용하는 경우만 해당)의 채취를 정합니다. 어장·어항·항만구역을 준설하는 목적을 동시에 갖는 경우에는 가목 가격 평균치의 10/100입니다(다목).'
        });
        warnings.push({
          label: '매년 초 고시 — 시·도지사가 낮게 조정 가능', detail: '별표 2 비고 3: 가격조사는 둘 이상의 지역에서 실시하고 매년 초 해당 연도 적용 지역별 조사가격을 시·도지사의 조정을 거쳐 고시합니다. 가격 안정을 위해 필요하면 지자체 조례로 결정금액 이하로 낮출 수 있습니다.'
        });
      } else if (soilType === 'discharge') {
        warnings.push({
          label: '준설토 해양 배출 — 배출량(㎥)당 100원', detail: '별표 2 제8호: 준설토를 해양에 배출하기 위한 점용·사용은 배출량(㎥)당 100원입니다. 다만 「해양폐기물 및 해양오염퇴적물 관리법」 제7조제2항에 지정된 폐기물배출해역에 배출하는 경우는 제외합니다.'
        });
      } else {
        warnings.push({
          label: '광물 채취·탐사 15/100 — 준설 목적 동시 수반 5/100', detail: '별표 2 제7호: 「광업법」·「해저광물자원 개발법」에 따른 광물채취·탐사는 인접 토지가격의 15/100입니다. 광물채취행위가 어장·어항·항만구역을 준설하는 목적을 갖는 경우에는 5/100로 하되, 광물을 채취할 때 부가적으로 발생하는 흙·돌·모래·자갈을 「골재채취법」에 따른 골재로 활용하는 경우에 한정하여 제4호 각 목의 어느 하나를 가산 적용합니다.'
        });
      }
      if (soilAreaFloored) {
        warnings.push({
          label: '점용면적 1㎡ 미만 끝수 절사', detail: '별표 2 비고 5: 점용면적에 1㎡ 미만의 끝수가 있으면 이를 계산하지 않습니다(총 점용면적이 1㎡ 미만인 경우에는 그러하지 아니합니다). 입력 ' + numText(soilAreaIn) + '㎡ → 적용 ' + comma(soilAreaApplied) + '㎡.'
        });
      }
    }

    if (errors.length) {
      base.ok = false;
      base.errors = errors;
      base.warnings = warnings;
      base.checks = [];
      base.termsTable = [];
      base.remainTable = [];
      base.adjustTable = [];
      base.tableNotes = {};
      base.final = 0;
      return base;
    }

    // ------------------------------------------------------------ 감면 (시행령 제14조)
    var afterRelief = preRelief;
    if (relief.kind === 'exempt') afterRelief = 0;
    else if (relief.kind === 'half') afterRelief = floorWon(preRelief * 0.5);
    else if (relief.kind === 'special') afterRelief = floorWon(preRelief * (1 - reliefPct / 100));

    // ------------------------------------------------------------ 조정산식 (법 제14조 · 시행령 별표 1)
    var adj = { applied: false, adjusted: afterRelief, growth: null, bracket: null, coeff: null, reason: '' };
    if (prevFee > 0) {
      adj = adjustFee(prevFee, afterRelief, continued);
    }
    var cappedAmt = adj.applied ? adj.adjusted : afterRelief;

    // ------------------------------------------------------------ 2천원 미만 미징수 (비고 6)
    var smallExempted = cappedAmt > 0 && cappedAmt < RULES.minFee;
    var finalFee = smallExempted ? 0 : cappedAmt;

    // ------------------------------------------------------------ 분할납부 · 보증금
    var yearBasis = 0;
    if (base.mode === 'soil') yearBasis = finalFee;
    else yearBasis = base.termFactor > 0 ? floorWon(cappedAmt / base.termFactor) : finalFee;
    var splitEligible = yearBasis > RULES.splitThreshold;
    var splitReason = '';
    if (finalFee <= 0) splitReason = '납부할 점용료·사용료가 0원입니다.';
    else if (splitEligible) splitReason = '연간 ' + comma(yearBasis) + '원 > 30만원 — 연 4회 이내 분할납부 가능 (시행령 제15조①)';
    else splitReason = '연간 ' + comma(yearBasis) + '원 ≤ 30만원 — 분할납부 대상 아님 (1회 납부 원칙)';
    var depositEligible = yearBasis >= RULES.depositThreshold;
    var depositMax = depositEligible ? floorWon(yearBasis * RULES.depositMaxRate) : 0;

    var latePenalty = finalFee > 0 ? floorWon(finalFee * RULES.latePenaltyRate) : 0;
    var penalty = finalFee > 0 ? floorWon(finalFee * RULES.unauthorizedRate) : 0;
    var penaltyLate = penalty > 0 ? floorWon(penalty * RULES.latePenaltyRate) : 0;

    base.ok = true;
    base.amountBeforeLocal = annualBase;
    base.amountBeforeRelief = preRelief;
    base.amountAfterRelief = afterRelief;
    base.growthRate = adj.growth === null ? null : round4(adj.growth);
    base.adjustApplied = adj.applied;
    base.adjustBracket = adj.bracket ? adj.bracket.key : null;
    base.adjustBracketLabel = adj.bracket ? adj.bracket.label : '';
    base.adjustCoeff = adj.coeff === null ? null : round4(adj.coeff);
    base.adjustReason = adj.reason;
    base.adjustedAmount = cappedAmt;
    base.preSmall = cappedAmt;
    base.smallExempted = smallExempted;
    base.final = finalFee;
    base.yearBasis = yearBasis;
    base.splitEligible = splitEligible;
    base.splitReason = splitReason;
    base.depositEligible = depositEligible;
    base.depositMax = depositMax;
    base.latePenalty = latePenalty;
    base.penalty = penalty;
    base.penaltyLate = penaltyLate;

    base.adjustTable = ADJUST_BRACKETS.map(function (b) {
      return { key: b.key, label: b.label, formula: b.formula, selected: adj.applied && adj.bracket && adj.bracket.key === b.key };
    });

    // ------------------------------------------------------------ 경고
    if (base.localReduced) {
      warnings.push({
        label: '조례·지자체 반영 비율 — ' + comma(localRatio) + '%', detail: '법 제13조①·시행령 제13조③: 해양수산부장관이 관리하는 공유수면 외의 공유수면에 대한 점용료·사용료는 시행령 제13조①의 산정기준과 시행령 별표 1·시행규칙 별표 2의 산정방식에서 정한 범위에서 해당 지방자치단체의 조례로 정합니다. 입력한 비율(' + comma(localRatio) + '%)을 반영했습니다. 관할 지자체 조례를 확인하세요.'
      });
    }
    if (relief.kind !== 'none') {
      warnings.push({
        label: '감면 — ' + (relief.kind === 'exempt' ? '전액 감면' : (relief.kind === 'half' ? '100분의 50 감면' : '관리청 고시 비율 감면')),
        detail: '법 제13조① 단서·시행령 제14조: ' + relief.label + '. 감면 전 ' + comma(preRelief) + '원 → 감면 후 ' + comma(afterRelief) + '원. 감면 해당 여부와 비율은 공유수면관리청이 허가 시 판단합니다.'
      });
    }
    if (prevFee > 0) {
      if (adj.applied) {
        warnings.push({
          label: '전년도 대비 10% 이상 증가 — 조정산식 적용 (' + adj.bracket.label + ')',
          detail: '법 제14조·시행령 제17조·[별표 1]: 동일인(권리·의무를 이전받거나 상속받은 자 포함)이 같은 공유수면을 2년 이상 계속 점용·사용하고, 해당 연도의 연간 점용료·사용료가 전년도보다 100분의 10 이상 증가한 경우 대통령령으로 정하는 계산식에 따라 조정한 금액을 징수할 수 있습니다. 전년도 ' + comma(prevFee) + '원 → 올해 산정 ' + comma(afterRelief) + '원 (' + pctText(adj.growth) + ' 증가) → 조정 ' + comma(adj.adjusted) + '원 (계수 ' + adj.coeff.toFixed(6) + ').'
        });
      } else {
        warnings.push({
          label: '전년도 대비 조정산식 미적용', detail: '법 제14조: ' + (adj.reason || '전년도 대비 10% 이상 증가하지 않았거나 2년 이상 계속 점용·사용이 아닌 경우') + '. 계산액 ' + comma(afterRelief) + '원을 그대로 적용합니다. 전년도 점용료·사용료는 전년도에 실제로 부과한 금액을 넣으세요(법령해석: 조정하여 실제로 부과한 사용료).'
        });
      }
    } else {
      warnings.push({
        label: '전년도 대비 조정산식 — 전년도 납부액을 넣으면 자동 판정',
        detail: '법 제14조·시행령 [별표 1]: 같은 공유수면을 2년 이상 계속 점용·사용하는 경우로서 해당 연도의 연간 점용료·사용료가 전년도보다 100분의 10 이상 증가하면 6구간 누진 조정산식을 적용합니다. 전년도에 부과된 점용료·사용료를 입력하고 「2년 이상 계속」을 고르면 조정 여부를 판정합니다.'
      });
    }
    if (smallExempted) {
      warnings.push({
        label: '2천원 미만 — 징수하지 않음', detail: '별표 2 비고 6: 공유수면관리청에서 점용료·사용료를 산정한 결과 2천원 미만인 경우에는 이를 징수하지 않습니다. 계산액 ' + comma(cappedAmt) + '원 → 0원.'
      });
    } else {
      warnings.push({
        label: '2천원 미만이면 미징수 — 비고 6', detail: '별표 2 비고 6: 산정 결과 점용료·사용료가 2천원 미만인 경우에는 이를 징수하지 않습니다(하천점용료 5천원 미만과 다릅니다).'
      });
    }
    warnings.push({
      label: '분할납부 — 연간 30만원 초과, 연 4회 이내', detail: '시행령 제15조①: 연간 점용료·사용료가 30만원을 초과하는 경우에는 연 4회 이내에서 분할납부하게 할 수 있으며, 납부 잔액에는 「국유재산법 시행령」 제30조제5항 후단에 따른 이자를 가산하여야 합니다(이자율 미반영). 시행규칙 제13조: 매 회분 개시 후 1개월 이내 징수, 납입기한은 납입고지서를 받은 날부터 15일 이내. 연간 1천만원 이상이면 허가 시 보증금 예치 또는 이행보증(연간의 100분의 10 이하, 시행령 제15조②).'
    });
    warnings.push({
      label: '납부기한 미납 시 가산금 100분의 3', detail: '법 제13조⑦·시행령 제15조의2①: 점용료·사용료를 납입기한까지 내지 않으면 내야 할 점용료·사용료의 100분의 3에 해당하는 가산금을 징수합니다. 이 계산기의 ' + comma(finalFee) + '원 기준 가산금 참고값은 ' + comma(latePenalty) + '원입니다.'
    });
    warnings.push({
      label: '무허가·기간초과 점용 시 변상금 — 점용료·사용료에 해당하는 금액의 120%', detail: '법 제15조①·시행령 제18조: 점용·사용허가를 받지 않고 점용·사용하거나 기간 변경허가 없이 허가받은 기간을 초과하여 점용·사용한 자에게는 점용료·사용료에 해당하는 금액의 100분의 120에 해당하는 변상금을 징수하여야 합니다. 이 계산기 점용료 ' + comma(finalFee) + '원 기준 변상금 참고값은 ' + comma(penalty) + '원이고, 체납 시 100분의 3 가산금은 ' + comma(penaltyLate) + '원입니다(변상금은 허가 기간을 초과한 기간에 대해 회계연도별로 산출해 합산, 납부기한 통지받은 날부터 20일).'
    });
    warnings.push({
      label: '납부 시기 — 1년 미만은 허가 시, 1년 이상은 매년 6월 1일 기준 3개월 이내', detail: '시행규칙 제11조①: ①허가기간이 1년 미만이면 허가할 때 징수합니다. ②1년 이상이면 처음에는 허가 후 최초로 도래하는 5월 31일까지의 기간에 해당하는 점용료·사용료를 허가할 때 징수하고, 그 이후는 매년 6월 1일을 기준으로 매 1년마다 징수하되 징수기간은 6월 1일부터 3개월 이내입니다. 납입기한은 납입고지일부터 20일(시행규칙 제11조④)입니다.'
    });
    warnings.push({
      label: '관할 공유수면관리청 고지서 금액이 우선', detail: '공유수면법 제13조·시행령 제13조③: 해양수산부장관(지방해양수산청) 또는 특별시장·광역시장·특별자치시장·도지사·특별자치도지사·시장·군수·구청장이 관리하고, 지자체 조례와 허가 목적·면적·개별공시지가에 따라 실제 부과액이 정해집니다. 이 계산기는 시행규칙 별표 2와 입력값으로 산정한 참고값입니다.'
    });

    // ------------------------------------------------------------ 적용 기준 확인
    var checks = [];
    if (base.mode === 'land') {
      checks.push({ key: 'purpose', label: '점용 목적 — ' + base.purposeShort, ok: true, detail: base.purposeLabel + ' · ' + base.purposeNote });
      checks.push({ key: 'rate', label: '적용 요율 — 인접 토지가격의 ' + base.rateText, ok: true, detail: base.rateText + ' (연간 점용면적 × 토지가격)' });
      checks.push({ key: 'base', label: '토지가격 — ' + comma(base.landPrice) + '원/㎡', ok: base.landPrice > 0, detail: '개별공시지가(비고 1) · 입력값 기준' });
      checks.push({ key: 'term', label: '점용면적 · 기간', ok: true, detail: '면적 ' + comma(base.areaApplied) + '㎡' + (base.areaFloored ? ' (끝수 절사)' : '') + ' · ' + base.termLabel + ' (' + base.termFactor + '년)' });
      checks.push({ key: 'relief', label: '감면', ok: true, detail: relief.label });
      checks.push({ key: 'adjust', label: '전년도 대비 조정산식', ok: true, detail: base.adjustApplied ? '적용 — ' + base.adjustBracketLabel + ' → ' + comma(base.adjustedAmount) + '원' : (base.prevFee > 0 ? '미적용 (' + (base.adjustReason || '10% 미만') + ')' : '전년도 납부액 미입력') });
      checks.push({ key: 'split', label: '분할납부', ok: base.splitEligible, detail: base.splitReason });
      checks.push({ key: 'small', label: '2천원 미만 미징수', ok: !base.smallExempted, detail: base.smallExempted ? '계산액 ' + comma(base.preSmall) + '원 < 2,000원 → 0원' : '2,000원 이상' });
    } else if (base.mode === 'water') {
      checks.push({ key: 'purpose', label: '취수 유형 — ' + (base.waterType === 'electric' ? '전기사업용수' : '가목 외 용수 (관의 지름)'), ok: true, detail: base.waterLabel });
      checks.push({ key: 'base', label: (base.waterType === 'electric' ? '연액 — ' + comma(base.wAnnualRaw) + '원' : '월액 — ' + comma(base.wMonthly) + '원'), ok: true, detail: base.waterType === 'electric' ? '초당 ' + base.flowRate + '㎥ × 연 200,000원 = 연 ' + comma(base.wAnnualRaw) + '원' : '관 지름 ' + comma(base.pipeDia) + 'mm' + (base.pipeDia > 800 ? ' · 유속 ' + base.velocity + 'm/s' : '') });
      checks.push({ key: 'term', label: '점용·사용기간', ok: true, detail: base.termLabel + ' (' + base.termFactor + '년)' });
      checks.push({ key: 'relief', label: '감면', ok: true, detail: relief.label });
      checks.push({ key: 'adjust', label: '전년도 대비 조정산식', ok: true, detail: base.adjustApplied ? '적용 — ' + base.adjustBracketLabel + ' → ' + comma(base.adjustedAmount) + '원' : (base.prevFee > 0 ? '미적용 (' + (base.adjustReason || '10% 미만') + ')' : '전년도 납부액 미입력') });
      checks.push({ key: 'split', label: '분할납부', ok: base.splitEligible, detail: base.splitReason });
      checks.push({ key: 'small', label: '2천원 미만 미징수', ok: !base.smallExempted, detail: base.smallExempted ? '계산액 ' + comma(base.preSmall) + '원 < 2,000원 → 0원' : '2,000원 이상' });
    } else {
      checks.push({ key: 'purpose', label: '대상 — ' + base.soilLabel, ok: true, detail: base.soilRateText });
      checks.push({ key: 'base', label: '산정 기초', ok: true, detail: base.soilType === 'discharge' ? '배출량 ' + comma(base.dischargeQty) + '㎥ × 100원' : (base.soilType === 'mineral' || base.soilType === 'mineralDredge' || base.soilType === 'mineralPlus' ? '토지가격 ' + comma(base.soilLandPrice) + '원/㎡ · 면적 ' + comma(base.soilAreaApplied) + '㎡' + (base.soilType === 'mineralPlus' ? ' + 도매가격 ' + comma(base.unitPrice) + '원/㎥ · ' + comma(base.qty) + '㎥' : '') : '도매가격 ' + comma(base.unitPrice) + '원/㎥ · 채취량 ' + comma(base.qty) + '㎥') });
      checks.push({ key: 'relief', label: '감면', ok: true, detail: relief.label });
      checks.push({ key: 'adjust', label: '전년도 대비 조정산식', ok: true, detail: base.adjustApplied ? '적용 — ' + base.adjustBracketLabel + ' → ' + comma(base.adjustedAmount) + '원' : (base.prevFee > 0 ? '미적용 (' + (base.adjustReason || '10% 미만') + ')' : '전년도 납부액 미입력') });
      checks.push({ key: 'split', label: '분할납부', ok: base.splitEligible, detail: base.splitReason });
      checks.push({ key: 'small', label: '2천원 미만 미징수', ok: !base.smallExempted, detail: base.smallExempted ? '계산액 ' + comma(base.preSmall) + '원 < 2,000원 → 0원' : '2,000원 이상' });
    }
    base.checks = checks;

    return base;
  }

  return {
    compute: compute,
    purposeList: purposeList,
    adjustBrackets: adjustBrackets,
    pipeBrackets: pipeBrackets,
    adjustFee: adjustFee,
    adjustWithRate: adjustWithRate,
    pipeMonthly: pipeMonthly,
    electricMonthly: electricMonthly,
    RULES: RULES,
    PURPOSES: PURPOSES,
    RELIEFS: RELIEFS,
    ADJUST_BRACKETS: ADJUST_BRACKETS,
    PIPE_BRACKETS: PIPE_BRACKETS
  };
});
