/* 겸직(두 사업장) 고용보험 — 2026년 기준 / 2027년 1월 1일 가입기준 개편 반영
   근거
     · 「고용보험법」[법률 제21699호, 시행 2026. 11. 27.] 제10조①2호(해당 사업에서 소정근로시간이
       대통령령으로 정하는 시간 미만인 근로자 적용 제외)·제10조②1호(일용근로자)·2호(3개월 이상 계속
       근로를 제공하는 근로자)·제10조③(65세 이후 새로 고용된 사람은 제4장·제5장 적용 제외),
       제18조①(둘 이상 사업에 동시에 고용되면 한 사업의 피보험자격만 취득),
       제40조①2호(구직급여는 취업하지 못한 상태), 제45조·제46조(기초일액·구직급여일액),
       제50조·별표 1(소정급여일수)
     · 「고용보험법」[법률 제21473호, 2026. 3. 17. 공포] 제10조①2호 개정(적용 제외 기준을
       '소정근로시간'에서 '보수'로)·제10조② 신설(보수 합산 신청자 등)·제18조① 단서 신설
       (제10조②3호에 따라 가입한 근로자는 모든 사업에서 피보험자격 취득)
       — 부 칙 제1조: 제10조·제18조① 단서는 2027. 1. 1. 시행, 그 밖의 조문은 2028. 1. 1. 시행,
         제75조~제77조는 공포 후 6개월 경과 시 시행
       — 부 칙 제2조(2027. 1. 1. 전 가입자는 처음 이직 전까지 종전 규정으로 자격 유지),
         부 칙 제3조(2028. 1. 1. 전 이직자는 구직급여 산정에 종전 규정 적용 = 평균임금 기준)
     · 「고용보험법 시행령」 제3조①(현행: 1개월 소정근로시간 60시간 미만 또는 1주 15시간 미만),
       제11조의2①(겸직 시 취득 순서 — 월평균보수가 많은 사업 → 월 소정근로시간이 많은 사업 →
       근로자가 선택한 사업, 다만 일용근로자와 일용이 아닌 근로자로 동시에 고용되면 일용이 아닌 사업),
       제11조의2②③(예술인·노무제공자는 모든 사업에서 취득)
     · 「고용보험법 시행령 일부개정령안」[2026. 7. 10. 입법예고] — 제3조① 소득기준을 '1개월간의
       보수가 80만원인 경우'로, 제3조의3(보수합산신청자의 보험가입 — 보수 합산 대상이 되는 달의
       다음 달 1일부터 3개월이 되는 달 말일까지 신청, 합산액이 기준 이상이 되는 날부터 취득),
       제11조의2① 개정(월평균보수 → 월보수, 2호를 '피보험자격 취득일이 빠른 사업'으로 변경)
       → 2026-12-18 기준 이 시행령은 아직 공포 전. 아래 계산의 80만원은 '시행령안' 값이다.
     · 고용노동부 보도자료(2026. 7. 10.) 「소득기반 고용보험으로 시작한다」 — 적용기준을
       월 60시간(주 15시간)에서 월 보수 80만원으로, 보수 합산제도 신설
     · 고용노동부 고객상담센터(1350) FAQ 「이중취득 시 실업급여 수급자격 요건」 — 한 사업장에서
       권고사직으로 퇴사해도 다른 사업장에서 계속 근무하면 실업이 아니어서 구직급여를 신청할 수 없음
     · 고용보험료율 — 실업급여 1.8%(근로자·사업주 각 0.9%) 2026년. 2027년 2.0%(각 1.0%)는
       입법예고 단계여서 '예정'으로 표시. 사업주 고용안정·직업능력개발 0.25%(150명 미만).
   검증
     · 2026년 기준: 주 15시간 미만은 원칙 제외(예: 주 14시간·월 보수 90만원 → 제외),
       3개월 이상 계속 근로면 적용(법 제10조②2호)
     · 2027년 기준: 월 보수 80만원 경계(799,999원 미달 / 800,000원 충족),
       주 15시간 이상이어도 보수 미달이면 3개월 미만인 경우 제외
     · 겸직 취득 순서 — 보수가 많은 사업 우선(2026), 보수가 같으면 2026은 근로시간, 2027은 취득일
     · 구직급여 — CalcUnemployment(평균임금 60%·상한 68,100원·하한 66,048원·별표 1) 결과를 그대로 사용
*/
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcDualJob = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var WEEKS_PER_MONTH = 365 / 12 / 7;   // 4.345주

  var RULES = {
    2026: {
      year: 2026,
      basis: 'hours',
      weekLimit: 15,
      monthLimit: 60,
      payLimit: 0,
      rate: 0.009,                       // 실업급여 근로자 부담 (1.8%의 절반)
      ministry: 0.0025,                  // 고용안정·직업능력개발 (150명 미만, 사업주 전액)
      rateLabel: '1.8%(근로자·사업주 각 0.9%)'
    },
    2027: {
      year: 2027,
      basis: 'pay',
      weekLimit: 0,
      monthLimit: 0,
      payLimit: 800000,                  // 시행령안 소득기준
      rate: 0.010,                       // 2027년 2.0% 예정(각 1.0%) — 입법예고 단계
      ministry: 0.0025,
      rateLabel: '2.0% 예정(각 1.0%)'
    }
  };

  function clampInt(v, lo, hi) {
    var n = Math.floor(Number(v));
    if (!isFinite(n)) n = lo;
    return Math.min(hi, Math.max(lo, n));
  }
  function num(v) {
    var n = Number(v);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function floor10(v) { return Math.floor(v / 10 + 1e-9) * 10; }
  function won(n) {
    var v = String(Math.round(n));
    return v.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function yearOf(v) { return String(v) === '2027' ? 2027 : 2026; }

  // 사업장 하나의 적용 여부 — 법 제10조①2호·②·③
  function jobOf(o, key, year) {
    year = yearOf(year);
    var r = RULES[year];
    var pay = num(o.pay);
    var week = num(o.week);
    var month = Math.round(week * WEEKS_PER_MONTH);
    var isDaily = o.type === 'daily';
    var months3 = !!o.months3;
    var age65 = !!o.age65;

    var out = {
      key: key,
      name: key + ' 사업',
      pay: pay,
      week: week,
      month: month,
      type: isDaily ? 'daily' : 'regular',
      typeName: isDaily ? '일용근로자(1개월 미만 고용)' : '근로자',
      months3: months3,
      age65: age65,
      insured: true,
      reason: '',
      exemption: ''
    };

    if (age65) {
      // 65세 이후 새로 고용 — 제4장(구직급여)·제5장 적용 제외 (법 제10조③)
      out.insured = false;
      out.exemption = 'age65';
      out.reason = '65세 이후 새로 고용되어 구직급여 규정이 적용되지 않습니다(법 제10조③). ' +
        '고용보험료(실업급여분)도 부담하지 않습니다.';
      return out;
    }

    if (isDaily) {
      out.insured = true;
      out.reason = '일용근로자는 근로시간·보수와 관계없이 적용 대상입니다(법 제10조②1호).';
      return out;
    }

    if (months3) {
      out.insured = true;
      out.reason = '3개월 이상 계속 근로를 제공하고 있어 적용 대상입니다(법 제10조②2호).';
      return out;
    }

    if (r.basis === 'hours') {
      if (week < r.weekLimit) {
        out.insured = false;
        out.exemption = 'hours';
        out.reason = '주 소정근로시간이 ' + r.weekLimit + '시간 미만(월 ' + month + '시간)이라 ' +
          '원칙적으로 적용 대상이 아닙니다(시행령 제3조①). 3개월 이상 계속 근로하면 달라집니다.';
      } else {
        out.reason = '주 ' + week + '시간(월 ' + month + '시간)이라 적용 대상입니다(주 15시간 기준).';
      }
    } else {
      if (pay < r.payLimit) {
        out.insured = false;
        out.exemption = 'pay';
        out.reason = '2027년 기준(월 보수 ' + won(r.payLimit) + '원)에 미달해 원칙적으로 적용 대상이 ' +
          '아닙니다(법 제10조①2호, 시행령안 제3조①). 3개월 이상 계속 근로하면 달라집니다.';
      } else {
        out.reason = '월 보수 ' + won(pay) + '원으로 2027년 소득기준(월 보수 ' + won(r.payLimit) +
          '원) 이상이라 적용 대상입니다.';
      }
    }
    return out;
  }

  // 겸직 시 피보험자격을 취득하는 사업 — 법 제18조①, 시행령 제11조의2①(+2027 개정령안)
  function acquisitionOf(a, b, o) {
    var year = yearOf(o.year);
    var r = RULES[year];
    var both = a.insured && b.insured;
    var decision = { both: false, key: '', name: '', reason: '' };

    if (!a.insured && !b.insured) {
      decision.key = '';
      decision.name = '없음';
      decision.reason = '두 사업 모두 적용 대상이 아니어서 고용보험 피보험자격이 없습니다.';
      return decision;
    }
    if (a.insured !== b.insured) {
      var only = a.insured ? a : b;
      decision.key = only.key;
      decision.name = only.name;
      decision.reason = '적용 대상인 사업이 ' + only.name + ' 하나뿐이라 그 사업에서 피보험자격을 취득합니다.';
      return decision;
    }

    // 둘 다 적용 대상 — 원칙은 한 사업에서만 취득
    if (year === 2027 && o.combinedJoin && (a.pay + b.pay) >= r.payLimit) {
      decision.both = true;
      decision.name = '두 사업 모두';
      decision.reason = '2027년 보수 합산 신청(합계 ' + won(a.pay + b.pay) + '원 ≥ ' + won(r.payLimit) +
        '원)으로 가입하면 모든 사업에서 피보험자격을 취득합니다(법 제18조① 단서).';
      return decision;
    }

    if (a.type === 'daily' && b.type === 'regular') {
      decision.key = b.key; decision.name = b.name;
      decision.reason = '일용근로자와 일용이 아닌 근로자로 동시에 고용되면 보수와 관계없이 ' +
        '일용이 아닌 사업에서 먼저 취득합니다(시행령 제11조의2① 단서).';
      return decision;
    }
    if (b.type === 'daily' && a.type === 'regular') {
      decision.key = a.key; decision.name = a.name;
      decision.reason = '일용근로자와 일용이 아닌 근로자로 동시에 고용되면 보수와 관계없이 ' +
        '일용이 아닌 사업에서 먼저 취득합니다(시행령 제11조의2① 단서).';
      return decision;
    }

    if (a.pay !== b.pay) {
      var rich = a.pay > b.pay ? a : b;
      decision.key = rich.key; decision.name = rich.name;
      decision.reason = (year === 2027 ? '월 보수' : '월평균보수') + '가 많은 사업(' + rich.name + ', ' +
        won(rich.pay) + '원)에서 피보험자격을 취득합니다' +
        (year === 2027 ? '(2027년 개정 시행령안: 월 보수 기준).' : '(시행령 제11조의2①1호).');
      return decision;
    }

    if (year === 2027) {
      var early = o.earlier === 'B' ? b : a;
      decision.key = early.key; decision.name = early.name;
      decision.reason = '보수가 같아 피보험자격 취득일이 빠른 사업(' + early.name + ')에서 취득합니다' +
        '(2027년 개정 시행령안: 종전의 월 소정근로시간 기준을 취득일 기준으로 변경).';
      return decision;
    }

    if (a.week !== b.week) {
      var longer = a.week > b.week ? a : b;
      decision.key = longer.key; decision.name = longer.name;
      decision.reason = '보수가 같아 월 소정근로시간이 많은 사업(' + longer.name + ', 주 ' + longer.week +
        '시간)에서 취득합니다(시행령 제11조의2①2호).';
      return decision;
    }

    var chosen = o.earlier === 'B' ? b : a;
    decision.key = chosen.key; decision.name = chosen.name;
    decision.reason = '보수와 근로시간이 같아 근로자가 선택한 사업(' + chosen.name +
      ')에서 취득합니다(시행령 제11조의2①3호).';
    return decision;
  }

  function unemploymentOf(o, decision, a, b) {
    var days3 = Math.max(1, Number(o.periodDays) || 92);
    var wages3 = num(o.wages3);
    var insuredDays = Math.max(0, Number(o.insuredDays) || 0);
    var hourPerDay = Number(o.hourPerDay);
    if (!isFinite(hourPerDay) || hourPerDay <= 0) hourPerDay = 8;
    hourPerDay = Math.min(8, Math.max(1, Math.floor(hourPerDay)));
    var senior = !!o.senior;
    var years = insuredDays / 365;

    var base = { eligible: false, daily: 0, days: 0, total: 0, applied: '', reason: '', avgDaily: 0 };

    // 구직급여 수급 요건 — 피보험단위기간 180일 이상
    if (insuredDays < 180) {
      base.reason = '피보험단위기간이 ' + insuredDays + '일로 180일 미만이어서 구직급여 수급 요건을 ' +
        '채우지 못합니다(법 제40조①1호). 두 사업 기간은 통산해 셉니다.';
      return base;
    }
    if (wages3 <= 0) {
      base.reason = '이직한 사업의 3개월 임금을 넣으면 지급액을 계산합니다.';
      return base;
    }

    var r;
    var engine = (typeof CalcUnemployment !== 'undefined') ? CalcUnemployment : null;  // eslint-disable-line no-undef
    if (engine) {
      r = engine.compute({
        wages3: wages3, periodDays: days3, years: years, senior: senior, hourPerDay: hourPerDay
      });
    } else {
      var cap = { baseDaily: 113500, daily: 68100, minDaily: 66048 };
      var avg = wages3 / days3;
      var baseDaily = Math.min(avg, cap.baseDaily);
      var minDaily = cap.minDaily / 8 * hourPerDay;
      var daily = Math.floor(Math.min(cap.daily, Math.max(minDaily, baseDaily * 0.6)));
      var d = insuredDays < 365 ? 120 : (years < 3 ? (senior ? 180 : 150) : (years < 5 ? (senior ? 210 : 180) :
        (years < 10 ? (senior ? 240 : 210) : (senior ? 270 : 240))));
      r = {
        avgDaily: avg, daily: daily, days: d, total: daily * d,
        applied: daily >= cap.daily - 0.5 ? '상한' : (daily <= minDaily + 0.5 ? '하한' : '평균임금 60%')
      };
    }

    base.eligible = true;
    base.avgDaily = r.avgDaily;
    base.daily = r.daily;
    base.days = r.days;
    base.total = r.total;
    base.applied = r.applied;
    base.reason = '두 사업을 모두 그만두면 피보험단위기간을 통산해 수급자격을 판단하고, ' +
      '지급액은 마지막으로 이직한 사업의 평균임금으로 정합니다.';
    return base;
  }

  function compute(o) {
    o = o || {};
    var year = yearOf(o.year);
    var r = RULES[year];

    var a = jobOf(o.a || {}, 'A', year);
    var b = jobOf(o.b || {}, 'B', year);

    // 2027년 보수 합산제도 — 두 사업 보수가 각각 기준 미달이어도 합산액이 기준 이상이고
    // 본인이 합산을 신청하면 두 사업 모두 적용 대상이 된다(법 제10조②3호, 2027. 1. 1. 시행).
    var combined = false;
    if (year === 2027 && o.combinedJoin && !a.age65 && !b.age65 && (a.pay + b.pay) >= r.payLimit) {
      var needsA = !a.insured && a.exemption === 'pay';
      var needsB = !b.insured && b.exemption === 'pay';
      if (needsA || needsB) {
        combined = true;
        [a, b].forEach(function (j) {
          if (!j.insured && j.exemption === 'pay') {
            j.insured = true;
            j.exemption = '';
            j.combinedJoined = true;
            j.reason = '월 보수 ' + won(j.pay) + '원은 기준 미달이지만, 두 사업 보수 합계 ' +
              won(a.pay + b.pay) + '원이 소득기준 이상이라 보수 합산 신청으로 가입합니다' +
              '(법 제10조②3호).';
          }
        });
      }
    }
    var decision = acquisitionOf(a, b, o);

    // 보험료 — 자격을 취득한 사업에서만 근로자 부담이 발생한다
    var jobs = [a, b];
    var employee = 0, employer = 0, refund = 0;
    jobs.forEach(function (j) {
      var insuredHere = j.insured && (decision.both || decision.key === j.key);
      j.premiumApplies = insuredHere;
      j.employee = insuredHere ? floor10(j.pay * r.rate) : 0;
      j.employer = insuredHere ? floor10(j.pay * (r.rate + r.ministry)) : 0;
      // 자격이 없는데 급여명세서에서 공제되고 있는 경우(정정·환급 대상)
      j.deductedWrong = (!insuredHere && j.pay > 0 && !j.age65);
      employee += j.employee;
      employer += j.employer;
      if (j.deductedWrong) refund += floor10(j.pay * r.rate);
    });

    var unemp = unemploymentOf(o, decision, a, b);

    // 한쪽만 그만두는 경우
    var leaveKey = o.leave === 'B' ? 'B' : 'A';
    var stay = leaveKey === 'A' ? b : a;
    // 남은 사업이 적용 대상이면, 이직한 사업의 자격이 그 사업으로 넘어가 계속 취업 상태가 된다
    var stayInsured = !!stay.insured;
    var oneSide = { eligible: false, reason: '' };
    if (stayInsured) {
      oneSide.reason = leaveKey + ' 사업만 그만두고 ' + stay.key + ' 사업에서 계속 근무하면 ' +
        '취업 상태이므로 실업으로 인정되지 않아 구직급여를 받을 수 없습니다(법 제40조①2호). ' +
        '남은 사업에서도 이직해야 수급자격을 판단합니다.';
    } else {
      oneSide.eligible = unemp.eligible;
      oneSide.reason = leaveKey + ' 사업에서 이직하고 ' + stay.key + ' 사업이 고용보험 적용 대상이 ' +
        '아니라면 실업 상태로 볼 수 있어 구직급여를 신청할 수 있습니다. 다만 남은 사업에서 일한 날과 ' +
        '소득은 실업인정일에 신고해야 하고, 그 날만큼 지급일수에서 빠집니다.';
    }

    var checks = [
      {
        label: '적용 기준 (' + year + '년)',
        detail: year === 2026
          ? '주 소정근로시간 15시간(월 60시간) 미만이면 원칙 제외'
          : '월 보수 ' + won(r.payLimit) + '원 미만이면 원칙 제외 (시행령안)',
        ok: true
      },
      { label: 'A 사업 적용', detail: a.reason, ok: a.insured },
      { label: 'B 사업 적용', detail: b.reason, ok: b.insured },
      { label: '피보험자격 취득', detail: decision.reason, ok: !!decision.name && decision.name !== '없음' },
      {
        label: '구직급여 수급 요건 (피보험단위기간 180일)',
        detail: '통산 ' + Math.max(0, Number(o.insuredDays) || 0) + '일' +
          ((Number(o.insuredDays) || 0) >= 180 ? ' — 충족' : ' — 180일 미만'),
        ok: (Number(o.insuredDays) || 0) >= 180
      },
      {
        label: '한쪽만 이직할 때',
        detail: oneSide.reason,
        ok: oneSide.eligible
      }
    ];

    var warnings = [];
    if (year === 2027) {
      warnings.push({
        label: '2027년 소득기준은 시행령안 값입니다',
        detail: '법은 2027. 1. 1.부터 적용 제외 기준을 소정근로시간에서 보수로 바꾸는 것만 확정했고' +
          '(법률 제21473호), 기준 금액 80만원은 2026. 7. 10. 입법예고된 시행령안 값입니다. ' +
          '2026-12-18 현재 공포 전이므로 시행령 확정 후 금액이 달라질 수 있습니다.'
      });
      warnings.push({
        label: '2027년 고용보험료율은 예정치입니다',
        detail: '실업급여 2.0%(근로자·사업주 각 1.0%)는 입법예고 단계입니다. 2026년은 1.8%(각 0.9%)로 확정되어 있습니다.'
      });
    }
    if (b.pay > 0 && !b.insured && !b.months3) {
      warnings.push({
        label: 'B 사업은 3개월이 지나면 달라집니다',
        detail: '지금은 적용 제외여도 같은 사업에서 3개월 이상 계속 근로하면 그때부터 고용보험에 가입됩니다' +
          '(법 제10조②2호). 3개월이 되는 시점의 신고 여부를 사업주와 확인하세요.'
      });
    }
    if (a.insured && b.insured && !decision.both) {
      warnings.push({
        label: '자격이 없는 사업에서 보험료가 빠지고 있다면',
        detail: '피보험자격은 ' + decision.name + ' 한 곳에만 생깁니다. 다른 사업 급여명세서에서 고용보험료가 ' +
          '공제되고 있다면 그 금액은 정정·반환 대상입니다(근로복지공단 확인).'
      });
    }

    var notes = [
      '두 사업에서 동시에 근무한 기간은 피보험기간에 두 번 더해지지 않습니다. 통산은 기간을 합쳐 세는 것이고, ' +
      '겹치는 기간을 두 배로 세지 않는다는 뜻입니다.',
      '구직급여는 2028. 1. 1. 전 이직자까지 종전 규정(평균임금 기준)으로 계산합니다(법률 제21473호 부칙 제3조). ' +
      '2028년 이후 이직자는 보수 기준으로 산정 방식이 바뀝니다.',
      '예술인·노무제공자(플랫폼) 계약이 섞여 있으면 근로자와 달리 모든 사업에서 피보험자격을 취득합니다' +
        '(법 제18조④, 시행령 제11조의2②③).'
    ];

    return {
      year: year,
      combined: combined,
      rateLabel: r.rateLabel,
      rate: r.rate,
      payLimit: r.payLimit,
      basis: r.basis,
      jobs: jobs,
      decision: decision,
      premium: { employee: employee, employer: employer, total: employee + employer, refund: refund },
      unemployment: unemp,
      oneSide: oneSide,
      leaveKey: leaveKey,
      checks: checks,
      warnings: warnings,
      notes: notes
    };
  }

  return { compute: compute, RULES: RULES };
});
