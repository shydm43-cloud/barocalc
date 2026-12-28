/* 가축분뇨 과징금 계산 엔진 — 2026-12-28 기준.
   근거 (원문 대조, 2026-12-28):
     · 「가축분뇨의 관리 및 이용에 관한 법률」 [시행 2026. 9. 18.] [법률 제21462호, 2026. 3. 17., 타법개정]
       제18조(허가취소 등)① 5호~11호, 제18조의2(과징금 처분)①~④(① 제18조①5~11호에 따른 사용중지를 갈음하여 1억원 이하의 과징금,
       ② 납부기한까지 내지 아니하면 「지방행정제재ㆍ부과금의 징수 등에 관한 법률」에 따라 징수, ③ 환경보전사업의 용도로만 사용, ④ 대통령령 위임),
       제17조(배출시설 및 처리시설의 관리 등)①1호(처리시설에 유입하지 아니하고 배출·배출할 수 있는 시설 설치)·2호(중간배출·중간배출 시설 설치),
       제32조(허가의 취소 등)① 4호~14호·16호~19호, 제33조(과징금 처분)①~④(① 제32조①4~14호·16~19호 위반으로 영업정지처분을 하여야 하는 경우로서
       그 영업정지처분이 해당 영업의 이용자에게 심한 불편을 주거나 환경오염 등을 초래할 우려가 있는 때에는 그 영업정지처분을 갈음하여 1억원 이하의 과징금)
     · 「가축분뇨의 관리 및 이용에 관한 법률 시행령」 [시행 2026. 7. 28.] [대통령령 제36535호, 2026. 7. 28., 일부개정]
       제14조의2(과징금 처분)① 산정기준은 별표 4, ② 서면(전자문서 포함) 통지, ③ 납부통지일부터 30일 이내(다만 천재지변이나 그 밖의 부득이한 사유로
         기간 내에 낼 수 없는 경우에는 그 사유가 없어진 날부터 7일 이내), ④ 수납기관 영수증, ⑤ 징수절차 기후에너지환경부령,
       제20조(과징금의 부과 등)① 위반행위의 종류·정도 등에 따른 과징금의 금액은 별표 6, ② 서면 통지, ③ 납부통지일부터 30일 이내(단서 없음),
         ④ 수납기관 영수증, ⑤ 징수절차 기후에너지환경부령,
       [별표 4] 과징금의 산정기준(제14조의2제1항 관련, 신설 2015. 3. 24.)
         1. 일반기준: 시장·군수·구청장은 배출시설의 규모, 수질보전특별대책지역 등 특정지역 여부, 위반행위의 정도 등을 고려하여 과징금 금액의
            2분의 1 범위에서 가중하거나 감경할 수 있다. 다만, 가중하는 경우에는 과징금 총액이 1억원을 초과할 수 없고, 수질보전특별대책지역 등
            특정지역의 경우에는 감경할 수 없다.
         2. 개별기준: 과징금 금액 = 사용중지일수 × 1일당 부과금액(30만원) × 가축별 부과계수
            비고 1. 사용중지일수는 법 제18조에 따른 행정처분의 기준에 따르되, 사용중지 1개월은 30일로 본다.
            비고 2. 가축별 부과계수 — 가. 돼지(50/1,000/2,000/3,000/5,000/10,000㎡ 구간), 나. 소·젖소 또는 말(100/900/2,400/3,600/5,000/6,000㎡ 구간),
              다. 닭·오리·메추리·양·사슴 또는 개(200㎡(개는 60㎡)/2,500/7,500/12,500㎡ 구간), 라. 방목 사육시설(마릿수 구간)
       [별표 6] 위반행위별 과징금의 금액(제20조제1항 관련, 개정 2022. 4. 12.) — 위반행위 1~13호 × 영업정지 1개월/3개월/6개월 정액(단위: 만원)
     · 「가축분뇨의 관리 및 이용에 관한 법률 시행규칙」 [시행 2026. 9. 18.] [기후에너지환경부령 제54호, 2026. 8. 27., 타법개정]
       제17조(행정처분기준 — 별표 7, 개정 2024. 12. 10.: 2.가. 배출시설설치·운영자 행정처분, 2.다. 가축분뇨관련영업자 행정처분),
       제17조의2(과징금의 납부통지)① 별지 제11호서식 과징금납부통지서, ② 징수절차는 「국고금 관리법 시행규칙」 준용,
       별지 제11호서식: 이의신청은 「행정기본법」 제36조에 따라 통지서를 받은 날부터 30일 이내, 이의신청과 관계없이 통지서를 받은 날부터
         90일 이내 「행정심판법」에 따라 행정심판 청구 또는 「행정소송법」에 따른 행정소송 제기
     · 「국고금 관리법」 [시행 2026. 1. 2.] [법률 제21065호] 제47조① — 10원 미만의 끝수는 계산하지 아니하고, 전액이 10원 미만일 때에도 계산하지 아니함
     · 「지방행정제재ㆍ부과금의 징수 등에 관한 법률」 [시행 2026. 2. 5.] [법률 제21329호]
       제2조6호 가산금 정의(지방행정제재ㆍ부과금관계법에 따라 가산하여 징수하는 금액) — 가축분뇨법·시행령에 가산금률 규정 없음 → 가산금 미반영,
       제7조의5 소액 징수면제(고지서 1장당 2천원 미만), 제8조 독촉(납부기한이 지난 날부터 50일 이내 독촉장 발급, 납부기한은 발급일부터 20일 이내), 제9조 압류
     · 이 계산기는 참고값을 산정한다. 실제 부과액은 시장·군수·구청장의 과징금 납부통지서가 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcLivestockManurePenalty = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    cutUnit: 10,                 // 10원 미만 끝수 계산하지 않음 — 국고금 관리법 제47조①
    dailyRate: 300000,           // 1일당 부과금액 30만원 — 시행령 별표 4 제2호
    daysPerMonth: 30,            // 사용중지 1개월은 30일 — 별표 4 비고 1
    maxMonths: 6,                // 법 제18조① 사용중지 6개월 이내
    maxDays: 180,                // 6개월 × 30일
    cap: 100000000,              // 1억원 이하 — 법 제18조의2①·제33조①, 별표 4 일반기준(가중 시 총액 1억원 초과 금지)
    adjMaxPct: 50,               // 과징금 금액의 2분의 1 범위 가중·감경 — 별표 4 일반기준
    noticeDays: 30,              // 납부통지일부터 30일 이내 — 시행령 제14조의2③·제20조③
    forceMajeureDays: 7,         // 천재지변 등 사유가 없어진 날부터 7일 이내 — 시행령 제14조의2③ 단서(제20조③에는 단서 없음)
    objectionDays: 30,           // 이의신청 통지서 받은 날부터 30일 이내 — 행정기본법 제36조·시행규칙 별지 제11호서식
    appealDays: 90,              // 행정심판 통지서 받은 날부터 90일 이내 — 행정심판법 제27조·시행규칙 별지 제11호서식
    demandWithinDays: 50,        // 납부기한이 지난 날부터 50일 이내 독촉장 — 지방행정제재법 제8조①
    demandPayDays: 20,           // 독촉장 납부기한은 발급일부터 20일 이내 — 지방행정제재법 제8조②
    smallClaimWon: 2000          // 고지서 1장당 2천원 미만 징수하지 않음 — 지방행정제재법 제7조의5
  };

  // 시행령 별표 4 제2호 비고 2 — 가축별 부과계수 (원문 전 구간)
  var LIVESTOCK = [
    { key: 'pig', label: '돼지', group: '가목', unit: '㎡', min: 50,
      bands: [
        { lo: 50, hi: 1000, coef: 0.1, text: '50㎡ 이상 1,000㎡ 미만' },
        { lo: 1000, hi: 2000, coef: 0.2, text: '1,000㎡ 이상 2,000㎡ 미만' },
        { lo: 2000, hi: 3000, coef: 0.4, text: '2,000㎡ 이상 3,000㎡ 미만' },
        { lo: 3000, hi: 5000, coef: 0.8, text: '3,000㎡ 이상 5,000㎡ 미만' },
        { lo: 5000, hi: 10000, coef: 1, text: '5,000㎡ 이상 10,000㎡ 미만' },
        { lo: 10000, hi: null, coef: 2, text: '10,000㎡ 이상' }
      ],
      minMsg: '돼지 배출시설 규모는 50㎡ 이상이어야 합니다. (시행령 별표 4 가목)' },
    { key: 'cattle', label: '소·젖소·말', group: '나목', unit: '㎡', min: 100,
      bands: [
        { lo: 100, hi: 900, coef: 0.1, text: '100㎡ 이상 900㎡ 미만' },
        { lo: 900, hi: 2400, coef: 0.2, text: '900㎡ 이상 2,400㎡ 미만' },
        { lo: 2400, hi: 3600, coef: 0.4, text: '2,400㎡ 이상 3,600㎡ 미만' },
        { lo: 3600, hi: 5000, coef: 0.8, text: '3,600㎡ 이상 5,000㎡ 미만' },
        { lo: 5000, hi: 6000, coef: 1, text: '5,000㎡ 이상 6,000㎡ 미만' },
        { lo: 6000, hi: null, coef: 2, text: '6,000㎡ 이상' }
      ],
      minMsg: '소·젖소·말 배출시설 규모는 100㎡ 이상이어야 합니다. (시행령 별표 4 나목)' },
    { key: 'poultry', label: '닭·오리·메추리·양·사슴', group: '다목', unit: '㎡', min: 200,
      bands: [
        { lo: 200, hi: 2500, coef: 0.1, text: '200㎡ 이상 2,500㎡ 미만' },
        { lo: 2500, hi: 7500, coef: 0.3, text: '2,500㎡ 이상 7,500㎡ 미만' },
        { lo: 7500, hi: 12500, coef: 0.6, text: '7,500㎡ 이상 12,500㎡ 미만' },
        { lo: 12500, hi: null, coef: 1, text: '12,500㎡ 이상' }
      ],
      minMsg: '닭·오리·메추리·양·사슴 배출시설 규모는 200㎡ 이상이어야 합니다. (시행령 별표 4 다목)' },
    { key: 'dog', label: '개', group: '다목', unit: '㎡', min: 60,
      bands: [
        { lo: 60, hi: 2500, coef: 0.1, text: '60㎡(개) 이상 2,500㎡ 미만' },
        { lo: 2500, hi: 7500, coef: 0.3, text: '2,500㎡ 이상 7,500㎡ 미만' },
        { lo: 7500, hi: 12500, coef: 0.6, text: '7,500㎡ 이상 12,500㎡ 미만' },
        { lo: 12500, hi: null, coef: 1, text: '12,500㎡ 이상' }
      ],
      minMsg: '개 배출시설 규모는 60㎡ 이상이어야 합니다. (시행령 별표 4 다목)' },
    { key: 'grazingPig', label: '방목 사육시설 — 돼지', group: '라목', unit: '마리', min: 36,
      bands: [
        { lo: 36, hi: 715, coef: 0.1, text: '36마리 이상 715마리 미만' },
        { lo: 715, hi: null, coef: 0.3, text: '715마리 이상' }
      ],
      minMsg: '방목 돼지는 36마리 이상이어야 합니다. (시행령 별표 4 라목)' },
    { key: 'grazingCattle', label: '방목 사육시설 — 소·젖소·말', group: '라목', unit: '마리', min: 9,
      bands: [
        { lo: 9, hi: 75, coef: 0.1, text: '9마리 이상 75마리 미만' },
        { lo: 75, hi: null, coef: 0.3, text: '75마리 이상' }
      ],
      minMsg: '방목 소·젖소·말은 9마리 이상이어야 합니다. (시행령 별표 4 라목)' },
    { key: 'grazingPoultry', label: '방목 사육시설 — 닭·오리', group: '라목', unit: '마리', min: 1500,
      bands: [
        { lo: 1500, hi: null, coef: 0.1, text: '1,500마리 이상' }
      ],
      minMsg: '방목 닭·오리는 1,500마리 이상이어야 합니다. (시행령 별표 4 라목)' },
    { key: 'grazingSheep', label: '방목 사육시설 — 양·사슴', group: '라목', unit: '마리', min: 50,
      bands: [
        { lo: 50, hi: 1500, coef: 0.1, text: '50마리 이상 1,500마리 미만' },
        { lo: 1500, hi: null, coef: 0.3, text: '1,500마리 이상' }
      ],
      minMsg: '방목 양·사슴은 50마리 이상이어야 합니다. (시행령 별표 4 라목)' }
  ];

  // 시행령 별표 6 — 위반행위별 과징금의 금액(제20조제1항 관련, 개정 2022. 4. 12.) (단위: 원)
  var VIOLATIONS = [
    { key: 'v1a', item: 1, sub: '가', short: '1-가. 가축분뇨시설관리업자 — 법 제17조제1항 위반', basis: '법 제32조 제1항 제6호',
      amounts: { '6': 50000000 } },
    { key: 'v1b', item: 1, sub: '나', short: '1-나. 가축분뇨처리업자(처리시설 1일 100톤 이상 200톤 미만) — 법 제17조제1항 위반', basis: '법 제32조 제1항 제6호',
      amounts: { '6': 50000000 } },
    { key: 'v1c', item: 1, sub: '다', short: '1-다. 가축분뇨처리업자(처리시설 1일 200톤 이상 300톤 미만) — 법 제17조제1항 위반', basis: '법 제32조 제1항 제6호',
      amounts: { '6': 70000000 } },
    { key: 'v1d', item: 1, sub: '라', short: '1-라. 가축분뇨처리업자(처리시설 1일 300톤 이상) — 법 제17조제1항 위반', basis: '법 제32조 제1항 제6호',
      amounts: { '6': 100000000 } },
    { key: 'v2', item: 2, sub: '', short: '2. 법 제17조제4항에 따른 배출시설·처리시설의 관리기준을 위반한 경우', basis: '법 제32조 제1항 제7호',
      amounts: { '1': 10000000, '3': 20000000, '6': 50000000 } },
    { key: 'v3a', item: 3, sub: '가', short: '3-가. 수집·운반한 가축분뇨를 고의 또는 중대한 과실로 처리하지 않고 방류한 경우', basis: '법 제32조 제1항 제8호',
      amounts: { '6': 100000000 } },
    { key: 'v3b', item: 3, sub: '나', short: '3-나. 그 밖의 수집·운반 및 처리기준을 위반한 경우', basis: '법 제32조 제1항 제8호',
      amounts: { '1': 10000000, '3': 20000000, '6': 50000000 } },
    { key: 'v4', item: 4, sub: '', short: '4. 법 제28조제1항에 따라 허가를 받은 업종 외의 영업을 한 경우', basis: '법 제32조 제1항 제9호',
      amounts: { '6': 50000000 } },
    { key: 'v5', item: 5, sub: '', short: '5. 법 제28조제1항에 따른 변경허가를 받지 않고 영업을 한 경우', basis: '법 제32조 제1항 제10호',
      amounts: { '1': 10000000, '3': 20000000, '6': 50000000 } },
    { key: 'v6a', item: 6, sub: '가', short: '6-가. 기술능력이 허가기준에 미달하게 된 경우', basis: '법 제32조 제1항 제11호',
      amounts: { '1': 10000000, '3': 20000000 } },
    { key: 'v6b', item: 6, sub: '나', short: '6-나. 사무실이나 실험실이 없는 경우', basis: '법 제32조 제1항 제11호',
      amounts: { '1': 10000000, '3': 20000000 } },
    { key: 'v6c', item: 6, sub: '다', short: '6-다. 갖추어야 할 실험기기가 허가기준에 미달하게 된 경우', basis: '법 제32조 제1항 제11호',
      amounts: { '1': 10000000, '3': 20000000 } },
    { key: 'v6d', item: 6, sub: '라', short: '6-라. 흡인식 차량 또는 암롤 차량이 허가기준에 미달하게 된 경우', basis: '법 제32조 제1항 제11호',
      amounts: { '1': 10000000, '3': 20000000 } },
    { key: 'v6e', item: 6, sub: '마', short: '6-마. 처리시설이 허가기준에 미달하게 된 경우', basis: '법 제32조 제1항 제11호',
      amounts: { '1': 20000000, '3': 50000000 } },
    { key: 'v7', item: 7, sub: '', short: '7. 법 제28조제6항을 위반하여 다른 사람에게 자기의 상호 또는 성명을 사용하여 가축분뇨관련영업을 하게 하거나 허가증을 빌려준 경우', basis: '법 제32조 제1항 제12호',
      amounts: { '6': 50000000 } },
    { key: 'v8', item: 8, sub: '', short: '8. 법 제30조제1항에 따른 기준을 위반하여 요금을 받은 경우', basis: '법 제32조 제1항 제13호',
      amounts: { '1': 10000000, '3': 20000000, '6': 50000000 } },
    { key: 'v9', item: 9, sub: '', short: '9. 법 제30조제2항에 따른 가축분뇨의 수집·운반·처리 및 시설관리의 기준과 준수사항을 지키지 않은 경우', basis: '법 제32조 제1항 제14호',
      amounts: { '1': 10000000, '3': 20000000, '6': 50000000 } },
    { key: 'v10', item: 10, sub: '', short: '10. 법 제37조의3제1항에 따른 전자인계관리시스템의 운용 방법, 절차 등 운영 관리에 관한 사항을 준수하지 않은 경우', basis: '법 제32조 제1항 제16호',
      amounts: { '1': 10000000, '3': 20000000, '6': 50000000 } },
    { key: 'v11', item: 11, sub: '', short: '11. 법 제37조의3제2항을 위반하여 관계 행정기관 또는 그 소속 공무원의 요구에도 불구하고 인계·인수 또는 처리 등에 관한 내용을 확인할 수 있도록 협조하지 않은 경우', basis: '법 제32조 제1항 제17호',
      amounts: { '1': 10000000, '3': 20000000, '6': 50000000 } },
    { key: 'v12', item: 12, sub: '', short: '12. 법 제39조를 위반하여 장부를 기록·보존하지 않거나 거짓으로 기재한 경우', basis: '법 제32조 제1항 제18호',
      amounts: { '1': 10000000, '3': 20000000, '6': 50000000 } },
    { key: 'v13', item: 13, sub: '', short: '13. 법 제41조제1항 및 제2항에 따른 보고·자료제출을 거부하거나 거짓으로 한 경우 또는 출입·검사 등을 거부·방해하거나 기피한 경우', basis: '법 제32조 제1항 제19호',
      amounts: { '1': 10000000, '3': 20000000, '6': 50000000 } }
  ];

  var PERIODS = ['1', '3', '6'];
  var SENS_MONTHS = [1, 2, 3, 4, 5, 6];
  var ADJ_PCTS = [-50, -25, 0, 25, 50];

  function n(v) {
    var x = Number(v);
    return isFinite(x) ? x : 0;
  }
  function floor10(x) {
    if (!(x > 0)) return 0;
    // 부동소수점 오차가 10원 절사에서 금액을 떨어뜨리지 않게 작은 여유를 더한다.
    var eps = Math.max(1e-6, Math.abs(x) * 1e-12);
    return Math.floor((x + eps) / 10) * 10;
  }
  function comma(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmtNum(x) {
    var r = Math.round((Number(x) || 0) * 10000) / 10000;
    if (Math.abs(r - Math.round(r)) < 1e-9) return comma(Math.round(r));
    var p = r.toFixed(4).replace(/0+$/, '').replace(/\.$/, '').split('.');
    return comma(p[0]) + '.' + p[1];
  }
  function findKey(list, key) {
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return null;
  }
  function truthy(v) { return v === true || v === 'true' || v === 1 || v === '1' || v === 'on'; }

  function lists() {
    return {
      livestock: LIVESTOCK.map(function (l) {
        return {
          key: l.key, label: l.label, group: l.group, unit: l.unit, min: l.min,
          bands: l.bands.map(function (b) { return { lo: b.lo, hi: b.hi, coef: b.coef, text: b.text }; })
        };
      }),
      violations: VIOLATIONS.map(function (v) {
        return { key: v.key, item: v.item, sub: v.sub, short: v.short, basis: v.basis,
          amounts: { '1': v.amounts['1'] || 0, '3': v.amounts['3'] || 0, '6': v.amounts['6'] || 0 } };
      }),
      periods: PERIODS.slice(),
      adjPcts: ADJ_PCTS.slice()
    };
  }

  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s == null ? '' : s).trim());
    if (!m) return null;
    var y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    var t = Date.UTC(y, mo - 1, d);
    var dt = new Date(t);
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
    return { y: y, m: mo, d: d, t: t };
  }
  function fromTime(t) {
    var dt = new Date(t);
    return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), t: t };
  }
  function addDays(o, days) { return fromTime(o.t + days * 86400000); }
  function iso(o) {
    var mm = (o.m < 10 ? '0' : '') + o.m, dd = (o.d < 10 ? '0' : '') + o.d;
    return o.y + '-' + mm + '-' + dd;
  }

  function bandFor(l, value) {
    for (var i = 0; i < l.bands.length; i++) {
      var b = l.bands[i];
      if (value >= b.lo && (b.hi === null || value < b.hi)) return b;
    }
    return null;
  }

  function compute(inp) {
    inp = inp || {};
    var errors = [];

    var mode = inp.mode == null || inp.mode === '' ? 'facility' : String(inp.mode);
    if (mode !== 'facility' && mode !== 'business') {
      errors.push('계산 모드를 선택하세요. (배출시설 사용중지 갈음 · 영업정지 갈음)');
      mode = 'facility';
    }

    var noticeStr = inp.noticeDate == null || inp.noticeDate === '' ? '2026-12-28' : String(inp.noticeDate);
    var notice = parseDate(noticeStr);
    if (!notice) errors.push('납부통지일을 YYYY-MM-DD 형식으로 입력하세요.');

    // ---------- 모드 1: 사용중지 갈음 과징금 (법 제18조의2 · 시행령 별표 4)
    var livestock = null, band = null, coef = 0, area = 0, months = 0, extraDays = 0, totalDays = 0;
    var adjustPct = 0, specialArea = false, effectivePct = 0, adjustBlocked = false;
    var baseAmount = 0, adjustedRaw = 0, preCapAmount = 0, floorCut = 0, finalCharge = 0, capApplied = false;
    // ---------- 모드 2: 영업정지 갈음 과징금 (법 제33조 · 시행령 별표 6)
    var violation = null, period = '1', amount = 0;

    if (mode === 'facility') {
      var liveKey = inp.livestock == null || inp.livestock === '' ? 'pig' : String(inp.livestock);
      livestock = findKey(LIVESTOCK, liveKey);
      if (!livestock) errors.push('가축 구분을 선택하세요.');
      livestock = livestock || LIVESTOCK[0];

      area = n(inp.area);
      if (!(area > 0)) errors.push('배출시설 규모를 0보다 크게 입력하세요. (' + livestock.unit + ')');
      else if (area < livestock.min) errors.push(livestock.minMsg);
      band = bandFor(livestock, area);
      if (area > 0 && area >= livestock.min && !band) errors.push('배출시설 규모에 해당하는 부과계수가 없습니다. (시행령 별표 4)');
      coef = band ? band.coef : 0;

      var rawMonths = n(inp.months);
      if (rawMonths < 0 || Math.abs(rawMonths - Math.round(rawMonths)) > 1e-9) {
        errors.push('사용중지 기간(개월)은 0 이상의 정수로 입력하세요. (1개월 = 30일)');
      }
      var rawDays = n(inp.days);
      if (rawDays < 0 || rawDays > 29 || Math.abs(rawDays - Math.round(rawDays)) > 1e-9) {
        errors.push('추가 일수는 0~29 사이의 정수로 입력하세요. (1개월 = 30일)');
      }
      months = Math.round(rawMonths);
      extraDays = Math.round(rawDays);
      if (!(rawMonths < 0) && !(rawDays < 0) && rawDays <= 29) {
        totalDays = months * RULES.daysPerMonth + extraDays;
        if (totalDays < 1) errors.push('사용중지일수를 1일 이상 입력하세요. (1개월 = 30일)');
        else if (totalDays > RULES.maxDays) {
          errors.push('사용중지 기간은 법 제18조①의 6개월(180일)을 넘을 수 없습니다.');
        }
      }

      adjustPct = n(inp.adjustPct);
      if (adjustPct < -RULES.adjMaxPct || adjustPct > RULES.adjMaxPct) {
        errors.push('가중·감경률은 −50%에서 +50% 사이로 입력하세요. (별표 4 일반기준 — 과징금 금액의 2분의 1 범위)');
      }
      specialArea = truthy(inp.specialArea);
    } else {
      var vioKey = inp.violation == null || inp.violation === '' ? 'v2' : String(inp.violation);
      violation = findKey(VIOLATIONS, vioKey);
      if (!violation) errors.push('위반행위를 선택하세요.');
      violation = violation || VIOLATIONS[4];

      period = inp.period == null || inp.period === '' ? '1' : String(inp.period);
      if (PERIODS.indexOf(period) < 0) {
        errors.push('영업정지 기간은 1개월·3개월·6개월 중에서 선택하세요.');
      } else if (violation) {
        amount = violation.amounts[period] || 0;
        if (!(amount > 0)) {
          var allowed = [];
          for (var pi = 0; pi < PERIODS.length; pi++) {
            if (violation.amounts[PERIODS[pi]] > 0) allowed.push(PERIODS[pi] + '개월');
          }
          errors.push('선택한 위반행위의 별표 6 정액 과징금은 영업정지 ' + allowed.join('·') + ' 기준만 정하고 있습니다. (현재 선택: ' + period + '개월)');
        }
      }
    }

    if (errors.length) return { ok: false, errors: errors, mode: mode };

    // ---------- 날짜 (납부통지일 기준)
    var due = addDays(notice, RULES.noticeDays);
    var objection = addDays(notice, RULES.objectionDays);
    var appeal = addDays(notice, RULES.appealDays);

    if (mode === 'facility') {
      baseAmount = Math.round(totalDays * RULES.dailyRate * coef);
      effectivePct = adjustPct;
      adjustBlocked = false;
      if (adjustPct < 0 && specialArea) { effectivePct = 0; adjustBlocked = true; }
      adjustedRaw = baseAmount * (1 + effectivePct / 100);
      preCapAmount = floor10(adjustedRaw);
      capApplied = preCapAmount > RULES.cap;
      finalCharge = capApplied ? RULES.cap : preCapAmount;
      floorCut = adjustedRaw - preCapAmount;
    } else {
      baseAmount = amount;
      effectivePct = 0;
      adjustedRaw = amount;
      preCapAmount = amount;
      capApplied = false;
      finalCharge = Math.min(amount, RULES.cap);
      floorCut = 0;
    }

    // ---------- 표: 부과계수·규모 비교표 (별표 4 전 구간)
    var factorTable = [];
    for (var li = 0; li < LIVESTOCK.length; li++) {
      var lv = LIVESTOCK[li];
      for (var bi = 0; bi < lv.bands.length; bi++) {
        var bd = lv.bands[bi];
        factorTable.push({
          livestock: lv.key, label: lv.label, group: lv.group, unit: lv.unit,
          band: bd.text, coef: bd.coef,
          selected: mode === 'facility' && lv.key === livestock.key && bd.lo === band.lo
        });
      }
    }

    // ---------- 표: 사용중지 기간 민감도 (선택 가축의 부과계수 기준)
    var daysTable = [];
    if (mode === 'facility') {
      for (var mi = 0; mi < SENS_MONTHS.length; mi++) {
        var m = SENS_MONTHS[mi];
        var d = m * RULES.daysPerMonth;
        var bAmt = Math.round(d * RULES.dailyRate * coef);
        var rawAdj = bAmt * (1 + effectivePct / 100);
        var pre = floor10(rawAdj);
        var capped = pre > RULES.cap;
        daysTable.push({
          months: m, days: d, baseAmount: bAmt, finalAmount: capped ? RULES.cap : pre,
          capped: capped, selected: totalDays === d
        });
      }
    }

    // ---------- 표: 가중·감경 시나리오 (별표 4 일반기준 ½ 범위)
    var adjustTable = [];
    if (mode === 'facility') {
      for (var ai = 0; ai < ADJ_PCTS.length; ai++) {
        var p = ADJ_PCTS[ai];
        var blocked = p < 0 && specialArea;
        var eff = blocked ? 0 : p;
        var rawP = baseAmount * (1 + eff / 100);
        var preP = floor10(rawP);
        var cappedP = preP > RULES.cap;
        adjustTable.push({
          pct: p, blocked: blocked, effectivePct: eff, rawAmount: rawP, preCap: preP,
          finalAmount: cappedP ? RULES.cap : preP, capped: cappedP, selected: p === adjustPct
        });
      }
    }

    // ---------- 표: 별표 6 위반행위별 정액 비교표
    var vioTable = VIOLATIONS.map(function (v) {
      return {
        key: v.key, item: v.item, sub: v.sub, short: v.short, basis: v.basis,
        m1: v.amounts['1'] || 0, m3: v.amounts['3'] || 0, m6: v.amounts['6'] || 0,
        selected: mode === 'business' && v.key === violation.key
      };
    });

    var out = {
      ok: true,
      mode: mode,
      // 모드 1
      livestock: livestock ? livestock.key : '',
      livestockLabel: livestock ? livestock.label : '',
      livestockGroup: livestock ? livestock.group : '',
      unit: livestock ? livestock.unit : '',
      area: area, coef: coef, bandText: band ? band.text : '',
      months: months, extraDays: extraDays, totalDays: totalDays,
      dailyRate: RULES.dailyRate, baseAmount: baseAmount,
      adjustPct: adjustPct, effectivePct: effectivePct, adjustBlocked: adjustBlocked, specialArea: specialArea,
      adjustedAmount: adjustedRaw, preCapAmount: preCapAmount, floorCut: floorCut,
      capApplied: capApplied, cap: RULES.cap, finalCharge: finalCharge,
      // 모드 2
      violation: violation ? violation.key : '',
      vioItem: violation ? violation.item : 0,
      vioSub: violation ? violation.sub : '',
      vioLabel: violation ? violation.short : '',
      vioBasis: violation ? violation.basis : '',
      period: period, amount: amount,
      // 날짜
      noticeDate: iso(notice), dueDate: iso(due), objectionDeadline: iso(objection), appealDeadline: iso(appeal),
      // 표
      factorTable: factorTable, daysTable: daysTable, adjustTable: adjustTable, vioTable: vioTable
    };
    out.tableNotes = {
      checksCaption: '적용 기준 판정 — 가축분뇨의 관리 및 이용에 관한 법률 제18조·제18조의2·제32조·제33조 · 시행령 제14조의2·제20조·별표 4·별표 6 · 시행규칙 제17조의2·별표 7 · 국고금 관리법 제47조① · 지방행정제재ㆍ부과금의 징수 등에 관한 법률 (2026-12-28 원문 대조)',
      factorCaption: '시행령 [별표 4] 비고 2 — 가축별 부과계수 (가목·나목·다목·라목 전 구간, 원문 대조)',
      daysCaption: mode === 'facility'
        ? '사용중지 기간(1~6개월, 1개월 = 30일)별 과징금 — 현재 가축·규모의 부과계수 ' + coef + ' 기준 (현재 가중·감경 ' + effectivePct + '% 반영, 1억원 상한 포함)'
        : '사용중지 기간별 과징금 — ① 배출시설·처리시설 사용중지 갈음 모드(별표 4)에서 보여 줍니다',
      adjustCaption: mode === 'facility'
        ? '별표 4 일반기준 — 과징금 금액의 2분의 1 범위 가중·감경 시나리오 (산정 과징금 ' + comma(baseAmount) + '원 기준 · 가중 시 총액 1억원 상한 · 수질보전특별대책지역 등 특정지역은 감경 불가)'
        : '별표 4 일반기준 — 가중·감경 시나리오는 ① 사용중지 갈음 모드에만 있습니다 (② 영업정지 갈음 별표 6은 정액)',
      vioCaption: '시행령 [별표 6] 위반행위별 과징금의 금액(제20조제1항 관련, 개정 2022. 4. 12.) — 단위: 원, 「—」는 해당 영업정지 기간의 정액 없음',
      dueCaption: '납부통지일 기준 기한 — 시행령 제14조의2③·제20조③(납부통지일부터 30일) · 행정기본법 제36조 이의신청 30일 · 행정심판법 제27조 행정심판 90일'
    };
    out.checks = buildChecks(out);
    out.warnings = buildWarnings(out);
    return out;
  }

  function buildChecks(r) {
    var checks = [];
    if (r.mode === 'facility') {
      checks.push({ label: '계산 모드', badge: '사용중지 갈음 과징금',
        detail: '법 제18조의2① — 시장·군수·구청장은 제18조제1항제5호부터 제11호까지에 따라 사용중지를 명하여야 하는 경우로서 그 사용중지가 가축처분의 곤란, 그 밖에 공익에 현저한 지장을 줄 우려가 있다고 인정되는 경우에는 사용중지처분을 갈음하여 1억원 이하의 과징금을 부과할 수 있습니다(시행령 별표 4).' });
      checks.push({ label: '가축 구분·시설 규모 (시행령 별표 4 ' + r.livestockGroup + ')',
        badge: r.livestockLabel + ' ' + fmtNum(r.area) + r.unit,
        detail: r.bandText + ' → 부과계수 ' + r.coef + ' — 별표 4 제2호 비고 2' + r.livestockGroup + ' (입력 ' + fmtNum(r.area) + r.unit + ')' });
      checks.push({ label: '가축별 부과계수', badge: String(r.coef),
        detail: '별표 4 제2호 비고 2' + r.livestockGroup + ' — ' + r.bandText + ' 구간의 부과계수는 ' + r.coef + '입니다.' });
      checks.push({ label: '사용중지일수 (별표 4 비고 1)', badge: comma(r.totalDays) + '일',
        detail: '사용중지 ' + r.months + '개월 × 30일 + ' + r.extraDays + '일 = ' + comma(r.totalDays) + '일 — 비고 1: 사용중지일수는 법 제18조에 따른 행정처분의 기준에 따르되, 사용중지 1개월은 30일로 본다.' });
      checks.push({ label: '1일당 부과금액', badge: '300,000원',
        detail: '별표 4 제2호 — 과징금 금액 = 사용중지일수 × 1일당 부과금액(30만원) × 가축별 부과계수' });
      checks.push({ label: '산정 과징금 (가중·감경 전)', badge: comma(r.baseAmount) + '원',
        detail: comma(r.totalDays) + '일 × 300,000원 × ' + r.coef + ' = ' + comma(r.baseAmount) + '원' });

      if (r.adjustBlocked) {
        checks.push({ label: '가중·감경 (별표 4 일반기준)', badge: '감경 불가 — 0% 적용',
          detail: '수질보전특별대책지역 등 특정지역의 경우에는 감경할 수 없습니다. 입력 ' + r.adjustPct + '% 감경은 적용되지 않아 0%로 계산했습니다.' });
      } else if (r.adjustPct > 0) {
        checks.push({ label: '가중·감경 (별표 4 일반기준)', badge: '가중 +' + r.adjustPct + '%',
          detail: '시장·군수·구청장은 배출시설의 규모, 수질보전특별대책지역 등 특정지역 여부, 위반행위의 정도 등을 고려하여 과징금 금액의 2분의 1 범위에서 가중할 수 있습니다. ' + comma(r.baseAmount) + '원 × (1 + ' + r.adjustPct + '%) = ' + comma(Math.round(r.adjustedAmount * 100) / 100) + '원' });
      } else if (r.adjustPct < 0) {
        checks.push({ label: '가중·감경 (별표 4 일반기준)', badge: '감경 ' + r.adjustPct + '%',
          detail: '배출시설의 규모, 특정지역 여부, 위반행위의 정도 등을 고려하여 과징금 금액의 2분의 1 범위에서 감경할 수 있습니다(특정지역은 감경 불가). ' + comma(r.baseAmount) + '원 × (1 − ' + Math.abs(r.adjustPct) + '%) = ' + comma(Math.round(r.adjustedAmount * 100) / 100) + '원' });
      } else {
        checks.push({ label: '가중·감경 (별표 4 일반기준)', badge: '없음 (0%)',
          detail: '별표 4 일반기준의 2분의 1 범위 가중·감경을 적용하지 않았습니다. 가중하는 경우 과징금 총액이 1억원을 초과할 수 없고, 수질보전특별대책지역 등 특정지역은 감경할 수 없습니다.' });
      }

      if (r.capApplied) {
        checks.push({ label: '1억원 상한 (법 제18조의2① · 별표 4 일반기준)', badge: '적용 — 100,000,000원',
          detail: '산정 금액 ' + comma(r.preCapAmount) + '원이 1억원을 넘어 과징금 총액을 100,000,000원으로 제한했습니다. 법 제18조의2①의 1억원 이하 한도와 별표 4 일반기준(가중하는 경우 과징금 총액 1억원 초과 금지)을 반영했습니다.' });
      } else {
        checks.push({ label: '1억원 상한 (법 제18조의2① · 별표 4 일반기준)', badge: '해당 없음',
          detail: '산정 금액 ' + comma(r.preCapAmount) + '원은 1억원 이하입니다.' });
      }

      checks.push({ label: '최종 과징금', badge: comma(r.finalCharge) + '원',
        detail: '가중·감경과 1억원 상한을 반영한 최종 과징금은 ' + comma(r.finalCharge) + '원입니다.' });
      checks.push({ label: '10원 미만 절사 (국고금 관리법 제47조①)',
        badge: r.floorCut > 0 ? '−' + comma(Math.round(r.floorCut)) + '원' : '절사 없음',
        detail: '국고금의 수입 또는 지출에서 10원 미만의 끝수는 계산하지 아니하고, 전액이 10원 미만일 때에도 그 전액을 계산하지 않습니다. ' + comma(Math.round(r.adjustedAmount * 100) / 100) + '원 → ' + comma(r.capApplied ? 100000000 : r.preCapAmount) + '원' + (r.capApplied ? ' → 1억원 상한 ' + comma(r.finalCharge) + '원' : '') });
      checks.push({ label: '납부기한 (시행령 제14조의2③)', badge: r.dueDate + ' (납부통지일 + 30일)',
        detail: '납부통지일 ' + r.noticeDate + '부터 30일 이내의 납부기한: ' + r.dueDate + '. 다만 천재지변이나 그 밖의 부득이한 사유로 인하여 기간 내에 과징금을 낼 수 없는 경우에는 그 사유가 없어진 날부터 7일 이내에 냅니다(시행령 제14조의2③ 단서).' });
      checks.push({ label: '이의신청 (행정기본법 제36조)', badge: r.objectionDeadline + ' (통지서 받은 날부터 30일 이내)',
        detail: '시행규칙 별지 제11호서식 과징금납부통지서 — 「행정기본법」 제36조에 따라 통지서를 받은 날부터 30일 이내에 이의신청을 할 수 있으며, 이의신청과 관계없이 통지서를 받은 날부터 90일 이내에 행정심판을 청구하거나 행정소송을 제기할 수 있습니다.' });
      checks.push({ label: '행정심판 (행정심판법 제27조)', badge: r.appealDeadline + ' (통지서 받은 날부터 90일 이내)',
        detail: '처분이 있음을 안 날부터 90일 이내에 행정심판을 청구할 수 있습니다(시행규칙 별지 제11호서식 안내).' });
      checks.push({ label: '미납 시 징수 (법 제18조의2② · 지방행정제재ㆍ부과금의 징수 등에 관한 법률)', badge: '독촉·압류 — 가산금 규정 없음(미반영)',
        detail: '납부기한까지 과징금을 내지 아니하면 「지방행정제재ㆍ부과금의 징수 등에 관한 법률」에 따라 징수합니다. 납부기한이 지난 날부터 50일 이내에 독촉장을 발급하고(납부기한은 발급일부터 20일 이내, 동법 제8조), 독촉장 기한까지 완납하지 않으면 재산을 압류합니다(제9조). 가산금은 동법 제2조6호에 따라 관계법에서 가산하는 구조인데 가축분뇨법에 가산금률 규정이 없어 계산하지 않습니다.' });
    } else {
      checks.push({ label: '계산 모드', badge: '영업정지 갈음 과징금',
        detail: '법 제33조① — 가축분뇨관련영업자가 제32조제1항제4호부터 제14호까지 및 제16호부터 제19호까지의 어느 하나에 해당하여 영업정지처분을 하여야 하는 경우로서 그 영업정지처분이 해당 영업의 이용자에게 심한 불편을 주거나 환경오염 등을 초래할 우려가 있는 때에는 그 영업정지처분을 갈음하여 1억원 이하의 과징금을 부과·징수할 수 있습니다.' });
      checks.push({ label: '위반행위 (시행령 별표 6 제' + r.vioItem + '호' + (r.vioSub ? ' ' + r.vioSub + '목' : '') + ')', badge: r.vioLabel,
        detail: '근거 법조문: ' + r.vioBasis + ' — 시행령 별표 6 제' + r.vioItem + '호' + (r.vioSub ? ' ' + r.vioSub + '목' : '') + ' — ' + r.vioLabel });
      checks.push({ label: '영업정지 기간', badge: r.period + '개월',
        detail: '영업정지 ' + r.period + '개월에 해당하는 별표 6 금액을 적용합니다. (영업정지 기간은 시행규칙 별표 7 행정처분기준의 차수·유형에 따라 정해지고, 감경되면 그 기간의 정액을 적용합니다.)' });
      checks.push({ label: '별표 6 정액 과징금', badge: comma(r.amount) + '원',
        detail: '시행령 별표 6 — 영업정지 ' + r.period + '개월에 해당하는 정액 과징금은 ' + comma(r.amount) + '원입니다. 별표 6은 위반행위와 영업정지 기간별 정액만 정하고 별도 가중·감경 규정을 두지 않습니다.' });
      checks.push({ label: '1억원 상한 (법 제33조①)', badge: r.amount >= RULES.cap ? '상한 해당 — 100,000,000원' : '1억원 이내',
        detail: '법 제33조①은 영업정지처분을 갈음하여 1억원 이하의 과징금을 부과·징수할 수 있다고 정합니다. 별표 6의 최고 금액은 1억원(1-라·3-가, 영업정지 6개월)입니다.' });
      checks.push({ label: '최종 과징금', badge: comma(r.finalCharge) + '원',
        detail: '별표 6 정액 과징금은 ' + comma(r.finalCharge) + '원입니다.' });
      checks.push({ label: '10원 미만 절사 (국고금 관리법 제47조①)', badge: '절사 없음',
        detail: '별표 6 정액은 1천만원 단위여서 10원 미만 끝수가 없습니다.' });
      checks.push({ label: '납부기한 (시행령 제20조③)', badge: r.dueDate + ' (납부통지일 + 30일)',
        detail: '납부통지일 ' + r.noticeDate + '부터 30일 이내의 납부기한: ' + r.dueDate + '. 시행령 제20조③은 제14조의2③과 달리 천재지변 단서를 두고 있지 않습니다.' });
      checks.push({ label: '이의신청 (행정기본법 제36조)', badge: r.objectionDeadline + ' (통지서 받은 날부터 30일 이내)',
        detail: '시행규칙 별지 제11호서식 과징금납부통지서 — 「행정기본법」 제36조에 따라 통지서를 받은 날부터 30일 이내에 이의신청을 할 수 있으며, 이의신청과 관계없이 통지서를 받은 날부터 90일 이내에 행정심판을 청구하거나 행정소송을 제기할 수 있습니다.' });
      checks.push({ label: '행정심판 (행정심판법 제27조)', badge: r.appealDeadline + ' (통지서 받은 날부터 90일 이내)',
        detail: '처분이 있음을 안 날부터 90일 이내에 행정심판을 청구할 수 있습니다(시행규칙 별지 제11호서식 안내).' });
      checks.push({ label: '미납 시 징수 (법 제33조③ · 지방행정제재ㆍ부과금의 징수 등에 관한 법률)', badge: '독촉·압류 — 가산금 규정 없음(미반영)',
        detail: '납부기한까지 과징금을 내지 아니하면 「지방행정제재ㆍ부과금의 징수 등에 관한 법률」에 따라 징수합니다. 납부기한이 지난 날부터 50일 이내에 독촉장을 발급하고(납부기한은 발급일부터 20일 이내, 동법 제8조), 독촉장 기한까지 완납하지 않으면 재산을 압류합니다(제9조). 가산금은 동법 제2조6호에 따라 관계법에서 가산하는 구조인데 가축분뇨법에 가산금률 규정이 없어 계산하지 않습니다.' });
    }
    return checks;
  }

  function buildWarnings(r) {
    var w = [];
    if (r.mode === 'facility') {
      if (r.adjustBlocked) {
        w.push({ label: '특정지역 감경 불가', detail: '별표 4 일반기준 — 수질보전특별대책지역 등 특정지역의 경우에는 감경할 수 없습니다. 입력한 ' + r.adjustPct + '% 감경은 0%로 처리했습니다.' });
      }
      if (r.capApplied) {
        w.push({ label: '1억원 상한 적용', detail: '법 제18조의2①의 1억원 이하 한도와 별표 4 일반기준(가중하는 경우 과징금 총액 1억원 초과 금지)에 따라 ' + comma(r.preCapAmount) + '원을 100,000,000원으로 제한했습니다.' });
      }
      if (r.adjustPct !== 0 && !r.adjustBlocked) {
        w.push({ label: '가중·감경은 재량', detail: '별표 4 일반기준은 시장·군수·구청장이 배출시설의 규모, 수질보전특별대책지역 등 특정지역 여부, 위반행위의 정도 등을 고려하여 과징금 금액의 2분의 1 범위에서 가중하거나 감경할 수 있다고 정합니다. 입력한 ' + (r.adjustPct > 0 ? '+' : '') + r.adjustPct + '% 는 참고 계산입니다.' });
      }
      w.push({ label: '사용중지일수는 행정처분 기준에 따름', detail: '별표 4 비고 1 — 사용중지일수는 법 제18조에 따른 행정처분의 기준(시행규칙 별표 7)에 따르되 사용중지 1개월은 30일로 봅니다. 이 계산기는 입력한 사용중지 기간(1개월 = 30일)으로 계산합니다.' });
    } else {
      w.push({ label: '별표 6 정액 — 가중·감경 규정 없음', detail: '시행령 별표 6은 위반행위와 영업정지 기간별 정액 과징금만 정하고 가중·감경 규정을 두지 않습니다. 영업정지 기간이 시행규칙 별표 7의 감경 등으로 달라지면 그 기간에 해당하는 정액을 선택하세요.' });
      w.push({ label: '제32조①4호·5호는 별표 6에 금액 없음', detail: '법 제33조①은 제32조제1항제4호부터 제14호까지 및 제16호부터 제19호까지를 열거하지만, 시행령 별표 6에는 제4호(처리시설 설치기준 위반)·제5호(준공검사 미이행)에 해당하는 금액이 없어 이 계산기에서 다루지 않습니다.' });
      w.push({ label: '영업정지 갈음 요건은 재량 판단', detail: '법 제33조① — 그 영업정지처분이 해당 영업의 이용자에게 심한 불편을 주거나 환경오염 등을 초래할 우려가 있는 때에 영업정지를 갈음하여 과징금을 부과할 수 있습니다.' });
    }
    w.push({ label: '실제 부과액 우선', detail: '실제 과징금은 시장·군수·구청장이 위반행위·시설 규모·사용중지 기간·가중·감경 요건을 확인해 부과하며, 과징금 납부통지서(시행규칙 별지 제11호서식)에 적힌 금액이 우선합니다.' });
    w.push({ label: '가산금 미반영', detail: '가축분뇨법·시행령에는 가산금률 규정이 없습니다. 미납 시에는 「지방행정제재ㆍ부과금의 징수 등에 관한 법률」에 따라 독촉·압류 등으로 징수하며 별도 가산금은 계산하지 않습니다.' });
    return w;
  }

  return {
    compute: compute,
    RULES: RULES,
    LIVESTOCK: LIVESTOCK,
    VIOLATIONS: VIOLATIONS,
    PERIODS: PERIODS,
    SENS_MONTHS: SENS_MONTHS,
    ADJ_PCTS: ADJ_PCTS,
    lists: lists,
    floor10: floor10,
    parseDate: parseDate
  };
});
