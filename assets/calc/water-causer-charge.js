/* 상수도 원인자부담금 계산 엔진 — 2026-12-26 기준.
   근거 (원문 대조, 2026-12-26):
     · 「수도법」 [시행 2026. 9. 18.] [법률 제21462호, 2026. 3. 17., 타법개정] 제71조(원인자부담금)
       ① 수도사업자는 수도공사를 하는 데에 비용 발생의 원인을 제공한 자(주택단지·산업시설 등 수돗물을 많이 쓰는 시설을 설치하여
          수도시설의 신설이나 증설 등의 원인을 제공한 자를 포함한다) 또는 수도시설을 손괴하는 사업이나 행위를 한 자에게 그
          수도공사·수도시설의 유지나 손괴 예방을 위하여 필요한 비용의 전부 또는 일부를 부담하게 할 수 있다.
       ② 부담금의 산정 기준과 징수방법, 그 밖에 필요한 사항은 대통령령으로 정한다.
       ③ 부담금은 수도의 신설, 증설, 이설, 개축 및 개수 등 공사에 드는 비용으로만 사용할 수 있다. <신설 2011.7.28>
     · 「수도법 시행령」 [시행 2026. 11. 10.] [대통령령 제36804호, 2026. 11. 10., 타법개정] 제65조(원인자부담금)
       ① 원인자부담금을 부담하게 하려면 산정기준과 납부방법 등에 대하여 부담할 자와 미리 협의하여야 한다. 협의가 이루어지지
          아니하면 수도사업자는 수돗물 사용량에 따라 수도공사에 드는 비용 등을 고려하여 그 부담금액을 정할 수 있다. <개정 2008.1.3, 2017.4.11>
       ② 비용을 산출하여 금액·납부기한·납부장소를 납입고지서에 적어 알려야 한다.
       ③ 원인자부담금은 다음 각 호의 비용을 합산한 금액 — 1. 수도시설의 신설·증설 비용 2. 시설물의 원상복구에 드는 공사비
          3. 수도시설의 세척 등으로 사용할 수 없게 된 수돗물의 요금에 상당하는 금액 4. 단수로 인한 급수차 사용경비
          5. 도로복구비와 도로결빙 방지비용 6. 복구작업에 동원된 차량 및 직원의 경비 7. 그 밖에 홍보에 든 경비 등
       ④⑤ 수도시설 손괴자 — 수선·유지 비용 또는 손괴 예방 시설 설치비용 = 1호 손괴 등으로 새거나 사용할 수 없게 된 수돗물
          요금 상당액 + 2호 제3항 제2호·제4호~제7호 비용 <신설 2008.1.3>
       ⑥ 제3항·제5항 비용 산출에 필요한 세부기준은 해당 지방자치단체의 조례로 정한다.
     · 환경부 표준조례(안) 「상수도 원인자부담금 산정·징수 등에 관한 조례」 3유형 부과대상(제4조①)
       1호 주택단지·산업시설 등 수돗물을 많이 쓰는 시설을 설치하여 물 수요를 야기 → 수도시설 신설·증설 원인 제공
       2호 급수구역 밖 건축물 등에 신규 공급 → 관로 등 송·배수시설 신설 필요 (기존 시설 건설비 + 신·증설 공사비)
       3호 급수구역 내 건축물 등에 공급 → 기존 수도시설 건설비 (증·개축 등 시설용량 증가 시 증가분만)
       표준 산식(조례 별표 1 유형)
         1호 원인자부담금 = [단위사업비(총사업비/시설용량) × 부과대상 사업의 수돗물 사용량] + 추가사업비
         2호 원인자부담금 = (순자산/시설용량 × 부과대상 사업의 수돗물 사용량) + 추가사업비  (지자체에 따라 구경별 정액)
         3호 원인자부담금 = 순자산/시설용량 × 부과대상 사업의 수돗물 사용량  또는 구경별 시설분담금 정액
       사용량 = 사업계획서·설계서 기초 인원 × 준공예정연도 1인당 1일 최대급수량(LPCD)
         LPCD = 1인 1일 급수량 × 첨두계수,  1인 1일 급수량 = (사용량 ÷ 사용인구) ÷ 365
     · 대법원 2021. 4. 8. 선고 2015두38788 — 협의로 수도시설 신·증설 공사를 직접 시행하면 부담금 부과사유 소멸(이중부과 금지)
       대법원 2024. 7. 25. 선고 2022두48837 — 급수구역 내·즉시 신·증설이 없어도 제1호 부과 가능
       대법원 2021. 7. 8. 선고 2017두74818 — 제2호 '수돗물을 사용할 자'에 사업시행자 포함
     · 지자체 공식 고시·안내 (2026-12-26 확인, 공식 확인분만 수록)
       양산시 (시행 2025. 1. 1.): 단위사업비 1,623,000원/톤 · 구경별 시설분담금 15~250mm 11구경
         1호 = [단위사업비 × 사용량] + 추가사업비, 2호 = 구경별부담금 + 추가사업비, 3호 = 구경별부담금
         조례 제6조④ 납부기한 고지일부터 30일, 시장 승인 시 최대 24개월·4회 이내 분할납부
         급수공사비는 실액제(설계로 산정)
       서울시 아리수본부 (적용 2025. 1. 3.~다음 고시일까지):
         대규모 — 단위사업비 959,000원(사업지구 내 배수시설 미설치) / 399,000원(설치), 사용량 = 인원 × LPCD
         대규모 이외 — 단위사업비 517,000원, 사용량 = 업종별·구경별 평균 사용량 × 첨두부하율 1.17
           (2040 서울 수도정비기본계획 2020~2040), 가정용·비가정용 구경별 평균 사용량 12구경
         정액공사비 12구경(서울특별시고시 제2021-150호, 2021. 3. 25.)
       인천광역시 (고시 제2026-4호, 2026. 12. 14., 시행 2027. 1. 1.):
         원인자부담금 단위사업비 753,000원/㎥(총자산 기준) · 시설분담금 단위사업비 450,000원/㎥(순자산 기준)
         구경별 시설분담금 12구경(주택·비주택) — 일최대급수량 = 구경 전당 일평균사용량 × 첨두계수 1.2, 시설분담금 = 단위사업비 × 일최대급수량
         2025. 12. 31.부터 적용: 원인자부담금 750,000원/㎥ · 시설분담금 447,000원/㎥
       남양주시 (공고 제2026-5호, 2026. 1. 26.~2027년 공고일까지): 단위사업비 1,094,540원,
         2025년 연간생산자물가지수 전년 대비 1.9% 상승 반영
     · 기후에너지환경부 「상수도 원인자부담금 업무 가이드라인」(2026. 1. 제정, 언론 보도 기준) — 단위사업비 매년 고시,
       기준연도 이후 재적용 시 전년도 생산자물가상승률을 곱해 산정
     · 이 계산기는 참고값을 산정한다. 실제 부담금은 관할 수도사업자의 납입고지서와 조례가 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcWaterCauserCharge = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    ppiDefault: 1.9,        // 2025년 연간생산자물가지수 전년 대비 +1.9% (남양주시 공고 제2026-5호)
    seoulPeak: 1.17,        // 서울시 2040 수도정비기본계획(2020~2040) 첨두부하율
    incheonPeak: 1.2,       // 인천 구경별 일최대급수량 = 일평균사용량 × 첨두계수 1.2
    diaMin: 15,
    maxYears: 30
  };

  // 단위사업비 프리셋 (원/㎥ · 원/톤). scope: site = 제1호(대규모), out = 제2·3호(사용량 비례형)
  var UNIT_PRESETS = [
    { key: 'yangsan', unit: 1623000, scope: 'site', short: '양산시 1,623,000',
      label: '양산시 — 1,623,000원/톤 (시행 2025. 1. 1.)',
      basis: '양산시 상수도원인자부담금 안내 · 양산시 상수도 원인자부담금 산정·징수 등에 관한 조례 제4조①1호' },
    { key: 'seoul_all', unit: 959000, scope: 'site', short: '서울 대규모 959,000 (배수시설 미설치)',
      label: '서울시 — 959,000원/㎥ (대규모 · 사업지구 내 배수시설 미설치)',
      basis: '서울시 아리수본부 급수공사비 안내 (적용 2025. 1. 3.~다음 고시일까지)' },
    { key: 'seoul_own', unit: 399000, scope: 'site', short: '서울 대규모 399,000 (배수시설 설치)',
      label: '서울시 — 399,000원/㎥ (대규모 · 사업지구 내 배수시설 설치)',
      basis: '서울시 아리수본부 급수공사비 안내 (적용 2025. 1. 3.~다음 고시일까지)' },
    { key: 'incheon27', unit: 753000, scope: 'site', short: '인천 753,000 (2027. 1. 1.~)',
      label: '인천광역시 — 753,000원/㎥ (원인자부담금 · 시행 2027. 1. 1.)',
      basis: '인천광역시상수도사업본부고시 제2026-4호 (2026. 12. 14.) — 총자산 기준' },
    { key: 'incheon26', unit: 750000, scope: 'site', short: '인천 750,000 (2025. 12. 31.~)',
      label: '인천광역시 — 750,000원/㎥ (원인자부담금 · 2025. 12. 31.부터)',
      basis: '인천광역시 상수도 원인자부담금 등 단위사업비 변경 안내 (2025. 11. 15.)' },
    { key: 'namyangju', unit: 1094540, scope: 'site', short: '남양주 1,094,540 (2026년)',
      label: '남양주시 — 1,094,540원/㎥ (2026년도)',
      basis: '남양주시 상하수도관리센터 공고 제2026-5호 (2026. 1. 26.~2027년 공고일까지) · 2025년 생산자물가지수 +1.9% 반영' },
    { key: 'seoul_other', unit: 517000, scope: 'out', short: '서울 대규모 이외 517,000',
      label: '서울시 — 517,000원/㎥ (대규모 이외 · 순자산/시설용량)',
      basis: '서울시 아리수본부 급수공사비 안내 (적용 2025. 1. 3.~다음 고시일까지)' },
    { key: 'incheon_facil27', unit: 450000, scope: 'out', short: '인천 시설분담금 450,000 (2027. 1. 1.~)',
      label: '인천광역시 — 450,000원/㎥ (시설분담금 · 시행 2027. 1. 1.)',
      basis: '인천광역시상수도사업본부고시 제2026-4호 (2026. 12. 14.) — 순자산 기준' },
    { key: 'incheon_facil26', unit: 447000, scope: 'out', short: '인천 시설분담금 447,000 (2025. 12. 31.~)',
      label: '인천광역시 — 447,000원/㎥ (시설분담금 · 2025. 12. 31.부터)',
      basis: '인천광역시 상수도 원인자부담금 등 단위사업비 변경 안내 (2025. 11. 15.)' },
    { key: 'custom', unit: 0, scope: 'both', short: '직접 입력', custom: true,
      label: '직접 입력 (원/㎥)', basis: '관할 지자체 조례·고시의 단위사업비 또는 순자산 ÷ 시설용량' }
  ];
  var UNIT_BY = {};
  for (var ui = 0; ui < UNIT_PRESETS.length; ui++) UNIT_BY[UNIT_PRESETS[ui].key] = UNIT_PRESETS[ui];

  // 구경별 시설분담금 프리셋 (원/개소). 공식 고시·안내에 적힌 금액만.
  var DIA_PRESETS = [
    { key: 'yangsan', label: '양산시 (시행 2025. 1. 1.)', short: '양산시',
      basis: '양산시 상수도원인자부담금 안내 · 조례 별표 1 구경별 시설분담금',
      diameters: [15, 20, 25, 32, 40, 50, 75, 100, 150, 200, 250],
      amounts: { 15: 286000, 20: 802000, 25: 1289000, 32: 2291000, 40: 3866000, 50: 5926000,
                 75: 14374000, 100: 24510000, 150: 53406000, 200: 75878000, 250: 102220000 } },
    { key: 'incheon_house', label: '인천광역시 — 주택 (시행 2027. 1. 1.)', short: '인천 · 주택',
      basis: '인천광역시상수도사업본부고시 제2026-4호 · 조례 제11조① [별표 4] (첨두계수 1.2)',
      diameters: [15, 20, 25, 32, 40, 50, 80, 100, 150, 200, 250, 300],
      amounts: { 15: 225000, 20: 1800000, 25: 1845000, 32: 2475000, 40: 4770000, 50: 14220000,
                 80: 63855000, 100: 148545000, 150: 282105000, 200: 495585000, 250: 790785000, 300: 1673775000 } },
    { key: 'incheon_nhouse', label: '인천광역시 — 비주택 (시행 2027. 1. 1.)', short: '인천 · 비주택',
      basis: '인천광역시상수도사업본부고시 제2026-4호 · 조례 제11조① [별표 4] (첨두계수 1.2)',
      diameters: [15, 20, 25, 32, 40, 50, 80, 100, 150, 200, 250, 300],
      amounts: { 15: 315000, 20: 1620000, 25: 1620000, 32: 2970000, 40: 5175000, 50: 8820000,
                 80: 19800000, 100: 56655000, 150: 210015000, 200: 274410000, 250: 331335000, 300: 1563390000 } }
  ];
  var DIA_BY = {};
  for (var di = 0; di < DIA_PRESETS.length; di++) DIA_BY[DIA_PRESETS[di].key] = DIA_PRESETS[di];

  // 서울시 구경별 평균 수돗물 사용량 (㎥/일) — 서울시 아리수본부 (적용 2025. 1. 3.~다음 고시일까지)
  var SEOUL_AVG = {
    house: { 15: 0.96, 20: 2.90, 25: 4.66, 32: 7.41, 40: 10.43, 50: 23.90, 80: 82.27, 100: 154.79, 150: 273.75, 200: 563.81, 250: 1025.99, 300: 1655.53 },
    nhouse: { 15: 1.12, 20: 2.82, 25: 5.35, 32: 9.11, 40: 13.47, 50: 28.83, 80: 58.40, 100: 128.80, 150: 350.21, 200: 816.23, 250: 1993.06, 300: 2682.65 }
  };
  var SEOUL_DIAS = [15, 20, 25, 32, 40, 50, 80, 100, 150, 200, 250, 300];

  // 서울시 급수공사비 — 인입 급수관 구경별 정액공사비 (서울특별시고시 제2021-150호, 2021. 3. 25.) · 적용 2025. 1. 3.~
  var SEOUL_FIXED = [
    { dia: 15, base: 2800000, manhole: 738000, wall: 85830 },
    { dia: 20, base: 3600000, manhole: 863000, wall: null },
    { dia: 25, base: 4100000, manhole: 917000, wall: null },
    { dia: 30, base: 4300000, manhole: 1072000, wall: null },
    { dia: 40, base: 4700000, manhole: 1522000, wall: null },
    { dia: 50, base: 5700000, manhole: 1753000, wall: null },
    { dia: 80, base: 13000000, manhole: null, wall: null },
    { dia: 100, base: 14500000, manhole: null, wall: null },
    { dia: 150, base: 18000000, manhole: null, wall: null },
    { dia: 200, base: 22000000, manhole: null, wall: null },
    { dia: 250, base: 26500000, manhole: null, wall: null },
    { dia: 300, base: 38500000, manhole: null, wall: null }
  ];

  function n(v) {
    var x = Number(v);
    return isFinite(x) ? x : 0;
  }
  function flag(v) {
    if (v === undefined || v === null) return false;
    if (typeof v === 'string') return !(v === '' || v === 'false' || v === '0');
    return !!v;
  }
  function comma(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function rnd(x) { return Math.round(x + 1e-7); }
  function fmt2(x) {
    var v = Math.round((Number(x) || 0) * 100) / 100;
    if (Math.abs(v - Math.round(v)) < 1e-9) return comma(Math.round(v));
    var s = v.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
    var p = s.split('.');
    return comma(p[0]) + '.' + p[1];
  }
  function fmtNum(x) {
    var r = Math.round((Number(x) || 0) * 10000) / 10000;
    if (Math.abs(r - Math.round(r)) < 1e-9) return comma(Math.round(r));
    var p = r.toFixed(4).replace(/0+$/, '').replace(/\.$/, '').split('.');
    return comma(p[0]) + '.' + p[1];
  }
  function pctStr(rate) {
    var p = Math.round(rate * 100 * 1000) / 1000;
    return p.toFixed(3).replace(/\.?0+$/, '') + '%';
  }
  function diaKey(d) { return String(d); }
  function isDia(d) { return d !== undefined && d !== null && d !== '' && d !== 'none' && d !== '0' && d !== 0; }

  function unitList(scope) {
    return UNIT_PRESETS.filter(function (u) {
      return u.scope === scope || u.scope === 'both';
    }).map(function (u) {
      return { key: u.key, unit: u.unit, short: u.short, label: u.label, basis: u.basis, custom: !!u.custom };
    });
  }
  function diaPresetList() {
    return DIA_PRESETS.map(function (p) {
      return { key: p.key, label: p.label, short: p.short, basis: p.basis,
               diameters: p.diameters.slice(), amounts: p.amounts };
    });
  }
  function seoulAvgList() {
    return SEOUL_DIAS.map(function (d) {
      return { dia: d, house: SEOUL_AVG.house[d], nhouse: SEOUL_AVG.nhouse[d],
               houseMax: Math.round(SEOUL_AVG.house[d] * RULES.seoulPeak * 10000) / 10000,
               nhouseMax: Math.round(SEOUL_AVG.nhouse[d] * RULES.seoulPeak * 10000) / 10000 };
    });
  }
  function seoulFixedList() { return SEOUL_FIXED.map(function (f) { return { dia: f.dia, base: f.base, manhole: f.manhole, wall: f.wall }; }); }

  // 원인자부담금 안내 — 시행령 제65조 · 조례 사례(양산시 제6조 · 서울시 제7조)
  function noticeList() {
    return [
      { item: '부과권자', detail: '수도사업자(지방자치단체의 상수도사업본부·상수도사업소 등) — 수도법 제71조①' },
      { item: '협의 우선', detail: '원인자부담금을 부담하게 하려면 산정기준과 납부방법 등을 부담할 자와 미리 협의하여야 합니다. 협의가 이루어지지 아니하면 수도사업자는 수돗물 사용량에 따라 수도공사에 드는 비용 등을 고려하여 부담금액을 정할 수 있습니다 (시행령 제65조①)' },
      { item: '납입고지', detail: '수도공사 등에 드는 비용을 산출하여 금액·납부기한·납부장소를 납입고지서에 적어 알립니다 (시행령 제65조②)' },
      { item: '원인자부담금의 구성 (7가지)', detail: '① 수도시설의 신설·증설 비용 ② 시설물의 원상복구에 드는 공사비 ③ 수도시설의 세척 등으로 사용할 수 없게 된 수돗물의 요금에 상당하는 금액 ④ 단수로 인한 급수차 사용경비 ⑤ 도로복구비와 도로결빙 방지비용 ⑥ 복구작업에 동원된 차량 및 직원의 경비 ⑦ 그 밖에 홍보에 든 경비 등 (시행령 제65조③)' },
      { item: '손괴자부담금', detail: '수도시설을 손괴한 사업·행위를 한 자에게는 수선·유지 비용 또는 손괴 예방 시설 설치비용을 부과합니다 — ① 손괴 등으로 새거나 사용할 수 없게 된 수돗물 요금 상당액 + ② 제3항 제2호·제4호~제7호 비용(원상복구 공사비, 급수차 사용경비, 도로복구비·도로결빙 방지비용, 차량·직원 경비, 홍보 경비 등) (시행령 제65조④⑤)' },
      { item: '세부기준은 조례', detail: '제3항·제5항 비용의 산출에 필요한 세부기준은 해당 지방자치단체의 조례로 정합니다 (시행령 제65조⑥). 단위사업비·구경별 금액·감면·분할납부도 조례·고시에서 정합니다.' },
      { item: '부과 시점', detail: '양산시 조례 제6조②: 원인자에게 총금액을 우선 부과·징수한 후 시공함이 원칙입니다(긴급한 공사는 우선 복구 후 부과·징수 가능). 서울시 조례 제7조②도 같은 원칙과 긴급공사 예외를 둡니다.' },
      { item: '납부기한 · 분할납부', detail: '조례마다 다릅니다. 예: 양산시 조례 제6조④ — 납부기한은 고지일부터 30일 이내, 시장의 승인을 받은 경우 최대 24개월까지 4회 이내 분할납부(2014. 10. 29. 개정). 분할납부 허용은 국민권익위원회 2021. 11. 4. 제도개선 권고 이후 확대되었습니다.' },
      { item: '미납 · 강제징수', detail: '납부기한까지 내지 아니하면 지방세 체납처분의 예에 따라 징수할 수 있습니다 (양산시 조례 제6조⑤ · 서울시 조례 제7조④ · 수도법 제68조)' },
      { item: '이의신청 · 불복', detail: '「수도법」에 별도의 이의신청 특례는 없습니다. 「행정기본법」 제36조에 따른 이의신청 또는 「행정심판법」에 따른 행정심판·「행정소송법」에 따른 행정소송으로 다툴 수 있고, 조례에 이의신청 절차를 둔 지자체도 있습니다.' },
      { item: '사용 용도', detail: '부담금은 수도의 신설, 증설, 이설, 개축 및 개수 등 공사에 드는 비용으로만 사용할 수 있습니다 (수도법 제71조③). 조례에 따라 상수도 특별회계에 편입합니다.' },
      { item: '이중부과 금지', detail: '부담금관리 기본법 제5조① — 수도사업자와 협의하여 수도시설 신·증설 공사를 원인자가 직접 시행한 경우에는 원인자부담금 부과사유가 소멸합니다 (대법원 2021. 4. 8. 선고 2015두38788).' }
    ];
  }

  // ------------------------------------------------------------------ 제1호 — 대규모 시설·주택단지 (단위사업비형)
  function computeSite(inp, errors) {
    var warnings = [];
    var sel = UNIT_BY[inp.sUnitSel] || UNIT_BY['yangsan'];
    var unit, unitShort, unitLabel, unitBasis;
    if (sel.custom) {
      var cu = n(inp.sUnitCustom);
      if (!(cu > 0)) errors.push('단위사업비를 0보다 크게 입력하세요. (원/㎥)');
      unit = cu;
      unitShort = '직접 입력'; unitLabel = '직접 입력 — ' + comma(cu) + '원/㎥'; unitBasis = sel.basis;
    } else {
      unit = sel.unit; unitShort = sel.short; unitLabel = sel.label; unitBasis = sel.basis;
    }

    var useMode = inp.sUseMode === 'house' ? 'house' : 'direct';
    var pop = 0, lpcd = 0, lpcdBase = 0, peak = 0;
    var dailyUse = 0;
    if (useMode === 'direct') {
      dailyUse = n(inp.sDaily);
      if (inp.sDaily === undefined || inp.sDaily === null || inp.sDaily === '') errors.push('수돗물 사용량을 입력하세요. (㎥/일)');
      else if (!(dailyUse > 0)) errors.push('수돗물 사용량을 0보다 크게 입력하세요. (㎥/일)');
    } else {
      var hh = n(inp.sHh), pph = n(inp.sPph);
      lpcdBase = n(inp.sLpcd); peak = n(inp.sPeak);
      if (!(hh > 0)) errors.push('세대수를 0보다 크게 입력하세요. (세대)');
      if (!(pph > 0)) errors.push('세대당 인구를 0보다 크게 입력하세요. (명/세대)');
      if (!(lpcdBase > 0)) errors.push('1인 1일 급수량을 0보다 크게 입력하세요. (L/인·일)');
      if (!(peak > 0)) errors.push('첨두계수를 0보다 크게 입력하세요.');
      pop = hh * pph;
      lpcd = lpcdBase * peak;
      dailyUse = pop * lpcd / 1000;
    }

    var oldUse = n(inp.sOld);
    if (oldUse < 0) errors.push('기존 인정 수량은 0 이상으로 입력하세요. (㎥/일)');
    if (oldUse > dailyUse && dailyUse > 0) errors.push('기존 인정 수량은 신규 수돗물 사용량보다 클 수 없습니다. (㎥/일)');

    var extra = n(inp.sExtra);
    if (extra < 0) errors.push('추가사업비는 0 이상으로 입력하세요. (원)');

    var ppiOn = flag(inp.sPpiOn);
    var ppiRate = n(inp.sPpiRate), ppiYears = n(inp.sPpiYears);
    if (ppiOn) {
      if (isNaN(Number(inp.sPpiRate)) || inp.sPpiRate === undefined || inp.sPpiRate === null || inp.sPpiRate === '') errors.push('생산자물가상승률을 입력하세요. (%)');
      if (!(ppiRate > -100)) errors.push('생산자물가상승률은 −100%보다 크게 입력하세요. (%)');
      if (!(ppiYears >= 0)) errors.push('물가 반영 연수는 0 이상으로 입력하세요. (년)');
      if (ppiYears > RULES.maxYears) errors.push('물가 반영 연수는 ' + RULES.maxYears + '년 이하로 입력하세요. (년)');
    }

    if (errors.length) return { ok: false, errors: errors, mode: 'site' };

    var factor = ppiOn ? Math.pow(1 + ppiRate / 100, ppiYears) : 1;
    var effUnit = rnd(unit * factor * 1000) / 1000;
    var billable = Math.max(0, dailyUse - oldUse);
    var rawBase = effUnit * billable;
    var base = rnd(rawBase);
    var charge = base + Math.round(extra);

    // 단위사업비 비교표 — 같은 부과대상 사용량에서 site 프리셋별
    var unitTable = [];
    for (var i = 0; i < UNIT_PRESETS.length; i++) {
      var p = UNIT_PRESETS[i];
      if (p.scope !== 'site' && p.scope !== 'both') continue;
      if (p.custom) {
        if (!sel.custom) continue;
        unitTable.push({ key: 'custom', label: '직접 입력', unit: unit, charge: charge, selected: true });
        continue;
      }
      var pUnit = p.unit * factor;
      unitTable.push({ key: p.key, label: p.short, unit: pUnit, charge: rnd(pUnit * billable) + Math.round(extra), selected: p.key === sel.key });
    }

    // 사용량 민감도
    var steps = [100, 300, 500, 1000, 2000, 5000, 10000];
    var sensTable = steps.map(function (v) {
      return { use: v, charge: rnd(effUnit * v) + Math.round(extra), selected: Math.abs(v - billable) < 1e-9 };
    });
    if (billable > 0 && !sensTable.some(function (s) { return s.selected; })) {
      sensTable.push({ use: billable, charge: charge, selected: true });
      sensTable.sort(function (a, b) { return a.use - b.use; });
    }

    var out = {
      ok: true, mode: 'site', useMode: useMode,
      unitKey: sel.key, unit: unit, unitShort: unitShort, unitLabel: unitLabel, unitBasis: unitBasis,
      ppiOn: ppiOn, ppiRate: ppiRate, ppiYears: ppiYears, factor: factor, effUnit: effUnit,
      hh: n(inp.sHh), pph: n(inp.sPph), pop: pop, lpcdBase: lpcdBase, peak: peak, lpcd: lpcd,
      dailyUse: dailyUse, oldUse: oldUse, billable: billable, rawBase: rawBase, base: base,
      extra: extra, charge: charge, zeroByOld: billable <= 0 && oldUse > 0,
      unitTable: unitTable, sensTable: sensTable, noticeTable: noticeList(),
      tableNotes: {
        checksCaption: '적용 기준 판정 — 제1호(주택단지·산업시설 등 대규모 사용) · 수도법 제71조 · 시행령 제65조 · 지자체 조례·고시 (2026-12-26 원문 대조)',
        unitCaption: '단위사업비 비교 — 같은 부과대상 사용량에서 지자체 고시 단위사업비만 바꾼 부담금 (물가 반영·추가사업비 포함)',
        sensCaption: '수돗물 사용량별 민감도 — 같은 단위사업비(물가 반영)·추가사업비 적용 (사용량 ㎥/일 = 톤/일)',
        noticeCaption: '부과·납부·분할납부·손괴자부담금·이의신청 안내 — 수도법 제71조 · 시행령 제65조 · 조례 사례'
      },
      checks: [], warnings: []
    };
    out.checks = siteChecks(out);
    out.warnings = warnings.concat(siteWarnings(out));
    return out;
  }

  function siteChecks(o) {
    var c = [];
    c.push({ label: '부과 유형', detail: '제1호 — 주택단지·산업시설 등 수돗물을 많이 쓰는 시설을 설치하여 수도시설의 신설·증설 원인을 제공한 경우 (표준조례(안) 제4조①1호)', badge: '제1호' });
    c.push({ label: '적용 근거', detail: '수도법 제71조① · 시행령 제65조③1호(수도시설의 신설·증설 비용) · 지방자치단체 조례 별표 1 (단위사업비 × 수돗물 사용량 + 추가사업비)', badge: '법 제71조' });
    c.push({ label: '단위사업비', detail: o.unitLabel + ' — ' + o.unitBasis, badge: comma(o.unit) + '원/㎥' });
    if (o.ppiOn) {
      c.push({ label: '물가 반영', detail: '기준 단위사업비 ' + comma(o.unit) + '원/㎥ × (1 + ' + fmtNum(o.ppiRate) + '%)^' + fmtNum(o.ppiYears) + ' = ' + fmt2(o.effUnit) + '원/㎥ — 생산자물가상승률 반영', badge: '반영 ' + fmtNum(o.ppiYears) + '년' });
    } else {
      c.push({ label: '물가 반영', detail: '미반영 — 조례가 전년도 연간생산자물가상승률 연동을 정한 경우 체크하고 상승률·연수를 입력하세요 (예: 남양주시 2026년 1.9%)', badge: '미반영' });
    }
    if (o.useMode === 'house') {
      c.push({ label: '수돗물 사용량', detail: fmtNum(o.hh) + '세대 × ' + fmtNum(o.pph) + '명 = ' + fmtNum(o.pop) + '명 · LPCD ' + fmtNum(o.lpcd) + ' L/인·일(1인 1일 급수량 ' + fmtNum(o.lpcdBase) + ' L × 첨두계수 ' + fmtNum(o.peak) + ') → ' + fmtNum(o.pop) + '명 × ' + fmtNum(o.lpcd) + ' L ÷ 1,000 = ' + fmtNum(o.dailyUse) + '㎥/일', badge: fmtNum(o.dailyUse) + '㎥/일' });
    } else {
      c.push({ label: '수돗물 사용량', detail: '직접 입력 ' + fmtNum(o.dailyUse) + '㎥/일 (톤/일) — 사업계획서·설계서의 준공예정연도 1인당 1일 최대급수량(LPCD) 기준', badge: fmtNum(o.dailyUse) + '㎥/일' });
    }
    c.push({ label: '기존 인정 수량 공제', detail: o.oldUse > 0 ? '신규 ' + fmtNum(o.dailyUse) + '㎥/일 − 기존 인정 ' + fmtNum(o.oldUse) + '㎥/일 = ' + fmtNum(o.billable) + '㎥/일' : '0㎥/일 — 기존 수량 공제 없음 (재개발·증축 등 기존 인정 수량이 있으면 입력)', badge: fmtNum(o.oldUse) + '㎥/일' });
    c.push({ label: '산정', detail: fmt2(o.effUnit) + '원/㎥ × ' + fmtNum(o.billable) + '㎥/일 = ' + fmt2(o.rawBase) + '원 (단위사업비 × 부과대상 사용량)', badge: comma(o.base) + '원' });
    c.push({ label: '추가사업비', detail: o.extra > 0 ? '관거 등 송·배수시설의 실소요공사비 ' + comma(o.extra) + '원 합산 (조례·협의 기준)' : '0원 — 해당 없음 (관로 등 신·증설 실소요공사비)', badge: comma(o.extra) + '원' });
    c.push({ label: '원인자부담금', detail: comma(o.base) + '원 + 추가사업비 ' + comma(o.extra) + '원 = ' + comma(o.charge) + '원', badge: comma(o.charge) + '원' });
    return c;
  }

  function siteWarnings(o) {
    var w = [];
    w.push({ label: '실제 부담금은 수도사업자 고지서가 우선', detail: '원인자부담금은 관할 수도사업자가 조례·고시와 협의에 따라 부과합니다. 이 계산기는 확인된 법령과 공식 고시·안내로 산정한 참고값입니다.' });
    w.push({ label: '단위사업비는 매년 바뀝니다', detail: '기후에너지환경부 「상수도 원인자부담금 업무 가이드라인」(2026. 1. 제정, 보도 기준)은 단위사업비를 매년 고시하고 기준연도 이후 재적용 시 전년도 생산자물가상승률을 곱해 산정하도록 합니다. 인천은 2027. 1. 1.부터 753,000원/㎥(원인자부담금)·450,000원/㎥(시설분담금)으로 바뀝니다.' });
    w.push({ label: '수돗물 사용량 — 준공예정연도 LPCD를 확인하세요', detail: '표준 산식의 사용량은 사업계획서·설계서를 기초로 산정한 인원에 준공예정연도의 1인당 1일 최대급수량(LPCD = 1인 1일 급수량 × 첨두계수)을 곱합니다. LPCD는 해당 지자체 수도정비기본계획의 값을 입력하세요. 서울시는 가정용·비가정용 구경별 평균 사용량에 첨두부하율 1.17을 곱하는 방식도 씁니다(② 탭).' });
    w.push({ label: '기존 인정 수량과 추가사업비는 협의·증빙이 기준', detail: '재개발 등으로 기존 시설을 철거하는 경우 기존 인정 수량을 공제받을 수 있고, 급수구역 밖 관로 신·증설이 필요하면 추가사업비(실소요공사비)가 합산됩니다. 부담금은 부담할 자와 미리 협의하여 정합니다(시행령 제65조①).' });
    if (o.ppiOn) {
      w.push({ label: '물가 반영은 조례마다 다름', detail: '연동 시점·지수(전년도 연간생산자물가상승률 등)가 조례마다 다릅니다. 이 계산기는 입력한 상승률을 연수만큼 복리로 곱했습니다(기준 단위사업비 × (1 + 상승률)^연수). 남양주시 2026년 공고는 2025년 연간생산자물가지수 전년 대비 1.9%를 반영해 1,094,540원으로 정했습니다.' });
    }
    if (o.zeroByOld) {
      w.push({ label: '기존 인정 수량으로 전액 공제 — 부담금 0원', detail: '기존 인정 수량 ' + fmtNum(o.oldUse) + '㎥/일이 신규 사용량 ' + fmtNum(o.dailyUse) + '㎥/일 이상이어서 부과대상 수량을 0으로 계산했습니다. 추가사업비만 남습니다.' });
    }
    w.push({ label: '협의로 직접 시공하면 부과사유가 소멸합니다', detail: '수도사업자와 협의해 원인자가 수도시설 신·증설 공사를 직접 시행한 경우, 실제 사용량이 협의의 전제인 추정 사용량을 현저하게 초과하는 등 특별한 사정이 없으면 원인자부담금을 다시 부과할 수 없습니다(대법원 2021. 4. 8. 선고 2015두38788 · 부담금관리 기본법 제5조①).' });
    return w;
  }

  // ------------------------------------------------------------------ 제2호·제3호 — 사용량 비례형 (순자산/시설용량)
  function computeOut(inp, errors) {
    var warnings = [];
    var src = inp.oUnitSource === 'calc' ? 'calc' : 'preset';
    var unit, unitShort, unitLabel, unitBasis, floorNote = '', rawUnit = 0;
    if (src === 'calc') {
      var net = n(inp.oNetAsset), cap = n(inp.oCapacity);
      if (!(net > 0)) errors.push('순자산을 0보다 크게 입력하세요. (원)');
      if (!(cap > 0)) errors.push('시설용량을 0보다 크게 입력하세요. (㎥/일)');
      rawUnit = cap > 0 ? net / cap : 0;
      var fl = flag(inp.oFloor);
      unit = fl ? Math.floor(rawUnit / 1000) * 1000 : rawUnit;
      unitShort = '순자산 ÷ 시설용량';
      unitLabel = '순자산 ' + comma(net) + '원 ÷ 시설용량 ' + fmtNum(cap) + '㎥/일 = ' + fmt2(rawUnit) + '원/㎥' + (fl ? ' → 천원 미만 절사 ' + comma(unit) + '원/㎥' : '');
      unitBasis = '표준조례(안) 제4조①2·3호 산식 (순자산/시설용량 × 수돗물 사용량)' + (fl ? ' · 인천광역시 고시는 천원 미만을 절사합니다' : '');
      floorNote = fl ? '천원 미만 절사' : '절사 안 함';
    } else {
      var sel = UNIT_BY[inp.oUnitSel] || UNIT_BY['seoul_other'];
      if (sel.custom) {
        var cu = n(inp.oUnitCustom);
        if (!(cu > 0)) errors.push('단위사업비를 0보다 크게 입력하세요. (원/㎥)');
        unit = cu; unitShort = '직접 입력'; unitLabel = '직접 입력 — ' + comma(cu) + '원/㎥'; unitBasis = sel.basis;
        sel = { key: 'custom' };
      } else {
        unit = sel.unit; unitShort = sel.short; unitLabel = sel.label; unitBasis = sel.basis;
      }
    }
    var unitKey = src === 'calc' ? 'calc' : ((UNIT_BY[inp.oUnitSel] || UNIT_BY['seoul_other']).key);

    var useSrc = inp.oUseSource === 'seoul' ? 'seoul' : 'direct';
    var use = 0, seoulAvg = 0, seoulDia = 0, seoulKind = '';
    if (useSrc === 'seoul') {
      seoulKind = inp.oSeoulKind === 'nhouse' ? 'nhouse' : 'house';
      seoulDia = n(inp.oSeoulDia) || 15;
      seoulAvg = SEOUL_AVG[seoulKind][seoulDia];
      if (seoulAvg === undefined) { errors.push('서울시 구경별 평균 사용량표에 없는 구경입니다.'); seoulAvg = 0; }
      use = seoulAvg * RULES.seoulPeak;
    } else {
      use = n(inp.oDaily);
      if (inp.oDaily === undefined || inp.oDaily === null || inp.oDaily === '') errors.push('수돗물 사용량을 입력하세요. (㎥/일)');
      else if (!(use > 0)) errors.push('수돗물 사용량을 0보다 크게 입력하세요. (㎥/일)');
    }

    var oldUse = n(inp.oOld);
    if (oldUse < 0) errors.push('기존 인정 수량은 0 이상으로 입력하세요. (㎥/일)');
    if (oldUse > use && use > 0) errors.push('기존 인정 수량은 신규 수돗물 사용량보다 클 수 없습니다. (㎥/일)');

    var extra = n(inp.oExtra);
    if (extra < 0) errors.push('추가사업비는 0 이상으로 입력하세요. (원)');

    var isOut = flag(inp.oOut);
    if (!isOut && extra > 0) {
      warnings.push({ label: '급수구역 안(제3호)에는 추가사업비를 합산하지 않습니다', detail: '표준조례(안)는 급수구역 밖 신규 공급(제2호)에만 관거 등 송·배수시설 실소요공사비(추가사업비)를 합산합니다. 입력한 추가사업비 ' + comma(extra) + '원은 계산에서 제외했습니다.' });
    }

    if (errors.length) return { ok: false, errors: errors, mode: 'out' };

    var billable = Math.max(0, use - oldUse);
    var rawBase = unit * billable;
    var base = rnd(rawBase);
    var extraUse = isOut ? Math.round(extra) : 0;
    var charge = base + extraUse;

    var unitTable = [];
    for (var i = 0; i < UNIT_PRESETS.length; i++) {
      var p = UNIT_PRESETS[i];
      if (p.scope !== 'out' && p.scope !== 'both') continue;
      if (p.custom) {
        if (unitKey !== 'custom') continue;
        unitTable.push({ key: 'custom', label: '직접 입력', unit: unit, charge: charge, selected: true });
        continue;
      }
      unitTable.push({ key: p.key, label: p.short, unit: p.unit, charge: rnd(p.unit * billable) + extraUse, selected: p.key === unitKey });
    }

    var steps = [5, 10, 20, 50, 100, 200, 500, 1000];
    var sensTable = steps.map(function (v) {
      return { use: v, charge: rnd(unit * v) + extraUse, selected: Math.abs(v - billable) < 1e-9 };
    });
    if (billable > 0 && !sensTable.some(function (s) { return s.selected; })) {
      sensTable.push({ use: billable, charge: charge, selected: true });
      sensTable.sort(function (a, b) { return a.use - b.use; });
    }

    var out = {
      ok: true, mode: 'out', unitSource: src, unitKey: unitKey, unit: unit, rawUnit: rawUnit, floorNote: floorNote,
      unitShort: unitShort, unitLabel: unitLabel, unitBasis: unitBasis,
      useSource: useSrc, seoulKind: seoulKind, seoulDia: seoulDia, seoulAvg: seoulAvg, seoulPeak: RULES.seoulPeak,
      dailyUse: use, oldUse: oldUse, billable: billable, rawBase: rawBase, base: base,
      isOut: isOut, extra: extra, extraUse: extraUse, charge: charge, zeroByOld: billable <= 0 && oldUse > 0,
      unitTable: unitTable, sensTable: sensTable, noticeTable: noticeList(),
      tableNotes: {
        checksCaption: '적용 기준 판정 — 제2호(급수구역 밖 신규 공급) · 제3호(급수구역 내) 사용량 비례형 · 수도법 제71조 · 시행령 제65조 (2026-12-26 원문 대조)',
        unitCaption: '단위사업비 비교 — 같은 부과대상 사용량에서 확인된 단위사업비만 바꾼 부담금',
        sensCaption: '수돗물 사용량별 민감도 — 같은 단위사업비·추가사업비 적용 (사용량 ㎥/일)',
        noticeCaption: '부과·납부·분할납부·손괴자부담금·이의신청 안내 — 수도법 제71조 · 시행령 제65조 · 조례 사례'
      },
      checks: [], warnings: []
    };
    out.checks = outChecks(out);
    out.warnings = warnings.concat(outWarnings(out));
    return out;
  }

  function outChecks(o) {
    var c = [];
    if (o.isOut) {
      c.push({ label: '부과 유형', detail: '제2호 — 급수구역 밖에 위치하는 건축물 등에 신규로 수돗물을 공급하기 위해 관로 등 송·배수시설의 신·증설공사가 필요한 경우 (기존 시설 건설비 + 신·증설 공사비)', badge: '제2호' });
    } else {
      c.push({ label: '부과 유형', detail: '제3호 — 급수구역 내에 위치하는 건축물 등에 기존 수도시설로 수돗물을 공급하는 경우 (건축물의 증·개축 등으로 시설용량이 늘면 증가분만)', badge: '제3호' });
    }
    c.push({ label: '적용 근거', detail: '수도법 제71조① · 시행령 제65조③1호 · ' + o.unitBasis, badge: '법 제71조' });
    c.push({ label: '단위사업비', detail: o.unitLabel + ' — ' + o.unitBasis, badge: fmt2(o.unit) + '원/㎥' });
    if (o.useSource === 'seoul') {
      c.push({ label: '수돗물 사용량', detail: '서울시 ' + (o.seoulKind === 'nhouse' ? '비가정용' : '가정용') + ' ' + o.seoulDia + '㎜ 평균 사용량 ' + fmtNum(o.seoulAvg) + '㎥/일 × 첨두부하율 ' + o.seoulPeak + ' = ' + fmtNum(o.dailyUse) + '㎥/일 (서울시 아리수본부)', badge: fmtNum(o.dailyUse) + '㎥/일' });
    } else {
      c.push({ label: '수돗물 사용량', detail: '직접 입력 ' + fmtNum(o.dailyUse) + '㎥/일 — 업종별·구경별 최대 수돗물 사용량 또는 사업계획서·설계서의 LPCD 기준', badge: fmtNum(o.dailyUse) + '㎥/일' });
    }
    c.push({ label: '기존 인정 수량 공제', detail: o.oldUse > 0 ? '신규 ' + fmtNum(o.dailyUse) + '㎥/일 − 기존 인정 ' + fmtNum(o.oldUse) + '㎥/일 = ' + fmtNum(o.billable) + '㎥/일' : '0㎥/일 — 기존 수량 공제 없음', badge: fmtNum(o.oldUse) + '㎥/일' });
    c.push({ label: '산정', detail: fmt2(o.unit) + '원/㎥ × ' + fmtNum(o.billable) + '㎥/일 = ' + fmt2(o.rawBase) + '원 (순자산/시설용량 × 부과대상 사용량)', badge: comma(o.base) + '원' });
    if (o.isOut) {
      c.push({ label: '추가사업비', detail: o.extra > 0 ? '관거 등 송·배수시설의 실소요공사비 ' + comma(o.extra) + '원 합산 (제2호)' : '0원 — 해당 없음 (급수구역 밖 관로 신·증설 실소요공사비)', badge: comma(o.extra) + '원' });
    } else {
      c.push({ label: '추가사업비', detail: '0원 — 급수구역 안(제3호)은 추가사업비를 합산하지 않습니다', badge: '해당 없음' });
    }
    c.push({ label: '원인자부담금', detail: comma(o.base) + '원 + 추가사업비 ' + comma(o.extraUse) + '원 = ' + comma(o.charge) + '원', badge: comma(o.charge) + '원' });
    return c;
  }

  function outWarnings(o) {
    var w = [];
    w.push({ label: '실제 부담금은 수도사업자 고지서가 우선', detail: '제2호·제3호의 구분은 급수구역 안팎과 송·배수시설 신·증설 필요 여부로 갈립니다. 지자체 조례마다 산식이 달라(양산시는 구경별 정액, 서울시는 대규모 이외 517,000원/㎥) 관할 조례를 확인하세요.' });
    if (o.unitSource === 'calc') {
      w.push({ label: '순자산·시설용량은 결산서 기준', detail: '순자산 = (가동설비자산 + 건설중인자산 − 기부금 누계액) − 시설분담금 및 공사부담금 누계액 × (1 − 감가상각누계액 ÷ 가동설비자산 취득가액)으로 계산하는 조례가 있습니다(영암군 사례·대법원 2018구합10897). 인천광역시는 천원 미만을 절사해 고시합니다.' });
    }
    w.push({ label: '제2호·제3호 구분', detail: '급수구역 밖이면 제2호(기존 시설 건설비 + 추가사업비), 급수구역 안이면 제3호(기존 시설 건설비)입니다. 건축물의 증·개축 등으로 시설용량이 증가하면 증가된 용량에 한하여 부과합니다(표준조례(안) 제4조①3호).' });
    if (o.useSource === 'seoul') {
      w.push({ label: '서울시 구경별 평균 사용량 — 첨두부하율 1.17', detail: '서울시는 업종별·구경별 평균 수돗물 사용량에 첨두부하율(2040 서울 수도정비기본계획, 2020~2040년 1.17)을 곱해 최대 사용량을 산정합니다. 적용기간은 2025. 1. 3.~다음 고시일까지입니다.' });
    }
    w.push({ label: '급수공사비는 별도', detail: '원인자부담금 외에 급수공사비(서울시는 구경별 정액공사비, 양산시는 실액제)가 따로 부과됩니다. 서울시 15㎜ 기본공사비는 2,800,000원(맨홀식 계량기 설치 시 추가 738,000원)입니다.' });
    if (o.zeroByOld) {
      w.push({ label: '기존 인정 수량으로 전액 공제 — 부담금 0원', detail: '기존 인정 수량이 신규 사용량 이상이어서 부과대상 수량을 0으로 계산했습니다.' });
    }
    return w;
  }

  // ------------------------------------------------------------------ 제3호 — 구경별 시설분담금형
  function computeDia(inp, errors) {
    var warnings = [];
    var regionKey = inp.dRegion || 'yangsan';
    var preset = DIA_BY[regionKey] || null;
    var isCustom = !preset;
    if (isCustom) regionKey = 'custom';

    var rows = [];
    function amountOf(d) {
      if (isCustom) return null;
      return preset.amounts[n(d)] !== undefined ? preset.amounts[n(d)] : null;
    }

    var newTotal = 0, oldTotal = 0;
    if (isCustom) {
      var cNew = n(inp.dCustomNew), cOld = n(inp.dCustomOld);
      var q1c = n(inp.dQty1);
      var qOldC = n(inp.dOldQty);
      if (!(cNew > 0)) errors.push('신설 구경별 금액을 0보다 크게 입력하세요. (원/개소)');
      if (q1c < 0) errors.push('신설 계량기 수량은 0 이상으로 입력하세요. (개소)');
      if (qOldC < 0) errors.push('기존 계량기 수량은 0 이상으로 입력하세요. (개소)');
      if (cOld < 0) errors.push('기존 구경별 금액은 0 이상으로 입력하세요. (원/개소)');
      if (!(q1c > 0)) errors.push('신설 계량기를 1개 이상 입력하세요. (수량)');
      newTotal = cNew * q1c;
      oldTotal = cOld * qOldC;
      if (qOldC > 0 && !(cOld > 0) && !errors.length) errors.push('기존 구경별 금액을 0보다 크게 입력하세요. (원/개소)');
      rows.push({ label: '신설 계량기 (직접 입력)', dia: 0, unit: cNew, qty: q1c, amount: newTotal });
      if (qOldC > 0) rows.push({ label: '기존 계량기 공제 (직접 입력)', dia: 0, unit: cOld, qty: qOldC, amount: oldTotal });
    } else {
      for (var i = 1; i <= 3; i++) {
        var dk = inp['dNew' + i], q = n(inp['dQty' + i]);
        if (q < 0) errors.push('신설 계량기 수량은 0 이상으로 입력하세요. (개소)');
        if (isDia(dk)) {
          var amt = amountOf(dk);
          if (amt === null) { errors.push('이 지역의 구경별 금액표에 없는 구경입니다. (' + dk + '㎜)'); continue; }
          if (q > 0) {
            newTotal += amt * q;
            rows.push({ label: '신설 계량기 ' + i, dia: n(dk), unit: amt, qty: q, amount: amt * q });
          } else if (i === 1) {
            errors.push('신설 계량기 수량을 1 이상 입력하세요. (개소)');
          }
        } else if (q > 0) {
          errors.push('신설 계량기 ' + i + '의 구경을 선택하세요.');
        }
      }
      if (!(newTotal > 0) && !errors.length) errors.push('신설 계량기를 1개 이상 선택하고 수량을 입력하세요.');
      var od = inp.dOld, oq = n(inp.dOldQty);
      if (oq < 0) errors.push('기존 계량기 수량은 0 이상으로 입력하세요. (개소)');
      if (isDia(od)) {
        var oamt = amountOf(od);
        if (oamt === null) { errors.push('이 지역의 구경별 금액표에 없는 기존 구경입니다. (' + od + '㎜)'); }
        else if (oq > 0) {
          oldTotal = oamt * oq;
          rows.push({ label: '기존 계량기 공제', dia: n(od), unit: oamt, qty: oq, amount: oldTotal });
        } else {
          errors.push('기존 계량기 수량을 1 이상 입력하세요. (개소)');
        }
      } else if (oq > 0) {
        errors.push('기존 계량기 구경을 선택하세요.');
      }
      if (oldTotal > newTotal && newTotal > 0) errors.push('기존 구경 공제액이 신설 구경 금액보다 클 수 없습니다. (구경 증가분만 부과)');
    }

    var extra = n(inp.dExtra);
    if (extra < 0) errors.push('추가 급수공사비는 0 이상으로 입력하세요. (원)');

    if (errors.length) return { ok: false, errors: errors, mode: 'dia' };

    var billable = Math.max(0, newTotal - oldTotal);
    var charge = billable + Math.round(extra);

    // 선택 지역 구경별 금액표
    var diaTable = [];
    if (preset) {
      for (var j = 0; j < preset.diameters.length; j++) {
        var d = preset.diameters[j];
        diaTable.push({ dia: d, amount: preset.amounts[d] });
      }
    }

    // 공통 구경 비교표 (양산 · 인천 주택 · 인천 비주택)
    var common = [15, 20, 25, 32, 40, 50, 100, 150, 200, 250];
    var diaCmp = common.map(function (d) {
      return { dia: d, yangsan: DIA_BY['yangsan'].amounts[d], inchHouse: DIA_BY['incheon_house'].amounts[d], inchNhouse: DIA_BY['incheon_nhouse'].amounts[d] };
    });

    var out = {
      ok: true, mode: 'dia', regionKey: regionKey, isCustom: isCustom,
      regionLabel: preset ? preset.label : '직접 입력', regionShort: preset ? preset.short : '직접 입력',
      regionBasis: preset ? preset.basis : '관할 지자체 조례 별표의 구경별 금액(원/개소)을 입력하세요',
      rows: rows, newTotal: newTotal, oldTotal: oldTotal, billable: billable,
      extra: extra, charge: charge,
      diaTable: diaTable, diaCmp: diaCmp, noticeTable: noticeList(),
      tableNotes: {
        checksCaption: '적용 기준 판정 — 제3호(급수구역 내 · 계량기 구경별 시설분담금형) · 수도법 제71조 · 시행령 제65조 · 지자체 조례·고시 (2026-12-26 원문 대조)',
        diaCaption: '구경별 시설분담금 금액표 — ' + (preset ? preset.label : '직접 입력'),
        diaCmpCaption: '구경별 시설분담금 비교 — 양산시(시행 2025. 1. 1.) · 인천광역시 주택·비주택(고시 제2026-4호, 시행 2027. 1. 1.) · 단위 원/개소',
        noticeCaption: '부과·납부·분할납부·손괴자부담금·이의신청 안내 — 수도법 제71조 · 시행령 제65조 · 조례 사례'
      },
      checks: [], warnings: []
    };
    out.checks = diaChecks(out);
    out.warnings = diaWarnings(out);
    return out;
  }

  function diaChecks(o) {
    var c = [];
    c.push({ label: '부과 유형', detail: '제3호 — 급수구역 내에 위치하는 건축물 등에 수돗물을 공급하는 경우(계량기 구경별 시설분담금형). 증·개축 등으로 계량기 구경이 커지면 증가된 용량(신설 − 기존)에 한하여 부과합니다.', badge: '제3호' });
    c.push({ label: '적용 근거', detail: '수도법 제71조① · 시행령 제65조③1호 · ' + o.regionLabel + ' — ' + o.regionBasis, badge: '법 제71조' });
    var newParts = o.rows.filter(function (r) { return r.label.indexOf('신설') === 0; }).map(function (r) {
      return (r.dia ? r.dia + '㎜ ' : '') + comma(r.unit) + '원 × ' + fmtNum(r.qty) + '개소 = ' + comma(r.amount) + '원';
    });
    c.push({ label: '신설 구경별 금액', detail: newParts.join(' · ') + ' → 합계 ' + comma(o.newTotal) + '원', badge: comma(o.newTotal) + '원' });
    c.push({ label: '기존 구경 공제', detail: o.oldTotal > 0 ? '기존 ' + o.rows.filter(function (r) { return r.label.indexOf('기존') === 0; }).map(function (r) { return (r.dia ? r.dia + '㎜ ' : '') + comma(r.unit) + '원 × ' + fmtNum(r.qty) + '개소'; }).join(' · ') + ' = ' + comma(o.oldTotal) + '원' : '0원 — 기존 계량기 없음(신설) 또는 구경 증가 없음', badge: comma(o.oldTotal) + '원' });
    c.push({ label: '차감 후 부담금', detail: comma(o.newTotal) + '원 − ' + comma(o.oldTotal) + '원 = ' + comma(o.billable) + '원', badge: comma(o.billable) + '원' });
    c.push({ label: '추가 급수공사비', detail: o.extra > 0 ? '실액제 급수공사비 ' + comma(o.extra) + '원 합산 (설계로 산정)' : '0원 — 해당 없음 (급수공사비는 정액·실액으로 별도 부과)', badge: comma(o.extra) + '원' });
    c.push({ label: '원인자부담금', detail: comma(o.billable) + '원 + 추가 급수공사비 ' + comma(o.extra) + '원 = ' + comma(o.charge) + '원', badge: comma(o.charge) + '원' });
    return c;
  }

  function diaWarnings(o) {
    var w = [];
    w.push({ label: '구경별 금액은 조례 별표·고시로 바뀝니다', detail: '양산시는 시행 2025. 1. 1. 기준 15~250㎜ 11구경, 인천광역시는 2027. 1. 1. 시행 고시 제2026-4호의 주택·비주택 12구경 금액입니다. 2026년 현재 인천은 2026년 단위사업비(시설분담금 447,000원/㎥) 기준 금액이 적용되므로, 2026년 부과분은 인천 상수도사업본부에 확인하세요.' });
    w.push({ label: '구경 증가는 차액만', detail: '건축물의 증·개축 등으로 계량기 구경이 증가한 경우에는 증가된 용량에 한하여 부과합니다(표준조례(안) 제4조①3호). 신설 구경 금액에서 기존 구경 금액을 뺀 차액을 계산합니다.' });
    w.push({ label: '급수공사비는 별도', detail: '양산시는 급수공사비를 실액제(설계에 의하여 산정)로 부과합니다. 서울시는 구경별 정액공사비(서울특별시고시 제2021-150호)와 원인자부담금을 합해 급수공사비로 부과합니다.' });
    w.push({ label: '서울시는 구경별 정액이 아닙니다', detail: '서울시는 구경별 정액 대신 구경별 평균 사용량 × 첨두부하율 1.17 × 단위사업비 517,000원/㎥(대규모 이외)으로 산정합니다. ② 탭에서 구경별 평균 사용량을 불러 계산할 수 있습니다.' });
    w.push({ label: '계량기 여러 개', detail: '주 계량기 외에 세대별·용도별 계량기를 따로 설치하면 계량기마다 구경별 금액을 합산합니다. 이 계산기는 신설 계량기를 최대 3건(구경·수량)까지 입력할 수 있습니다.' });
    if (o.isCustom) {
      w.push({ label: '직접 입력 모드', detail: '관할 지자체 조례 별표의 구경별 금액(원/개소)을 입력하세요. 확인되지 않은 지자체 금액은 이 페이지에 수록하지 않았습니다.' });
    }
    return w;
  }

  function compute(inp) {
    inp = inp || {};
    var errors = [];
    if (inp.mode === 'out') return computeOut(inp, errors);
    if (inp.mode === 'dia') return computeDia(inp, errors);
    return computeSite(inp, errors);
  }

  return {
    compute: compute,
    RULES: RULES,
    UNIT_PRESETS: UNIT_PRESETS,
    DIA_PRESETS: DIA_PRESETS,
    SEOUL_AVG: SEOUL_AVG,
    SEOUL_FIXED: SEOUL_FIXED,
    unitList: unitList,
    diaPresetList: diaPresetList,
    seoulAvgList: seoulAvgList,
    seoulFixedList: seoulFixedList,
    noticeList: noticeList
  };
});
