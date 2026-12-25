/* 환지 청산금·비례율 계산 엔진 — 2026-12-25 기준.
   근거 (원문 대조, 2026-12-25):
     · 「도시개발법」 [시행 2026. 7. 1.] [법률 제21447호, 2026. 3. 5., 타법개정]
       제16조⑤(지자체가 위탁받아 징수한 금액의 100분의 4를 지급 — 제46조③에서 준용),
       제28조(환지 계획의 작성 — 환지설계, 필지별 환지 명세, 청산 대상 토지 명세, 체비지·보류지 명세, ③ 토지평가협의회 심의),
       제30조(동의 등에 따른 환지의 제외), 제31조(토지면적을 고려한 환지 — 과소 토지 기준은 대통령령 범위에서 규약·정관·시행규정),
       제32조(입체 환지), 제34조(체비지 등), 제41조(청산금 — ① 과부족분 금전 청산, ② 환지처분 때 결정),
       제42조(환지처분의 효과 — ⑥ 청산금은 환지처분이 공고된 날의 다음 날에 확정),
       제44조(체비지의 처분 등), 제45조(감가보상금),
       제46조(청산금의 징수·교부 등 — ① 환지처분 공고 후 징수·교부, ② 이자를 붙여 분할징수·분할교부,
       ③ 행정청인 시행자는 국세·지방세 체납처분의 예, 행정청이 아닌 시행자는 지자체에 징수 위탁(제16조⑤ 준용), ④ 공탁),
       제47조(청산금의 소멸시효 — 5년).
     · 「도시개발법 시행령」 [시행 2026. 7. 1.] [대통령령 제36424호, 2026. 6. 23., 타법개정]
       제59조(공인평가기관 = 감정평가법인등), 제62조(과소 토지의 기준 — ① 「건축법 시행령」 제80조 면적, 권리면적 기준, ② 별도 기준 5호),
       제68조(청산금의 징수 및 교부 — ① 규약·정관·시행규정에서 정하는 이자율, ② 그 밖의 사항).
     · 「도시개발법 시행규칙」 [시행 2026. 11. 23.] [국토교통부령 제1641호, 2026. 11. 23., 일부개정]
       제26조(환지 계획에 포함되어야 하는 내용 — ③2호 평균부담률·비례율과 계산서, ④1호 평균부담률 = [총사업비/(권리가액 합계 + 체비지 평가액 합계)]×100,
       ④2호 비례율 = {[조성 토지·건축물 평가액 합계(공공시설·무상 공급 제외) − 총사업비]/환지 전 토지·건축물 평가액 합계(제27조⑤ 각 호 토지·제27조⑦ 건축물 제외)}×100,
       ⑤ 권리가액 = 비례율 × 환지 전 토지·건축물 평가액),
       제27조(환지 계획의 기준 — ② 평면·입체 환지, ③ 평가식 원칙·면적식은 토지 이동이 경미하거나 기반시설의 단순 정비 등의 경우, 입체는 반드시 평가식,
       ⑤ 다른 토지의 환지로 정할 토지 2호(법 제66조①·② 무상귀속 토지, 시행자가 소유하는 토지), ⑦ 평면 환지 건축물 손실보상,
       ⑧ 과소토지 공유 환지, ⑪ 분할환지 각각 과소토지 규모 이상),
       제27조의2(환지설계 시 토지 등의 평가액 — ① 최초 환지계획인가 시 기준·변경 불가, ② 평균부담률 50% 초과 불가,
       소유자 총수 3분의 2 이상 동의(시행자가 조합인 경우 총회 의결권 총수 3분의 2 이상) 시 초과 가능),
       제29조(면적식 환지 기준 등 — ② 평균 토지부담률 50% 초과 불가, 지정권자 인정 60%까지, 소유자 총수 3분의 2 이상 동의 시 60% 초과 가능,
       ③ [(보류지 면적 − 제27조⑤ 각 호 토지 면적)/(환지계획구역 면적 − 제27조⑤ 각 호 토지 면적)]×100, ④ 변경 금지,
       ⑤ 면적식은 종전 토지 위치에 지정, ⑥ 너비 25m 이상 간선도로, ⑦ 규약·정관·시행규정).
     · 「도시개발업무지침」 [시행 2026. 10. 1.] [국토교통부훈령 제1992호]
       4-1-4 (1) 평면환지단가 = 종후 토지 평가액/환지면적, (3) 권리면적 = 권리가액/평면환지단가,
       (4) 청산금 = (환지면적 − 권리면적) × 청산단가(환지처분 시점을 기준으로 재평가한 환지단가),
       (5) 정리 전 실시계획인가시점·정리 후 환지처분시점 기준, 평가시기는 환지계획 수립 전,
       4-1-5 환지 제외 토지도 권리면적을 정함, 4-1-6 기존 건축물이 없는 경우 주거지역 150~500㎡,
       4-9-1 청산금 징수·교부는 환지처분일부터 1년 이내, 4-9-2 이자율 일반시중은행 대출금리 이하, 4-9-3 이자율 적용기준일.
     · 「건축법 시행령」 [시행 2026. 11. 12.] [대통령령 제36817호] 제80조: 주거 60㎡·상업 150㎡·공업 150㎡·녹지 200㎡·그 밖의 지역 60㎡.
     · 국토교통부 법령해석: 도시경제과-64(2016. 5. 24., 청산단가 = 환지처분 이후 감정평가액의 ㎡당 가격),
       도시경제과-394(2018. 2. 7.), 도시재생과-1982(2014. 8. 21., 미분할 혼용방식은 전체 사업구역 총사업비),
       도시재생과-320(2016. 1. 28., 과소토지 기준은 권리면적).
     · 이 계산기는 참고값을 산정한다. 실제 청산금은 환지계획 인가·환지처분 공고 내용이 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcReplotSettlement = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PYEONG_SQM = 3.305785; // 1평 = 400/121㎡ ≈ 3.305785㎡

  var RULES = {
    year: 2026,
    assessBurdenLimit: 50,     // 시행규칙 제27조의2② — 평가식 평균부담률 50% 초과 불가
    areaLimitNormal: 50,       // 시행규칙 제29조② — 면적식 평균 토지부담률 50% 초과 불가
    areaLimitAuthority: 60,    // 시행규칙 제29조② 단서 — 지정권자가 인정하는 경우 60%까지
    consentFraction: 2 / 3,    // 시행규칙 제27조의2②·제29조② — 토지 소유자 총수 3분의 2 이상 동의
    consignFeeRate: 0.04,      // 법 제46조③ → 제16조⑤ — 징수 위탁 시 징수 금액의 100분의 4
    extinctYears: 5,           // 법 제47조 — 청산금 소멸시효 5년
    settleDeadlineYears: 1,    // 업무지침 4-9-1 — 환지처분일부터 1년 이내 징수·교부
    buildingFreeResidentialMin: 150, // 업무지침 4-1-6 — 기존 건축물 없는 주거지역 150㎡ 이상
    buildingFreeResidentialMax: 500  // 업무지침 4-1-6 — 500㎡ 이하
  };

  // 과소 토지 기준 면적 — 「건축법 시행령」 제80조 (도시개발법 시행령 제62조①이 인용)
  var ZONES = {
    residential: { key: 'residential', label: '주거지역', min: 60, note: '건축법 시행령 제80조 제1호' },
    commercial: { key: 'commercial', label: '상업지역', min: 150, note: '건축법 시행령 제80조 제2호' },
    industrial: { key: 'industrial', label: '공업지역', min: 150, note: '건축법 시행령 제80조 제3호' },
    green: { key: 'green', label: '녹지지역', min: 200, note: '건축법 시행령 제80조 제4호' },
    other: { key: 'other', label: '그 밖의 지역', min: 60, note: '건축법 시행령 제80조 제5호' }
  };
  var ZONE_ORDER = ['residential', 'commercial', 'industrial', 'green', 'other'];

  var RATIO_STEPS = [80, 90, 100, 110, 120, 130];   // 비례율 민감도 (%)
  var PRICE_FACTORS = [0.8, 0.9, 1.0, 1.1, 1.2];     // 환지 후 단가 배수
  var COST_FACTORS = [0.8, 0.9, 1.0, 1.1, 1.2];      // 총사업비 배수
  var AREA_STEPS = [100, 200, 300, 500, 1000, 2000]; // 내 토지면적별 예상 환지면적 (㎡)

  function n(v) {
    var x = Number(v);
    return isFinite(x) ? x : 0;
  }
  function sqmOf(value, unit) {
    var v = n(value);
    return unit === 'pyeong' ? v * PYEONG_SQM : v;
  }
  function comma(x) {
    if (!isFinite(x)) return '0';
    var neg = x < 0;
    var s = Math.round(Math.abs(x)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + s;
  }
  function won(x) { return comma(x) + '원'; }
  function num(x) {
    var r = Math.round(n(x) * 100) / 100;
    if (Math.abs(r - Math.round(r)) < 1e-9) return comma(Math.round(r));
    var neg = r < 0;
    var fixed = Math.abs(r).toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
    var parts = fixed.split('.');
    return (neg ? '-' : '') + comma(parseInt(parts[0], 10)) + (parts[1] ? '.' + parts[1] : '');
  }
  function pct(x) { return num(x) + '%'; }
  function zoneOf(key) { return ZONES[key] || ZONES.residential; }
  function kindOf(amount) {
    var a = Math.round(n(amount));
    return a > 0 ? 'charge' : (a < 0 ? 'grant' : 'none');
  }
  function kindShort(kind) {
    return kind === 'charge' ? '징수(납부)' : (kind === 'grant' ? '교부(수령)' : '청산금 없음');
  }
  function absWon(amount) { return won(Math.abs(Math.round(n(amount)))); }

  function zoneList(selectedKey) {
    return ZONE_ORDER.map(function (k) {
      var z = ZONES[k];
      return { key: z.key, label: z.label, min: z.min, note: z.note, selected: z.key === selectedKey };
    });
  }

  // ------------------------------------------------------------------ ① 내 토지 청산금 (평가식)
  function computeAssessment(inp) {
    var prevAreaSqm = sqmOf(inp.prevArea, inp.prevAreaUnit);
    var newAreaSqm = sqmOf(inp.newArea, inp.newAreaUnit);
    var priceMode = inp.priceMode === 'total' ? 'total' : 'unit';
    var ratio = n(inp.ratio);
    var newPrice = n(inp.newPrice);
    var settleCustom = n(inp.settlePrice);
    var zone = zoneOf(inp.zone);
    var errors = [];

    if (!(prevAreaSqm > 0)) errors.push('종전 토지면적을 0보다 큰 값으로 입력하세요.');
    if (!(newAreaSqm > 0)) errors.push('환지예정지 면적을 0보다 큰 값으로 입력하세요.');
    if (!(ratio > 0)) errors.push('비례율(%)을 0보다 큰 값으로 입력하세요.');
    if (!(newPrice > 0)) errors.push('환지 후(청산) 평가단가를 0보다 큰 값으로 입력하세요.');
    if (settleCustom < 0) errors.push('청산단가는 0 이상이어야 합니다.');

    var prevValue, prevUnit;
    if (priceMode === 'total') {
      prevValue = n(inp.prevTotal);
      prevUnit = prevAreaSqm > 0 ? prevValue / prevAreaSqm : 0;
      if (!(prevValue > 0)) errors.push('종전 평가액 총액을 0보다 큰 값으로 입력하세요.');
    } else {
      prevUnit = n(inp.prevPrice);
      prevValue = prevAreaSqm * prevUnit;
      if (!(prevUnit > 0)) errors.push('종전 평가단가(원/㎡)를 0보다 큰 값으로 입력하세요.');
    }
    if (errors.length) return { ok: false, mode: 'assessment', errors: errors };

    var settleUnit = settleCustom > 0 ? settleCustom : newPrice;
    var rightValue = prevValue * ratio / 100;          // 권리가액 = 비례율 × 종전 평가액 (규칙 제26조⑤)
    var rightArea = rightValue / newPrice;            // 권리면적 = 권리가액 ÷ 평면환지단가 (지침 4-1-4(3))
    var deltaArea = newAreaSqm - rightArea;           // 청산면적 = 환지면적 − 권리면적
    var settleAmount = Math.round(deltaArea * settleUnit); // 청산금 = 청산면적 × 청산단가 (지침 4-1-4(4))
    var kind = kindOf(settleAmount);
    var gainArea = prevAreaSqm - newAreaSqm;
    var gainRatio = gainArea / prevAreaSqm * 100;
    var shortfall = rightArea < zone.min;
    var shortfallGap = shortfall ? zone.min - rightArea : 0;
    var consignFee = kind === 'charge' ? Math.round(settleAmount * RULES.consignFeeRate) : 0;

    var ratioTable = RATIO_STEPS.map(function (q) {
      var rv = prevValue * q / 100;
      var ra = rv / newPrice;
      var da = newAreaSqm - ra;
      var sa = Math.round(da * settleUnit);
      return {
        ratio: q, rightValue: rv, rightArea: ra, deltaArea: da, settleAmount: sa,
        kind: kindOf(sa), kindLabel: kindShort(kindOf(sa)),
        selected: Math.abs(q - ratio) < 1e-9
      };
    });

    var priceTable = PRICE_FACTORS.map(function (f) {
      var unit = newPrice * f;
      var ra = rightValue / unit;
      var da = newAreaSqm - ra;
      var sa = Math.round(da * unit);
      return {
        factor: f, unit: unit, rightArea: ra, deltaArea: da, settleAmount: sa,
        kind: kindOf(sa), kindLabel: kindShort(kindOf(sa)), base: f === 1
      };
    });

    var zoneTable = ZONE_ORDER.map(function (k) {
      var z = ZONES[k];
      var sf = rightArea < z.min;
      return {
        key: z.key, label: z.label, min: z.min, note: z.note, selected: z.key === zone.key,
        shortfall: sf, relation: sf ? '해당 — 권리면적 < 기준' : '해당 없음 — 권리면적 ≥ 기준'
      };
    });

    var prevDetail = priceMode === 'total'
      ? '총액 직접 입력 ' + won(prevValue) + ' → 단가 ' + comma(prevUnit) + '원/㎡'
      : num(prevAreaSqm) + '㎡ × ' + comma(prevUnit) + '원/㎡ = ' + won(prevValue);

    var checks = [
      { label: '적용 공식', detail: '권리가액 = 비례율 × 환지 전 평가액 (시행규칙 제26조⑤) · 권리면적 = 권리가액 ÷ 평면환지단가 (업무지침 4-1-4(3)) · 청산금 = (환지면적 − 권리면적) × 청산단가 (4-1-4(4))', badge: '평가식' },
      { label: '종전 토지 평가액', detail: prevDetail, badge: '확인' },
      { label: '비례율', detail: pct(ratio) + ' — 직접 입력 (사업 전체 비례율은 ② 탭에서 산정)', badge: '적용' },
      { label: '권리가액', detail: won(prevValue) + ' × ' + pct(ratio) + ' = ' + won(rightValue), badge: '확인' },
      { label: '권리면적', detail: won(rightValue) + ' ÷ ' + comma(newPrice) + '원/㎡ = ' + num(rightArea) + '㎡', badge: '확인' },
      { label: '청산면적 · 청산금', detail: '(' + num(newAreaSqm) + '㎡ − ' + num(rightArea) + '㎡) = ' + num(deltaArea) + '㎡ × ' + comma(settleUnit) + '원/㎡ = ' + absWon(settleAmount) + ' → ' + kindShort(kind), badge: kind === 'charge' ? '징수' : (kind === 'grant' ? '교부' : '없음') },
      { label: '실제 감보율', detail: '(' + num(prevAreaSqm) + '㎡ − ' + num(newAreaSqm) + '㎡) ÷ ' + num(prevAreaSqm) + '㎡ × 100 = ' + pct(gainRatio), badge: '참고' },
      { label: '과소토지 (권리면적 기준)', detail: '권리면적 ' + num(rightArea) + '㎡ ' + (shortfall ? '< ' : '≥ ') + zone.label + ' 기준 ' + zone.min + '㎡ → ' + (shortfall ? '해당 (' + num(shortfallGap) + '㎡ 부족)' : '해당 없음'), badge: shortfall ? '해당' : '미해당' },
      { label: '징수위탁 수수료 (100분의 4)', detail: kind === 'charge' ? '징수 청산금 ' + won(settleAmount) + ' × 4% = ' + won(consignFee) + ' — 비행정청 시행자가 시·군·구에 징수 위탁 시 지자체에 지급하는 시행자 부담 (납부자 부담 아님)' : '대상 아님 — 징수 청산금 없음', badge: kind === 'charge' ? '참고' : '대상 아님' },
      { label: '확정 · 시효', detail: '환지처분 공고일 다음 날 확정(법 제42조⑥) · 청산금 징수·교부는 환지처분일부터 1년 이내(업무지침 4-9-1) · 소멸시효 5년(법 제47조)', badge: '확인' }
    ];

    var warnings = [];
    if (ratio < 50 || ratio > 150) {
      warnings.push({ label: '비례율 범위 확인', detail: '입력한 비례율 ' + pct(ratio) + '은 일반적인 범위(50~150%) 밖입니다. 사업 전체 비례율은 ② 탭에서 계산하거나 환지계획 인가서의 비례율을 확인하세요.' });
    }
    if (shortfall) {
      warnings.push({ label: '과소토지 해당 — 환지 대상에서 제외될 수 있음', detail: '권리면적이 ' + zone.label + ' 기준 ' + zone.min + '㎡보다 ' + num(shortfallGap) + '㎡ 작습니다. 시행자는 과소토지가 되지 않도록 면적을 늘려 환지를 정하거나 환지 대상에서 제외할 수 있고(법 제31조①), 2명 이상의 소유자 신청에 따라 공유로 환지를 지정할 수 있습니다(시행규칙 제27조⑧). 실제 처분은 환지계획 인가 내용을 확인하세요.' });
    }
    if (gainRatio < 0) {
      warnings.push({ label: '환지면적이 종전 면적보다 큼', detail: '감보율이 음수(' + pct(gainRatio) + ')입니다. 환지면적이 종전 면적보다 큰 경우는 일반적인 감보 상황이 아니므로 환지계획의 면적·평가를 다시 확인하세요.' });
    }
    warnings.push(
      { label: '평가 기준 시점 — 규칙 제27조의2① vs 업무지침 4-1-4(5)', detail: '시행규칙 제27조의2①은 평가액을 최초 환지계획인가 시를 기준으로 정하고 변경할 수 없게 하며, 업무지침 4-1-4(5)는 정리 전 가격을 실시계획인가 시점, 정리 후 가격을 환지처분 시점 기준으로 정하되 평가는 환지계획 수립 전에 하도록 합니다. 해석이 갈리는 부분으로 환지계획 인가권자의 기준을 확인하세요.' },
      { label: '청산단가 — 환지처분 시점 재평가', detail: '업무지침 4-1-4(4)의 청산단가는 환지처분 시점을 기준으로 재평가한 환지단가입니다(국토교통부 도시경제과-64, 2016. 5. 24.). 이 계산기는 「환지 후 단가」를 권리면적과 청산금에 함께 쓰고, 「청산단가」를 따로 넣으면 그 단가로 청산금을 계산합니다.' },
      { label: '권리면적 — 비례율·환지단가에 따라 달라짐', detail: '권리가액(= 비례율 × 내 종전 평가액)을 평면환지단가로 나눈 면적입니다. 비례율이나 환지 후 평가단가가 바뀌면 권리면적과 청산금이 함께 바뀝니다(아래 민감도 표 참고).' },
      { label: '과소토지 — 시행령 제62조 · 건축법 시행령 제80조', detail: '과소토지 여부는 권리면적을 기준으로 판단하고(시행령 제62조①), 기준 면적은 「건축법 시행령」 제80조의 용도지역별 면적(주거 60㎡ · 상업 150㎡ · 공업 150㎡ · 녹지 200㎡ · 그 밖의 지역 60㎡)입니다. 기존 건축물이 없는 경우 등에는 국토교통부장관이 정하는 바에 따라 규약·정관·시행규정으로 따로 정할 수 있습니다(제62조②, 업무지침 4-1-6 — 기존 건축물이 없는 주거지역 150~500㎡).' },
      { label: '징수위탁 수수료 4% — 시행자 부담', detail: '법 제46조③은 행정청이 아닌 시행자가 특별자치도지사·시장·군수·구청장에게 청산금 징수를 위탁할 수 있고 제16조⑤를 준용합니다. 이때 조합(시행자)이 지자체가 징수한 금액의 100분의 4를 그 지자체에 지급합니다. 납부자가 더 내는 금액이 아닙니다.' },
      { label: '분할징수 — 이자율은 규약·정관·시행규정', detail: '청산금은 대통령령으로 정하는 바에 따라 이자를 붙여 분할징수·분할교부할 수 있습니다(법 제46조②, 시행령 제68조). 이자율은 규약·정관 또는 시행규정에서 정하고, 업무지침 4-9-2는 일반시중은행 대출금리 이하로 정합니다. 이 계산기는 분할징수 이자를 반영하지 않습니다.' },
      { label: '연체료·가산금 — 조합 정관·시행규정 별도', detail: '청산금을 내지 않을 때 행정청인 시행자는 국세·지방세 체납처분의 예로 징수하고, 행정청이 아닌 시행자는 지자체에 징수를 위탁할 수 있습니다(법 제46조③). 연체료는 조합 정관·시행규정에 따릅니다.' },
      { label: '소멸시효 5년', detail: '청산금을 받을 권리나 징수할 권리를 5년간 행사하지 않으면 시효로 소멸합니다(법 제47조).' },
      { label: '입체 환지 — 반드시 평가식', detail: '입체 환지(법 제32조)는 반드시 평가식으로 설계합니다(시행규칙 제27조③). 이 계산기는 평면 환지를 전제로 한 참고값입니다.' },
      { label: '실제 금액은 환지계획 인가·환지처분 공고 기준', detail: '청산금은 환지처분을 할 때 결정되어 공고일 다음 날 확정됩니다(법 제41조②·제42조⑥). 실제 금액과 면적은 환지계획 인가와 환지처분 공고 내용이 우선합니다.' }
    );

    return {
      ok: true, mode: 'assessment',
      prevAreaSqm: prevAreaSqm, prevAreaPyeong: prevAreaSqm / PYEONG_SQM, prevAreaUnit: inp.prevAreaUnit || 'sqm',
      newAreaSqm: newAreaSqm, newAreaPyeong: newAreaSqm / PYEONG_SQM, newAreaUnit: inp.newAreaUnit || 'sqm',
      priceMode: priceMode, prevUnit: prevUnit, prevValue: prevValue,
      ratio: ratio, rightValue: rightValue,
      newPrice: newPrice, settleUnit: settleUnit, settleCustom: settleCustom > 0,
      rightArea: rightArea, deltaArea: deltaArea, settleAmount: settleAmount, absAmount: Math.abs(settleAmount),
      kind: kind, kindLabel: kindShort(kind),
      gainArea: gainArea, gainRatio: gainRatio,
      zoneKey: zone.key, zoneLabel: zone.label, zoneMin: zone.min,
      shortfall: shortfall, shortfallGap: shortfallGap, consignFee: consignFee,
      ratioTable: ratioTable, priceTable: priceTable, zoneTable: zoneTable,
      checks: checks, warnings: warnings,
      tableNotes: {
        checksCaption: '적용 기준 확인 — 도시개발법 제41조·제42조·제46조·제47조 · 시행규칙 제26조·제27조·제27조의2 · 업무지침 4-1-4 · 건축법 시행령 제80조'
      }
    };
  }

  // ------------------------------------------------------------------ ② 사업 전체 비례율·평균부담률 (평가식)
  function computeProject(inp) {
    var postValue = n(inp.postValue);     // 조성 토지·건축물 평가액 합계 (공공시설·무상공급 제외)
    var totalCost = n(inp.totalCost);      // 총사업비
    var preValue = n(inp.preValue);        // 환지 전 토지·건축물 평가액 합계 (제외 대상 제외)
    var reserveValue = n(inp.reserveValue); // 체비지 평가액 합계
    var myPre = n(inp.myPre);              // 내 종전 토지 평가액 (선택)
    var errors = [];

    if (!(postValue > 0)) errors.push('조성 토지·건축물 평가액 합계를 0보다 큰 값으로 입력하세요.');
    if (!(totalCost > 0)) errors.push('총사업비를 0보다 큰 값으로 입력하세요.');
    if (!(preValue > 0)) errors.push('환지 전 토지·건축물 평가액 합계를 0보다 큰 값으로 입력하세요.');
    if (reserveValue < 0) errors.push('체비지 평가액 합계는 0 이상이어야 합니다.');
    if (myPre < 0) errors.push('내 종전 토지 평가액은 0 이상이어야 합니다.');
    if (errors.length) return { ok: false, mode: 'project', errors: errors };

    var diff = postValue - totalCost;
    var ratio = diff / preValue * 100;            // 비례율 = (조성 후 평가액 − 총사업비) ÷ 환지 전 평가액 × 100
    var rightTotal = preValue * ratio / 100;      // 권리가액 합계 = 비례율 × 환지 전 평가액 합계 (= diff)
    var denom = rightTotal + reserveValue;
    if (!(denom > 0)) {
      return { ok: false, mode: 'project', errors: ['권리가액 합계 + 체비지 평가액 합계가 0보다 커야 평균부담률을 계산할 수 있습니다. 비례율이 0% 이하이거나 체비지 평가액이 너무 작습니다.'] };
    }
    var burden = totalCost / denom * 100;         // 평균부담률 = 총사업비 ÷ (권리가액 합계 + 체비지 평가액 합계) × 100
    var burdenOk = burden <= RULES.assessBurdenLimit;
    var burdenLabel = burdenOk ? '50% 이하 — 정상' : '50% 초과 — 소유자 총수 2/3 이상 동의 필요';
    var myRight = myPre > 0 ? myPre * ratio / 100 : 0;

    var costTable = COST_FACTORS.map(function (f) {
      var c = totalCost * f;
      var q = (postValue - c) / preValue * 100;
      var rt = preValue * q / 100;
      var dn = rt + reserveValue;
      var b = dn > 0 ? c / dn * 100 : 0;
      var okB = dn > 0 && b <= RULES.assessBurdenLimit;
      return {
        factor: f, cost: c, ratio: q, rightTotal: rt, burden: b, valid: dn > 0,
        burdenOk: okB, burdenLabel: dn > 0 ? (okB ? '50% 이하 정상' : '50% 초과 동의 필요') : '계산 불가',
        selected: f === 1
      };
    });

    var criteriaTable = [
      { label: '50% 이하', text: '정상 — 평균부담률은 50퍼센트를 초과할 수 없음 (시행규칙 제27조의2② 본문)', selected: burdenOk },
      { label: '50% 초과', text: '환지계획구역의 토지 소유자 총수의 3분의 2 이상 동의(시행자가 조합인 경우 총회에서 의결권 총수의 3분의 2 이상 동의) 시 초과 가능 (제27조의2② 단서)', selected: !burdenOk },
      { label: '참고 — 면적식', text: '면적식은 50% → 지정권자가 인정하는 경우 60%까지 → 60% 초과는 소유자 총수 3분의 2 이상 동의 (시행규칙 제29조②). 평가식에는 60% 단계가 없음', selected: false }
    ];

    var z = zoneOf(inp.zone);
    var myRightChecks;
    if (myPre > 0) {
      myRightChecks = [
        { label: '내 종전 토지 평가액', detail: won(myPre) + ' (토지·건축물 평가액 합계 — 제27조⑤·⑦ 제외 대상 아님)', badge: '입력' },
        { label: '내 권리가액 (비례율 연동)', detail: won(myPre) + ' × ' + pct(ratio) + ' = ' + won(myRight) + ' — 환지계획상 받을 수 있는 권리의 가액 (시행령 제62조의2① 정의 참고)', badge: '연동' }
      ];
    } else {
      myRightChecks = [
        { label: '내 권리가액 연동', detail: '「내 종전 토지 평가액」을 입력하면 위 비례율로 권리가액(권리가액 = 비례율 × 환지 전 평가액, 시행규칙 제26조⑤)을 바로 계산합니다.', badge: '선택 입력' }
      ];
    }

    var checks = [
      { label: '비례율 공식', detail: '{[조성 토지·건축물 평가액 합계(공공시설·무상 공급 제외) − 총사업비] ÷ 환지 전 토지·건축물 평가액 합계(제27조⑤ 각 호 토지·제27조⑦ 건축물 제외)} × 100 — 시행규칙 제26조④2호', badge: '제26조④2호' },
      { label: '비례율 계산', detail: '(' + won(postValue) + ' − ' + won(totalCost) + ') ÷ ' + won(preValue) + ' × 100 = ' + pct(ratio), badge: '확인' },
      { label: '권리가액', detail: '권리가액 = 비례율 × 환지 전 평가액 (제26조⑤) → 합계 ' + won(rightTotal), badge: '확인' },
      { label: '평균부담률 공식', detail: '[총사업비 ÷ (권리가액 합계 + 체비지 평가액 합계)] × 100 — 시행규칙 제26조④1호', badge: '제26조④1호' },
      { label: '평균부담률 계산', detail: won(totalCost) + ' ÷ (' + won(rightTotal) + ' + ' + won(reserveValue) + ') × 100 = ' + pct(burden), badge: '확인' },
      { label: '평균부담률 한도', detail: pct(burden) + (burdenOk ? ' ≤ 50% → 정상' : ' > 50% → 소유자 총수 2/3 이상 동의 필요 (조합은 총회 의결권 총수 2/3 이상) — 시행규칙 제27조의2②'), badge: burdenOk ? '정상' : '동의 필요' },
      { label: '제외 항목', detail: '조성 후 평가액에서 공공시설 또는 무상으로 공급되는 토지·건축물 제외 · 환지 전 평가액에서 법 제66조①·② 무상귀속 토지와 시행자 소유 토지(제27조⑤ 각 호) 및 제27조⑦ 건축물 제외', badge: '확인' },
      { label: '평가 기준 시점', detail: '시행규칙 제27조의2① 최초 환지계획인가 시 기준 · 업무지침 4-1-4(5) 정리 전 실시계획인가 시점·정리 후 환지처분 시점 — 환지계획 인가권자 기준 확인', badge: '확인 필요' }
    ].concat(myRightChecks).concat([
      { label: '혼용방식 총사업비', detail: '미분할 혼용방식은 환지대상만 따로 떼지 않고 전체 사업구역의 총사업비로 산정 (국토교통부 도시재생과-1982, 2014. 8. 21.)', badge: '참고' },
      { label: '확정 · 시효', detail: '환지처분 공고일 다음 날 확정(법 제42조⑥) · 징수·교부는 환지처분일부터 1년 이내(업무지침 4-9-1) · 소멸시효 5년(법 제47조)', badge: '확인' }
    ]);

    var warnings = [];
    if (!burdenOk) {
      warnings.push({ label: '평균부담률 50% 초과 — 소유자 총수 2/3 이상 동의 필요', detail: '평가식 평균부담률은 50퍼센트를 초과할 수 없고(시행규칙 제27조의2② 본문), 환지계획구역의 토지 소유자 총수의 3분의 2 이상이 동의(시행자가 조합이면 총회에서 의결권 총수의 3분의 2 이상 동의)하는 경우에만 초과할 수 있습니다(단서).' });
    }
    if (ratio <= 0) {
      warnings.push({ label: '비례율 0% 이하', detail: '조성 후 평가액이 총사업비보다 작아 비례율이 0% 이하입니다. 권리가액이 0원 이하가 되어 환지·청산 구조를 성립시키기 어렵습니다. 입력값(총사업비·조성 후 평가액)을 확인하세요.' });
    }
    warnings.push(
      { label: '평균부담률은 평가식 — 60% 단계 없음', detail: '면적식 평균 토지부담률의 「지정권자 인정 60%」 단계(시행규칙 제29조② 단서)는 평가식에는 없습니다. 평가식 평균부담률이 50%를 넘으면 곧바로 소유자 총수 2/3 이상 동의가 필요합니다.' },
      { label: '총사업비의 범위', detail: '총사업비에는 보상비·공사비·조사설계비·용역비·사업관리비 등 사업에 드는 비용이 포함됩니다(시행령 제22조③의 사업관리비는 사업비의 100분의 7 이하). 어떤 비용을 총사업비에 넣는지는 환지계획 인가서·사업비 명세를 확인하세요. 미분할 혼용방식은 전체 사업구역의 총사업비로 산정합니다.' },
      { label: '평가 기준 시점 — 규칙 제27조의2① vs 업무지침 4-1-4(5)', detail: '시행규칙 제27조의2①은 평가액을 최초 환지계획인가 시를 기준으로 정하고 변경할 수 없게 하며, 업무지침 4-1-4(5)는 정리 전 가격을 실시계획인가 시점, 정리 후 가격을 환지처분 시점 기준으로 정하되 평가는 환지계획 수립 전에 하도록 합니다. 또한 청산금 결정을 위한 추가 감정평가는 적정하지 않다는 해석이 있습니다(국토교통부 도시경제과-394, 2018. 2. 7.).' },
      { label: '공인평가기관 평가 · 토지평가협의회 심의', detail: '조성토지등의 가격은 대통령령으로 정하는 공인평가기관(감정평가법인등, 시행령 제59조)이 평가한 뒤 토지평가협의회의 심의를 거쳐 결정합니다(법 제28조③). 평균부담률·비례율과 그 계산서는 환지계획에 포함해야 합니다(시행규칙 제26조③2호).' },
      { label: '분할징수 — 이자율은 규약·정관·시행규정', detail: '청산금은 이자를 붙여 분할징수·분할교부할 수 있고(법 제46조②, 시행령 제68조), 이자율은 규약·정관·시행규정으로 정하며 일반시중은행 대출금리 이하로 합니다(업무지침 4-9-2). 이 계산기는 분할징수 이자를 반영하지 않습니다.' },
      { label: '소멸시효 5년 · 실제 인가 기준', detail: '청산금을 받을 권리나 징수할 권리를 5년간 행사하지 않으면 시효로 소멸합니다(법 제47조). 실제 비례율·평균부담률은 환지계획 인가와 환지처분 공고 내용이 우선합니다.' }
    );

    return {
      ok: true, mode: 'project',
      postValue: postValue, totalCost: totalCost, preValue: preValue, reserveValue: reserveValue, diff: diff,
      ratio: ratio, rightTotal: rightTotal, denom: denom, burden: burden,
      burdenOk: burdenOk, burdenLabel: burdenLabel,
      myPre: myPre, myRight: myRight,
      costTable: costTable, criteriaTable: criteriaTable, zoneKey: z.key,
      checks: checks, warnings: warnings,
      tableNotes: {
        checksCaption: '적용 기준 확인 — 도시개발법 시행규칙 제26조④·⑤, 제27조, 제27조의2② · 업무지침 4-1-4'
      }
    };
  }

  // ------------------------------------------------------------------ ③ 면적식 평균 토지부담률 (감보율)
  function computeArea(inp) {
    var zoneArea = n(inp.zoneArea);         // 환지계획구역 면적 (㎡)
    var retainedArea = n(inp.retainedArea); // 보류지 면적 (㎡)
    var excludedArea = n(inp.excludedArea); // 제27조⑤ 각 호 토지 면적 (무상귀속·시행자 소유)
    var myPrevArea = n(inp.myPrevArea);     // 내 종전 토지면적 (㎡)
    var zone = zoneOf(inp.zone);
    var errors = [];

    if (!(zoneArea > 0)) errors.push('환지계획구역 면적을 0보다 큰 값으로 입력하세요.');
    if (retainedArea < 0) errors.push('보류지 면적은 0 이상이어야 합니다.');
    if (excludedArea < 0) errors.push('제27조 제5항 각 호 토지 면적은 0 이상이어야 합니다.');
    if (myPrevArea < 0) errors.push('내 종전 토지면적은 0 이상이어야 합니다.');
    if (excludedArea > retainedArea) errors.push('제외 면적(제27조 제5항 각 호 토지)은 보류지 면적보다 클 수 없습니다.');
    if (zoneArea - excludedArea <= 0) errors.push('환지계획구역 면적이 제외 면적보다 커야 합니다.');
    if (errors.length) return { ok: false, mode: 'area', errors: errors };

    var numer = retainedArea - excludedArea;
    var denom = zoneArea - excludedArea;
    var rate = numer / denom * 100;
    var status, gradeLabel;
    if (rate <= RULES.areaLimitNormal) { status = 'ok'; gradeLabel = '50% 이하 — 정상'; }
    else if (rate <= RULES.areaLimitAuthority) { status = 'auth'; gradeLabel = '50% 초과 60% 이하 — 지정권자 인정 필요'; }
    else { status = 'consent'; gradeLabel = '60% 초과 — 토지 소유자 총수 2/3 이상 동의 필요'; }

    var myNewArea = myPrevArea > 0 ? myPrevArea * (1 - rate / 100) : 0;
    var myLoss = myPrevArea > 0 ? myPrevArea - myNewArea : 0;
    var shortfall = myPrevArea > 0 && myNewArea < zone.min;
    var shortfallGap = shortfall ? zone.min - myNewArea : 0;

    var gradeTable = [
      { key: 'ok', label: '50% 이하', desc: '정상 — 평균 토지부담률은 50퍼센트를 초과할 수 없음 (시행규칙 제29조② 본문)', selected: status === 'ok' },
      { key: 'auth', label: '50% 초과 60% 이하', desc: '해당 환지계획구역의 특성을 고려하여 지정권자가 인정하는 경우 60%까지 가능 (제29조② 단서)', selected: status === 'auth' },
      { key: 'consent', label: '60% 초과', desc: '환지계획구역의 토지 소유자 총수의 3분의 2 이상 동의(조합은 총회 의결권 총수 3분의 2 이상) 시 가능 (제29조② 단서)', selected: status === 'consent' }
    ];

    var myAreaTable = AREA_STEPS.map(function (a) {
      var na = a * (1 - rate / 100);
      var sf = na < zone.min;
      return { area: a, newArea: na, loss: a - na, shortfall: sf, selected: Math.abs(a - myPrevArea) < 1e-9 };
    });

    var zoneTable = ZONE_ORDER.map(function (k) {
      var z = ZONES[k];
      var sf = myPrevArea > 0 && myNewArea < z.min;
      return {
        key: z.key, label: z.label, min: z.min, note: z.note, selected: z.key === zone.key,
        shortfall: sf, relation: myPrevArea > 0 ? (sf ? '해당 — 예상 환지면적 < 기준' : '해당 없음 — 예상 환지면적 ≥ 기준') : '내 토지면적 미입력'
      };
    });

    var checks = [
      { label: '평균 토지부담률 공식', detail: '[(보류지 면적 − 제27조⑤ 각 호 토지 면적) ÷ (환지계획구역 면적 − 제27조⑤ 각 호 토지 면적)] × 100 — 시행규칙 제29조③', badge: '제29조③' },
      { label: '계산', detail: '(' + comma(retainedArea) + ' − ' + comma(excludedArea) + ') ÷ (' + comma(zoneArea) + ' − ' + comma(excludedArea) + ') × 100 = ' + pct(rate), badge: '확인' },
      { label: '한도 판정', detail: pct(rate) + ' → ' + gradeLabel + ' (시행규칙 제29조②)', badge: status === 'ok' ? '정상' : (status === 'auth' ? '지정권자 인정' : '동의 필요') },
      { label: '제외 항목 (제27조⑤ 각 호)', detail: '법 제66조①·②에 따라 시행자에게 무상귀속되는 토지, 시행자가 소유하는 토지(조합이 아닌 시행자가 환지를 지정받을 목적으로 소유한 토지는 제외) — 다른 토지의 환지로 정해야 하는 토지', badge: '확인' },
      { label: '적용 방식', detail: '면적식은 환지지정으로 인한 토지의 이동이 경미하거나 기반시설의 단순한 정비 등의 경우에만 적용할 수 있음 (시행규칙 제27조③ — 평가식이 원칙, 하나의 환지계획구역에는 같은 방식)', badge: '면적식' },
      { label: '내 예상 환지면적', detail: myPrevArea > 0 ? comma(myPrevArea) + '㎡ × (1 − ' + pct(rate) + ') = ' + num(myNewArea) + '㎡ (감보 ' + num(myLoss) + '㎡)' : '「내 종전 토지면적」을 입력하면 예상 환지면적과 과소토지 여부를 계산합니다.', badge: myPrevArea > 0 ? '확인' : '선택 입력' },
      { label: '과소토지 (예상 환지면적 기준)', detail: myPrevArea > 0 ? '예상 환지면적 ' + num(myNewArea) + '㎡ ' + (shortfall ? '< ' : '≥ ') + zone.label + ' 기준 ' + zone.min + '㎡ → ' + (shortfall ? '해당 (' + num(shortfallGap) + '㎡ 부족)' : '해당 없음') : '내 종전 토지면적을 입력하면 판정합니다.', badge: myPrevArea > 0 ? (shortfall ? '해당' : '미해당') : '대상 아님' },
      { label: '확정 · 시효', detail: '환지처분 공고일 다음 날 확정(법 제42조⑥) · 청산금 징수·교부는 환지처분일부터 1년 이내(업무지침 4-9-1) · 소멸시효 5년(법 제47조)', badge: '확인' }
    ];

    var warnings = [];
    if (status === 'auth') {
      warnings.push({ label: '평균 토지부담률 50% 초과 — 지정권자 인정 필요', detail: '50퍼센트를 초과하므로 해당 환지계획구역의 특성을 고려하여 지정권자(시·도지사·시장·군수)가 인정해야 60%까지 정할 수 있습니다(시행규칙 제29조② 단서).' });
    } else if (status === 'consent') {
      warnings.push({ label: '평균 토지부담률 60% 초과 — 소유자 총수 2/3 이상 동의 필요', detail: '60퍼센트를 초과하려면 환지계획구역의 토지 소유자 총수의 3분의 2 이상이 동의(시행자가 조합인 경우 총회에서 의결권 총수의 3분의 2 이상 동의)해야 합니다(시행규칙 제29조② 단서).' });
    }
    if (shortfall) {
      warnings.push({ label: '과소토지 해당 — 예상 환지면적 기준', detail: '예상 환지면적이 ' + zone.label + ' 기준 ' + zone.min + '㎡보다 ' + num(shortfallGap) + '㎡ 작습니다. 시행자는 과소토지가 되지 않도록 면적을 늘려 환지를 정하거나 환지 대상에서 제외할 수 있고(법 제31조①), 공유 환지(시행규칙 제27조⑧)가 허용됩니다.' });
    }
    warnings.push(
      { label: '면적식은 예외 — 평가식이 원칙', detail: '환지설계는 평가식이 원칙이고, 면적식은 환지지정으로 인한 토지 이동이 경미하거나 기반시설의 단순한 정비 등의 경우에만 적용할 수 있습니다(시행규칙 제27조③). 하나의 환지계획구역에는 같은 방식을 적용하고, 입체 환지는 반드시 평가식입니다.' },
      { label: '부담률 변경 금지 · 위치 지정 원칙', detail: '시행자는 사업시행 중 부득이한 경우를 제외하고는 토지 소유자에게 부담을 주는 토지부담률을 변경할 수 없습니다(시행규칙 제29조④). 면적식은 환지 전 토지의 위치에 환지를 지정하는 것이 원칙이고, 소유자가 동의하거나 환지 전 토지가 보류지로 책정된 경우 또는 토지이용계획에 따라 필요한 경우에만 다른 위치에 지정할 수 있습니다(⑤).' },
      { label: '너비 25m 이상 간선도로', detail: '환지계획구역의 외부와 연결되는 도로로서 너비 25미터 이상의 간선도로는 토지 소유자가 그 부지를 부담하고, 관할 지방자치단체가 공사비를 보조하여 건설할 수 있습니다(시행규칙 제29조⑥).' },
      { label: '구체적 기준은 규약·정관·시행규정', detail: '토지부담률은 공공시설용지 면적, 환지 전후 지가변동률, 기존 시가지·저지대·임야의 이용도 차이, 기부채납·무상귀속 토지 등을 고려해 산정하고(시행규칙 제29조①), 그 밖의 구체적 기준은 규약·정관 또는 시행규정으로 정합니다(⑦). 차등 산정·최소화 기준은 규약을 확인하세요.' },
      { label: '과소토지 — 시행령 제62조 · 건축법 시행령 제80조', detail: '과소토지 여부는 권리면적을 기준으로 판단하고(시행령 제62조①), 기준 면적은 「건축법 시행령」 제80조의 용도지역별 면적(주거 60㎡ · 상업 150㎡ · 공업 150㎡ · 녹지 200㎡ · 그 밖의 지역 60㎡)입니다. 면적식의 예상 환지면적을 권리면적에 준하여 판정한 참고값입니다. 기존 건축물이 없는 경우 등에는 규약·정관·시행규정으로 따로 정할 수 있습니다(제62조②, 업무지침 4-1-6 — 주거지역 150~500㎡).' },
      { label: '실제 부담률은 환지계획 인가 기준', detail: '실제 평균 토지부담률과 환지면적은 환지계획 인가와 환지처분 공고 내용이 우선합니다. 이 계산기는 공식에 입력값을 대입한 참고값입니다.' }
    );

    return {
      ok: true, mode: 'area',
      zoneArea: zoneArea, retainedArea: retainedArea, excludedArea: excludedArea,
      numer: numer, denom: denom, rate: rate, status: status, gradeLabel: gradeLabel,
      myPrevArea: myPrevArea, myNewArea: myNewArea, myLoss: myLoss,
      shortfall: shortfall, shortfallGap: shortfallGap,
      zoneKey: zone.key, zoneLabel: zone.label, zoneMin: zone.min,
      gradeTable: gradeTable, myAreaTable: myAreaTable, zoneTable: zoneTable,
      checks: checks, warnings: warnings,
      tableNotes: {
        checksCaption: '적용 기준 확인 — 도시개발법 제31조 · 시행규칙 제27조·제29조 · 시행령 제62조 · 건축법 시행령 제80조'
      }
    };
  }

  function compute(inp) {
    inp = inp || {};
    var mode = inp.mode === 'project' ? 'project' : (inp.mode === 'area' ? 'area' : 'assessment');
    var r = mode === 'project' ? computeProject(inp) : (mode === 'area' ? computeArea(inp) : computeAssessment(inp));
    r.mode = mode;
    return r;
  }

  return {
    compute: compute,
    RULES: RULES,
    ZONES: ZONES,
    ZONE_ORDER: ZONE_ORDER,
    RATIO_STEPS: RATIO_STEPS,
    PRICE_FACTORS: PRICE_FACTORS,
    COST_FACTORS: COST_FACTORS,
    AREA_STEPS: AREA_STEPS,
    PYEONG_SQM: PYEONG_SQM,
    zoneList: zoneList
  };
});
