/* 연말정산 월세 세액공제 · 신용카드 등 소득공제 (2026년 귀속 기준, 2027년 2월 연말정산)
   근거
   · 조세특례제한법 §95의2①: 무주택 세대의 세대주(요건 충족 시 세대원), 총급여 8천만원 이하
     (종합소득금액 7천만원 초과 제외), 월세액의 15%[총급여 5,500만원 이하(종합소득금액 4,500만원
     초과 제외)는 17%], 월세액 1,000만원 초과분은 없는 것으로 함
   · 조세특례제한법 시행령 §95②: 국민주택규모(주거전용 85㎡, 도시지역 외 100㎡) 또는 기준시가 4억원
     이하 주택(오피스텔·고시원 포함), 기본공제대상 자녀·손자녀 3명 이상이면 100㎡까지(2026.2.27. 개정),
     임대차계약증서 주소지 = 주민등록표 등본 주소지, 계약은 본인 또는 기본공제대상자 명의
   · 조세특례제한법 시행령 §95③: 월세액은 계약기간 지급총액 ÷ 계약일수 × 당해 임차일수(만월 기준 근사)
   · 조세특례제한법 §126의2①: 신용카드등 사용금액이 총급여의 25%(최저사용금액)를 초과하는 금액에
     공제율 적용. 2026.1.1. 이후 사용분부터 적용(법률 제21223호 부칙 §47)
   · 조세특례제한법 §126의2②: 신용카드 15%, 현금영수증·직불·선불카드 30%,
     전통시장 40%, 대중교통 40%, 문화체육(총급여 7천만원 이하) 30%. 최저사용금액은 공제율이 낮은
     사용분부터 차감(같은 항 제6호)
   · 조세특례제한법 §126의2⑩: 기본한도 총급여 7천만원 이하 300만원·초과 250만원,
     자녀등 1명 350만/275만, 2명 이상 400만/300만
   · 조세특례제한법 §126의2⑪: 한도 초과 시 전통시장·대중교통(7천만원 이하는 문화체육 포함) 공제액
     범위에서 300만원(초과자 200만원)까지 추가공제
   · 조세특례제한법 시행령 §121의2⑥11호: 월세액 세액공제를 적용받은 월세액은 신용카드등 사용금액에서 제외
     → 같은 월세로 두 공제를 함께 받을 수 없고, 유리한 하나를 고른다(국세청 안내)
   · 소득세법 §47(근로소득공제) §50(기본공제) §55(세율) §59(근로소득세액공제), 지방소득세 10%
   · 2027.1.1. 이후 지급분부터 한도 1,400만원·청년 17%(2026.12.2. 국회 본회의 통과) → 이 계산기는
     2026년 귀속(현행 1,000만원 한도)만 계산한다 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcRentCard = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------------------------------------------------------------- 상수 */
  var RENT_CAP = 10000000;              // 2026년 귀속 월세액 공제한도 연 1,000만원
  var GROSS_LIMIT = 80000000;           // 총급여 8,000만원
  var OTHER_LIMIT = 70000000;           // 종합소득금액 7,000만원
  var PREFER_GROSS = 55000000;          // 총급여 5,500만원 이하 17%
  var PREFER_OTHER = 45000000;          // 종합소득금액 4,500만원 이하
  var CULTURE_GROSS = 70000000;         // 문화체육 사용분은 총급여 7,000만원 이하만
  var BASIC_DED = 1500000;              // 1인당 기본공제

  var BRACKETS = [
    { upTo: 14000000, rate: 0.06, cut: 0 },
    { upTo: 50000000, rate: 0.15, cut: 1260000 },
    { upTo: 88000000, rate: 0.24, cut: 5760000 },
    { upTo: 150000000, rate: 0.35, cut: 15440000 },
    { upTo: 300000000, rate: 0.38, cut: 19940000 },
    { upTo: 500000000, rate: 0.40, cut: 25940000 },
    { upTo: 1000000000, rate: 0.42, cut: 35940000 },
    { upTo: Infinity, rate: 0.45, cut: 65940000 }
  ];

  function num(v) {
    var n = Number(v);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function clampInt(v, lo, hi, fallback) {
    var n = Math.round(Number(v));
    if (!isFinite(n)) n = fallback;
    if (n < lo) n = lo;
    if (n > hi) n = hi;
    return n;
  }
  function floorUnit(v, unit) { return Math.floor(v / unit + 1e-9) * unit; }

  /* ---------------------------------------------------------------- 소득세 */
  // 근로소득공제 (소득세법 §47)
  function earnedDeduction(total) {
    if (total <= 5000000) return total * 0.7;
    if (total <= 15000000) return 3500000 + (total - 5000000) * 0.4;
    if (total <= 45000000) return 7500000 + (total - 15000000) * 0.15;
    if (total <= 100000000) return 12000000 + (total - 45000000) * 0.05;
    return Math.min(20000000, 14750000 + (total - 100000000) * 0.02);
  }

  // 산출세액 (소득세법 §55)
  function calcTax(base) {
    for (var i = 0; i < BRACKETS.length; i++) {
      if (base <= BRACKETS[i].upTo) {
        return {
          tax: Math.max(0, base * BRACKETS[i].rate - BRACKETS[i].cut),
          rate: BRACKETS[i].rate,
          cut: BRACKETS[i].cut
        };
      }
    }
    return { tax: 0, rate: 0, cut: 0 };
  }

  // 근로소득세액공제 (소득세법 §59) + 총급여별 한도
  // §59② 3호: 7천만원 초과 1억 2천만원 이하 = 66만원 - (총급여-7천만원)×1/2 (최소 50만원)
  // §59② 4호: 1억 2천만원 초과 = 50만원 - (총급여-1억 2천만원)×1/2 (최소 20만원)
  function earnedTaxCredit(tax, total) {
    var raw = tax <= 1300000 ? tax * 0.55 : 715000 + (tax - 1300000) * 0.3;
    var cap;
    if (total <= 33000000) cap = 740000;
    else if (total <= 70000000) cap = Math.max(660000, 740000 - (total - 33000000) * 0.008);
    else if (total <= 120000000) cap = Math.max(500000, 660000 - (total - 70000000) * 0.5);
    else cap = Math.max(200000, 500000 - (total - 120000000) * 0.5);
    return Math.max(0, Math.min(raw, cap));
  }

  /* 연말정산 소득세 계산(추정)
     과세표준 = 총급여 − 근로소득공제 − 기본공제(1인당 150만원) − 소득공제(신용카드 등)
     세액 = 산출세액 − 근로소득세액공제 − 세액공제(월세액), 지방소득세 10%
     (연금보험료공제·표준세액공제·자녀세액공제 등은 넣지 않았다. 공제 하나가 늘거나 줄 때의
      세금 차이를 재는 데 쓰는 모형이므로 차액 비교에는 영향이 작다.) */
  function taxOn(gross, dep, extraDed, credit) {
    var ed = earnedDeduction(gross);
    var basic = BASIC_DED * Math.max(1, dep);
    var base = Math.max(0, gross - ed - basic - (extraDed || 0));
    base = floorUnit(base, 1000);
    var t = calcTax(base);
    var eCredit = earnedTaxCredit(t.tax, gross);
    var afterEarned = Math.max(0, t.tax - eCredit);
    var afterAll = Math.max(0, afterEarned - (credit || 0));
    var local = afterAll * 0.1;
    return {
      base: base,
      rate: t.rate,
      tax: t.tax,
      earnedCredit: eCredit,
      beforeCredit: afterEarned,
      incomeTax: afterAll,
      local: local,
      total: afterAll + local
    };
  }

  /* ---------------------------------------------------------------- 카드 소득공제 */
  function cardLimit(gross, kids) {
    var le = gross <= CULTURE_GROSS;
    var base = le ? 3000000 : 2500000;
    var add = 0;
    if (kids === 1) add = le ? 500000 : 250000;
    else if (kids >= 2) add = le ? 1000000 : 500000;
    return { base: base, kidAdd: add, limit: base + add, addLimit: le ? 3000000 : 2000000 };
  }

  /* u = { credit, debit, market, transit, culture } */
  function cardCalc(gross, kids, u) {
    var threshold = Math.round(gross * 0.25);
    var cultureOK = gross <= CULTURE_GROSS;
    var c = num(u.credit);
    var d = num(u.debit) + (cultureOK ? num(u.culture) : 0);
    var m = num(u.market);
    var t = num(u.transit);
    var culture = cultureOK ? num(u.culture) : 0;
    var total = c + d + m + t;
    var raw = c * 0.15 + d * 0.30 + m * 0.40 + t * 0.40;

    // 최저사용금액(총급여 25%)은 공제율이 낮은 사용분부터 채운다(§126의2②6호)
    var used;
    var filled = 'none';
    if (total <= threshold) {
      used = raw;
      filled = 'none';
    } else if (c >= threshold) {
      used = threshold * 0.15;
      filled = 'credit';
    } else if (c + d >= threshold) {
      used = c * 0.15 + (threshold - c) * 0.30;
      filled = 'debit';
    } else {
      used = c * 0.15 + d * 0.30 + (threshold - c - d) * 0.40;
      filled = 'special';
    }
    var rawDeduction = Math.max(0, raw - used);

    var lim = cardLimit(gross, kids);
    var addSource = m * 0.40 + t * 0.40 + culture * 0.30;
    var extra = 0;
    var capped = false;
    var deduction = rawDeduction;
    if (deduction > lim.limit) {
      extra = Math.min(deduction - lim.limit, addSource, lim.addLimit);
      deduction = lim.limit + extra;
      capped = true;
    }
    return {
      threshold: threshold,
      cultureOK: cultureOK,
      usage: { credit: c, debit: num(u.debit), market: m, transit: t, culture: culture },
      total: total,
      raw: Math.floor(raw),
      rawDeduction: Math.floor(rawDeduction),
      deduction: Math.floor(deduction),
      usedRate: filled,
      limit: lim.limit,
      baseLimit: lim.base,
      kidAdd: lim.kidAdd,
      addLimit: lim.addLimit,
      addSource: Math.floor(addSource),
      extra: Math.floor(extra),
      capped: capped,
      shortfall: Math.max(0, threshold - total),
      over: Math.max(0, total - threshold)
    };
  }

  /* ---------------------------------------------------------------- 월세 자격 */
  function rentCheck(o, gross) {
    var other = o.other === 'over45' || o.other === 'over70' ? o.other : 'none';
    var head = o.head !== false && o.head !== 'no';
    var house = o.house === 'kids3' || o.house === 'no' ? o.house : 'ok';
    var addr = o.addr !== false && o.addr !== 'no';
    var reasons = [];
    if (gross > GROSS_LIMIT) reasons.push({ code: 'gross', label: '총급여 8,000만원 초과' });
    if (other === 'over70') reasons.push({ code: 'other', label: '종합소득금액 7,000만원 초과' });
    if (!head) reasons.push({ code: 'head', label: '무주택 세대주(또는 자격 있는 세대원) 요건 미충족' });
    if (house === 'no') reasons.push({ code: 'house', label: '주택 요건(국민주택규모 또는 기준시가 4억원 이하) 미충족' });
    if (!addr) reasons.push({ code: 'addr', label: '임대차계약서 주소와 주민등록 주소 불일치(전입신고 필요)' });
    var rate = 0;
    if (!reasons.length) {
      rate = (gross <= PREFER_GROSS && other !== 'over45') ? 0.17 : 0.15;
    }
    return { eligible: !reasons.length, reasons: reasons, rate: rate, other: other, head: head, house: house, addr: addr };
  }

  /* ---------------------------------------------------------------- 전체 계산
     o = { gross, dep, other: none|over45|over70, head, house: ok|kids3|no, addr,
           rentMonthly, rentMonths, rentPay: bank|card|cash, kids,
           credit, debit, market, transit, culture } */
  function compute(o) {
    o = o || {};
    var gross = Math.max(0, Math.floor(num(o.gross)));
    var dep = clampInt(o.dep, 1, 10, 1);
    var kids = clampInt(o.kids, 0, 5, 0);
    var rentMonthly = Math.max(0, Math.floor(num(o.rentMonthly)));
    var rentMonths = clampInt(o.rentMonths, 0, 12, 12);
    var pay = (o.rentPay === 'card' || o.rentPay === 'cash') ? o.rentPay : 'bank';

    var check = rentCheck(o, gross);
    var rentAnnual = rentMonthly * rentMonths;
    var rentDeductible = Math.min(rentAnnual, RENT_CAP);
    var credit = check.eligible ? Math.floor(rentDeductible * check.rate) : 0;

    var usage = {
      credit: num(o.credit), debit: num(o.debit), market: num(o.market),
      transit: num(o.transit), culture: num(o.culture)
    };
    var cardFull = cardCalc(gross, kids, usage);

    // 세액공제를 받으면 그 월세액만큼 카드 사용액에서 빠진다(시행령 §121의2⑥11)
    var excluded = check.eligible ? rentDeductible : 0;
    var usageAdj = {
      credit: usage.credit, debit: usage.debit, market: usage.market,
      transit: usage.transit, culture: usage.culture
    };
    if (excluded > 0 && pay === 'card') usageAdj.credit = Math.max(0, usageAdj.credit - excluded);
    if (excluded > 0 && pay === 'cash') usageAdj.debit = Math.max(0, usageAdj.debit - excluded);
    var cardAdj = cardCalc(gross, kids, usageAdj);

    // 세액 계산
    var baseline = taxOn(gross, dep, 0, 0);
    var taxCredit = taxOn(gross, dep, cardAdj.deduction, credit);        // 월세 세액공제 선택
    var taxCard = taxOn(gross, dep, cardFull.deduction, 0);              // 카드 공제만 선택
    var saveCreditCard = baseline.total - taxCredit.total;               // 카드 공제 + 월세 세액공제
    var saveCardOnly = baseline.total - taxCard.total;                   // 카드 공제만

    var cardSavingAdj = baseline.total - taxOn(gross, dep, cardAdj.deduction, 0).total;
    var cardSavingFull = baseline.total - taxOn(gross, dep, cardFull.deduction, 0).total;
    var creditSaving = baseline.total - taxOn(gross, dep, 0, credit).total;

    // 월세를 계좌이체로 냈고 세액공제 대상이 아니면, 현금영수증으로 신고할 때의 효과
    var alt = null;
    if (pay === 'bank') {
      var usageAlt = {
        credit: usage.credit, debit: usage.debit + rentAnnual, market: usage.market,
        transit: usage.transit, culture: usage.culture
      };
      var cardAlt = cardCalc(gross, kids, usageAlt);
      alt = {
        card: cardAlt,
        deductionGain: cardAlt.deduction - cardFull.deduction,
        savingGain: baseline.total - taxOn(gross, dep, cardAlt.deduction, 0).total - saveCardOnly
      };
    }

    var better, diff;
    if (pay === 'bank') {
      if (creditSaving > 0) { better = 'credit'; diff = Math.round(creditSaving); }
      else if (alt && alt.savingGain > 0) { better = 'receipt'; diff = Math.round(alt.savingGain); }
      else { better = 'none'; diff = 0; }
    } else {
      diff = Math.round(saveCreditCard - saveCardOnly);
      better = diff > 0 ? 'credit' : (diff < 0 ? 'card' : 'tie');
    }

    return {
      gross: gross,
      dep: dep,
      kids: kids,
      other: check.other,
      eligible: check.eligible,
      reasons: check.reasons,
      rate: check.rate,
      ratePct: check.rate * 100,
      rentMonthly: rentMonthly,
      rentMonths: rentMonths,
      rentAnnual: rentAnnual,
      rentDeductible: rentDeductible,
      rentOver: Math.max(0, rentAnnual - RENT_CAP),
      credit: credit,
      pay: pay,
      excluded: excluded,
      card: cardFull,
      cardAdj: cardAdj,
      cardDeductionLoss: cardFull.deduction - cardAdj.deduction,
      cardSavingFull: Math.round(cardSavingFull),
      cardSavingAdj: Math.round(cardSavingAdj),
      cardSavingLoss: Math.round(cardSavingFull - cardSavingAdj),
      creditSaving: Math.round(creditSaving),
      saveCardOnly: Math.round(saveCardOnly),
      saveCreditCard: Math.round(saveCreditCard),
      better: better,
      diff: diff,
      marginalRate: baseline.rate * 100,
      taxableBase: baseline.base,
      alt: alt,
      cap: RENT_CAP
    };
  }

  return {
    compute: compute,
    cardCalc: cardCalc,
    cardLimit: cardLimit,
    taxOn: taxOn,
    earnedDeduction: earnedDeduction,
    earnedTaxCredit: earnedTaxCredit,
    calcTax: calcTax,
    RENT_CAP: RENT_CAP,
    GROSS_LIMIT: GROSS_LIMIT,
    PREFER_GROSS: PREFER_GROSS
  };
});
