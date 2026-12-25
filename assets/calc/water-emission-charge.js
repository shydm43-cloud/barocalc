/* 수질 기본배출부과금 계산 엔진 — 2026-12-25 기준.
   근거 (원문 대조, 2026-12-25):
     · 「물환경보전법」 [시행 2026. 2. 19.] [법률 제21368호, 2026. 2. 19., 일부개정]
       제41조① (배출부과금 구분 — 1호 가목: 배출시설에서 배출허용기준 이하로 배출되나 방류수 수질기준을 초과하는 경우,
       1호 나목: 공공폐수처리시설·공공하수처리시설에서 방류수 수질기준을 초과하는 경우, 2호 초과배출부과금),
       ② 부과 시 고려사항, ③ 방류수 수질기준 이하 배출 사업자 부과 금지·감면, ④ 가산금, ⑤ 가산금은 「국세기본법」 제47조의4 준용,
       ⑥ 환경개선특별회계 세입, ⑦ 징수비용, ⑧ 체납처분.
     · 「물환경보전법 시행령」 [시행 2026. 3. 24.] [대통령령 제36220호, 2026. 3. 24., 타법개정]
       제41조① 기본배출부과금 = 기준 이내 배출량 × 수질오염물질 1킬로그램당 부과금액 × 연도별 부과금산정지수 ×
         사업장별 부과계수 × 지역별 부과계수 × 방류수수질기준초과율별 부과계수
       ② 기준 이내 배출량 = 배출허용기준의 범위에서 방류수 수질기준을 초과한 배출량(나목은 방류수 수질기준을 초과한 배출량)
       ③ 1kg당 부과금액은 제45조⑤ 준용(별표 14), 산정지수는 제49조①, 사업장별 계수 별표 9, 지역별 계수 별표 10, 초과율별 계수 별표 11
       ④ 공동방지시설은 사업장별 산정 금액의 합
       ⑤ 측정기기부착사업장등(TMS)은 24시간 평균치로 산정
       제42조 기본배출부과금 부과 대상 수질오염물질 = 유기물질, 부유물질
       제43조 반기별 부과, 부과기준일·부과기간은 별표 12
       제44조① 부과기간 완료일부터 30일 이내 확정배출량 자료 제출
       ② 확정배출량 = 일일평균 기준 이내 배출량 × 실제 조업일수
        가. 일일평균 기준 이내 배출량 = 일일평균배출량 − (방류수수질기준농도 × 일일평균유량)
        다. 일일오염물질배출량 = 배출농도 × 일일유량
       제45조 초과배출부과금(참고) — ③1호 정액부과금 1종 400만·2종 300만·3종 200만·4종 100만·5종 50만원, ③2호 500만원
       제49조① 연도별 부과금산정지수 = 전년도 산정지수 × 가격변동지수(매년 고시)
       제50조 자료 미제출·부적합 시 기준이내배출량 조정(검사배출량의 100분의 120)
       제52조 감면 — ①1호 제5종사업장, 2호 공공폐수처리시설 유입, 3호 공공하수처리시설 유입 → 면제(②1호)
        ②2호 부과기간 시작일 전 6개월 이상 방류수수질기준 미초과: 6개월~1년 20%·1년~2년 30%·2년~3년 40%·3년 이상 50%
        ②3호 폐수 재이용률: 10~30% 20%·30~60% 50%·60~90% 80%·90% 이상 90%
        ③ 감면 자료는 부과기간이 끝나는 달의 다음 달 말일까지 제출
       제53조①1호 확정배출량 자료제출기간 종료일부터 60일 이내 납부통지, ② 납부기간은 납부통지서 발급일부터 30일
       제54조 조정, 제55조 조정신청(납부통지서 받은 날부터 60일, 30일 이내 처리), 제56조 징수유예·분할납부
       별표 9 사업장별 부과계수 — 1종 1.8/1.7/1.6/1.5/1.4(10,000↑/8,000~/6,000~/4,000~/2,000~), 2종 1.3, 3종 1.2, 4종 1.1
       별표 10 지역별 부과계수 — 청정지역 및 가 지역 1.5, 나 지역 및 특례지역 1.0
       별표 11 방류수수질기준초과율별 부과계수 — 10구간 1.0~2.8(0.2 간격)
        비고 1 초과율 = (배출농도 − 방류수수질기준) ÷ (배출허용기준 − 방류수수질기준) × 100
        비고 2 분모가 방류수수질기준보다 작거나 공공폐수처리시설이면 분모 = 방류수수질기준
       별표 12 부과기준일·부과기간 — 상반기 1.1.~6.30.(기준일 6.30.) / 하반기 7.1.~12.31.(기준일 12.31.)
       별표 13 사업장 규모별 구분 — 1종 2,000㎥/일 이상, 2종 700~2,000, 3종 200~700, 4종 50~200, 5종 그 밖
       별표 14 수질오염물질 1kg당 부과금액 — 유기물질 BOD/COD 250원, TOC 450원, 부유물질 250원
        비고 1 유기물질 초과부과금은 BOD·TOC별 산정 금액 중 높은 금액
     · 「물환경보전법 시행규칙」 [시행 2026. 6. 22.] [기후에너지환경부령 제42호]
       제53조(부과대상 공공하수처리시설), 제54조(확정배출량명세서 별지 제24호서식), 제57조(감면절차), 제58조(별지 제25호서식 산정명세서)
       별표 13 수질오염물질의 배출허용기준 1.가. 청정지역·가지역·나지역·특례지역 구분,
        1.다. 정상가동 중인 공공하수처리시설에 배수설비를 연결한 폐수배출시설은 나지역 기준 적용
     · 「2025년도 가격변동지수 및 2026년도 부과금(과징금) 산정지수」 [기후에너지환경부고시 제2025-58호, 2025. 12. 12., 시행 2026. 1. 1.]
       ① 2025년도 수질배출부과금 가격변동지수 1.0155 ② 2026년도 수질 기본·초과 배출부과금 산정지수 6.8876
     · 「2024년도 가격변동지수 및 2025년도 부과금(과징금)산정지수」 [환경부고시 제2024-280호, 2024. 12. 27., 시행 2025. 1. 1.]
       수질 2025년도 산정지수 6.7825 · 2024년도 가격변동지수 1.0207
     · 「2023년도 가격변동지수 및 2024년도 부과금(과징금)산정지수」 [환경부고시 제2024-4호] — 2024년도 산정지수 6.6451, 가격변동지수 1.0319
     · 「배출부과금 사무처리규정」 [시행 2025. 11. 11.] [기후에너지환경부훈령 제4호, 2025. 11. 5., 일부개정]
       제8조① 부과금·가산금 10원 미만 단수는 계산하지 않음 ② 고지할 부과금·가산금·체납처분비 합계액이 3천원 미만이면 전액 계산하지 않음
       제12조① 납부기한 경과 시 체납 부과금의 100분의 3 가산금 ② 국가·지방자치단체 가산금 미징수
       제13조① 납기경과 후 1일당 체납 부과금의 10만분의 22 중가산금(기간은 60개월 초과 불가)
        ② 체납 부과금 100만원 미만이면 중가산금 미징수 ③ 국가·지방자치단체 미징수
     · 「국고금 관리법」 제47조① 국고금 수입·지출의 10원 미만 끝수 미계산.
     · 이 계산기는 참고값을 산정한다. 실제 부과액은 관할 시·도지사(또는 유역환경청) 고지서가 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcWaterEmissionCharge = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    cutUnit: 10,             // 10원 미만 절사 — 배출부과금 사무처리규정 제8조①, 국고금 관리법 제47조①
    minNotice: 3000,         // 3천원 미만 징수 면제 — 사무처리규정 제8조②
    surchargeRate: 0.03,     // 가산금 100분의 3 — 사무처리규정 제12조①
    middleRatePerDay: 0.00022, // 중가산금 1일 10만분의 22 — 제13조①
    middleMin: 1000000,      // 체납 부과금 100만원 미만 중가산금 미징수 — 제13조②
    middleMaxDays: 1825,     // 60개월 상한(5년 = 1,825일 기준) — 제13조①
    dataDeadlineDays: 30,    // 확정배출량 자료 제출 — 부과기간 완료일부터 30일 — 시행령 제44조①
    noticeDeadlineDays: 60,  // 자료제출기간 종료일부터 60일 이내 납부통지 — 시행령 제53조①1호
    payDeadlineDays: 30,     // 납부통지서 발급일부터 30일 — 시행령 제53조②
    adjustDays: 60,          // 조정신청 — 납부통지서를 받은 날부터 60일 — 제55조②
    adjustReplyDays: 30,     // 조정신청 처리 — 30일 이내 — 제55조③
    adjustRatio: 1.2,        // 기준이내배출량 조정 — 검사배출량의 100분의 120 — 제50조
    violationTolerance: 100, // 초과율 구간 최고 100%까지 — 별표 11
    bracketStep: 10          // 초과율 구간 10% 간격 — 별표 11
  };

  // 수질오염물질 1kg당 부과금액 — 시행령 별표 14 제1호 (기본배출부과금은 제41조③·제45조⑤ 준용)
  var POLLUTANTS = {
    bod: { key: 'bod', label: '유기물질 — BOD/COD 측정', short: '유기물질(BOD/COD)', unit: 250,
           basis: '시행령 별표 14 제1호 — 배출농도를 생물화학적 산소요구량 또는 화학적 산소요구량으로 측정한 경우 250원/kg' },
    toc: { key: 'toc', label: '유기물질 — TOC 측정', short: '유기물질(TOC)', unit: 450,
           basis: '시행령 별표 14 제1호 — 배출농도를 총유기탄소량으로 측정한 경우 450원/kg' },
    ss:  { key: 'ss',  label: '부유물질(SS)', short: '부유물질(SS)', unit: 250,
           basis: '시행령 별표 14 제1호 — 부유물질 250원/kg' }
  };

  // 연도별 부과금산정지수 — 시행령 제49조①에 따라 매년 고시
  var INDEX_YEARS = {
    '2026': { year: 2026, index: 6.8876, priceIndex: 1.0155, priceIndexYear: 2025,
              notice: '기후에너지환경부고시 제2025-58호(2025. 12. 12., 시행 2026. 1. 1.)' },
    '2025': { year: 2025, index: 6.7825, priceIndex: 1.0207, priceIndexYear: 2024,
              notice: '환경부고시 제2024-280호(2024. 12. 27., 시행 2025. 1. 1.)' },
    '2024': { year: 2024, index: 6.6451, priceIndex: 1.0319, priceIndexYear: 2023,
              notice: '환경부고시 제2024-4호' }
  };
  var YEAR_ORDER = ['2026', '2025', '2024'];

  // 사업장별 부과계수 — 시행령 별표 9 (규모별 구분 별표 13)
  var SCALES = [
    { key: 'type1_10000', group: '1종', label: '1종 — 10,000㎥/일 이상', range: '10,000㎥/일 이상', coef: 1.8, flowMin: 10000, flowMax: null, note: '별표 9 제1종사업장 10,000㎥/일 이상' },
    { key: 'type1_8000', group: '1종', label: '1종 — 8,000~10,000㎥/일 미만', range: '8,000㎥/일 이상 10,000㎥/일 미만', coef: 1.7, flowMin: 8000, flowMax: 10000, note: '별표 9 제1종사업장 8,000~10,000㎥/일' },
    { key: 'type1_6000', group: '1종', label: '1종 — 6,000~8,000㎥/일 미만', range: '6,000㎥/일 이상 8,000㎥/일 미만', coef: 1.6, flowMin: 6000, flowMax: 8000, note: '별표 9 제1종사업장 6,000~8,000㎥/일' },
    { key: 'type1_4000', group: '1종', label: '1종 — 4,000~6,000㎥/일 미만', range: '4,000㎥/일 이상 6,000㎥/일 미만', coef: 1.5, flowMin: 4000, flowMax: 6000, note: '별표 9 제1종사업장 4,000~6,000㎥/일' },
    { key: 'type1_2000', group: '1종', label: '1종 — 2,000~4,000㎥/일 미만', range: '2,000㎥/일 이상 4,000㎥/일 미만', coef: 1.4, flowMin: 2000, flowMax: 4000, note: '별표 9 제1종사업장 2,000~4,000㎥/일' },
    { key: 'type2', group: '2종', label: '2종 — 700~2,000㎥/일 미만', range: '700㎥/일 이상 2,000㎥/일 미만', coef: 1.3, flowMin: 700, flowMax: 2000, note: '별표 9 제2종사업장 · 별표 13' },
    { key: 'type3', group: '3종', label: '3종 — 200~700㎥/일 미만', range: '200㎥/일 이상 700㎥/일 미만', coef: 1.2, flowMin: 200, flowMax: 700, note: '별표 9 제3종사업장 · 별표 13' },
    { key: 'type4', group: '4종', label: '4종 — 50~200㎥/일 미만', range: '50㎥/일 이상 200㎥/일 미만', coef: 1.1, flowMin: 50, flowMax: 200, note: '별표 9 제4종사업장 · 별표 13' },
    { key: 'type5', group: '5종', label: '5종 — 50㎥/일 미만 (면제)', range: '50㎥/일 미만', coef: 0, flowMin: 0, flowMax: 50, note: '별표 13 제5종사업장 — 기본배출부과금 면제(시행령 제52조①1호·②1호)', exempt: true }
  ];
  var SCALE_BY_KEY = {};
  for (var si = 0; si < SCALES.length; si++) SCALE_BY_KEY[SCALES[si].key] = SCALES[si];

  // 지역별 부과계수 — 시행령 별표 10 (구분은 시행규칙 별표 13 1.가)
  var REGIONS = {
    clean: { key: 'clean', label: '청정지역·가 지역', coef: 1.5, note: '별표 10 — 청정지역 및 가 지역 1.5' },
    na: { key: 'na', label: '나 지역·특례지역', coef: 1.0, note: '별표 10 — 나 지역 및 특례지역 1.0 (특례지역: 공공폐수처리구역·농공단지)' }
  };
  var REGION_ORDER = ['clean', 'na'];

  // 방류수수질기준초과율별 부과계수 — 시행령 별표 11 (10구간, 0.2 간격)
  var RATE_BRACKETS = [
    { min: 0, max: 10, coef: 1.0, label: '10% 미만' },
    { min: 10, max: 20, coef: 1.2, label: '10% 이상 20% 미만' },
    { min: 20, max: 30, coef: 1.4, label: '20% 이상 30% 미만' },
    { min: 30, max: 40, coef: 1.6, label: '30% 이상 40% 미만' },
    { min: 40, max: 50, coef: 1.8, label: '40% 이상 50% 미만' },
    { min: 50, max: 60, coef: 2.0, label: '50% 이상 60% 미만' },
    { min: 60, max: 70, coef: 2.2, label: '60% 이상 70% 미만' },
    { min: 70, max: 80, coef: 2.4, label: '70% 이상 80% 미만' },
    { min: 80, max: 90, coef: 2.6, label: '80% 이상 90% 미만' },
    { min: 90, max: 100, coef: 2.8, label: '90% 이상 100%까지' }
  ];

  // 감면 — 시행령 제52조
  var RELIEFS = [
    { key: 'none', label: '해당 없음', rate: 0, type: 'none', note: '감면 없음' },
    { key: 'exempt_type5', label: '제5종 사업장 — 면제', rate: 1, type: 'exempt', note: '시행령 제52조①1호·②1호 — 별표 13 제5종사업장' },
    { key: 'exempt_public', label: '공공폐수처리시설·공공하수처리시설에 폐수 유입 — 면제', rate: 1, type: 'exempt', note: '시행령 제52조①2호·3호·②1호' },
    { key: 'period_6m', label: '방류수수질기준 미초과 6개월 이상 1년 내 — 20% 감면', rate: 0.2, type: 'period', note: '시행령 제52조①4호·②2호가목 — 100분의 20' },
    { key: 'period_1y', label: '방류수수질기준 미초과 1년 이상 2년 내 — 30% 감면', rate: 0.3, type: 'period', note: '시행령 제52조②2호나목 — 100분의 30' },
    { key: 'period_2y', label: '방류수수질기준 미초과 2년 이상 3년 내 — 40% 감면', rate: 0.4, type: 'period', note: '시행령 제52조②2호다목 — 100분의 40' },
    { key: 'period_3y', label: '방류수수질기준 미초과 3년 이상 — 50% 감면', rate: 0.5, type: 'period', note: '시행령 제52조②2호라목 — 100분의 50' },
    { key: 'reuse_10', label: '폐수 재이용률 10% 이상 30% 미만 — 20% 감면', rate: 0.2, type: 'reuse', note: '시행령 제52조①5호·②3호가목 — 100분의 20' },
    { key: 'reuse_30', label: '폐수 재이용률 30% 이상 60% 미만 — 50% 감면', rate: 0.5, type: 'reuse', note: '시행령 제52조②3호나목 — 100분의 50' },
    { key: 'reuse_60', label: '폐수 재이용률 60% 이상 90% 미만 — 80% 감면', rate: 0.8, type: 'reuse', note: '시행령 제52조②3호다목 — 100분의 80' },
    { key: 'reuse_90', label: '폐수 재이용률 90% 이상 — 90% 감면', rate: 0.9, type: 'reuse', note: '시행령 제52조②3호라목 — 100분의 90' }
  ];
  var RELIEF_BY_KEY = {};
  for (var ri = 0; ri < RELIEFS.length; ri++) RELIEF_BY_KEY[RELIEFS[ri].key] = RELIEFS[ri];

  // 안내용 참고 표 — 초과배출부과금 정액부과금 (시행령 제45조③)
  var OVERCHARGE_FIXED = [
    { key: 'type1', label: '1종사업장', amount: 4000000 },
    { key: 'type2', label: '2종사업장', amount: 3000000 },
    { key: 'type3', label: '3종사업장', amount: 2000000 },
    { key: 'type4', label: '4종사업장', amount: 1000000 },
    { key: 'type5', label: '5종사업장', amount: 500000 },
    { key: 'norun', label: '폐수무방류배출시설(공공수역 배출)', amount: 5000000 }
  ];

  function n(v) {
    var x = Number(v);
    return isFinite(x) ? x : 0;
  }
  function floor10(x) {
    if (!(x > 0)) return 0;
    return Math.floor(x / 10 + 1e-9) * 10;
  }
  function pct(x) { return Math.round((Number(x) || 0) * 100) / 100; }
  function pct4(x) { return Math.round((Number(x) || 0) * 10000) / 10000; }
  function comma(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmtNum(x) {
    var r = Math.round((Number(x) || 0) * 1000) / 1000;
    if (Math.abs(r - Math.round(r)) < 1e-9) return comma(Math.round(r));
    var p = r.toFixed(3).replace(/0+$/, '').replace(/\.$/, '').split('.');
    return comma(p[0]) + '.' + p[1];
  }
  function fmtCoef(x) { var v = Number(x) || 0; return (Math.abs(v - Math.round(v)) < 1e-9) ? v.toFixed(1) : String(v); }

  function bracketOf(p) {
    if (!(p > 0)) return null;
    var idx = Math.floor(p / RULES.bracketStep);
    if (idx > 9) idx = 9;
    if (idx < 0) idx = 0;
    return RATE_BRACKETS[idx];
  }

  // 별표 13 규모별 구분 — 1일 폐수배출량(㎥/일)으로 사업장 종류 판정
  function scaleByFlow(flow) {
    var f = n(flow);
    if (f <= 0) return null;
    if (f >= 2000) {
      if (f >= 10000) return SCALE_BY_KEY.type1_10000;
      if (f >= 8000) return SCALE_BY_KEY.type1_8000;
      if (f >= 6000) return SCALE_BY_KEY.type1_6000;
      if (f >= 4000) return SCALE_BY_KEY.type1_4000;
      return SCALE_BY_KEY.type1_2000;
    }
    if (f >= 700) return SCALE_BY_KEY.type2;
    if (f >= 200) return SCALE_BY_KEY.type3;
    if (f >= 50) return SCALE_BY_KEY.type4;
    return SCALE_BY_KEY.type5;
  }

  function scaleList() {
    return SCALES.map(function (s) {
      return { key: s.key, group: s.group, label: s.label, range: s.range, coef: s.coef, note: s.note, exempt: !!s.exempt };
    });
  }
  function reliefList() {
    return RELIEFS.map(function (r) {
      return { key: r.key, label: r.label, rate: r.rate, type: r.type, note: r.note };
    });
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

  // 초과율과 분모 보정 — 별표 11 비고 1·2
  function rateFromConc(conc, dis, allow, isPublic) {
    var d = allow - dis;
    var adjusted = false;
    var reason = '';
    if (isPublic) {
      adjusted = true;
      reason = '공공폐수처리시설 — 분모를 방류수수질기준으로 보정(별표 11 비고 2)';
    } else if (d < dis) {
      adjusted = true;
      reason = '배출허용기준 − 방류수수질기준(' + pct(d) + ') < 방류수수질기준(' + pct(dis) + ') — 분모를 방류수수질기준으로 보정(별표 11 비고 2)';
    }
    var denom = adjusted ? dis : d;
    var value = denom > 0 ? (conc - dis) / denom * 100 : 0;
    return { pct: value, denom: denom, denomAdjusted: adjusted, denomReason: reason };
  }

  function buildChecks(ctx) {
    var checks = [];
    var p = ctx.pct;
    var sel = { key: ctx.scaleKey, label: ctx.scaleLabel, coef: ctx.scaleCoef, exempt: ctx.scaleExempt };
    var reg = { label: ctx.regionLabel, coef: ctx.regionCoef, note: ctx.regionNote };

    if (ctx.mode === 'helper') {
      checks.push({ label: '일일평균배출량', detail: '배출농도 ' + fmtNum(ctx.helper.conc) + 'mg/L × 일일평균유량 ' + fmtNum(ctx.helper.flow) + '㎥/일 ÷ 1,000 = ' + fmtNum(ctx.helper.dailyDischarge) + 'kg/일 (시행령 제44조②2호다목)', badge: '산출' });
      checks.push({ label: '방류수수질기준 해당량', detail: '방류수수질기준 ' + fmtNum(ctx.helper.dis) + 'mg/L × 일일평균유량 ' + fmtNum(ctx.helper.flow) + '㎥/일 ÷ 1,000 = ' + fmtNum(ctx.helper.dailyStd) + 'kg/일 (제44조②2호가목)', badge: '산출' });
      checks.push({ label: '일일평균 기준 이내 배출량', detail: '일일평균배출량 ' + fmtNum(ctx.helper.dailyDischarge) + ' − ' + fmtNum(ctx.helper.dailyStd) + ' = ' + fmtNum(ctx.helper.dailyWithin) + 'kg/일 (제44조②2호가목)', badge: '기준 이내' });
      checks.push({ label: '확정배출량', detail: '일일평균 기준 이내 배출량 ' + fmtNum(ctx.helper.dailyWithin) + 'kg/일 × 실제 조업일수 ' + fmtNum(ctx.helper.days) + '일 = ' + fmtNum(ctx.totalKg) + 'kg (시행령 제44조②1호)', badge: '확정배출량' });
    } else {
      checks.push({ label: '기준 이내 배출량', detail: ctx.pollutants.map(function (x) { return x.short + ' ' + fmtNum(x.kg) + 'kg'; }).join(' + ') + ' = 합계 ' + fmtNum(ctx.totalKg) + 'kg (배출허용기준 이하·방류수수질기준 초과분 — 시행령 제41조②)', badge: '확인' });
    }

    if (ctx.noCharge) {
      checks.push({ label: '부과 대상', detail: '방류수수질기준 초과율 ' + pct(ctx.pctRaw) + '% — 배출농도가 방류수수질기준 이하이므로 기본배출부과금을 부과하지 않습니다(법 제41조③).', badge: '대상 아님' });
    } else if (ctx.overAllow) {
      checks.push({ label: '부과 대상', detail: '초과율 ' + pct(ctx.pctRaw) + '% — 배출허용기준을 초과하므로 초과배출부과금 대상입니다(법 제41조①2호). 이 계산기는 기본배출부과금만 산정하며, 참고로 최고 구간 계수 2.8을 적용했습니다.', badge: '초과배출부과금 대상' });
    } else {
      checks.push({ label: '부과 대상', detail: '배출허용기준 이하 + 방류수수질기준 초과(초과율 ' + pct(ctx.pctRaw) + '%) — 기본배출부과금 대상(법 제41조①1호가목)', badge: '대상' });
    }

    checks.push({ label: '1kg당 부과금액', detail: ctx.pollutants.map(function (x) { return x.short + ' ' + x.unit + '원/kg'; }).join(' · ') + ' — 시행령 제41조③·제45조⑤ 준용, 별표 14', badge: '별표 14' });
    checks.push({ label: '연도별 부과금산정지수', detail: ctx.index + ' — ' + ctx.indexNotice + (ctx.priceIndex ? ' (2025년도 가격변동지수 ' + ctx.priceIndex + ' 기준)' : ''), badge: ctx.yearKey === 'custom' ? '직접 입력' : (ctx.yearKey + '년') });

    if (sel.exempt) {
      checks.push({ label: '사업장별 부과계수', detail: sel.label + ' — 제5종사업장은 기본배출부과금 면제(시행령 제52조①1호·②1호)', badge: '면제' });
    } else {
      checks.push({ label: '사업장별 부과계수', detail: sel.label + ' → ' + fmtCoef(sel.coef) + ' (시행령 별표 9 · 별표 13 규모별 구분)', badge: '별표 9' });
    }
    checks.push({ label: '지역별 부과계수', detail: reg.label + ' → ' + fmtCoef(reg.coef) + ' (' + reg.note + ')', badge: '별표 10' });

    if (ctx.noCharge) {
      checks.push({ label: '방류수수질기준초과율별 부과계수', detail: '초과율 ' + pct(ctx.pctRaw) + '% ≤ 0 → 부과 대상 아님', badge: '적용 없음' });
    } else {
      checks.push({ label: '방류수수질기준초과율별 부과계수', detail: '초과율 ' + pct(ctx.pctRaw) + '% → ' + ctx.bracket.label + ' → ' + fmtCoef(ctx.rateCoef) + ' (시행령 별표 11)' + (ctx.denomAdjusted ? ' · ' + ctx.denomReason : ''), badge: '별표 11' });
    }

    checks.push({ label: '감면', detail: ctx.reliefLabel + (ctx.reliefRate > 0 ? ' — 기본배출부과금의 ' + Math.round(ctx.reliefRate * 100) + '% 감면 (' + ctx.reliefNote + ')' : ' (시행령 제52조)'), badge: ctx.reliefRate > 0 ? '감면 ' + Math.round(ctx.reliefRate * 100) + '%' : '해당 없음' });

    checks.push({ label: '산정 결과', detail: ctx.baseRaw > 0 ? (ctx.noCharge ? '' : '기준 이내 배출량 × 단가 × 산정지수 × 사업장별 계수 × 지역별 계수 × 초과율별 계수 = ' + comma(ctx.baseRaw) + '원' + (ctx.reliefRate > 0 ? ' → 감면 후 ' + comma(ctx.afterReliefRaw) + '원' : '')) : '0원', badge: ctx.noCharge ? '0원' : '산정' });

    checks.push({ label: '10원 미만 절사', detail: ctx.afterReliefRaw > 0 ? comma(ctx.afterReliefRaw) + '원 → ' + comma(ctx.chargeBeforeSmallExempt) + '원 (배출부과금 사무처리규정 제8조① · 국고금 관리법 제47조①)' : '0원', badge: '절사' });
    checks.push({ label: '3천원 미만 징수 면제', detail: ctx.smallExempt ? comma(ctx.chargeBeforeSmallExempt) + '원 < 3,000원 → 전액 면제(배출부과금 사무처리규정 제8조②)' : (ctx.chargeBeforeSmallExempt > 0 ? comma(ctx.chargeBeforeSmallExempt) + '원 ≥ 3,000원 → 해당 없음' : '부과금 없음'), badge: ctx.smallExempt ? '면제' : '해당 없음' });
    if (ctx.overdueDays > 0) {
      checks.push({ label: '가산금 (100분의 3)', detail: '납부기한 경과 ' + ctx.overdueDays + '일 → ' + comma(ctx.chargeBeforeSmallExempt) + '원 × 3% = ' + comma(ctx.surcharge) + '원 (사무처리규정 제12조①)', badge: '가산금' });
      checks.push({ label: '중가산금 (1일 10만분의 22)', detail: ctx.middleApplied ? '체납 부과금 ' + comma(ctx.chargeBeforeSmallExempt) + '원(100만원 이상) × 0.022% × ' + ctx.overdueDays + '일 = ' + comma(ctx.middle) + '원 (제13조①)' : '체납 부과금 ' + comma(ctx.chargeBeforeSmallExempt) + '원 < 100만원 → 중가산금 미징수(제13조②)', badge: ctx.middleApplied ? '중가산금' : '미징수' });
    } else {
      checks.push({ label: '가산금·중가산금', detail: '납부기한 경과 일수 0일 — 납기 내 납부로 가산금 없음 (사무처리규정 제12조·제13조)', badge: '해당 없음' });
    }
    checks.push({ label: '부과기간', detail: '반기별 부과 — 상반기 1. 1.~6. 30.(부과기준일 6. 30.) / 하반기 7. 1.~12. 31.(부과기준일 12. 31.) · 확정배출량 자료는 부과기간 완료일부터 30일 이내, 납부통지는 자료제출기간 종료일부터 60일 이내, 납부기간은 통지서 발급일부터 30일 (시행령 별표 12·제44조①·제53조)', badge: '별표 12' });
    return checks;
  }

  function buildWarnings(ctx) {
    var w = [];
    if (ctx.overAllow) {
      w.push({ label: '배출허용기준 초과 — 초과배출부과금 대상', detail: '배출농도가 배출허용기준을 초과하면 기본배출부과금이 아니라 초과배출부과금(법 제41조①2호)이 부과됩니다. 초과배출부과금은 기준초과배출량 × 단가 × 산정지수 × 지역별 계수 × 배출허용기준초과율별 부과계수 × 위반횟수별 부과계수 + 사업장 규모별 정액부과금(1종 400만·2종 300만·3종 200만·4종 100만·5종 50만원)으로 산정합니다(시행령 제45조). 이 화면의 금액은 참고값입니다.' });
    }
    if (ctx.organicDropped) {
      w.push({ label: '유기물질 BOD/COD·TOC 동시 입력', detail: '유기물질은 실제 부과 기준이 되는 측정방식(BOD/COD 250원/kg 또는 TOC 450원/kg) 하나만 입력하는 것이 원칙입니다. 시행령 별표 14 비고 1은 유기물질 초과부과금을 두 산정 금액 중 높은 금액으로 하므로, 이 계산기도 둘 다 입력하면 큰 금액만 반영했습니다.' });
    }
    if (ctx.denomAdjusted) {
      w.push({ label: '초과율 분모 보정 (별표 11 비고 2)', detail: ctx.denomReason + ' — 분모는 ' + pct(ctx.helper ? ctx.helper.denom : ctx.denom) + 'mg/L입니다. 비고 3에 따라 공공하수처리시설 하수처리구역 사업장은 기후에너지환경부장관이 따로 고시한 배출허용기준이 아니라 시행규칙의 배출허용기준을 적용합니다.' });
    }
    if (ctx.reliefRate > 0) {
      w.push({ label: '감면 — 자료 제출·확인 필요', detail: '시행령 제52조③: 감면을 받으려면 부과기간이 끝나는 달의 다음 달 말일까지 감면 대상임을 증명하는 자료를 제출해야 합니다(제1항1호~3호에 해당하는 면제는 자료를 제출하지 않을 수 있음). 재이용률 감면은 폐수 발생·처리·재이용 공정도와 재이용량 증명자료가 필요합니다(시행규칙 제57조①).' });
    }
    if (ctx.overdueDays > 0 && !ctx.middleApplied && ctx.chargeBeforeSmallExempt > 0) {
      w.push({ label: '중가산금 미징수 — 체납 부과금 100만원 미만', detail: '배출부과금 사무처리규정 제13조②: 체납된 부과금이 100만원 미만이면 중가산금(1일 10만분의 22)을 징수하지 않고, 가산금 3%(제12조①)만 징수합니다.' });
    }
    if (ctx.overdueCapped) {
      w.push({ label: '중가산금 60개월 상한', detail: '배출부과금 사무처리규정 제13조①: 중가산금을 가산하여 징수하는 기간은 60개월을 초과하지 못합니다. 입력한 경과 일수를 60개월(1,825일 기준)로 제한했습니다.' });
    }
    w.push(
      { label: '실제 금액은 관할 고지서가 우선', detail: '기본배출부과금은 관할 시·도지사(또는 유역환경청)가 부과·징수하며(법 제41조⑦·제74조), 실제 부과액은 배출부과금 납부통지서와 배출부과금 산정명세서(시행규칙 별지 제25호서식)가 우선합니다. 이 계산기는 참고값입니다.' },
      { label: '기준 이내 배출량 — 확정배출량 명세서·검사조정', detail: '기준 이내 배출량은 부과기간의 일일평균 기준 이내 배출량 × 실제 조업일수로 산정하며(시행령 제44조②), 사업자는 부과기간 완료일부터 30일 이내 확정배출량명세서(시행규칙 별지 제24호서식)를 제출해야 합니다. 미제출 또는 제출 내용이 검사배출량보다 20% 이상 적으면 검사배출량의 100분의 120을 기준이내배출량으로 조정합니다(시행령 제50조).' },
      { label: '측정기기부착사업장(TMS)', detail: '법 제38조의2에 따라 측정기기를 부착하고 관제센터에 자동측정자료를 전송하는 사업장은 24시간 평균치로 배출량과 배출농도를 산정합니다(시행령 제41조⑤). 이 계산기는 입력한 평균농도·유량·조업일수 기준의 참고값입니다.' },
      { label: '공공하수처리시설에 연결한 사업장 — 나지역 배출허용기준', detail: '시행규칙 별표 13 1.다: 정상가동 중인 공공하수처리시설에 배수설비를 연결하여 처리하는 폐수배출시설의 배출허용기준은 나지역 기준을 적용합니다. 초과율을 농도로 산출할 때 이 배출허용기준을 넣으세요. 지역별 부과계수의 적용 구분은 관할 시·도에 확인하세요.' },
      { label: '공동방지시설', detail: '공동방지시설의 기본배출부과금은 사업장별로 산정한 금액을 더한 금액으로 합니다(시행령 제41조④). 공동방지시설에 폐수를 유입하는 사업자는 사업장별 배출량 자료를 함께 제출합니다(제44조①2호).' },
      { label: '10원 미만 절사 · 3천원 미만 징수 면제', detail: '배출부과금 사무처리규정 제8조: 부과금·가산금을 부과할 때 10원 미만 단수는 계산하지 않고(①, 국고금 관리법 제47조①), 고지할 부과금·가산금·체납처분비 합계액이 3천원 미만이면 전액 계산하지 않습니다(②).' },
      { label: '가산금·중가산금 — 국가·지방자치단체 면제', detail: '가산금 3%와 중가산금 1일 10만분의 22(사무처리규정 제12조·제13조)는 국가와 지방자치단체에 대해서는 징수하지 않습니다(제12조②·제13조③). 또 행정청은 납부기한 경과 후 15일 내 독촉장을 발부하고(제14조), 납부하지 않으면 국세 체납처분의 예 또는 지방행정제재·부과금의 징수 등에 관한 법률에 따라 징수합니다(법 제41조⑧).' },
      { label: '초과배출부과금은 별도', detail: '이 계산기는 기본배출부과금(배출허용기준 이하 + 방류수수질기준 초과)만 산정합니다. 배출허용기준을 초과하거나 폐수무방류배출시설에서 공공수역으로 배출하면 초과배출부과금이 별도로 부과됩니다(법 제41조①2호, 시행령 제45조~제48조).' }
    );
    return w;
  }

  function computeDirect(inp) {
    var errors = [];
    var bodKg = n(inp.bodKg), tocKg = n(inp.tocKg), ssKg = n(inp.ssKg);
    if (bodKg < 0 || tocKg < 0 || ssKg < 0) errors.push('기준 이내 배출량(kg)은 0 이상으로 입력하세요.');
    var organicRows = [];
    if (bodKg > 0) organicRows.push({ key: 'bod', short: POLLUTANTS.bod.short, label: POLLUTANTS.bod.label, kg: bodKg, unit: POLLUTANTS.bod.unit });
    if (tocKg > 0) organicRows.push({ key: 'toc', short: POLLUTANTS.toc.short, label: POLLUTANTS.toc.label, kg: tocKg, unit: POLLUTANTS.toc.unit });
    var organicDropped = false;
    if (organicRows.length === 2) {
      organicDropped = true;
      if (organicRows[0].kg * organicRows[0].unit >= organicRows[1].kg * organicRows[1].unit) organicRows = [organicRows[0]];
      else organicRows = [organicRows[1]];
    }
    var pollutants = organicRows.slice();
    if (ssKg > 0) pollutants.push({ key: 'ss', short: POLLUTANTS.ss.short, label: POLLUTANTS.ss.label, kg: ssKg, unit: POLLUTANTS.ss.unit });
    if (!errors.length && pollutants.length === 0) errors.push('기준 이내 배출량(kg)을 하나 이상 0보다 크게 입력하세요.');

    // 초과율
    var rateMode = inp.rateMode === 'conc' ? 'conc' : 'pct';
    var pctRaw = 0, denomAdjusted = false, denomReason = '', denom = 0, concOut = 0, disStd = 0, allowStd = 0, isPublic = false;
    if (rateMode === 'pct') {
      pctRaw = n(inp.ratePct);
      if (pctRaw < 0) errors.push('방류수수질기준 초과율은 0 이상으로 입력하세요.');
    } else {
      concOut = n(inp.concOut); disStd = n(inp.disStd); allowStd = n(inp.allowStd);
      isPublic = inp.publicPlant === 'yes';
      if (!(disStd > 0)) errors.push('방류수수질기준(mg/L)을 0보다 큰 값으로 입력하세요.');
      if (!(allowStd > 0)) errors.push('배출허용기준(mg/L)을 0보다 큰 값으로 입력하세요.');
      if (concOut < 0) errors.push('배출농도(mg/L)는 0 이상으로 입력하세요.');
      if (disStd > 0 && allowStd > 0) {
        var rr = rateFromConc(concOut, disStd, allowStd, isPublic);
        pctRaw = rr.pct; denom = rr.denom; denomAdjusted = rr.denomAdjusted; denomReason = rr.denomReason;
      }
    }

    var yr = resolveYear(inp);
    if (yr.error) errors.push(yr.error);
    var scaleKey = inp.scale && SCALE_BY_KEY[inp.scale] ? inp.scale : 'type3';
    var scale = SCALE_BY_KEY[scaleKey];
    var regionKey = inp.region && REGIONS[inp.region] ? inp.region : 'na';
    var region = REGIONS[regionKey];
    var reliefKey = inp.relief && RELIEF_BY_KEY[inp.relief] ? inp.relief : 'none';
    var relief = RELIEF_BY_KEY[reliefKey];
    var overdueDays = Math.floor(n(inp.overdueDays));
    if (overdueDays < 0) errors.push('납부기한 경과 일수는 0 이상으로 입력하세요.');
    var overdueCapped = false;
    if (overdueDays > RULES.middleMaxDays) { overdueDays = RULES.middleMaxDays; overdueCapped = true; }

    if (errors.length) return { ok: false, errors: errors, mode: 'direct' };

    return assemble({
      mode: 'direct', inp: inp, pollutants: pollutants, organicDropped: organicDropped,
      pctRaw: pctRaw, rateMode: rateMode, denomAdjusted: denomAdjusted, denomReason: denomReason, denom: denom,
      concOut: concOut, disStd: disStd, allowStd: allowStd, isPublic: isPublic,
      yr: yr, scale: scale, region: region, relief: relief,
      overdueDays: overdueDays, overdueCapped: overdueCapped, helper: null
    });
  }

  function computeHelper(inp) {
    var errors = [];
    var flow = n(inp.hFlow), conc = n(inp.hConc), dis = n(inp.hDis), allow = n(inp.hAllow), days = Math.floor(n(inp.hDays));
    var isPublic = inp.hPublic === 'yes';
    var polKey = inp.hPollutant && POLLUTANTS[inp.hPollutant] ? inp.hPollutant : 'bod';
    var pol = POLLUTANTS[polKey];
    if (!(flow > 0)) errors.push('일일평균폐수유량(㎥/일)을 0보다 큰 값으로 입력하세요.');
    if (conc < 0) errors.push('배출농도(mg/L)는 0 이상으로 입력하세요.');
    if (!(dis > 0)) errors.push('방류수수질기준(mg/L)을 0보다 큰 값으로 입력하세요.');
    if (!(allow > 0)) errors.push('배출허용기준(mg/L)을 0보다 큰 값으로 입력하세요.');
    if (!(days > 0)) errors.push('실제 조업일수를 0보다 큰 정수로 입력하세요.');

    var yr = resolveYear(inp);
    if (yr.error) errors.push(yr.error);
    var scaleKey = inp.scale && SCALE_BY_KEY[inp.scale] ? inp.scale : 'type3';
    var scale = SCALE_BY_KEY[scaleKey];
    var regionKey = inp.region && REGIONS[inp.region] ? inp.region : 'na';
    var region = REGIONS[regionKey];
    var reliefKey = inp.relief && RELIEF_BY_KEY[inp.relief] ? inp.relief : 'none';
    var relief = RELIEF_BY_KEY[reliefKey];
    var overdueDays = Math.floor(n(inp.overdueDays));
    if (overdueDays < 0) errors.push('납부기한 경과 일수는 0 이상으로 입력하세요.');
    var overdueCapped = false;
    if (overdueDays > RULES.middleMaxDays) { overdueDays = RULES.middleMaxDays; overdueCapped = true; }
    if (errors.length) return { ok: false, errors: errors, mode: 'helper' };

    var dailyDischarge = conc * flow / 1000;
    var dailyStd = dis * flow / 1000;
    var dailyWithin = Math.max(0, dailyDischarge - dailyStd);
    var confirmed = dailyWithin * days;
    var rr = rateFromConc(conc, dis, allow, isPublic);
    var pollutants = confirmed > 0 ? [{ key: pol.key, short: pol.short, label: pol.label, kg: confirmed, unit: pol.unit }] : [];

    return assemble({
      mode: 'helper', inp: inp, pollutants: pollutants, organicDropped: false,
      pctRaw: rr.pct, rateMode: 'conc', denomAdjusted: rr.denomAdjusted, denomReason: rr.denomReason, denom: rr.denom,
      concOut: conc, disStd: dis, allowStd: allow, isPublic: isPublic,
      yr: yr, scale: scale, region: region, relief: relief,
      overdueDays: overdueDays, overdueCapped: overdueCapped,
      helper: { flow: flow, conc: conc, dis: dis, allow: allow, days: days, isPublic: isPublic, pollutant: polKey, pollutantLabel: pol.label, pollutantUnit: pol.unit,
                dailyDischarge: dailyDischarge, dailyStd: dailyStd, dailyWithin: dailyWithin, confirmed: confirmed, denom: rr.denom }
    });
  }

  function assemble(ctx) {
    var scale = ctx.scale, region = ctx.region, relief = ctx.relief, yr = ctx.yr;
    var pctRaw = ctx.pctRaw;
    var noCharge = !(pctRaw > 0);
    var overAllow = pctRaw > 100;
    var bracket = noCharge ? null : bracketOf(pctRaw);
    var rateCoef = bracket ? bracket.coef : 0;

    var totalKg = 0, totalUnits = 0;
    var pollutants = ctx.pollutants.map(function (x) {
      totalKg += x.kg;
      totalUnits += x.kg * x.unit;
      return { key: x.key, short: x.short, label: x.label, kg: x.kg, unit: x.unit, amount: x.kg * x.unit };
    });

    // 감면 — 제5종사업장은 면제(시행령 제52조①1호)
    var reliefRate = relief.rate;
    var reliefLabel = relief.label;
    var reliefNote = relief.note;
    if (scale.exempt) {
      reliefRate = 1;
      reliefLabel = '제5종 사업장 — 면제';
      reliefNote = '시행령 제52조①1호·②1호 · 별표 13 제5종사업장';
    }

    var baseRaw = noCharge ? 0 : totalUnits * yr.index * scale.coef * region.coef * rateCoef;
    var afterReliefRaw = baseRaw * (1 - reliefRate);
    var chargeBeforeSmallExempt = floor10(afterReliefRaw);
    var smallExempt = afterReliefRaw > 0 && chargeBeforeSmallExempt < RULES.minNotice;
    var charge = smallExempt ? 0 : chargeBeforeSmallExempt;

    var surcharge = 0, middle = 0, middleApplied = false;
    if (charge > 0 && ctx.overdueDays > 0) {
      surcharge = floor10(charge * RULES.surchargeRate);
      if (charge >= RULES.middleMin) {
        middleApplied = true;
        middle = floor10(charge * RULES.middleRatePerDay * ctx.overdueDays);
      }
    }
    var dueTotal = charge + surcharge + middle;

    // 표: 사업장 규모별 비교 (9행)
    var scaleTable = SCALES.map(function (sc) {
      var amt = noCharge || sc.exempt ? 0 : totalUnits * yr.index * sc.coef * region.coef * rateCoef * (1 - reliefRate);
      return {
        key: sc.key, group: sc.group, label: sc.label, range: sc.range, coef: sc.coef,
        charge: floor10(amt), selected: sc.key === scale.key, exempt: !!sc.exempt
      };
    });

    // 표: 초과율 구간별 민감도 (10행)
    var bracketTable = RATE_BRACKETS.map(function (b) {
      var amt = totalUnits * yr.index * scale.coef * region.coef * b.coef * (1 - reliefRate);
      return {
        label: b.label, min: b.min, max: b.max, coef: b.coef,
        charge: floor10(amt), selected: !!bracket && bracket.min === b.min
      };
    });

    // 표: 연도별 산정지수 비교 (3행)
    var yearTable = YEAR_ORDER.map(function (k) {
      var y = INDEX_YEARS[k];
      var amt = noCharge ? 0 : totalUnits * y.index * scale.coef * region.coef * rateCoef * (1 - reliefRate);
      return {
        year: y.year, index: y.index, notice: y.notice, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear,
        charge: floor10(amt), selected: ctx.yr.key === k
      };
    });

    var out = {
      ok: true, mode: ctx.mode,
      yearKey: yr.key, year: yr.year, index: yr.index, indexNotice: yr.notice, priceIndex: yr.priceIndex, priceIndexYear: yr.priceIndexYear,
      scaleKey: scale.key, scaleGroup: scale.group, scaleLabel: scale.label, scaleCoef: scale.coef, scaleExempt: !!scale.exempt,
      regionKey: region.key, regionLabel: region.label, regionCoef: region.coef, regionNote: region.note,
      bracket: bracket,
      rateMode: ctx.rateMode, concOut: ctx.concOut, disStd: ctx.disStd, allowStd: ctx.allowStd, isPublic: ctx.isPublic,
      denomAdjusted: ctx.denomAdjusted, denomReason: ctx.denomReason, denom: ctx.denom,
      pctRaw: pct4(pctRaw), pct: pct(pctRaw), noCharge: noCharge, overAllow: overAllow,
      bracketLabel: bracket ? bracket.label : '해당 없음', rateCoef: rateCoef,
      pollutants: pollutants, totalKg: totalKg, totalUnits: totalUnits,
      organicDropped: ctx.organicDropped,
      baseRaw: baseRaw, reliefKey: relief.key, reliefLabel: reliefLabel, reliefNote: reliefNote,
      reliefRate: reliefRate, reliefAmount: baseRaw * reliefRate, afterReliefRaw: afterReliefRaw,
      chargeBeforeSmallExempt: chargeBeforeSmallExempt, smallExempt: smallExempt, charge: charge,
      overdueDays: ctx.overdueDays, overdueCapped: ctx.overdueCapped, surcharge: surcharge,
      middleApplied: middleApplied, middle: middle, dueTotal: dueTotal,
      scaleTable: scaleTable, bracketTable: bracketTable, yearTable: yearTable,
      helper: ctx.helper,
      tableNotes: {
        checksCaption: '적용 기준 확인 — 물환경보전법 제41조 · 시행령 제41조~제44조·제52조~제53조 · 별표 9~14 · 사무처리규정 제8조·제12조·제13조 (2026-12-25 원문 대조)',
        scaleCaption: '사업장 규모별 비교 — 시행령 별표 9 사업장별 부과계수 · 별표 13 사업장 규모별 구분 (다른 입력은 그대로)',
        bracketCaption: '방류수수질기준 초과율 구간별 민감도 — 시행령 별표 11 방류수수질기준초과율별 부과계수 10구간 (다른 입력은 그대로)',
        yearCaption: '연도별 부과금산정지수 비교 — 시행령 제49조① · 기후에너지환경부고시 제2025-58호(2026)·환경부고시 제2024-280호(2025)·제2024-4호(2024)'
      }
    };
    out.checks = buildChecks(out);
    out.warnings = buildWarnings(out);
    return out;
  }

  function compute(inp) {
    inp = inp || {};
    return inp.mode === 'helper' ? computeHelper(inp) : computeDirect(inp);
  }

  return {
    compute: compute,
    RULES: RULES,
    POLLUTANTS: POLLUTANTS,
    INDEX_YEARS: INDEX_YEARS,
    YEAR_ORDER: YEAR_ORDER,
    SCALES: SCALES,
    REGIONS: REGIONS,
    REGION_ORDER: REGION_ORDER,
    RATE_BRACKETS: RATE_BRACKETS,
    RELIEFS: RELIEFS,
    OVERCHARGE_FIXED: OVERCHARGE_FIXED,
    bracketOf: bracketOf,
    scaleByFlow: scaleByFlow,
    scaleList: scaleList,
    reliefList: reliefList,
    yearList: yearList,
    floor10: floor10
  };
});
