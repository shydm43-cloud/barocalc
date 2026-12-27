/* 온실가스 배출권 과징금 계산 엔진 — 2026-12-27 기준.
   근거 (원문 대조, 2026-12-27):
     · 「온실가스 배출권의 할당 및 거래에 관한 법률」 [시행 2026. 4. 29.] [법률 제21071호, 2025. 10. 28., 일부개정]
       제8조① 할당대상업체 지정(연평균 125,000tCO2-eq 이상 또는 25,000tCO2-eq 이상 사업장 보유)
       제17조(배출권 할당의 취소) ① 각 호 사유로 할당·추가 할당된 배출권(무상에 한정) 전부·일부 취소 가능
         (1호 할당계획 변경으로 배출허용총량 감소, 2호 전체·일부 사업장 폐쇄, 3호 시설 가동중지·폐쇄 등으로 배출량 감소,
          4호 사실과 다른 내용으로 할당 신청, 5호 지정 취소, 6호 과다 할당),
         ② 취소사유 발생일부터 1개월 이내 주무관청에 보고,
         ③ 할당 취소된 양보다 보유 배출권이 적으면 기한을 정해 부족분 제출 명령
       제25조(배출량의 인증 등) ① 주무관청 인증, ② 미보고 시 실태조사 후 직권 인증,
         ④ 인증 결과 통지·이행연도 종료일부터 5개월 이내 배출권등록부 등록
       제27조(배출권의 제출) ① 이행연도 종료일부터 8개월 이내 인증 배출량에 상응하는 배출권 제출
       제33조(과징금) ① 주무관청은 다음 각 호의 어느 하나에 해당하면 그 부족한 부분에 대하여 이산화탄소 1톤당
         해당 이행연도의 배출권 평균 시장가격의 3배 이하의 과징금을 부과할 수 있음(2025. 10. 28. 개정으로
         종전 1t당 10만원 상한 삭제, 2026. 4. 29. 시행)
         1호 할당대상업체가 제25조에 따라 인증받은 온실가스 배출량보다 제27조에 따라 제출한 배출권이 적은 경우
         2호 할당대상업체가 제17조①에 따라 할당이 취소된 양보다 같은 조 ③에 따라 제출기한 내에 제출한 배출권이 적은 경우
         ② 과징금 부과 전 당사자·이해관계인에게 의견 제출 기회 부여, ③ 부과 기준·절차는 대통령령
       제34조(과징금의 징수 및 체납처분) ① 납부기한 다음 날부터 납부한 날 전날까지 대통령령 가산금,
         ② 기간을 정한 독촉 후 지정 기간 내 미납 시 국세 체납처분의 예에 따라 징수, ③ 세부 사항은 대통령령
       제35조③ 과징금 수입은 지원활동에 사용 가능
       제38조(이의신청 특례) ①9호 제33조① 과징금 부과처분 — 고지받은 날부터 30일 이내 이의신청,
         ② 접수일부터 30일 이내 결과 통보(부득이하면 30일 범위에서 연장), ③ 그 밖에는 「행정기본법」 제36조
     · 「온실가스 배출권의 할당 및 거래에 관한 법률 시행령」 [시행 2026. 11. 10.] [대통령령 제36804호, 2026. 11. 10., 타법개정]
       제29조(배출권 할당의 취소) ①1~7항 취소 기준, ③ 배출량이 할당량의 100분의 85 이하인 경우 취소,
         ④ 배출량 비율(75% 초과 85% 이하 50%·50% 초과 75% 이하 75%·50% 이하 100%)에 따라 고시 방식으로 산정,
         ⑫ 보유 배출권이 부족하면 다른 이행연도 배출권을 이전, ⑬ 법 제17조③ 제출 명령 — 명령일부터 1개월 이내
         거래 등으로 부족분 보유·제출
       제44조(배출권의 제출) ① 이행연도 종료일부터 8개월 이내 배출권 제출 신고서 제출
         (1호 등록번호, 2호 인증 배출량, 3호 승인 차입량, 4호 상쇄배출권 수량)
       제51조(과징금) ① 법 제33조① 과징금의 부과기준 금액은 배출권 제출의무가 있는 이행연도에 배출권 거래소에서
         거래된 배출권의 거래대금 합계를 총거래량으로 나누어 산출한 배출권 평균 시장가격의 3배로 한다.
         ② 제출기한이 지나도록 인증 배출량만큼 배출권을 제출하지 않은 할당대상업체에 부과사유·예정금액·납부기한을
         통보하고 10일 이상 기간을 정해 의견제출 기회 부여. 과징금 납부기한은 과징금을 부과한 날부터 30일 이내.
         ③ 의견 미제출 또는 의견이 타당하지 않으면 통보한 예정금액·납부기한대로 부과.
         ④ 「행정기본법」 제29조 단서에 따른 납부기한 연기는 그 납부기한의 다음 날부터 1년을 초과할 수 없다.
         ⑤ 같은 단서에 따른 분할납부는 24개월의 범위에서 분할납부 횟수를 8회 이내로 한다.
       제52조(과징금에 대한 가산금) 납부기한이 지난 날부터 1개월이 지날 때마다 체납된 과징금의 1천분의 12에 해당하는
         가산금을 징수. 다만 가산금을 가산하여 징수하는 기간은 60개월을 초과할 수 없다. <개정 2025. 10. 1.>
       제55조(이의신청) ① 기후에너지환경부장관이 고시로 정하는 이의신청서에 처분 내용·이의 내용을 적고 소명자료 제출
     · 「행정기본법」 [시행 2026. 3. 18.] [법률 제20824호] 제29조(과징금의 납부기한 연기 및 분할 납부)
       ① 재해 등 재산 현저한 손실, ② 사업 여건 악화로 사업 중대한 위기, ③ 한꺼번에 내면 자금 사정 현저한 어려움 예상,
       ④ 그 밖에 시행령 사유. 필요 시 담보 제공. 제36조(처분에 대한 이의신청).
       「행정기본법 시행령」 제7조 ① 납부기한 10일 전까지 신청서+증빙 제출, ③ 분할납부 미납·담보 미제공 등 시 즉시 징수
     · 「국고금 관리법」 [시행 2026. 1. 2.] [법률 제21065호] 제47조① 국고금의 수입 또는 지출에서 10원 미만의
       끝수는 계산하지 아니하고, 전액이 10원 미만일 때에도 그 전액을 계산하지 아니함
     · 「2025 배출권거래제 운영결과보고서」(온실가스종합정보센터, 2026. 1. 30.) 표 Ⅲ-1·Ⅲ-3·Ⅲ-4
       — 2024년: 거래량 111,239천t · 거래대금 10,652억원 · 평균 거래가격 9,575원/t(장내·외 전체)
         장내(경쟁 81,018 + 협의 841 + 경매 17,949 = 99,808천t · 대금 7,491 + 85 + 1,859 = 9,435억원) → 9,453.15원/t
       — 2023년: 거래량 89,936천t · 거래대금 9,688억원 · 평균 거래가격 10,772원/t
       — 2025년 1~8월: 거래량 44,746천t · 거래대금 4,026억원 · 평균 거래가격 8,998원/t(잠정)
     · 이 계산기는 참고값을 산정한다. 실제 부과액은 기후에너지환경부장관의 과징금 부과 고지서가 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcEtsPenalty = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    cutUnit: 10,                  // 10원 미만 끝수 계산하지 않음 — 국고금 관리법 제47조①
    multiplier: 3,                // 부과기준 — 시행령 제51조① (평균 시장가격의 3배)
    maxMultiplier: 3,             // 법 제33조① — 3배 이하
    surchargeMonthlyRate: 0.012,  // 1천분의 12 (월 1.2%) — 시행령 제52조
    maxOverdueMonths: 60,         // 가산금 부과기간 60개월 상한 — 시행령 제52조 단서
    payDays: 30,                  // 부과한 날부터 30일 이내 납부기한 — 시행령 제51조②
    opinionDays: 10,              // 의견제출 기간 10일 이상 — 시행령 제51조②
    deferMaxMonths: 12,           // 납부기한 연기 1년 이내 — 시행령 제51조④
    splitMaxMonths: 24,           // 분할납부 24개월 범위 — 시행령 제51조⑤
    splitMaxCount: 8,             // 분할납부 8회 이내 — 시행령 제51조⑤
    submitMonths: 8,              // 이행연도 종료일부터 8개월 이내 제출 — 법 제27조①
    reportMonths: 3,              // 이행연도 종료일부터 3개월 이내 배출량 보고 — 법 제24조①
    registerMonths: 5,            // 이행연도 종료일부터 5개월 이내 인증 결과 등록 — 법 제25조④
    objectionDays: 30,            // 고지받은 날부터 30일 이내 이의신청 — 법 제38조①9호
    objectionReplyDays: 30,       // 30일 이내 통보(30일 범위 연장) — 법 제38조②
    cancelReportMonth: 1,         // 할당취소 사유 발생일부터 1개월 이내 보고 — 법 제17조②
    cancelHoldMonths: 1           // 제출 명령일부터 1개월 이내 보유 — 시행령 제29조⑬
  };

  // 평균 시장가격 참고값 — 온실가스종합정보센터 「2025 배출권거래제 운영결과보고서」(2026. 1. 30.) 표 Ⅲ-1·Ⅲ-3·Ⅲ-4
  // 시행령 제51조①: 배출권 제출의무가 있는 이행연도에 배출권 거래소에서 거래된 배출권의 거래대금 합계 ÷ 총거래량
  var PRICE_PRESETS = {
    in2024: {
      key: 'in2024', year: 2024, label: '2024년 이행연도 · 장내 거래 (거래소)', short: '2024 장내',
      scope: '장내(경쟁·협의·경매)', kind: 'computed',
      dealAmount: 943500000000, dealVolume: 99808000, price: 9453,
      note: '장내 거래대금 9,435억원 ÷ 거래량 99,808천t = 9,453.15원/t — 보고서 표 Ⅲ-1·Ⅲ-4(경쟁 81,018·협의 841·경매 17,949천t / 7,491·85·1,859억원)로 계산한 참고값. 법문의 "배출권 거래소에서 거래된 배출권"에 가장 가까운 기준.'
    },
    all2024: {
      key: 'all2024', year: 2024, label: '2024년 · 장내·외 전체', short: '2024 전체',
      scope: '장내+장외(모든 배출권)', kind: 'reported',
      dealAmount: 1065200000000, dealVolume: 111239000, price: 9575,
      note: '보고서 공식 평균 거래가격 9,575원/t — 거래대금 1조 652억원 ÷ 거래량 111,239천t(장내+장외 합산, KAU·KCU·KOC).'
    },
    all2023: {
      key: 'all2023', year: 2023, label: '2023년 · 장내·외 전체', short: '2023 전체',
      scope: '장내+장외(모든 배출권)', kind: 'reported',
      dealAmount: 968800000000, dealVolume: 89936000, price: 10772,
      note: '보고서 공식 평균 거래가격 10,772원/t — 거래대금 9,688억원 ÷ 거래량 89,936천t(장내+장외 합산).'
    },
    m8_2025: {
      key: 'm8_2025', year: 2025, label: '2025년 1~8월 · 장내·외 전체 (잠정)', short: '2025.1~8 전체',
      scope: '장내+장외, 2025.1~8월', kind: 'reported',
      dealAmount: 402600000000, dealVolume: 44746000, price: 8998,
      note: '보고서 공식 평균 거래가격 8,998원/t(2025년 8월까지 잠정) — 4,026억원 ÷ 44,746천t. 2025년 이행연도의 연간 확정 평균 시장가격은 아직 공표되지 않음.'
    }
  };
  var PRESET_ORDER = ['in2024', 'all2024', 'all2023', 'm8_2025'];

  var MULT_LIST = [1.0, 1.5, 2.0, 2.5, 3.0];   // 법 제33조① "3배 이하" 범위의 참고 배수
  var MONTH_LIST = [1, 6, 12, 24, 36, 60];     // 가산금 민감도(월)

  function n(v) {
    var x = Number(v);
    return isFinite(x) ? x : 0;
  }
  function floor10(x) {
    if (!(x > 0)) return 0;
    // 부동소수점 곱셈·나눗셈 오차(예: 977,350,500이 …499.9999로 계산)가 10원 절사에서 금액을 떨어뜨리지 않게 작은 여유를 더한다.
    var eps = Math.max(1e-6, Math.abs(x) * 1e-14);
    return Math.floor((x + eps) / 10) * 10;
  }
  function round2(x) { return Math.round((Number(x) || 0) * 100) / 100; }
  function comma(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmtNum(x) {
    var r = Math.round((Number(x) || 0) * 10000) / 10000;
    if (Math.abs(r - Math.round(r)) < 1e-9) return comma(Math.round(r));
    var p = r.toFixed(4).replace(/0+$/, '').replace(/\.$/, '').split('.');
    return comma(p[0]) + '.' + p[1];
  }

  function presetList() {
    return PRESET_ORDER.map(function (k) {
      var p = PRICE_PRESETS[k];
      return { key: p.key, year: p.year, label: p.label, short: p.short, scope: p.scope, kind: p.kind,
               dealAmount: p.dealAmount, dealVolume: p.dealVolume, price: p.price, note: p.note };
    });
  }

  function resolvePrice(inp, errors) {
    var presetKey = inp.pricePreset == null ? 'custom' : String(inp.pricePreset);
    var priceMode = inp.priceMode === 'calc' ? 'calc' : 'direct';
    if (presetKey !== 'custom' && PRICE_PRESETS[presetKey]) {
      var p = PRICE_PRESETS[presetKey];
      return {
        price: p.price, source: 'preset', presetKey: presetKey, priceMode: priceMode,
        label: p.label, note: p.note, dealAmount: p.dealAmount, dealVolume: p.dealVolume,
        computedPrice: p.dealAmount / p.dealVolume
      };
    }
    if (priceMode === 'calc') {
      var amt = n(inp.dealAmount), vol = n(inp.dealVolume);
      if (!(amt > 0)) errors.push('거래대금 합계를 0보다 크게 입력하세요. (원)');
      if (!(vol > 0)) errors.push('총거래량을 0보다 크게 입력하세요. (tCO2-eq)');
      var q = (amt > 0 && vol > 0) ? amt / vol : 0;
      return {
        price: q, source: 'calc', presetKey: 'custom', priceMode: 'calc',
        label: '거래대금 합계 ÷ 총거래량 (시행령 제51조①)',
        note: '거래대금 ' + comma(amt) + '원 ÷ 총거래량 ' + fmtNum(vol) + 't = ' + fmtNum(round2(q)) + '원/t',
        dealAmount: amt, dealVolume: vol, computedPrice: q
      };
    }
    var pr = n(inp.price);
    if (!(pr > 0)) errors.push('배출권 평균 시장가격을 0보다 크게 입력하세요. (원/tCO2-eq)');
    return {
      price: pr, source: 'direct', presetKey: 'custom', priceMode: 'direct',
      label: '직접 입력', note: '고지서에 적힌 해당 이행연도의 배출권 평균 시장가격을 입력하세요.',
      dealAmount: 0, dealVolume: 0, computedPrice: pr
    };
  }

  function buildChecks(ctx) {
    var checks = [];
    var p = { price: ctx.price, source: ctx.priceSource, note: ctx.priceNote, presetKey: ctx.presetKey };

    if (ctx.mode === 'cert') {
      checks.push({ label: '부과 사유', badge: '법 제33조①1호',
        detail: '할당대상업체가 법 제25조에 따라 인증받은 온실가스 배출량보다 법 제27조에 따라 제출한 배출권이 적은 경우 — 그 부족한 부분에 대하여 이산화탄소 1톤당 해당 이행연도의 배출권 평균 시장가격의 3배 이하의 과징금(시행령 제51조① 부과기준 3배)을 부과할 수 있습니다.' });
      checks.push({ label: '부족분', badge: '인증 배출량 − 제출 배출권',
        detail: '인증 배출량 ' + fmtNum(ctx.certified) + 'tCO2-eq − 제출 배출권 ' + fmtNum(ctx.submitted) + 'tCO2-eq = ' + fmtNum(ctx.shortage) + 'tCO2-eq' + (ctx.noCharge ? ' → 부족분 없음(부과 대상 아님)' : '') });
    } else if (ctx.mode === 'cancel') {
      checks.push({ label: '부과 사유', badge: '법 제33조①2호',
        detail: '할당대상업체가 법 제17조제1항에 따라 할당이 취소된 양보다 같은 조 제3항에 따라 제출기한 내에 제출한 배출권이 적은 경우 — 그 부족한 부분에 대하여 이산화탄소 1톤당 해당 이행연도의 배출권 평균 시장가격의 3배 이하의 과징금을 부과할 수 있습니다.' });
      checks.push({ label: '부족분', badge: '할당 취소량 − 제출기한 내 제출 배출권',
        detail: '할당 취소량 ' + fmtNum(ctx.cancelQty) + 'tCO2-eq − 제출기한 내 제출 배출권 ' + fmtNum(ctx.submittedCancel) + 'tCO2-eq = ' + fmtNum(ctx.shortage) + 'tCO2-eq' + (ctx.noCharge ? ' → 부족분 없음(부과 대상 아님)' : '') });
    } else {
      checks.push({ label: '부과 사유', badge: '부족분 직접 입력',
        detail: '법 제33조제1항 각 호(1호 인증 배출량 제출 부족 · 2호 할당 취소량 제출 부족)의 부족분(tCO2-eq)을 직접 입력해 과징금을 계산합니다.' });
      checks.push({ label: '부족분', badge: '직접 입력',
        detail: '부족분 ' + fmtNum(ctx.shortage) + 'tCO2-eq' + (ctx.noCharge ? ' → 부족분 없음(부과 대상 아님)' : '') });
    }

    checks.push({ label: '평균 시장가격', badge: p.source === 'preset' ? '참고값' : (p.source === 'calc' ? '산식 계산' : '직접 입력'),
      detail: '원/tCO2-eq ' + fmtNum(round2(p.price)) + ' — ' + p.note });
    checks.push({ label: '부과 배수', badge: '3배',
      detail: '시행령 제51조①: 과징금 부과기준 금액 = 배출권 평균 시장가격의 3배. 법 제33조①은 "3배 이하"의 범위를 정하고 부과기준은 3배입니다.' });

    if (ctx.noCharge) {
      checks.push({ label: '산정 결과', badge: '0원', detail: '부족분이 0 이하이므로 과징금 부과 대상이 아닙니다.' });
    } else {
      checks.push({ label: '산정 금액', badge: '산식',
        detail: fmtNum(ctx.shortage) + 'tCO2-eq × ' + fmtNum(round2(p.price)) + '원/t × 3 = ' + fmtNum(ctx.rawPenalty) + '원' });
      checks.push({ label: '10원 미만 절사', badge: '절사',
        detail: fmtNum(ctx.rawPenalty) + '원 → ' + comma(ctx.penalty) + '원 (국고금 관리법 제47조① — 10원 미만의 끝수는 계산하지 않음)' });
      checks.push({ label: '과징금 (납기 내)', badge: comma(ctx.penalty) + '원',
        detail: '시행령 제51조②: 납부기한은 과징금을 부과한 날부터 30일 이내입니다.' });
      checks.push({ label: '3천원 미만 면제 여부', badge: '면제 없음',
        detail: '배출권거래법·시행령에는 3천원 미만 징수 면제 규정이 없습니다. 국고금 관리법 제47조①의 10원 미만 끝수 계산만 적용합니다.' });
    }

    if (ctx.penalty > 0 && ctx.overdueMonths > 0) {
      checks.push({ label: '가산금 (월 1천분의 12)', badge: ctx.overdueMonths + '개월',
        detail: comma(ctx.penalty) + '원 × 1.2% × ' + ctx.overdueMonths + '개월 = ' + comma(ctx.surcharge) + '원 (시행령 제52조 — 납부기한이 지난 날부터 1개월이 지날 때마다 체납된 과징금의 1천분의 12, 60개월 초과 불가)' + (ctx.overdueMonthsCapped ? ' · 입력한 개월 수가 60개월을 넘어 60개월로 맞췄습니다.' : '') });
      checks.push({ label: '가산금 포함 합계', badge: comma(ctx.dueTotal) + '원',
        detail: '과징금 ' + comma(ctx.penalty) + '원 + 가산금 ' + comma(ctx.surcharge) + '원 = ' + comma(ctx.dueTotal) + '원 (가산금 상한 60개월 = 과징금의 72%)' });
    } else {
      checks.push({ label: '가산금', badge: '해당 없음',
        detail: '납부기한 경과 개월 수 0개월 — 납기 내 납부로 가산금이 없습니다. 납부기한이 지난 날부터 1개월이 지날 때마다 1.2%가 붙습니다(시행령 제52조).' });
    }

    checks.push({ label: '의견제출·납부기한', badge: '시행령 제51조②',
      detail: '과징금 부과 전에 부과사유·예정금액·납부기한을 통보하고 10일 이상의 기간을 정해 의견을 제출할 기회를 주어야 합니다. 과징금 납부기한은 과징금을 부과한 날부터 30일 이내입니다.' });

    if (ctx.penalty > 0 && ctx.installCount >= 2 && ctx.installments.length) {
      checks.push({ label: '분할납부 시뮬레이션', badge: ctx.installCount + '회 · ' + ctx.installMonths + '개월',
        detail: '시행령 제51조⑤: 24개월의 범위에서 분할납부 횟수를 8회 이내로 합니다. ' + ctx.installCount + '회 · ' + comma(ctx.installments[0].amount) + '원씩(마지막 ' + comma(ctx.installments[ctx.installments.length - 1].amount) + '원), 이자·가산금 부과 규정은 없어 원금 합계 ' + comma(ctx.penalty) + '원입니다.' });
    } else if (ctx.penalty > 0) {
      checks.push({ label: '분할납부', badge: '일시납',
        detail: '분할납부를 선택하지 않았습니다. 「행정기본법」 제29조 사유가 있으면 납부기한 연기(1년 이내, 시행령 제51조④)나 분할납부(24개월 범위 8회 이내, 시행령 제51조⑤)를 신청할 수 있습니다(납부기한 10일 전까지, 행정기본법 시행령 제7조①).' });
    }
    return checks;
  }

  function buildWarnings(ctx) {
    var w = [];
    w.push({ label: '할당대상업체만 해당', detail: '배출권거래법 제8조①·제9조①에 따라 할당대상업체로 지정·고시된 업체(최근 3년 연평균 배출량 125,000tCO2-eq 이상 또는 25,000tCO2-eq 이상 사업장 보유 업체 등)만 대상입니다. 2024년 이행연도 최종할당량을 받은 할당대상업체는 780개사입니다(온실가스종합정보센터 2025 보고서).' });
    w.push({ label: '부족분이 두 갈래 — ①1호·①2호', detail: '법 제33조①1호는 인증 배출량보다 제출 배출권이 적은 경우, 2호는 할당 취소량보다 제출기한 내 제출 배출권이 적은 경우입니다. 한 업체가 두 호에 모두 해당하면 각각의 부족분에 대하여 과징금이 부과될 수 있으므로, 이 계산기로 각각 계산해 합산하세요.' });
    w.push({ label: '평균 시장가격은 "거래소에서 거래된" 기준', detail: '시행령 제51조①: 배출권 제출의무가 있는 이행연도에 배출권 거래소(한국거래소)에서 거래된 배출권의 거래대금 합계를 총거래량으로 나누어 산출한 평균 시장가격. 온실가스종합정보센터 보고서의 "평균 거래가격"은 장내·장외를 합산한 값이므로(2024년 9,575원·장내만 계산하면 9,453원) 실제 고지서의 평균 시장가격과 다를 수 있습니다. 고지서에 적힌 값을 입력하는 것이 가장 정확합니다.' });
    w.push({ label: '연도별 확정 평균 시장가격 — 2025년·2026년', detail: '2026-12-27 기준 공표된 최신 보고서(「2025 배출권거래제 운영결과보고서」, 2026. 1. 30.)는 2024년 이행연도 제출 시점(2025년 8월)까지의 거래만 담고 있어, 2025년·2026년 이행연도의 연간 평균 시장가격은 확정 공표 전입니다. 이 계산기는 확인된 값만 참고값으로 두고, 2025년 이후는 직접 입력하도록 합니다(임의 추정하지 않음).' });
    w.push({ label: '과징금 상한 10만원 삭제 (2026. 4. 29. 시행)', detail: '법률 제21071호(2025. 10. 28. 일부개정, 2026. 4. 29. 시행)로 법 제33조①의 "이산화탄소 1톤당 10만원의 범위" 상한이 삭제되었습니다. 그 이전 시행법에 따라 부과된 과징금에는 상한이 적용되었습니다. 이 계산기는 현행 시행령 제51조①의 3배 기준으로만 계산합니다.' });
    w.push({ label: '가산금 — 월 1.2% · 60개월 상한', detail: '시행령 제52조: 납부기한이 지난 날부터 1개월이 지날 때마다 체납된 과징금의 1천분의 12(1.2%)를 가산하고, 가산금을 가산하여 징수하는 기간은 60개월(72%)을 넘을 수 없습니다. 1개월이 지나지 않으면 가산금이 붙지 않습니다. 「국세기본법」 제47조의4의 일할 납부지연가산금이나 중가산금은 준용 규정이 없어 적용되지 않습니다.' });
    w.push({ label: '납부기한 연기·분할납부 — 행정기본법 제29조', detail: '「행정기본법」 제29조의 사유(재해 등 재산의 현저한 손실, 사업 여건 악화로 인한 중대한 위기, 한꺼번에 내면 자금 사정의 현저한 어려움 등)가 있으면 납부기한을 연기하거나 분할납부하게 할 수 있고, 필요하면 담보를 제공하게 할 수 있습니다. 시행령 제51조④⑤에 따라 연기는 납부기한 다음 날부터 1년을 넘을 수 없고, 분할납부는 24개월 범위에서 8회 이내입니다. 행정기본법 시행령 제7조①은 납부기한 10일 전까지 신청서와 사유 증빙을 제출하도록 하고, 분할납부금 미납·담보 미제공 등에는 즉시 징수할 수 있습니다(③). 이 계산기의 분할납부는 원금만 나눈 참고 시뮬레이션입니다.' });
    if (ctx.mode === 'cancel') {
      w.push({ label: '할당 취소 후 제출기한 — 명령일부터 1개월 이내', detail: '법 제17조③은 할당이 취소된 양보다 배출권을 적게 보유한 업체에 기한을 정해 부족분의 배출권을 제출하도록 명령할 수 있고, 시행령 제29조⑬은 명령일부터 1개월 이내에 거래 등으로 부족분의 배출권을 보유·제출하도록 합니다. 법 제33조①2호의 "제출기한 내에 제출한 배출권"은 이 기한 안에 제출한 배출권입니다.' });
    }
    w.push({ label: '이의신청 — 고지받은 날부터 30일', detail: '법 제38조①9호: 과징금 부과처분에 이의가 있으면 고지받은 날부터 30일 이내에 시행령 제55조의 이의신청서(기후에너지환경부장관 고시 서식)에 소명자료를 첨부해 신청합니다. 주무관청은 접수일부터 30일 이내에 결과를 통보하고(부득이하면 30일 연장), 그 밖에는 「행정기본법」 제36조에 따릅니다.' });
    w.push({ label: '독촉·체납처분', detail: '법 제34조②: 납부기한까지 과징금을 내지 않으면 기간을 정하여 독촉하고, 그 기간에 과징금과 가산금을 내지 않으면 국세 체납처분의 예에 따라 징수할 수 있습니다.' });
    w.push({ label: '감액 규정 없음', detail: '대기 총량초과과징금·수질 오염총량초과과징금과 달리, 배출권거래법에는 배출부과금 등 다른 부과금을 감액하는 규정이 없습니다. 별도의 공제·감면을 입력하지 않습니다.' });
    w.push({ label: '실제 부과액은 고지서가 우선', detail: '실제 과징금은 기후에너지환경부장관이 부과·징수하며, 부과 고지서의 부족분·평균 시장가격·금액이 우선합니다. 이 계산기는 참고값이며 법률 자문이 아닙니다.' });
    return w;
  }

  function assemble(ctx) {
    var p = ctx.pr;
    var noCharge = ctx.shortage <= 0;
    var penalty = 0, rawPenalty = 0;
    if (!noCharge) {
      rawPenalty = ctx.shortage * p.price * RULES.multiplier;
      penalty = floor10(rawPenalty);
    }

    var overdueMonths = ctx.overdueMonths;
    var surcharge = 0;
    if (penalty > 0 && overdueMonths > 0) {
      surcharge = floor10(penalty * 12 * overdueMonths / 1000);
    }
    var dueTotal = penalty + surcharge;

    var multiplierTable = MULT_LIST.map(function (m) {
      var amt = noCharge ? 0 : floor10(ctx.shortage * p.price * m);
      return { mult: m, label: (m === 3 ? '3.0배 (시행령 부과기준)' : (m === 1 ? '1.0배 (평균 시장가격)' : m.toFixed(1) + '배')),
               penalty: amt, selected: Math.abs(m - RULES.multiplier) < 1e-9 };
    });

    var priceTable = PRESET_ORDER.map(function (k) {
      var q = PRICE_PRESETS[k];
      return { key: q.key, year: q.year, label: q.label, short: q.short, scope: q.scope, kind: q.kind,
               dealAmount: q.dealAmount, dealVolume: q.dealVolume, price: q.price, note: q.note,
               computed: round2(q.dealAmount / q.dealVolume), selected: p.source === 'preset' && p.presetKey === q.key };
    });

    var monthTable = MONTH_LIST.map(function (m) {
      var s = penalty > 0 ? floor10(penalty * 12 * m / 1000) : 0;
      return { month: m, rate: Math.round(0.012 * m * 10000) / 100, surcharge: s, dueTotal: penalty + s,
               selected: m === overdueMonths };
    });

    var installments = [];
    var installReason = '';
    if (penalty > 0) {
      if (ctx.installCount >= 2) {
        var per = floor10(penalty / ctx.installCount);
        var cum = 0;
        for (var i = 1; i <= ctx.installCount; i++) {
          var amt = (i === ctx.installCount) ? (penalty - cum) : per;
          cum += amt;
          installments.push({
            no: i, month: Math.round(i * ctx.installMonths / ctx.installCount), amount: amt
          });
        }
        installReason = '분할납부 ' + ctx.installCount + '회 · ' + ctx.installMonths + '개월 (시행령 제51조⑤ — 24개월 범위·8회 이내)';
      } else {
        installReason = '일시납 — 분할납부 횟수를 2~8회로 입력하면 분할납부 시뮬레이션을 계산합니다.';
      }
    } else {
      installReason = '과징금 0원 — 분할납부할 금액이 없습니다.';
    }

    var out = {
      ok: true, mode: ctx.mode,
      certified: ctx.certified, submitted: ctx.submitted,
      cancelQty: ctx.cancelQty, submittedCancel: ctx.submittedCancel,
      shortage: ctx.shortage, noCharge: noCharge,
      multiplier: RULES.multiplier,
      rawPenalty: rawPenalty, penalty: penalty,
      price: p.price, priceRound: round2(p.price), priceSource: p.source, priceMode: p.priceMode,
      priceLabel: p.label, priceNote: p.note, presetKey: p.presetKey,
      dealAmount: p.dealAmount, dealVolume: p.dealVolume, computedPrice: p.computedPrice,
      overdueMonths: overdueMonths, overdueMonthsCapped: !!ctx.overdueMonthsCapped,
      surchargeMonthlyRate: RULES.surchargeMonthlyRate,
      surchargeRatePct: Math.round(0.012 * overdueMonths * 10000) / 100,
      surcharge: surcharge, dueTotal: dueTotal,
      installCount: ctx.installCount, installMonths: ctx.installMonths,
      installments: installments, installReason: installReason,
      multiplierTable: multiplierTable, priceTable: priceTable, monthTable: monthTable,
      tableNotes: {
        checksCaption: '적용 기준 확인 — 배출권거래법 제33조·제34조·제38조 · 시행령 제51조·제52조 · 국고금 관리법 제47조① (2026-12-27 원문 대조)',
        multiplierCaption: '부과 배수 민감도 (참고) — 법 제33조①은 "3배 이하", 시행령 제51조① 부과기준은 3배',
        priceCaption: '평균 시장가격 참고값 — 온실가스종합정보센터 「2025 배출권거래제 운영결과보고서」(2026. 1. 30.) 표 Ⅲ-1·Ⅲ-3·Ⅲ-4',
        monthCaption: '체납 가산금 민감도 — 시행령 제52조 (1개월마다 1천분의 12 · 60개월 상한)',
        splitCaption: '분할납부 시뮬레이션 — 시행령 제51조⑤ (24개월 범위·8회 이내, 이자 규정 없음)'
      }
    };
    out.checks = buildChecks(out);
    out.warnings = buildWarnings(out);
    return out;
  }

  function compute(inp) {
    inp = inp || {};
    var errors = [];
    var mode = (inp.mode === 'cancel' || inp.mode === 'shortage') ? inp.mode : 'cert';

    var certified = 0, submitted = 0, cancelQty = 0, submittedCancel = 0, shortage = 0;

    if (mode === 'cert') {
      certified = n(inp.certified);
      submitted = n(inp.submitted);
      if (!(certified > 0)) errors.push('인증 배출량을 0보다 크게 입력하세요. (tCO2-eq)');
      if (submitted < 0) errors.push('제출한 배출권은 0 이상으로 입력하세요. (tCO2-eq)');
      shortage = certified - submitted;
    } else if (mode === 'cancel') {
      cancelQty = n(inp.cancelQty);
      submittedCancel = n(inp.submittedCancel);
      if (!(cancelQty > 0)) errors.push('할당 취소량을 0보다 크게 입력하세요. (tCO2-eq)');
      if (submittedCancel < 0) errors.push('제출기한 내 제출한 배출권은 0 이상으로 입력하세요. (tCO2-eq)');
      shortage = cancelQty - submittedCancel;
    } else {
      shortage = n(inp.shortage);
      if (!(shortage > 0)) errors.push('부족분을 0보다 크게 입력하세요. (tCO2-eq)');
    }

    var pr = resolvePrice(inp, errors);

    var overdueMonths = Math.floor(n(inp.overdueMonths));
    if (overdueMonths < 0) errors.push('납부기한 경과 개월 수는 0 이상으로 입력하세요.');
    var overdueMonthsCapped = false;
    if (overdueMonths > RULES.maxOverdueMonths) { overdueMonths = RULES.maxOverdueMonths; overdueMonthsCapped = true; }

    var installCount = Math.floor(n(inp.installCount));
    var installMonths = Math.floor(n(inp.installMonths));
    if (installCount < 0) errors.push('분할납부 횟수는 0 이상으로 입력하세요.');
    if (installCount > RULES.splitMaxCount) { errors.push('분할납부는 8회 이내입니다. 분할납부 횟수를 8회 이하로 입력하세요.'); }
    if (installCount >= 2) {
      if (!(installMonths >= installCount)) errors.push('분할납부 기간(개월)은 분할납부 횟수 이상이어야 합니다. (24개월 이내)');
      if (installMonths > RULES.splitMaxMonths) errors.push('분할납부는 24개월의 범위에서만 할 수 있습니다. (시행령 제51조⑤)');
      if (installMonths < 1) errors.push('분할납부 기간(개월)을 1 이상으로 입력하세요. (24개월 이내)');
    }

    if (errors.length) return { ok: false, errors: errors, mode: mode };

    return assemble({
      mode: mode, certified: certified, submitted: submitted,
      cancelQty: cancelQty, submittedCancel: submittedCancel, shortage: shortage,
      pr: pr, overdueMonths: overdueMonths, overdueMonthsCapped: overdueMonthsCapped,
      installCount: installCount, installMonths: installMonths
    });
  }

  return {
    compute: compute,
    RULES: RULES,
    PRICE_PRESETS: PRICE_PRESETS,
    PRESET_ORDER: PRESET_ORDER,
    MULT_LIST: MULT_LIST,
    MONTH_LIST: MONTH_LIST,
    presetList: presetList,
    floor10: floor10
  };
});
