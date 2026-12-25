/* 폐기물처분부담금 계산 엔진 — 2026-12-26 기준.
   근거 (원문 대조, 2026-12-26):
     · 「순환경제사회 전환 촉진법」 [시행 2026. 2. 19.] [법률 제21381호, 2026. 2. 19., 타법개정]
       제36조① 부과권자·대상(1호 특별자치시장·특별자치도지사·시장·군수·구청장, 2호 사업장폐기물배출자),
       ② 감면 사유(1호 자가 매립 후 재활용, 2호 폐자원에너지 회수, 3호 폐기물부담금 부과, 4호 중소기업),
       ③ 산정(처분량 × 대통령령 산출기준 × 산정지수), ④ 산정·감면 기준·납부 절차 위임, ⑤ 과세정보 요청,
       ⑥ 미납 시 30일 이상 기간을 정한 독촉 + 체납된 부담금의 100분의 3 가산금, ⑦ 국세 강제징수의 예,
       ⑧ 환경개선특별회계 세입, ⑨ 시·도지사·한국환경공단 교부, ⑩ 자료 제출 요청, ⑪ 체납자 자료 요청.
       제37조 폐기물처분부담금의 용도, 제49조① 제36조에 따른 폐기물처분부담금은 2028년 1월 1일까지 효력.
     · 「순환경제사회 전환 촉진법 시행령」 [시행 2026. 3. 3.] [대통령령 제36161호, 2026. 3. 3., 타법개정]
       제33조 감면기준 → 별표 4, 제34조① 산출기준 → 별표 5, ② 산정지수 = 최초 적용연도 1 · 다음 해부터 전년도 산정지수 ×
         가격변동지수, ③ 별표 4 제1호 해당자 부과 시기(매립 연도 다음 연도 50% · 매립일부터 2년 지난 날이 속한 연도 다음 연도 50%).
       제35조① 전년도 폐기물 종류별 소각·매립 처분량 자료를 매년 3월 31일까지 제출, ② 감면 증명자료·산출자료 함께 제출,
       ③ 매년 4월 30일까지 납부 통지, ④ 나누어 내게 할 수 있음, ⑤ 매년 5월 20일까지 납부, ⑥ 보고·자료제출·검사 결과 미납·차액은
         통지(납부기한 통지서 발급일부터 20일).
       제36조 수시신고 특례 — ① 폐기물관리법 시행령 제2조 제8호·제9호 사업장 폐기물 배출자, 폐업 등 배출 종료자는 배출 종료된 날부터
         30일 이내 자료 제출(별표 4 제5호~제9호 감면자료는 함께 제출 가능), ② 받은 날부터 30일 이내 납부 통지,
         ③ 통지 받은 날부터 20일 이내 납부, ④ 미제출 감면자료는 다음 연도 3월 31일까지 제출 → ⑤ 감면금액 반환.
       제37조 징수유예·분할납부 — ① 천재지변·재해, 경영상 심각한 위기 등, ② 유예기간 납부기간 종료일 다음 날부터 6개월 이내·
         분할납부 3회 이내, ③ 1회 한정 6개월 연장, ④ 담보 제공 요구, ⑤ 신청, ⑥ 취소, ⑦ 통지.
       제38조 신용카드등 납부 — ④ 납부대행수수료 납부금액의 1천분의 10 초과 불가.
       제39조 환급 — ① 과오납·감면금액 반환, ② 국세기본법 시행령 제43조의3② 이자율에 따른 환급가산금.
       제40조 교부(시·도지사 90%·50%, 한국환경공단 등 10%), 제41조 용도, 제45조·제46조 위임·위탁(사업장폐기물 → 한국환경공단 이사장).
       별표 4 폐기물처분부담금의 감면기준(개정 2025. 10. 1.) — 9호:
         1. 자가 매립 후 재활용(가. 매립 연도 12.31까지 100% / 나. 다음 연도 1.1.부터 2년 이내 50%),
         2. 소각열에너지 회수(75% 이상 75 · 70~75% 70 · 65~70% 65 · 60~65% 60 · 50~60% 50 · 30~50% 30),
         3. 폐기물부담금 납부 후 처분 100%, 4. 중소기업 연간 매출액 1,000억원 미만(10억 미만 100 · 10~50억 90 · 50~100억 80 ·
         100~200억 70 · 200~400억 60 · 400~1,000억 50), 5. 지정폐기물 100%, 6. 섬(섬 발전 촉진법 제2조) 100%,
         7. 재난 100%, 8. 매립시설 정비 과정 굴착 폐기물 100%, 9. 불법 투기·방치 폐기물 100%.
         비고 1 소각열에너지 회수효율 = 회수에너지 총량 ÷ 투입에너지 총량(2기 이상은 소각량 가중평균),
         비고 2 제4호 중소기업 중 폐기물처리업 허가(폐기물관리법 제25조)·폐기물처리 신고(제46조)·건설폐기물 처리업 허가
           (건설폐기물법 제21조)·폐자동차재활용업/폐가스류 처리업 등록(전기전자제품및자동차자원순환법 제32조·제32조의2)자는
           연간 소각·매립 합계 300톤 미만 또는 연간 반입량 대비 5% 미만인 경우로 한정,
         비고 3 제1호~제9호 중 2개 이상 해당 → 폐기물 종류별로 감면 비율이 가장 높은 기준만 적용.
       별표 5 폐기물처분부담금의 산출기준(제34조제1항 관련) — 생활폐기물 매립 15원/kg·소각 10원/kg,
         사업장폐기물(건설 제외) 불연성 매립 10원/kg·소각 -, 가연성 매립 25원/kg·소각 10원/kg,
         건설폐기물 매립 30원/kg·소각 10원/kg.
         비고 1 생활폐기물 = 폐기물관리법 제2조제2호, 사업장폐기물 = 제2조제3호(건설 제외), 건설폐기물 = 건설폐기물법 제2조제1호.
         비고 2 불연성(무기성오니류, 폐합성고분자화합물(열경화성수지 한정), 광재류, 분진류, 폐주물사·폐사, 폐내화물, 폐도자기조각,
           소각재, 안정화·고형화·고화처리물, 금속성 폐촉매, 광물류 폐흡착제·폐흡수제, 폐석고·폐석회, 연소잔재물, 폐석재류, 폐패각,
           폐토사류, 폐콘크리트류, 폐아스팔트콘크리트, 폐벽돌, 폐블록, 폐기와, 폐금속류, 폐유리류, 폐타일, 폐전주, 폐소화기류,
           폐전지류, 폐흑연가루) / 그 외 가연성. 혼합 배출로 분리 어렵고 폐기물분석전문기관 분기별 시험분석 가연성 물질 함유량이
           중량 5% 미만 → 불연성으로 봄. 불연성·가연성 혼합 처분 → 가연성으로 봄.
         비고 3 불연성폐기물을 소각하는 경우에는 가연성폐기물을 소각하는 경우의 요율(10원/kg) 적용.
         비고 4 지자체장이 생활폐기물 재활용을 위한 분리·선별 과정에서 발생한 사업장폐기물을 생활폐기물 처리기준·방법으로 처분 → 생활 요율.
         비고 5 사업장폐기물배출자가 ① 배출시설 등 운영으로 배출되는 폐기물 외의 폐기물, ② 폐기물관리법 시행령 제2조 제7호·제9호
           사업장에서 배출되는 가연성 폐기물을 생활폐기물 처리기준·방법으로 소각·매립 → 생활 요율.
     · 「순환경제사회 전환 촉진법 시행규칙」 [시행 2025. 12. 30.] [기후에너지환경부령 제14호, 2025. 12. 30., 타법개정]
       제29조① 별지 제26호서식 폐기물처분부담금 신고서 + 첨부서류(징수기관: 시·도지사 또는 한국환경공단), ③ 감면신청서(별지 27·28호),
       ④ 납부고지서(별지 제29호서식), ⑤ 분할납부: ① 부담금 100만원 이상 또는 ② 중소기업기본법 제2조 중소기업 → 최대 4회 똑같이 나누어,
       ⑥ 분할납부신청서(별지 제30호서식)를 신고서 제출 시 함께 제출, ⑦ 납부기한 1회분 5.20 · 2회분 7.20 · 3회분 9.20 · 4회분 11.20.
     · 「2025년도 가격변동지수 및 2026년도 폐기물처분부담금 산정지수」 [기후에너지환경부고시 제2026-14호, 2026. 1. 15., 제정·시행]
       2025년도 가격변동지수 1.0155, 2026년도 폐기물처분부담금 산정지수 1.21. 적용례: 2026년 1월 1일부터 처분한 폐기물부터.
     · 「2024년도 가격변동지수 및 2025년도 폐기물처분부담금 산정지수」 [환경부고시 제2025-8호, 2025. 1. 17.]
       2024년도 가격변동지수 1.0207, 2025년도 산정지수 1.192.
     · 「2023년도 가격변동지수 및 2024년도 폐기물처분부담금 산정지수」 [환경부고시 제2024-24호, 2024. 1. 26.]
       2023년도 가격변동지수 1.0316, 2024년도 산정지수 1.168.
     · 「2022년도 가격변동지수 및 2023년도 폐기물처분부담금 산정지수」 [환경부고시 제2023-7호, 2023. 1. 11.] 2023년도 1.132.
     · 「2021년도 가격변동지수 및 2022년도 폐기물처분부담금 산정지수」 [환경부고시 제2022-11호, 2022. 1. 11.] 2022년도 1.059.
     · 「폐기물처분부담금 사무처리규정」 [시행 2025. 11. 5.] [기후에너지환경부예규 제4호, 2025. 11. 5., 일부개정]
       제4조① 신고서·감면신청서·분할납부신청서를 매년 3월 31일까지 제출, 제6조③④ 추가 산정·부과(납부기한 통지일부터 20일),
       ⑤ 미납 시 30일 이상 독촉 + 100분의 3 가산금, 제7조 연도 중 배출 종료 특례, 제10조① 산정한 부담금액이 1만원 미만이면
       징수 결정하지 아니한다 ② 부담금 또는 가산금 부과 시 10원 미만 단수는 계산하지 아니한다,
       제17조 이의신청(30일 이내, 14일 이내 처리), 제18조 징수유예, 제20조 환급, 제23조 부과 5년·징수 5년 시효,
       제29조 체납액 분할납부(100만원 이상, 2회, 6개월 이내).
     · 「국고금 관리법」 제47조①(10원 미만 끝수 계산하지 않음) · 같은 법 시행령 제109조의2①(분할 징수 시 10원 미만 끝수는
       최초 수입금에 합산) — 예규 제10조②의 단수처리와 분할납부 균등 분할의 잔액 처리에 준용.
     · 이 계산기는 참고값을 산정한다. 실제 부과액은 징수기관(시·도지사·한국환경공단)의 납부고지서가 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcWasteDisposalCharge = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    cutUnit: 10,               // 10원 미만 단수 미계산 — 폐기물처분부담금 사무처리규정 제10조②
    minCharge: 10000,          // 1만원 미만 징수 결정 제외 — 사무처리규정 제10조①
    surchargeRate: 0.03,       // 체납 부담금의 100분의 3 가산금 — 법 제36조⑥
    splitMin: 1000000,         // 분할납부: 부담금 100만원 이상 — 시행규칙 제29조⑤1호
    splitMax: 4,               // 최대 4회 똑같이 나누어 — 시행규칙 제29조⑤
    splitDates: ['5월 20일', '7월 20일', '9월 20일', '11월 20일'], // 시행규칙 제29조⑦
    dataDeadlineMonthDay: '3월 31일',   // 시행령 제35조①
    noticeDeadlineMonthDay: '4월 30일', // 시행령 제35조③
    payDeadlineMonthDay: '5월 20일',    // 시행령 제35조⑤
    adhocSubmitDays: 30,       // 수시: 배출 종료일부터 30일 — 제36조①
    adhocNoticeDays: 30,       // 수시: 받은 날부터 30일 — 제36조②
    adhocPayDays: 20,          // 수시: 통지 받은 날부터 20일 — 제36조③
    deferMonths: 6,            // 징수유예 6개월 이내 — 제37조②
    deferSplitMax: 3,          // 징수유예 중 분할 3회 이내 — 제37조②
    deferExtendMonths: 6,      // 1회 한정 6개월 연장 — 제37조③
    cardFeeRate: 0.001,        // 신용카드 납부대행수수료 1천분의 10 이하 — 제38조④
    sunsetDate: '2028-01-01',  // 제36조 효력 2028년 1월 1일까지 — 법 제49조①
    tonKg: 1000,
    selfLandfillStages: 2      // 제34조③ 매립 연도 다음 해 50% · 2년 지난 날이 속한 연도 다음 해 50%
  };

  // 폐기물 유형별 요율 — 시행령 별표 5
  var WASTE_TYPES = [
    { key: 'daily', label: '생활폐기물', short: '생활폐기물', landfill: 15, incinerate: 10,
      basis: '별표 5 제1호 — 매립 15원/kg · 소각 10원/kg' },
    { key: 'biz_flam', label: '사업장폐기물 — 가연성', short: '사업장 가연성', landfill: 25, incinerate: 10,
      basis: '별표 5 제2호나목 — 매립 25원/kg · 소각 10원/kg' },
    { key: 'biz_incomb', label: '사업장폐기물 — 불연성', short: '사업장 불연성', landfill: 10, incinerate: 10,
      basis: '별표 5 제2호가목 — 매립 10원/kg · 소각은 비고 3에 따라 가연성 소각 요율 10원/kg' },
    { key: 'construction', label: '건설폐기물', short: '건설폐기물', landfill: 30, incinerate: 10,
      basis: '별표 5 제3호 — 매립 30원/kg · 소각 10원/kg' },
    { key: 'biz_life', label: '사업장폐기물 — 생활폐기물 요율 적용 (비고 4·5)', short: '사업장(생활 요율)', landfill: 15, incinerate: 10,
      basis: '별표 5 비고 4·5 — 생활폐기물의 처리기준·방법으로 처분하면 생활폐기물 요율(매립 15원/kg · 소각 10원/kg)' }
  ];
  var WASTE_BY = {};
  for (var wi = 0; wi < WASTE_TYPES.length; wi++) WASTE_BY[WASTE_TYPES[wi].key] = WASTE_TYPES[wi];
  var WASTE_ORDER = ['daily', 'biz_flam', 'biz_incomb', 'construction', 'biz_life'];

  var METHODS = [
    { key: 'landfill', label: '매립', field: 'landfill' },
    { key: 'incinerate', label: '소각', field: 'incinerate' }
  ];
  var METHOD_BY = { landfill: METHODS[0], incinerate: METHODS[1] };

  // 연도별 산정지수 — 시행령 제34조② · 매년 고시
  var INDEX_YEARS = {
    '2026': { year: 2026, index: 1.21, priceIndex: 1.0155, priceIndexYear: 2025,
              notice: '기후에너지환경부고시 제2026-14호(2026. 1. 15.)' },
    '2025': { year: 2025, index: 1.192, priceIndex: 1.0207, priceIndexYear: 2024,
              notice: '환경부고시 제2025-8호(2025. 1. 17.)' },
    '2024': { year: 2024, index: 1.168, priceIndex: 1.0316, priceIndexYear: 2023,
              notice: '환경부고시 제2024-24호(2024. 1. 26.)' },
    '2023': { year: 2023, index: 1.132, priceIndex: 1.0692, priceIndexYear: 2022,
              notice: '환경부고시 제2023-7호(2023. 1. 11.)' },
    '2022': { year: 2022, index: 1.059, priceIndex: 1.0338, priceIndexYear: 2021,
              notice: '환경부고시 제2022-11호(2022. 1. 11.)' }
  };
  var YEAR_ORDER = ['2026', '2025', '2024', '2023', '2022'];
  var YEAR_TABLE_ORDER = ['2026', '2025', '2024'];

  // 감면 기준 9종 — 시행령 별표 4 (개정 2025. 10. 1.)
  var SELF_OPTS = [
    { key: '100', rate: 100, label: '가. 매립한 연도의 12월 31일까지 재활용 — 100%' },
    { key: '50', rate: 50, label: '나. 매립한 연도의 다음 연도 1월 1일부터 2년 이내에 재활용 — 50%' }
  ];
  var HEAT_OPTS = [
    { key: 'h75', rate: 75, range: '75% 이상', label: '75% 이상 회수 — 75%' },
    { key: 'h70', rate: 70, range: '70% 이상 75% 미만', label: '70% 이상 75% 미만 — 70%' },
    { key: 'h65', rate: 65, range: '65% 이상 70% 미만', label: '65% 이상 70% 미만 — 65%' },
    { key: 'h60', rate: 60, range: '60% 이상 65% 미만', label: '60% 이상 65% 미만 — 60%' },
    { key: 'h50', rate: 50, range: '50% 이상 60% 미만', label: '50% 이상 60% 미만 — 50%' },
    { key: 'h30', rate: 30, range: '30% 이상 50% 미만', label: '30% 이상 50% 미만 — 30%' }
  ];
  var SMB_OPTS = [
    { key: 's10', rate: 100, range: '10억원 미만', label: '연간 매출액 10억원 미만 — 100%' },
    { key: 's50', rate: 90, range: '10억원 이상 50억원 미만', label: '10억원 이상 50억원 미만 — 90%' },
    { key: 's100', rate: 80, range: '50억원 이상 100억원 미만', label: '50억원 이상 100억원 미만 — 80%' },
    { key: 's200', rate: 70, range: '100억원 이상 200억원 미만', label: '100억원 이상 200억원 미만 — 70%' },
    { key: 's400', rate: 60, range: '200억원 이상 400억원 미만', label: '200억원 이상 400억원 미만 — 60%' },
    { key: 's1000', rate: 50, range: '400억원 이상 1,000억원 미만', label: '400억원 이상 1,000억원 미만 — 50%' }
  ];
  var SELF_BY = { '100': SELF_OPTS[0], '50': SELF_OPTS[1] };
  var HEAT_BY = {};
  for (var hi = 0; hi < HEAT_OPTS.length; hi++) HEAT_BY[HEAT_OPTS[hi].key] = HEAT_OPTS[hi];
  var SMB_BY = {};
  for (var si = 0; si < SMB_OPTS.length; si++) SMB_BY[SMB_OPTS[si].key] = SMB_OPTS[si];

  var RELIEF_CATS = [
    { key: 'self', no: 1, label: '자가 매립 후 재활용', basis: '별표 4 제1호',
      note: '폐기물관리법 제29조② 승인을 받아 직접 설치·운영하는 매립시설에 다른 종류의 폐기물과 혼합하지 않고 별도로 매립한 후 2년이 지난 날이 속한 연도의 12월 31일까지 재활용' },
    { key: 'heat', no: 2, label: '소각열에너지 회수', basis: '별표 4 제2호',
      note: '소각 과정에서 발생한 소각열에너지를 30% 이상 회수하여 이용 (75% 이상 75% · 70~75% 70% · 65~70% 65% · 60~65% 60% · 50~60% 50% · 30~50% 30%)' },
    { key: 'waste', no: 3, label: '폐기물부담금 납부 후 처분', basis: '별표 4 제3호',
      note: '「자원의 절약과 재활용촉진에 관한 법률」 제12조①에 따라 제품·재료·용기에 대하여 폐기물부담금을 납부한 자가 해당 제품·재료·용기를 소각 또는 매립하는 경우 — 100%' },
    { key: 'smb', no: 4, label: '중소기업 (연간 매출액 1,000억원 미만)', basis: '별표 4 제4호',
      note: '「중소기업기본법」 제2조 중소기업 — 10억원 미만 100% · 10~50억 90% · 50~100억 80% · 100~200억 70% · 200~400억 60% · 400~1,000억 50%' },
    { key: 'designated', no: 5, label: '지정폐기물 소각·매립', basis: '별표 4 제5호',
      note: '「폐기물관리법」 제2조제4호에 따른 지정폐기물을 소각 또는 매립하는 경우 — 100%' },
    { key: 'island', no: 6, label: '섬에서 발생한 폐기물', basis: '별표 4 제6호',
      note: '방파제 또는 교량 등으로 육지와 연결되지 않은 섬(「섬 발전 촉진법」 제2조에 따른 섬)에서 발생한 폐기물을 해당 섬 내에서 소각 또는 매립하는 경우 — 100%' },
    { key: 'disaster', no: 7, label: '재난으로 인해 발생한 폐기물', basis: '별표 4 제7호',
      note: '「재난 및 안전관리 기본법」 제3조제1호에 따른 재난으로 인해 발생한 폐기물 — 지자체장이 재난복구계획·재해복구계획에 따라 처분하거나, 그 외 피해 증명서류를 발급받은 경우 — 100%' },
    { key: 'facility', no: 8, label: '매립시설 정비 과정 굴착 폐기물', basis: '별표 4 제8호',
      note: '지방자치단체의 장이 환경오염 방지 또는 매립시설의 사용기간 연장 등을 위해 사용이 종료될 예정이거나 이미 종료된 매립시설을 정비하는 과정에서 굴착한 폐기물 — 100%' },
    { key: 'illegal', no: 9, label: '불법 투기·방치 폐기물', basis: '별표 4 제9호',
      note: '지방자치단체의 장이 관할구역의 환경오염 방지 또는 지역 주민의 안전 등을 위하여 불법 투기·방치된 폐기물을 소각 또는 매립하는 경우 — 100%' }
  ];
  var RELIEF_CAT_BY = {};
  for (var ri = 0; ri < RELIEF_CATS.length; ri++) RELIEF_CAT_BY[RELIEF_CATS[ri].key] = RELIEF_CATS[ri];

  function n(v) {
    var x = Number(v);
    return isFinite(x) ? x : 0;
  }
  function floor10(x) {
    if (!(x > 0)) return 0;
    return Math.floor(x / 10 + 1e-9) * 10;
  }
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

  function wtypeList() {
    return WASTE_TYPES.map(function (w) { return { key: w.key, label: w.label, short: w.short, landfill: w.landfill, incinerate: w.incinerate, basis: w.basis }; });
  }
  function methodList() {
    return METHODS.map(function (m) { return { key: m.key, label: m.label }; });
  }
  function yearList() {
    return YEAR_ORDER.map(function (k) {
      var y = INDEX_YEARS[k];
      return { key: k, year: y.year, index: y.index, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear, notice: y.notice };
    });
  }
  function selfList() { return SELF_OPTS.map(function (o) { return { key: o.key, rate: o.rate, label: o.label }; }); }
  function heatList() { return HEAT_OPTS.map(function (o) { return { key: o.key, rate: o.rate, range: o.range, label: o.label }; }); }
  function smbList() { return SMB_OPTS.map(function (o) { return { key: o.key, rate: o.rate, range: o.range, label: o.label }; }); }
  function reliefList() {
    return RELIEF_CATS.map(function (c) { return { key: c.key, no: c.no, label: c.label, basis: c.basis, note: c.note }; });
  }

  // 한 입력값으로 산정하는 핵심 헬퍼: 처분량(kg)·요율·지수·감면율(%) → 부담금
  function chargeOf(qtyKg, rate, index, reliefPct) {
    var gross = qtyKg * rate * index;
    var reliefAmt = gross * (n(reliefPct) / 100);
    var afterRaw = gross - reliefAmt;
    var cut = floor10(afterRaw);
    var exempt = cut > 0 && cut < RULES.minCharge;   // 1만원 미만(0원은 감면 100% 등으로 부담금 없음)
    return {
      grossRaw: gross, reliefAmount: reliefAmt, afterReliefRaw: afterRaw,
      cut: cut, smallExempt: exempt,
      charge: exempt ? 0 : cut
    };
  }

  function resolveYear(inp) {
    var key = inp.yearIdx == null ? '2026' : String(inp.yearIdx);
    if (key === 'custom') {
      var ci = n(inp.customIndex);
      if (!(ci > 0)) return { error: '산정지수를 0보다 큰 값으로 입력하세요.' };
      return { key: 'custom', year: null, index: ci, notice: '직접 입력', priceIndex: null, priceIndexYear: null };
    }
    if (!INDEX_YEARS[key]) key = '2026';
    var y = INDEX_YEARS[key];
    return { key: key, year: y.year, index: y.index, notice: y.notice, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear };
  }

  // 감면 선택 수집 — 체크된 것들을 모아 가장 높은 비율 1개만 적용 (별표 4 비고 3)
  function collectReliefs(inp) {
    var picks = [];
    if (inp.rSelf) {
      var so = SELF_BY[inp.selfOpt] || SELF_OPTS[0];
      picks.push({ cat: 'self', no: 1, key: 'self_' + so.key, rate: so.rate,
        label: '자가 매립 후 재활용 — ' + (so.key === '100' ? '가. 매립 연도 12월 31일까지 재활용' : '나. 다음 연도 1월 1일부터 2년 이내 재활용') + ' (' + so.rate + '%)',
        basis: '별표 4 제1호' + (so.key === '100' ? ' 가목' : ' 나목') });
    }
    if (inp.rHeat) {
      var ho = HEAT_BY[inp.heatOpt] || HEAT_OPTS[0];
      picks.push({ cat: 'heat', no: 2, key: 'heat_' + ho.key, rate: ho.rate,
        label: '소각열에너지 회수 — ' + ho.label, basis: '별표 4 제2호' });
    }
    if (inp.rWaste) {
      picks.push({ cat: 'waste', no: 3, key: 'waste', rate: 100,
        label: '폐기물부담금 납부 후 처분 (100%)', basis: '별표 4 제3호' });
    }
    if (inp.rSmb) {
      var bo = SMB_BY[inp.smbOpt] || SMB_OPTS[0];
      picks.push({ cat: 'smb', no: 4, key: 'smb_' + bo.key, rate: bo.rate,
        label: '중소기업 — ' + bo.label, basis: '별표 4 제4호' });
    }
    if (inp.rDesignated) picks.push({ cat: 'designated', no: 5, key: 'designated', rate: 100, label: '지정폐기물 소각·매립 (100%)', basis: '별표 4 제5호' });
    if (inp.rIsland) picks.push({ cat: 'island', no: 6, key: 'island', rate: 100, label: '섬에서 발생한 폐기물 (100%)', basis: '별표 4 제6호' });
    if (inp.rDisaster) picks.push({ cat: 'disaster', no: 7, key: 'disaster', rate: 100, label: '재난으로 인해 발생한 폐기물 (100%)', basis: '별표 4 제7호' });
    if (inp.rFacility) picks.push({ cat: 'facility', no: 8, key: 'facility', rate: 100, label: '매립시설 정비 과정 굴착 폐기물 (100%)', basis: '별표 4 제8호' });
    if (inp.rIllegal) picks.push({ cat: 'illegal', no: 9, key: 'illegal', rate: 100, label: '불법 투기·방치 폐기물 (100%)', basis: '별표 4 제9호' });
    var best = null;
    for (var i = 0; i < picks.length; i++) {
      if (!best || picks[i].rate > best.rate) best = picks[i];
    }
    return { picks: picks, best: best };
  }

  function splitRows(charge) {
    var rows = [];
    if (!(charge > 0)) return rows;
    var each = floor10(charge / RULES.splitMax);
    var first = charge - each * (RULES.splitMax - 1);
    for (var i = 0; i < RULES.splitMax; i++) {
      rows.push({ round: i + 1, date: RULES.splitDates[i], amount: i === 0 ? first : each, first: i === 0 });
    }
    return rows;
  }

  function compute(inp) {
    inp = inp || {};
    var errors = [];
    var mode = inp.mode === 'guide' ? 'guide' : 'calc';

    var wtKey = WASTE_BY[inp.wtype] ? inp.wtype : 'biz_flam';
    var wt = WASTE_BY[wtKey];
    var methodKey = METHOD_BY[inp.method] ? inp.method : 'landfill';
    var method = METHOD_BY[methodKey];
    var qtyUnit = inp.qtyUnit === 'ton' ? 'ton' : 'kg';
    var qty = n(inp.qty);
    if (!(qty > 0)) errors.push('처분량을 0보다 크게 입력하세요.');
    var qtyKg = qtyUnit === 'ton' ? qty * RULES.tonKg : qty;

    var yr = resolveYear(inp);
    if (yr.error) errors.push(yr.error);

    var smbChecked = !!inp.rSmb;
    var isSmallBiz = inp.smallBiz === 'yes' || smbChecked;

    var rate = methodKey === 'landfill' ? wt.landfill : wt.incinerate;
    var index = yr.index || 0;
    if (errors.length) return { ok: false, errors: errors, mode: mode };

    var grossRaw = qtyKg * rate * index;
    var rs = collectReliefs(inp);
    var reliefRate = rs.best ? rs.best.rate : 0;
    var core = chargeOf(qtyKg, rate, index, reliefRate);

    var charge = core.charge;
    var smallExempt = core.smallExempt;
    var splitEligible = charge > 0 && (charge >= RULES.splitMin || isSmallBiz);
    var splitReason = '';
    if (splitEligible) {
      splitReason = charge >= RULES.splitMin ? '부담금 100만원 이상 (시행규칙 제29조⑤1호)' : '중소기업 (시행규칙 제29조⑤2호)';
    } else if (charge === 0) {
      splitReason = '부담금 없음 — 분할납부 대상 아님';
    } else {
      splitReason = '부담금 100만원 미만·중소기업 아님 — 분할납부 대상 아님';
    }
    var splits = splitEligible ? splitRows(charge) : [];
    var surcharge = floor10(charge * RULES.surchargeRate);

    // 유형·처리방법별 민감도 — 현재 처분량·연도·감면율을 그대로 둔 채 요율만 바꿔 비교
    var typeTable = [];
    for (var a = 0; a < WASTE_ORDER.length; a++) {
      var w2 = WASTE_BY[WASTE_ORDER[a]];
      for (var b = 0; b < METHODS.length; b++) {
        var m2 = METHODS[b];
        var r2 = m2.key === 'landfill' ? w2.landfill : w2.incinerate;
        var c2 = chargeOf(qtyKg, r2, index, reliefRate);
        typeTable.push({
          wtype: w2.key, method: m2.key, label: w2.short + ' · ' + m2.label, rate: r2,
          charge: c2.charge, cut: c2.cut, smallExempt: c2.smallExempt,
          selected: (w2.key === wtKey && m2.key === methodKey)
        });
      }
    }

    // 연도별 비교 — 현재 유형·처분량·감면율 기준
    var yearTable = YEAR_TABLE_ORDER.map(function (k) {
      var y = INDEX_YEARS[k];
      var c = chargeOf(qtyKg, rate, y.index, reliefRate);
      return { key: k, year: y.year, index: y.index, priceIndex: y.priceIndex, priceIndexYear: y.priceIndexYear,
               notice: y.notice, charge: c.charge, selected: (k === yr.key) };
    });

    // 감면 9종 비교 — 각 감면을 해당 기준의 최고 비율로 단독 적용했을 때의 부담금
    var reliefTable = RELIEF_CATS.map(function (cat) {
      var topRate;
      var rateLabel;
      if (cat.key === 'self') { topRate = 100; rateLabel = '100% (가) / 50% (나)'; }
      else if (cat.key === 'heat') { topRate = 75; rateLabel = '75% (75% 이상 회수) ~ 30%'; }
      else if (cat.key === 'smb') { topRate = 100; rateLabel = '100% (10억 미만) ~ 50%'; }
      else { topRate = 100; rateLabel = '100%'; }
      var c = chargeOf(qtyKg, rate, index, topRate);
      return { key: cat.key, no: cat.no, label: cat.label, basis: cat.basis, topRate: topRate, rateLabel: rateLabel,
               charge: c.charge, smallExempt: c.smallExempt,
               selected: !!(rs.best && rs.best.cat === cat.key) };
    });

    var smbTable = SMB_OPTS.map(function (o) {
      var c = chargeOf(qtyKg, rate, index, o.rate);
      return { key: o.key, range: o.range, rate: o.rate, charge: c.charge, smallExempt: c.smallExempt,
               selected: !!(inp.rSmb && (SMB_BY[inp.smbOpt] || SMB_OPTS[0]).key === o.key) };
    });
    var heatTable = HEAT_OPTS.map(function (o) {
      var c = chargeOf(qtyKg, rate, index, o.rate);
      return { key: o.key, range: o.range, rate: o.rate, charge: c.charge, smallExempt: c.smallExempt,
               selected: !!(inp.rHeat && (HEAT_BY[inp.heatOpt] || HEAT_OPTS[0]).key === o.key) };
    });

    var reliefPick = rs.best;
    var out = {
      ok: true, mode: mode,
      wtype: wtKey, wtypeLabel: wt.label, wtypeShort: wt.short, wtypeBasis: wt.basis,
      method: methodKey, methodLabel: method.label,
      rate: rate,
      qty: qty, qtyUnit: qtyUnit, qtyKg: qtyKg,
      yearKey: yr.key, year: yr.year, index: index, indexNotice: yr.notice,
      priceIndex: yr.priceIndex, priceIndexYear: yr.priceIndexYear,
      grossRaw: grossRaw, grossCut: floor10(grossRaw),
      reliefRate: reliefRate, reliefPick: reliefPick, reliefPicks: rs.picks,
      reliefAmount: core.reliefAmount, afterReliefRaw: core.afterReliefRaw,
      cut: core.cut, smallExempt: smallExempt, charge: charge,
      isSmallBiz: isSmallBiz, splitEligible: splitEligible, splitReason: splitReason, splits: splits,
      surcharge: surcharge,
      typeTable: typeTable, yearTable: yearTable, reliefTable: reliefTable,
      smbTable: smbTable, heatTable: heatTable,
      tableNotes: {
        checksCaption: '적용 기준 확인 — 순환경제사회 전환 촉진법 제36조 · 시행령 제33조~제38조·별표 4·5 · 시행규칙 제29조 · 사무처리규정 제10조 (2026-12-26 원문 대조)',
        typeCaption: '폐기물 유형·처리방법별 민감도 — 시행령 별표 5 요율 (현재 처분량·연도·감면율 기준, 10원 미만 절사)',
        yearCaption: '연도별 산정지수 비교 — 시행령 제34조② · 기후에너지환경부고시 제2026-14호(2026)·환경부고시 제2025-8호(2025)·제2024-24호(2024)',
        reliefCaption: '감면 기준 9종 비교 — 시행령 별표 4 (각 기준의 최고 비율 단독 적용, 현재 처분량·연도 기준) · 2개 이상 해당 시 가장 높은 비율 1개만 적용(비고 3)',
        smbCaption: '중소기업 매출액 구간별 감면율 — 시행령 별표 4 제4호 (연간 매출액 1,000억원 미만)',
        heatCaption: '소각열에너지 회수율 구간별 감면율 — 시행령 별표 4 제2호 (30% 이상 회수)',
        splitCaption: '분할납부 일정 — 시행규칙 제29조⑤~⑦ (부담금 100만원 이상 또는 중소기업, 최대 4회 똑같이, 신고서 제출 시 별지 제30호서식 신청서 함께 제출)'
      },
      noticeTable: buildNoticeTable(),
      checks: [],
      warnings: []
    };
    out.checks = buildChecks(out);
    out.warnings = buildWarnings(out);
    return out;
  }

  function buildNoticeTable() {
    return [
      { kind: '정기', step: '자료 제출', deadline: '매년 3월 31일까지', detail: '전년도의 폐기물 종류별 소각·매립 처분량 자료 제출 — 시행령 제35조① · 사무처리규정 제4조①. 감면 증명자료·산출자료, 분할납부신청서(별지 제30호서식)도 함께 제출(제35조② · 시행규칙 제29조⑥)' },
      { kind: '정기', step: '납부 통지', deadline: '매년 4월 30일까지', detail: '기후에너지환경부장관이 납부의무자에게 폐기물처분부담금의 납부 통지 — 시행령 제35조③' },
      { kind: '정기', step: '납부', deadline: '매년 5월 20일까지', detail: '분할납부자는 1회분 5월 20일 · 2회분 7월 20일 · 3회분 9월 20일 · 4회분 11월 20일까지 — 시행령 제35조⑤ · 시행규칙 제29조⑦' },
      { kind: '수시', step: '대상', deadline: '배출 종료 시', detail: '「폐기물관리법 시행령」 제2조 제8호·제9호 사업장에서 발생한 폐기물 배출자, 폐업 등으로 폐기물 배출이 종료된 납부의무자 — 시행령 제36조①' },
      { kind: '수시', step: '자료 제출', deadline: '배출 종료된 날부터 30일 이내', detail: '해당 연도의 폐기물 종류별 소각·매립 처분량 자료 제출. 별표 4 제5호~제9호 감면자는 감면 증명자료·산출자료를 함께 제출할 수 있음 — 시행령 제36조①' },
      { kind: '수시', step: '납부 통지', deadline: '자료를 받은 날부터 30일 이내', detail: '통지 후 납부의무자는 통지를 받은 날부터 20일 이내에 납부 — 시행령 제36조②③' },
      { kind: '수시', step: '감면 반환', deadline: '다음 연도 3월 31일까지', detail: '감면 대상 증명자료·산출자료를 다음 연도 3월 31일까지 제출하면 감면금액을 반환 — 시행령 제36조④⑤' }
    ];
  }

  function buildChecks(out) {
    var c = [];
    c.push({ label: '폐기물 유형·처리방법 → 요율', detail: out.wtypeLabel + ' · ' + out.methodLabel + ' → ' + comma(out.rate) + '원/kg (' + out.wtypeBasis + ')', badge: '별표 5' });
    c.push({ label: '처분량', detail: out.qtyUnit === 'ton' ? fmtNum(out.qty) + '톤 × 1,000 = ' + fmtNum(out.qtyKg) + 'kg' : fmtNum(out.qty) + 'kg' + (out.qtyUnit === 'kg' && out.qty % 1000 === 0 ? ' (' + comma(out.qty / 1000) + '톤)' : ''), badge: fmtNum(out.qtyKg) + 'kg' });
    c.push({ label: '연도별 산정지수', detail: (out.year ? out.year + '년 ' : '직접 입력 ') + out.index + ' — ' + out.indexNotice + (out.priceIndex ? ' (' + out.priceIndexYear + '년도 가격변동지수 ' + out.priceIndex + ' 기준)' : '') + ' · 처분 연도 기준 적용', badge: out.yearKey === 'custom' ? '직접 입력' : (out.yearKey + '년') });
    c.push({ label: '산정식', detail: fmtNum(out.qtyKg) + 'kg × ' + comma(out.rate) + '원/kg × ' + out.index + ' = ' + fmt2(out.grossRaw) + '원 (법 제36조③ · 시행령 제34조① · 별표 5)', badge: '산정' });
    if (out.reliefPick) {
      c.push({ label: '감면 적용 — 최고 비율 1개', detail: out.reliefPick.label + ' (' + out.reliefPick.basis + ') → 감면율 ' + out.reliefRate + '% · 감면액 ' + fmt2(out.reliefAmount) + '원' + (out.reliefPicks.length > 1 ? ' · 함께 해당하는 감면 ' + (out.reliefPicks.length - 1) + '개는 가장 높은 비율만 적용(별표 4 비고 3)' : ''), badge: '감면 ' + out.reliefRate + '%' });
    } else {
      c.push({ label: '감면 적용', detail: '해당 없음 — 감면 기준 9종(별표 4) 중 해당 항목을 체크하면 가장 높은 비율 1개만 적용', badge: '해당 없음' });
    }
    c.push({ label: '감면 후 금액', detail: out.reliefPick ? fmt2(out.grossRaw) + '원 − ' + fmt2(out.reliefAmount) + '원 = ' + fmt2(out.afterReliefRaw) + '원' : fmt2(out.afterReliefRaw) + '원 (감면 없음)', badge: '감면 후' });
    c.push({ label: '10원 미만 절사', detail: fmt2(out.afterReliefRaw) + '원 → ' + comma(out.cut) + '원 (폐기물처분부담금 사무처리규정 제10조② — 10원 미만 단수는 계산하지 않음)', badge: '절사' });
    c.push({ label: '1만원 미만 징수 결정 제외', detail: out.smallExempt ? comma(out.cut) + '원 < 10,000원 → 징수 결정하지 않음 (사무처리규정 제10조①)' : (out.cut > 0 ? comma(out.cut) + '원 ≥ 10,000원 → 해당 없음' : '부담금 없음'), badge: out.smallExempt ? '징수 제외' : '해당 없음' });
    c.push({ label: '분할납부', detail: out.splitEligible ? out.splitReason + ' → 최대 4회 똑같이 나누어 5월 20일·7월 20일·9월 20일·11월 20일까지 (시행규칙 제29조⑤⑦)' : out.splitReason + ' — 시행규칙 제29조⑤(부담금 100만원 이상 또는 중소기업)', badge: out.splitEligible ? '분할납부 가능' : '대상 아님' });
    c.push({ label: '납부기한', detail: '정기 — 매년 3월 31일까지 자료 제출 → 4월 30일까지 납부 통지 → 5월 20일까지 납부 (시행령 제35조). 수시 — 배출 종료일부터 30일 내 자료 제출 → 받은 날부터 30일 내 통지 → 통지 받은 날부터 20일 내 납부 (제36조)', badge: '5월 20일' });
    c.push({ label: '미납 가산금', detail: out.charge > 0 ? '납부기한까지 내지 않으면 30일 이상의 기간을 정하여 독촉하고 체납된 부담금의 100분의 3 가산금 — ' + comma(out.charge) + '원 × 3% = ' + comma(out.surcharge) + '원 (법 제36조⑥ · 10원 미만 절사). 독촉 기한까지 내지 않으면 국세 강제징수의 예에 따라 징수(제36조⑦)' : '부담금 없음 — 해당 없음', badge: out.charge > 0 ? '3%' : '해당 없음' });
    c.push({ label: '제도 유효기간', detail: '법 제49조① — 제36조에 따른 폐기물처분부담금은 2028년 1월 1일까지 효력을 가집니다', badge: '2028. 1. 1.' });
    return c;
  }

  function buildWarnings(out) {
    var w = [];
    w.push({ label: '실제 금액은 징수기관 고지서가 우선', detail: '폐기물처분부담금은 기후에너지환경부장관이 부과·징수하며(법 제36조①), 사업장폐기물은 한국환경공단 이사장에게 위탁되어 있습니다(시행령 제46조①3호). 실제 부과액은 시·도지사 또는 한국환경공단의 납부고지서와 폐기물 종류별 처분량 자료가 우선합니다.' });
    w.push({ label: '처분 연도 기준 산정지수 — 2026년 처분분은 2027년 신고', detail: '산정지수 고시는 그 연도 1월 1일부터 소각 또는 매립의 방법으로 처분한 폐기물부터 적용합니다(고시 제2026-14호 적용례). 2026년에 처분한 폐기물의 부담금은 2026년도 산정지수 1.21을 적용해 2027년 3월 31일까지 신고·납부하게 됩니다.' });
    if (out.reliefPicks.length > 1) {
      w.push({ label: '감면 중복 — 가장 높은 비율 1개만 적용', detail: '시행령 별표 4 비고 3: 제1호부터 제9호까지의 기준 중 2개 이상에 해당하는 경우에는 폐기물의 종류별로 해당 기준 중 감면 비율이 가장 높은 기준만을 적용합니다. 체크한 ' + out.reliefPicks.length + '개 중 ' + out.reliefPick.label + '만 적용했습니다.' });
    }
    if (out.reliefPick && out.reliefPick.cat === 'self') {
      w.push({ label: '자가 매립 후 재활용 — 2단계 부과(시행령 제34조③)', detail: '별표 4 제1호에 해당하는 자에게는 ① 폐기물을 매립한 연도의 다음 연도에 그해 12월 31일까지 재활용하지 않고 남아 있는 폐기물에 대하여 산정 금액의 50%, ② 매립한 날부터 2년이 지난 날이 속한 연도의 다음 연도에 그해 12월 31일까지 재활용하지 않고 남아 있는 폐기물에 대하여 산정 금액의 50%를 각각 부과합니다. 재활용 실적은 매립 연도부터 3년간 매년 제출해야 합니다(제35조②).' });
    }
    if (out.reliefPick && out.reliefPick.cat === 'smb') {
      w.push({ label: '중소기업 감면 제한 — 연 300톤 미만 또는 반입량 대비 5% 미만', detail: '시행령 별표 4 비고 2: 폐기물처리업 허가(폐기물관리법 제25조)·폐기물처리 신고(제46조)·건설폐기물 처리업 허가(건설폐기물법 제21조)·폐자동차재활용업 또는 폐가스류 처리업 등록(전기·전자제품 및 자동차의 자원순환에 관한 법률 제32조·제32조의2) 중소기업은 소각 또는 매립한 폐기물의 연간 합계가 300톤 미만이거나 연간 폐기물 반입량 대비 소각·매립 연간 합계량의 비율이 5% 미만인 경우에만 제4호 감면을 받습니다. 중소기업 여부는 중소기업 확인서, 매출액은 손익계산서·매출처별 세금계산서 합계표 등으로 증명합니다(사무처리규정 제4조③4호).' });
    }
    if (out.reliefPick) {
      w.push({ label: '감면 — 증명자료를 신고서와 함께 제출', detail: '시행규칙 제29조③: 감면을 받으려면 폐기물 종류별로 별지 제27호서식 또는 제28호서식 감면신청서에 증명서류를 첨부해 신고서와 함께 제출해야 합니다. 감면 대상·기준의 적정성은 징수기관이 검토합니다(사무처리규정 제5조④).' });
    }
    w.push({ label: '불연성·가연성 분류 — 별표 5 비고 2·3', detail: '사업장폐기물은 불연성(무기성오니류·소각재·폐콘크리트류·폐금속류 등 별표 5 비고 2가목)과 그 외 가연성으로 나뉩니다. 배출단계부터 두 가지 종류 이상이 혼합되어 분리가 어려운 폐기물은 폐기물분석전문기관의 분기별 시험분석 결과 가연성 물질 함유량이 중량 5% 미만이면 불연성으로 보고, 불연성·가연성을 혼합해 처분하면 가연성으로 봅니다. 불연성폐기물을 소각하면 가연성 소각 요율(10원/kg)을 적용합니다(비고 3).' });
    w.push({ label: '생활폐기물 요율 적용 특례 — 비고 4·5', detail: '지자체장이 생활폐기물을 재활용하기 위해 분리·선별하는 과정에서 발생한 사업장폐기물을 생활폐기물의 처리기준·방법으로 처분하면 생활폐기물 요율을 적용합니다(비고 4). 사업장폐기물배출자가 배출시설 운영 외의 폐기물, 폐기물관리법 시행령 제2조 제7호·제9호 사업장의 가연성 폐기물을 생활폐기물 처리기준·방법으로 처분하는 경우에도 생활폐기물 요율을 적용합니다(비고 5).' });
    w.push({ label: '10원 미만 절사 · 1만원 미만 징수 결정 제외', detail: '폐기물처분부담금 사무처리규정 제10조②는 부담금 또는 가산금을 부과할 때 10원 미만의 단수는 계산하지 않는다고 정하고, ①은 산정한 부담금액이 1만원 미만이면 징수 결정하지 않는다고 정합니다(국고금 관리법 제47조①의 10원 미만 끝수 미계산과 같은 취지).' });
    w.push({ label: '분할납부는 최대 4회 균등 — 10원 미만 끝수는 1회분에 합산', detail: '시행규칙 제29조⑤: 부담금이 100만원 이상이거나 납부의무자가 중소기업이면 최대 4회에 걸쳐 똑같이 나누어 낼 수 있습니다. ⑥ 신고서를 제출할 때 분할납부신청서(별지 제30호서식)를 함께 제출해야 하고, ⑦ 납부기한은 5월 20일·7월 20일·9월 20일·11월 20일입니다. 4로 나누어떨어지지 않는 10원 단위 끝수는 국고금 관리법 시행령 제109조의2①에 따라 1회분에 합산했습니다.' });
    w.push({ label: '가산금 3% — 독촉 후 체납, 국세 강제징수의 예', detail: '법 제36조⑥: 납부기한까지 내지 않으면 30일 이상의 기간을 정하여 납부를 독촉하고, 체납된 폐기물처분부담금의 100분의 3에 해당하는 가산금을 부과합니다. ⑦ 독촉 기한까지 내지 않으면 국세 강제징수의 예에 따라 징수합니다. 이 계산기는 가산금 3%의 참고 금액만 보여 줍니다.' });
    w.push({ label: '징수유예·분할납부(재해·경영 위기) · 신용카드 납부', detail: '시행령 제37조: 천재지변·재해로 재산에 중대한 손실, 경영상 심각한 위기 등이면 징수유예를 받을 수 있고 유예기간은 납부기간 종료일 다음 날부터 6개월 이내, 그중 분할납부는 3회 이내이며 1회에 한정해 6개월 연장할 수 있습니다(담보 제공 요구 가능). 제38조: 신용카드등으로 납부할 수 있고 납부대행수수료는 납부금액의 1천분의 10을 넘지 않습니다(④).' });
    w.push({ label: '환급 · 과오납 · 이의신청 · 시효', detail: '시행령 제39조: 과오납된 부담금이나 제36조⑤에 따라 반환할 감면금액은 지체 없이 환급하고, 납입일 다음 날부터 환급결정일까지 국세기본법 시행령 제43조의3② 이자율에 따른 환급가산금을 가산합니다. 사무처리규정 제17조: 납부고지 등에 이의가 있으면 30일 이내 이의신청(14일 이내 처리, 10일 범위 한 차례 연장). 제23조: 부과할 수 있는 기간과 징수권 소멸시효는 각각 5년입니다.' });
    w.push({ label: '제도 유효기간 2028년 1월 1일까지', detail: '법 제49조①: 제36조에 따른 폐기물처분부담금은 2028년 1월 1일까지 효력을 가집니다. 그 이후 제도의 존속 여부는 개정 법률을 확인하세요.' });
    return w;
  }

  return {
    compute: compute,
    RULES: RULES,
    WASTE_TYPES: WASTE_TYPES,
    WASTE_ORDER: WASTE_ORDER,
    METHODS: METHODS,
    INDEX_YEARS: INDEX_YEARS,
    YEAR_ORDER: YEAR_ORDER,
    YEAR_TABLE_ORDER: YEAR_TABLE_ORDER,
    SELF_OPTS: SELF_OPTS,
    HEAT_OPTS: HEAT_OPTS,
    SMB_OPTS: SMB_OPTS,
    RELIEF_CATS: RELIEF_CATS,
    wtypeList: wtypeList,
    methodList: methodList,
    yearList: yearList,
    selfList: selfList,
    heatList: heatList,
    smbList: smbList,
    reliefList: reliefList,
    chargeOf: chargeOf,
    floor10: floor10
  };
});
