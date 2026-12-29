/* 도시가스사업법 과태료 계산 엔진 — 2026-12-29 기준.
   근거 (원문 대조, 2026-12-29):
     · 「도시가스사업법」 [시행 2026. 11. 27.] [법률 제21682호, 2026. 5. 26., 일부개정]
       제54조(과태료)
         ① 3천만원 이하 — 1호·2호·2호의2·2호의3·2호의4·3호~5호·5호의2~5호의6·6호~14호·16호·17호 (27개 호, 15호 삭제)
         ② 2천만원 이하 — 1호~8호·8호의2·9호 (10개 호)
         ③ 1천만원 이하 — 1호·1호의2·2호·2호의2·2호의3·3호·4호·4호의2·5호 (9개 호)
         ④ 500만원 이하 — 도시가스충전사업자 안전점검기록 미작성·보존 (1개 호)
         ⑤ 300만원 이하 — 1호(도시가스충전사업자 개선 권고 미이행)·2호(안전교육 미이수) (2개 호)
         ⑥ 200만원 이하 — 제28조의2 안전조치 미이행 (1개 호)
         ⑦ 산업통상부장관, 시·도지사 또는 시장·군수·구청장이 부과·징수
       합계 27+10+9+1+2+1 = 50개 호 = 별표 2 개별기준 50개 목.
       차기 [시행 2027. 1. 1.] [법률 제22159호, 2026. 12. 22., 타법개정]은 2026-12-29 기준 미시행.
     · 「도시가스사업법 시행령」 [시행 2026. 12. 1.] [대통령령 제36899호, 2026. 12. 1., 타법개정]
       제27조(과태료의 부과기준) 법 제54조에 따른 과태료의 부과기준은 별표 2와 같다.
       [별표 2] 과태료의 부과기준(제27조 관련, <개정 2025. 10. 1.>, flSeq 162761147 — 2026-12-29 현행)
         1. 일반기준
            가. 위반행위의 횟수에 따른 과태료의 가중된 부과기준은 최근 1년간 같은 위반행위로 과태료 부과처분을
               받은 경우에 적용한다. 이 경우 기간의 계산은 위반행위에 대하여 과태료 부과처분을 받은 날과
               그 처분 후 다시 같은 위반행위를 하여 적발된 날을 기준으로 한다.
            나. 가목에 따라 가중된 부과처분을 하는 경우 가중처분의 적용 차수는 그 위반행위 전 부과처분
               (가목에 따른 기간 내에 과태료 부과처분이 둘 이상 있었던 경우에는 높은 차수를 말한다) 차수의
               다음 차수로 한다. 다만, 적발된 날부터 소급하여 1년이 되는 날 전에 한 부과처분은 가중처분차수
               산정 대상에서 제외한다.
            다. 부과권자는 다음의 어느 하나에 해당하는 경우에는 제2호에 따른 과태료 금액의 2분의 1의
               범위에서 그 금액을 줄일 수 있다. 다만, 과태료를 체납하고 있는 위반행위자의 경우에는 그렇지 않다.
               1) 위반행위자가 「질서위반행위규제법 시행령」 제2조의2제1항 각 호의 어느 하나에 해당하는 경우
               2) 위반행위가 사소한 부주의나 오류로 인한 것으로 인정되는 경우
               3) 위반행위자가 법 위반상태를 시정하거나 해소하기 위하여 노력한 것이 인정되는 경우
               4) 그 밖에 위반행위의 정도, 위반행위의 동기와 그 결과 등을 고려하여 줄일 필요가 있다고
                  인정되는 경우
            라. 부과권자는 다음의 어느 하나에 해당하는 경우에는 제2호에 따른 과태료 금액의 2분의 1의
               범위에서 그 금액을 늘릴 수 있다. 다만, 법 제54조에 따른 과태료 금액의 상한을 넘을 수 없다.
               1) 위반의 내용·정도가 중대하여 소비자 등에게 미치는 피해가 크다고 인정되는 경우
               2) 법 위반상태의 기간이 6개월 이상인 경우
               3) 그 밖에 위반행위의 정도, 위반행위의 동기와 그 결과 등을 고려하여 가중할 필요가 있다고
                  인정되는 경우
            마. 위반행위가 둘 이상인 경우에는 그 중 가장 무거운 부과기준(무거운 부과기준이 같은 경우에는
               그 중 하나의 부과기준을 말한다)을 따르며, 이 경우 무거운 부과기준의 2분의 1까지 늘릴 수 있다.
               다만, 각 부과금액을 합한 금액을 넘을 수 없다.
         2. 개별기준 (단위: 만원) — 가.~우. 50개 목
            (금액은 아래 VIOLATIONS 배열에 목별로 그대로 옮겼다. 차수형 41개 목 + 단일 금액 포함 목 9개.)
     · 「질서위반행위규제법」 [시행 2026. 10. 2.] [법률 제21490호, 2026. 3. 24., 타법개정]
       제15조(시효 5년) · 제16조①(사전통지·의견제출 10일 이상) · 제17조①(서면 부과)
       · 제18조①(의견제출 기한 내 자진납부 감경, 시행령 제5조 100분의 20 범위 이내) · 제18조②(절차 종료)
       · 제19조①(제척기간 5년) · 제20조①(이의제기 60일) · 제21조①(법원 통보 14일 이내)
       · 제24조①(가산금 3%) · ②(중가산금 매 1개월 1천분의 12, 60개월 초과 금지) · ③(국세·지방세 체납처분의 예)
       · 제24조의3(징수유예등)
     · 「질서위반행위규제법 시행령」 [시행 2026. 6. 30.] [대통령령 제36452호] 제2조의2·제4조·제5조·제7조의2
     · 「국고금 관리법」 [시행 2026. 1. 2.] [법률 제21065호] 제47조① — 10원 미만의 끝수는 계산하지 아니함
     · 이 계산기는 참고값을 산정한다. 실제 부과액은 부과권자가 교부한 과태료 부과 고지서가 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcCityGasFine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    cutUnit: 10,                       // 10원 미만 끝수 계산하지 않음 — 국고금 관리법 제47조①
    cap1: 30000000,                    // 법 제54조① 3천만원 이하
    cap2: 20000000,                    // 법 제54조② 2천만원 이하
    cap3: 10000000,                    // 법 제54조③ 1천만원 이하
    cap4: 5000000,                     // 법 제54조④ 500만원 이하
    cap5: 3000000,                     // 법 제54조⑤ 300만원 이하
    cap6: 2000000,                     // 법 제54조⑥ 200만원 이하
    discMaxPct: 50,                    // 별표 2 일반기준 다목 2분의 1 범위 감경
    aggMaxPct: 50,                     // 별표 2 일반기준 라목 2분의 1 범위 가중
    aggBothMaxPct: 50,                 // 별표 2 일반기준 마목 둘 이상 위반 — 가장 무거운 기준의 2분의 1까지 (안내·참고표)
    selfPayPct: 20,                    // 자진납부 감경 20% 범위 이내 — 질서위반행위규제법 시행령 제5조
    opinionMinDays: 10,                // 사전통지 의견제출 기간 10일 이상 — 질서위반행위규제법 제16조①
    objectionDays: 60,                 // 이의제기 60일 — 질서위반행위규제법 제20조①
    courtNotifyDays: 14,               // 이의제기 받은 날부터 관할 법원 통보 14일 이내 — 제21조①
    lateRate: 0.03,                    // 가산금 100분의 3 — 제24조①
    midLateMonthlyRate: 0.012,         // 중가산금 1천분의 12(1.2%) — 제24조②
    midLateMaxMonths: 60,              // 중가산금 60개월 초과 금지 — 제24조②
    daysPerMonth: 30,                  // 중가산금 개월 환산 참고 기준(법령에 1개월 일수 명시 없음)
    maxOverdueDays: 36500,             // 입력 상한(100년) — 법령상 상한 아님
    repeatYears: 1,                    // 별표 2 일반기준 가목 — 최근 1년간
    longStateMonths: 6,                // 별표 2 일반기준 라목 2) 법 위반상태 기간 6개월 이상
    exclusionYears: 1,                 // 별표 2 일반기준 나목 단서 — 적발일부터 소급 1년이 되는 날 전 처분 제외
    prescriptionYears: 5               // 과태료 징수 시효 5년 — 질서위반행위규제법 제15조①
  };

  // 도시가스사업법 시행령 [별표 2] 과태료의 부과기준(제27조 관련, 개정 2025. 10. 1., flSeq 162761147)
  // 개별기준 가.~우. 50개 목. para 1~6 = 법 제54조①~⑥(상한 3,000만 / 2,000만 / 1,000만 / 500만 / 300만 / 200만원).
  // variants[].single = true 이면 별표 칸이 1차·2차·3차 구분 없이 합쳐진 단일 금액(차수 미적용)이다.
  // 세부 유형(1)/2))이 있는 목: 다(d1·d2) · 코(k1·k2) · 무(m1·m2) · 우(u1·u2).
  var VIOLATIONS = [
    { key: 'p_ga', letter: '가', ho: '1', para: 2, article: '법 제7조제1항~제3항',
      basis: '법 제54조 제2항 제1호', tiered: true, short: '승계자 신고 미이행·거짓',
      name: '승계자가 법 제7조제1항부터 제3항까지의 규정에 따른 신고를 하지 않거나 거짓으로 신고한 경우',
      variants: [{ key: 'v', label: '', amounts: [10000000, 12000000, 15000000] }] },
    { key: 'p_na', letter: '나', ho: '1', para: 3, article: '법 제10조의4제1항',
      basis: '법 제54조 제3항 제1호', tiered: true, short: '천연가스 수출입·반출입 사업 개시·휴업·폐업 신고 미이행·거짓',
      name: '법 제10조의4제1항에 따른 신고를 하지 않거나 거짓으로 신고한 경우',
      variants: [{ key: 'v', label: '', amounts: [5000000, 7000000, 10000000] }] },
    { key: 'p_da', letter: '다', ho: '1', para: 1, article: '법 제10조의5제2항·제3항·제5항',
      basis: '법 제54조 제1항 제1호', tiered: true, short: '천연가스 수출입·반출입 신고·변경신고 미이행·거짓',
      name: '법 제10조의5제2항·제3항 또는 제5항에 따른 신고 또는 변경신고를 하지 않거나 거짓으로 신고한 경우',
      variants: [
        { key: 'd1', label: '1) 자가소비용직수입자 또는 천연가스반출입업자', amounts: [15000000, 17000000, 20000000] },
        { key: 'd2', label: '2) 도시가스사업자인 천연가스수출입업자', single: true, amounts: [30000000, 30000000, 30000000] }
      ] },
    { key: 'p_ra', letter: '라', ho: '2', para: 1, article: '법 제10조의5제4항',
      basis: '법 제54조 제1항 제2호', tiered: true, short: '천연가스 수입 사전통보 미이행·거짓',
      name: '법 제10조의5제4항에 따른 사전통보를 하지 아니하거나 거짓으로 통보한 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_ma', letter: '마', ho: '2의2', para: 1, article: '법 제10조의10',
      basis: '법 제54조 제1항 제2호의2', tiered: true, short: '천연가스 비축 미이행',
      name: '법 제10조의10을 위반하여 천연가스를 비축하지 아니한 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_ba', letter: '바', ho: '1의2', para: 3, article: '법 제10조의12',
      basis: '법 제54조 제3항 제1호의2', tiered: true, short: '선박용천연가스사업 개시·휴업·폐업 신고 미이행·거짓',
      name: '법 제10조의12를 위반하여 신고를 하지 아니하거나 거짓으로 신고한 경우',
      variants: [{ key: 'v', label: '', amounts: [5000000, 7000000, 10000000] }] },
    { key: 'p_sa', letter: '사', ho: '2의3', para: 1, article: '법 제10조의13제1항',
      basis: '법 제54조 제1항 제2호의3', tiered: true, short: '선박용천연가스 수출입 신고·변경신고 미이행·거짓',
      name: '법 제10조의13제1항을 위반하여 신고 또는 변경신고를 하지 않거나 거짓으로 신고한 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 17000000, 20000000] }] },
    { key: 'p_ah', letter: '아', ho: '2의4', para: 1, article: '법 제10조의13제2항',
      basis: '법 제54조 제1항 제2호의4', tiered: true, short: '선박용천연가스 수입·수출 사전통보 미이행·거짓',
      name: '법 제10조의13제2항을 위반하여 사전통보를 하지 않거나 거짓으로 통보한 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_ja', letter: '자', ho: '3', para: 1, article: '법 제11조제2항 또는 제39조의2제2항',
      basis: '법 제54조 제1항 제3호', tiered: true, short: '가스공급시설 설치·변경공사 신고 미이행',
      name: '법 제11조제2항 또는 제39조의2제2항에 따른 신고 또는 변경신고를 하지 않고 가스공급시설의 설치공사 또는 변경공사를 한 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 17000000, 20000000] }] },
    { key: 'p_cha', letter: '차', ho: '4', para: 1, article: '법 제11조제2항 또는 제39조의2제2항',
      basis: '법 제54조 제1항 제4호', tiered: true, short: '거짓 신고 후 가스공급시설 설치·변경공사',
      name: '법 제11조제2항 또는 제39조의2제2항을 위반하여 거짓으로 신고 또는 변경신고를 하고 가스공급시설의 설치공사나 변경공사를 한 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 17000000, 20000000] }] },
    { key: 'p_ka', letter: '카', ho: '2', para: 3, article: '법 제11조제4항 후단',
      basis: '법 제54조 제3항 제2호', tiered: true, short: '시공자 공사 착수 통지 미이행',
      name: '시공자가 법 제11조제4항 후단에 따른 통지를 하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [5000000, 7000000, 10000000] }] },
    { key: 'p_ta', letter: '타', ho: '5', para: 1, article: '법 제11조의2',
      basis: '법 제54조 제1항 제5호', tiered: true, short: '비상공급시설 설치 후 미신고·거짓',
      name: '도시가스사업자가 법 제11조의2에 따른 비상공급시설을 설치한 후 이를 신고하지 아니하거나 거짓으로 신고한 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_pa', letter: '파', ho: '2', para: 2, article: '법 제12조제1항',
      basis: '법 제54조 제2항 제2호', tiered: true, short: '시공자 시공내용 미통보',
      name: '시공자가 법 제12조제1항을 위반하여 도시가스사업자에게 공사의 시공내용을 알려주지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [10000000, 12000000, 15000000] }] },
    { key: 'p_ha', letter: '하', ho: '3', para: 2, article: '법 제12조제1항',
      basis: '법 제54조 제2항 제3호', tiered: true, short: '도시가스사업자 검토결과 미통보',
      name: '도시가스사업자가 법 제12조제1항을 위반하여 시공자 및 도시가스를 사용하려는 자에게 시공할 내용에 대한 검토결과를 알려주지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [10000000, 12000000, 15000000] }] },
    { key: 'p_geo', letter: '거', ho: '4', para: 2, article: '법 제14조제1항',
      basis: '법 제54조 제2항 제4호', tiered: true, short: '시공기록 작성·보존 미이행·거짓',
      name: '시공자가 법 제14조제1항을 위반하여 시공기록등을 작성 또는 보존하지 않거나 거짓으로 작성한 경우',
      variants: [{ key: 'v', label: '', amounts: [10000000, 12000000, 15000000] }] },
    { key: 'p_neo', letter: '너', ho: '5', para: 2, article: '법 제14조제2항',
      basis: '법 제54조 제2항 제5호', tiered: true, short: '시공기록 사본 미제공',
      name: '시공자가 법 제14조제2항(법 제39조의5에서 준용하는 경우를 포함한다)을 위반하여 시공기록등의 사본을 도시가스사업자, 특정가스사용시설의 사용자 또는 도시가스사업자 외의 가스공급시설설치자에게 내주지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [10000000, 12000000, 15000000] }] },
    { key: 'p_deo', letter: '더', ho: '6', para: 2, article: '법 제14조제3항',
      basis: '법 제54조 제2항 제6호', tiered: true, short: '완공도면 사본 미제출',
      name: '도시가스사업자 또는 도시가스사업자 외의 가스공급시설설치자가 법 제14조제3항(법 제39조의5에서 준용하는 경우를 포함한다)을 위반하여 완공도면의 사본을 산업통상부장관 또는 시장·군수·구청장에게 제출하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [10000000, 12000000, 15000000] }] },
    { key: 'p_reo', letter: '러', ho: '7', para: 2, article: '법 제15조제3항',
      basis: '법 제54조 제2항 제7호', tiered: true, short: '책임감리 사항 미통보·거짓',
      name: '도시가스사업자 또는 도시가스사업자 외의 가스공급시설설치자가 법 제15조제3항(법 제39조의5에서 준용하는 경우를 포함한다)을 위반하여 책임감리에 관한 사항을 통보하지 않거나 거짓으로 통보한 경우',
      variants: [{ key: 'v', label: '', amounts: [10000000, 12000000, 15000000] }] },
    { key: 'p_meo', letter: '머', ho: '8', para: 2, article: '법 제16조제2항',
      basis: '법 제54조 제2항 제8호', tiered: true, short: '임시사용 가스공급시설 기간·방법 위반',
      name: '도시가스사업자가 법 제16조제2항을 위반하여 가스공급시설을 사용한 경우',
      variants: [{ key: 'v', label: '', amounts: [10000000, 12000000, 15000000] }] },
    { key: 'p_beo', letter: '버', ho: '5의2', para: 1, article: '법 제17조의2제4항',
      basis: '법 제54조 제1항 제5호의2', tiered: true, short: '가스공급시설 개선명령 미이행',
      name: '법 제17조의2제4항에 따른 가스공급시설 개선 등의 명령을 이행하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_seo', letter: '서', ho: '5의3', para: 1, article: '법 제17조의4제2항',
      basis: '법 제54조 제1항 제5호의3', tiered: true, short: '수행계획서 변경명령 미이행',
      name: '법 제17조의4제2항에 따른 수행계획서 변경 명령을 이행하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_eo', letter: '어', ho: '5의4', para: 1, article: '법 제17조의4제3항',
      basis: '법 제54조 제1항 제5호의4', tiered: true, short: '수행계획서 이행 결과 미작성·보존',
      name: '법 제17조의4제3항에 따른 수행계획서 이행 결과를 작성·보존하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 17000000, 20000000] }] },
    { key: 'p_jeo', letter: '저', ho: '5의5', para: 1, article: '법 제17조의4제4항',
      basis: '법 제54조 제1항 제5호의5', tiered: true, short: '수행계획서 관련 보고 미이행',
      name: '법 제17조의4제4항에 따른 보고를 하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 17000000, 20000000] }] },
    { key: 'p_cheo', letter: '처', ho: '5의6', para: 1, article: '법 제17조의4제6항',
      basis: '법 제54조 제1항 제5호의6', tiered: true, short: '법 제17조의4⑥ 명령 미이행',
      name: '법 제17조의4제6항에 따른 명령을 이행하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_keo', letter: '커', ho: '6', para: 1, article: '법 제18조제1항',
      basis: '법 제54조 제1항 제6호', tiered: true, short: '일반도시가스사업자 법 제18조① 위반',
      name: '일반도시가스사업자가 법 제18조제1항을 위반한 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 17000000, 20000000] }] },
    { key: 'p_teo', letter: '터', ho: '7', para: 1, article: '법 제18조제2항 및 제39조의4',
      basis: '법 제54조 제1항 제7호', tiered: true, short: '가스 공급계획·수급계획 미작성·미제출',
      name: '도시가스사업자 또는 자가소비용직수입자가 법 제18조제2항 및 제39조의4에 따른 가스의 공급계획이나 수급계획을 작성하지 않거나 제출하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 17000000, 20000000] }] },
    { key: 'p_peo', letter: '퍼', ho: '7의2', para: 1, article: '법 제18조제3항',
      basis: '법 제54조 제1항 제7호의2', tiered: true, short: '나프타부생가스·바이오가스 공급계획 미작성·미제출',
      name: '나프타부생가스·바이오가스제조사업자가 법 제18조제3항을 위반하여 가스의 공급계획을 작성하지 않거나 제출하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 17000000, 20000000] }] },
    { key: 'p_heo', letter: '허', ho: '8', para: 1, article: '법 제18조제4항',
      basis: '법 제54조 제1항 제8호', tiered: true, short: '법 제18조④ 보고 미이행·거짓',
      name: '도시가스사업자가 법 제18조제4항에 따른 보고를 하지 않거나 거짓으로 보고한 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 17000000, 20000000] }] },
    { key: 'p_go', letter: '고', ho: '1', para: 5, article: '법 제19조의4제2항',
      basis: '법 제54조 제5항 제1호', tiered: true, short: '도시가스충전사업자 시설 개선 권고 미이행',
      name: '도시가스충전사업자가 법 제19조의4제2항을 위반하여 시설을 개선하도록 권고하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [1500000, 2000000, 3000000] }] },
    { key: 'p_no', letter: '노', ho: '1', para: 4, article: '법 제19조의4제3항',
      basis: '법 제54조 제4항', tiered: true, short: '도시가스충전사업자 안전점검기록 미작성·보존',
      name: '도시가스충전사업자가 법 제19조의4제3항에 따른 안전점검기록을 작성·보존하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [2500000, 3500000, 5000000] }] },
    { key: 'p_do', letter: '도', ho: '9', para: 1, article: '법 제20조제6항',
      basis: '법 제54조 제1항 제9호', tiered: true, short: '시·도지사 조치명령 미이행',
      name: '일반도시가스사업자가 법 제20조제6항에 따른 시·도지사의 조치명령을 이행하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_ro', letter: '로', ho: '2의2', para: 3, article: '법 제20조제8항',
      basis: '법 제54조 제3항 제2호의2', tiered: true, short: '법 제20조⑧ 자료 미제출·거짓',
      name: '일반도시가스사업자가 법 제20조제8항에 따른 자료를 제출하지 않거나 거짓으로 제출한 경우',
      variants: [{ key: 'v', label: '', amounts: [5000000, 6000000, 7500000] }] },
    { key: 'p_mo', letter: '모', ho: '2의3', para: 3, article: '법 제20조의2',
      basis: '법 제54조 제3항 제2호의3', tiered: true, short: '공급규정 미비치·열람 미제공',
      name: '법 제20조의2를 위반하여 공급규정을 비치하지 않거나 가스사용자의 요구가 있음에도 공급규정의 사본을 교부하여 열람할 수 있게 하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [5000000, 7000000, 10000000] }] },
    { key: 'p_bo', letter: '보', ho: '10', para: 1, article: '법 제21조',
      basis: '법 제54조 제1항 제10호', tiered: true, short: '가스공급량 측정 적정성 확보의무 미이행',
      name: '일반도시가스사업자가 법 제21조를 위반하여 가스공급량 측정의 적정성 확보의무를 이행하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_so', letter: '소', ho: '3', para: 3, article: '법 제21조제3항',
      basis: '법 제54조 제3항 제3호', tiered: true, short: '법 제21조③ 보고 미이행·거짓 또는 검사 거부·방해·기피',
      name: '법 제21조제3항에 따른 보고를 하지 않거나 거짓으로 보고를 한 경우 또는 검사를 거부·방해·기피한 경우',
      variants: [{ key: 'v', label: '', amounts: [5000000, 7000000, 10000000] }] },
    { key: 'p_o', letter: '오', ho: '4', para: 3, article: '법 제21조제5항',
      basis: '법 제54조 제3항 제4호', tiered: true, short: '가스공급량 측정 시정명령 미응',
      name: '일반도시가스사업자가 법 제21조제5항에 따른 시정명령에 응하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [5000000, 7000000, 10000000] }] },
    { key: 'p_jo', letter: '조', ho: '11', para: 1, article: '법 제26조제1항',
      basis: '법 제54조 제1항 제11호', tiered: true, short: '안전관리규정 미제출',
      name: '도시가스사업자 또는 도시가스사업자 외의 가스공급시설설치자가 법 제26조제1항(법 제39조의5에서 준용하는 경우를 포함한다)에 따른 안전관리규정을 제출하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_cho', letter: '초', ho: '12', para: 1, article: '법 제26조제3항',
      basis: '법 제54조 제1항 제12호', tiered: true, short: '안전관리규정 변경명령 미이행',
      name: '도시가스사업자 또는 도시가스사업자 외의 가스공급시설설치자가 법 제26조제3항(법 제39조의5에서 준용하는 경우를 포함한다)에 따른 안전관리규정의 변경명령을 이행하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_ko', letter: '코', ho: '13', para: 1, article: '법 제26조제4항',
      basis: '법 제54조 제1항 제13호', tiered: true, short: '안전관리규정 미준수·기록 미작성·거짓',
      name: '법 제26조제4항(법 제39조의5에서 준용하는 경우를 포함한다)에 따른 안전관리규정을 지키지 않거나 그 실시 기록을 작성 또는 보존하지 않거나 거짓으로 작성한 경우',
      variants: [
        { key: 'k1', label: '1) 도시가스사업자·안전관리업무 대행자 또는 가스공급시설설치자', amounts: [15000000, 17000000, 20000000] },
        { key: 'k2', label: '2) 도시가스사업자 등의 종사자', single: true, amounts: [3000000, 3000000, 3000000] }
      ] },
    { key: 'p_to', letter: '토', ho: '13의2', para: 1, article: '법 제26조제5항',
      basis: '법 제54조 제1항 제13호의2', tiered: true, short: '안전관리규정 확인 거부·방해·기피',
      name: '법 제26조제5항(법 제39조의5에서 준용하는 경우를 포함한다)에 따른 확인을 거부·방해 또는 기피한 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_po', letter: '포', ho: '4의2', para: 3, article: '법 제28조제3항',
      basis: '법 제54조 제3항 제4호의2', tiered: true, short: '안전관리업무 대행자 자료 미제출·거짓',
      name: '가스사용시설 안전관리업무 대행자가 법 제28조제3항에 따른 자료를 제출하지 않거나 거짓으로 제출한 경우',
      variants: [{ key: 'v', label: '', amounts: [5000000, 6000000, 7500000] }] },
    { key: 'p_ho', letter: '호', ho: '6', para: 6, article: '법 제28조의2',
      basis: '법 제54조 제6항', tiered: false, short: 'LPG→도시가스 변경 안전조치 미이행(법 제28조의2)',
      name: '일반도시가스사업자, 시공자 또는 가스사용자가 법 제28조의2에 따른 안전조치를 하지 않은 경우',
      variants: [{ key: 'v', label: '', single: true, amounts: [2000000, 2000000, 2000000] }] },
    { key: 'p_gu', letter: '구', ho: '13의3', para: 1, article: '법 제28조의3제1항',
      basis: '법 제54조 제1항 제13호의3', tiered: true, short: '건축물 공사 시행자 공사계획 미통보',
      name: '건축물 공사의 시행자가 법 제28조의3제1항을 위반하여 도시가스사업자에게 공사계획을 알려주지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [15000000, 22000000, 30000000] }] },
    { key: 'p_nu', letter: '누', ho: '8의2', para: 2, article: '법 제28조의3제2항',
      basis: '법 제54조 제2항 제8호의2', tiered: true, short: '건축물 공사 시행자·사업자 안전조치 미이행',
      name: '도시가스사업자 또는 시행자가 법 제28조의3제2항에 따른 안전조치를 하지 않은 경우',
      variants: [{ key: 'v', label: '', amounts: [10000000, 15000000, 20000000] }] },
    { key: 'p_du', letter: '두', ho: '14', para: 1, article: '법 제29조제3항',
      basis: '법 제54조 제1항 제14호', tiered: true, short: '안전관리자 직무대행자(대리자) 미지정',
      name: '법 제29조제3항(법 제39조의5에서 준용하는 경우를 포함한다)을 위반한 경우',
      variants: [{ key: 'v', label: '', amounts: [10000000, 15000000, 20000000] }] },
    { key: 'p_ru', letter: '루', ho: '2', para: 5, article: '법 제30조제1항',
      basis: '법 제54조 제5항 제2호', tiered: false, short: '안전교육 미이수',
      name: '법 제30조제1항(법 제39조의5에서 준용하는 경우를 포함한다)을 위반하여 안전교육을 받지 않은 경우',
      variants: [{ key: 'v', label: '', single: true, amounts: [1500000, 1500000, 1500000] }] },
    { key: 'p_mu', letter: '무', ho: '16', para: 1, article: '법 제30조제2항',
      basis: '법 제54조 제1항 제16호', tiered: true, short: '안전교육 미실시',
      name: '법 제30조제2항(법 제39조의5에서 준용하는 경우를 포함한다)에 따른 안전교육을 받게 하지 않은 경우',
      variants: [
        { key: 'm1', label: '1) 도시가스사업자 또는 도시가스사업자 외의 가스공급시설설치자', single: true, amounts: [10000000, 10000000, 10000000] },
        { key: 'm2', label: '2) 시공자 또는 특정가스사용시설의 사용자', single: true, amounts: [7000000, 7000000, 7000000] }
      ] },
    { key: 'p_bu', letter: '부', ho: '5', para: 3, article: '법 제30조의5제2항',
      basis: '법 제54조 제3항 제5호', tiered: false, short: '굴착공사 안전조치 협의서 미작성·거짓',
      name: '법 제30조의5제2항(법 제39조의5에서 준용하는 경우를 포함한다)에 따른 협의서를 작성하지 않거나 거짓으로 작성한 경우',
      variants: [{ key: 'v', label: '', single: true, amounts: [8000000, 8000000, 8000000] }] },
    { key: 'p_su', letter: '수', ho: '9', para: 2, article: '법 제41조제3항',
      basis: '법 제54조 제2항 제9호', tiered: true, short: '사고발생 사실 한국가스안전공사 미통보·거짓',
      name: '도시가스사업자 또는 도시가스사업자 외의 가스공급시설설치자가 법 제41조제3항(법 제39조의5에서 준용하는 경우를 포함한다)을 위반하여 사고발생 사실을 한국가스안전공사에 통보하지 않거나 거짓으로 통보한 경우',
      variants: [{ key: 'v', label: '', amounts: [10000000, 12000000, 15000000] }] },
    { key: 'p_u', letter: '우', ho: '17', para: 1, article: '법 제43조제1항',
      basis: '법 제54조 제1항 제17호', tiered: true, short: '보험 미가입',
      name: '법 제43조제1항(법 제39조의5에서 준용하는 경우를 포함한다)을 위반하여 보험에 가입하지 않은 경우',
      variants: [
        { key: 'u1', label: '1) 도시가스사업자 또는 도시가스사업자 외의 가스공급시설설치자', single: true, amounts: [20000000, 20000000, 20000000] },
        { key: 'u2', label: '2) 특정가스사용시설의 사용자 또는 시공자', single: true, amounts: [5000000, 5000000, 5000000] }
      ] }
  ];

  var ROUNDS = [
    { key: '1', label: '1차 위반' },
    { key: '2', label: '2차 위반' },
    { key: '3', label: '3차 이상 위반' }
  ];
  var ADJUST_TYPES = [
    { key: 'none', label: '조정 없음' },
    { key: 'discount', label: '감경 — 다목 (0~50%, 2분의 1 범위)' },
    { key: 'aggravate', label: '가중 — 라목 (0~50%, 법 제54조 상한 내)' }
  ];
  var GENERAL_PCTS = [0, 10, 20, 25, 30, 40, 50];
  var AGG_PCTS = [0, 10, 20, 25, 30, 40, 50];
  var BOTH_PCTS = [0, 10, 20, 25, 30, 40, 50];
  var LATE_DAYS = [30, 90, 180, 365, 730, 1800, 2000];
  var PARA_LABELS = { 1: '법 제54조①', 2: '법 제54조②', 3: '법 제54조③', 4: '법 제54조④', 5: '법 제54조⑤', 6: '법 제54조⑥' };
  var CAP_TEXT = { 1: '3,000만원 이하', 2: '2,000만원 이하', 3: '1,000만원 이하', 4: '500만원 이하', 5: '300만원 이하', 6: '200만원 이하' };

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
  function findKey(list, key) {
    for (var i = 0; i < list.length; i++) if (list[i].key === key) return list[i];
    return null;
  }
  function truthy(v) { return v === true || v === 'true' || v === 1 || v === '1' || v === 'on'; }
  function capOf(p) {
    if (p === 1) return RULES.cap1;
    if (p === 2) return RULES.cap2;
    if (p === 3) return RULES.cap3;
    if (p === 4) return RULES.cap4;
    if (p === 5) return RULES.cap5;
    return RULES.cap6;
  }
  function isSingleVar(vr) { return !!vr.single; }

  function lists() {
    return {
      violations: VIOLATIONS.map(function (v) {
        return {
          key: v.key, letter: v.letter, ho: v.ho, para: v.para, article: v.article, basis: v.basis,
          tiered: v.tiered, short: v.short, name: v.name, cap: capOf(v.para),
          variants: v.variants.map(function (vr) {
            return { key: vr.key, label: vr.label, single: !!vr.single, amounts: vr.amounts.slice() };
          })
        };
      }),
      rounds: ROUNDS.map(function (r) { return { key: r.key, label: r.label }; }),
      adjustTypes: ADJUST_TYPES.map(function (d) { return { key: d.key, label: d.label }; }),
      generalPcts: GENERAL_PCTS.slice(),
      aggPcts: AGG_PCTS.slice(),
      bothPcts: BOTH_PCTS.slice(),
      lateDays: LATE_DAYS.slice(),
      selfPayPct: RULES.selfPayPct,
      discMaxPct: RULES.discMaxPct,
      aggMaxPct: RULES.aggMaxPct,
      aggBothMaxPct: RULES.aggBothMaxPct,
      repeatYears: RULES.repeatYears,
      longStateMonths: RULES.longStateMonths,
      exclusionYears: RULES.exclusionYears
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

  // signedPct: 감경 −x, 가중 +x. 10원 미만 절사 → 법정 상한 → (선택) 자진납부 20% 감경.
  function calcAmount(base, cap, signedPct, selfPay) {
    var raw = base * (1 + signedPct / 100);
    var preCap = floor10(raw);
    var capped = preCap > cap;
    var afterAdj = capped ? cap : preCap;
    var finalAmount = selfPay ? floor10(afterAdj * (1 - RULES.selfPayPct / 100)) : afterAdj;
    return { raw: raw, preCap: preCap, capped: capped, afterAdj: afterAdj, finalAmount: finalAmount };
  }

  function compute(inp) {
    inp = inp || {};
    var errors = [];

    var vKey = inp.violation == null || inp.violation === '' ? 'p_da' : String(inp.violation);
    var violation = findKey(VIOLATIONS, vKey);
    if (!violation) {
      errors.push('위반행위를 선택하세요. (시행령 별표 2 개별기준 항목)');
      violation = findKey(VIOLATIONS, 'p_da');
    }

    var variantKey = inp.variant == null ? '' : String(inp.variant).trim();
    var variant = null;
    for (var vi0 = 0; vi0 < violation.variants.length; vi0++) {
      if (violation.variants[vi0].key === variantKey) { variant = violation.variants[vi0]; break; }
    }
    if (!variant) {
      if (variantKey !== '' && variantKey !== 'v' && violation.variants.length > 1) {
        // 알 수 없는 세부 유형은 첫 구간으로 계산하되 오류로 알린다.
        errors.push('세부 유형을 선택하세요. (유형별 구분 — 다·코·무·우)');
      }
      variant = violation.variants[0];
    }

    var single = isSingleVar(variant);
    var isTiered = violation.tiered && !single;

    var roundKey = inp.round == null || inp.round === '' ? '1' : String(inp.round).trim();
    if (roundKey !== '1' && roundKey !== '2' && roundKey !== '3') {
      errors.push('위반 차수를 선택하세요. (1차 · 2차 · 3차 이상)');
      roundKey = '1';
    }
    var roundIdx = Number(roundKey) - 1;

    var pctIn = n(inp.adjustPct);
    var aTypeRaw = inp.adjustType;
    if (aTypeRaw == null || aTypeRaw === '') aTypeRaw = pctIn > 0 ? 'discount' : 'none';
    var aType = String(aTypeRaw).trim();
    if (aType !== 'none' && aType !== 'discount' && aType !== 'aggravate') {
      errors.push('조정 유형을 선택하세요. (없음 · 감경 · 가중)');
      aType = 'none';
    }

    if (pctIn < 0) {
      errors.push('조정률은 0% 이상으로 입력하세요.');
    } else if (aType === 'discount' && pctIn > RULES.discMaxPct) {
      errors.push('감경(다목)은 0%에서 50% 사이로 입력하세요. (별표 2 일반기준 다목의 2분의 1 범위)');
    } else if (aType === 'aggravate' && pctIn > RULES.aggMaxPct) {
      errors.push('가중(라목)은 0%에서 50% 사이로 입력하세요. (별표 2 일반기준 라목의 2분의 1 범위)');
    }
    var adjustPct = aType === 'none' ? 0 : pctIn;

    var rawOverdue = n(inp.overdueDays);
    if (rawOverdue < 0 || Math.abs(rawOverdue - Math.round(rawOverdue)) > 1e-9) {
      errors.push('연체일수는 0 이상의 정수로 입력하세요.');
    } else if (rawOverdue > RULES.maxOverdueDays) {
      errors.push('연체일수는 36,500일(100년) 이하로 입력하세요.');
    }
    var overdueDays = Math.round(rawOverdue);

    var preNoticeStr = inp.preNoticeDate == null || inp.preNoticeDate === '' ? '2026-12-01' : String(inp.preNoticeDate);
    var preNotice = parseDate(preNoticeStr);
    if (!preNotice) errors.push('사전통지일을 YYYY-MM-DD 형식으로 입력하세요.');
    var noticeStr = inp.noticeDate == null || inp.noticeDate === '' ? '2026-12-28' : String(inp.noticeDate);
    var notice = parseDate(noticeStr);
    if (!notice) errors.push('과태료 부과 통지일을 YYYY-MM-DD 형식으로 입력하세요.');

    if (errors.length) return { ok: false, errors: errors };

    var delinquent = truthy(inp.delinquent);
    var selfPay = truthy(inp.selfPay);

    var effRoundIdx = isTiered ? roundIdx : 0;
    var baseAmount = variant.amounts[effRoundIdx];
    var capAmount = capOf(violation.para);
    var variantCount = violation.variants.length;

    // 별표 2 일반기준 다목 단서: 과태료를 체납하고 있는 위반행위자는 감경할 수 없다.
    // 라목 가중에는 체납 제한이 없다.
    var effectivePct = adjustPct;
    var discountBlocked = false;
    if (aType === 'discount' && delinquent && adjustPct > 0) {
      effectivePct = 0;
      discountBlocked = true;
    }
    var signedPct = aType === 'discount' ? -effectivePct : (aType === 'aggravate' ? effectivePct : 0);
    var signedInputPct = aType === 'discount' ? -adjustPct : (aType === 'aggravate' ? adjustPct : 0);

    var r1 = calcAmount(baseAmount, capAmount, signedPct, selfPay);
    var adjustedAmount = r1.raw;
    var preCapAmount = r1.preCap;
    var capApplied = r1.capped;
    var afterAdjust = r1.afterAdj;
    var finalCharge = r1.finalAmount;
    var selfPayAmount = afterAdjust - finalCharge;
    var floorCutRaw = Math.round((adjustedAmount - preCapAmount) * 100) / 100;
    var floorCut = floorCutRaw >= 0.01 ? floorCutRaw : 0;

    // 체납가산금 — 질서위반행위규제법 제24조 (가산금 3% + 중가산금 월 1.2% · 60개월 상한)
    var overdueIgnoredBySelfPay = selfPay && overdueDays > 0;
    var overdueDaysEff = Math.min(overdueDays, RULES.midLateMaxMonths * RULES.daysPerMonth);
    var monthsRaw = Math.floor(overdueDays / RULES.daysPerMonth);
    var midMonths = Math.min(RULES.midLateMaxMonths, monthsRaw);
    var overdueDaysCapped = monthsRaw > RULES.midLateMaxMonths;
    var baseLate = 0, midLate = 0, late = 0, dueTotal = finalCharge, lateRatePct = 0;
    if (overdueDays > 0 && !selfPay) {
      baseLate = floor10(finalCharge * RULES.lateRate);
      midLate = floor10(finalCharge * RULES.midLateMonthlyRate * midMonths);
      late = baseLate + midLate;
      dueTotal = finalCharge + late;
      lateRatePct = finalCharge > 0 ? Math.round(late / finalCharge * 10000) / 100 : 0;
    }

    // 기한 — 질서위반행위규제법 제16조①·제20조①·제21조①
    var opinionDeadline = addDays(preNotice, RULES.opinionMinDays);
    var objectionDeadline = addDays(notice, RULES.objectionDays);
    var courtNotifyDeadline = addDays(objectionDeadline, RULES.courtNotifyDays);

    // 표 1: 차수 비교 (단일 정액은 1·2·3차 금액이 같음 — 차수 미적용)
    var roundTable = [];
    for (var ri = 0; ri < ROUNDS.length; ri++) {
      var rBase = variant.amounts[ri];
      var rr = calcAmount(rBase, capAmount, signedPct, selfPay);
      roundTable.push({
        key: ROUNDS[ri].key, label: ROUNDS[ri].label, baseAmount: rBase,
        finalAmount: rr.finalAmount, capped: rr.capped, selected: ri === effRoundIdx
      });
    }

    // 표 2: 다목 감경 시나리오 (0~50%)
    var generalTable = [];
    for (var gi = 0; gi < GENERAL_PCTS.length; gi++) {
      var gp = GENERAL_PCTS[gi];
      var gBlocked = delinquent && gp > 0;
      var gEff = gBlocked ? 0 : gp;
      var gr = calcAmount(baseAmount, capAmount, -gEff, selfPay);
      generalTable.push({
        pct: gp, effectivePct: gEff, blocked: gBlocked, preCap: gr.preCap,
        capped: gr.capped, finalAmount: gr.finalAmount,
        selected: aType === 'discount' && gp === adjustPct
      });
    }

    // 표 3: 라목 가중 시나리오 (0~50%) — 체납 중에도 가능, 법 제54조 상한 적용
    var aggTable = [];
    for (var ai = 0; ai < AGG_PCTS.length; ai++) {
      var ap = AGG_PCTS[ai];
      var ar = calcAmount(baseAmount, capAmount, ap, selfPay);
      aggTable.push({
        pct: ap, preCap: ar.preCap, capped: ar.capped, finalAmount: ar.finalAmount,
        selected: aType === 'aggravate' && ap === adjustPct
      });
    }

    // 표 4: 같은 구분(법 제54조 ①~⑥)의 금액 구간별 +50% 가중 시 상한 비교
    var tierBases = [];
    for (var vii = 0; vii < VIOLATIONS.length; vii++) {
      if (VIOLATIONS[vii].para !== violation.para) continue;
      for (var vj = 0; vj < VIOLATIONS[vii].variants.length; vj++) {
        var vam = VIOLATIONS[vii].variants[vj].amounts;
        for (var k = 0; k < 3; k++) {
          if (vam[k] > 0 && tierBases.indexOf(vam[k]) < 0) tierBases.push(vam[k]);
        }
      }
    }
    tierBases.sort(function (a, b) { return a - b; });
    var capTable = tierBases.map(function (amt) {
      var cr = calcAmount(amt, capAmount, 50, false);
      return {
        label: comma(amt / 10000) + '만원 구간', amount: amt, cap: capAmount,
        agg50PreCap: cr.preCap, agg50Final: cr.finalAmount, capped: cr.capped,
        selected: amt === baseAmount
      };
    });

    // 표 5: 자진납부 감경 적용 비교
    var selfNone = calcAmount(baseAmount, capAmount, signedPct, false);
    var selfYes = calcAmount(baseAmount, capAmount, signedPct, true);
    var selfTable = [
      { key: 'none', label: '일반 부과 (자진납부 감경 없음)', pct: 0,
        amount: selfNone.afterAdj, discount: 0, finalAmount: selfNone.finalAmount, selected: !selfPay },
      { key: 'self', label: '의견제출 기한 내 자진납부 — 20% 감경', pct: RULES.selfPayPct,
        amount: selfYes.afterAdj, discount: selfYes.afterAdj - selfYes.finalAmount,
        finalAmount: selfYes.finalAmount, selected: selfPay }
    ];

    // 표 6: 위반행위 전체 비교표 (별표 2 50개 목 · 세부 유형 4개 목 추가 포함 54행)
    var allTable = [];
    for (var va = 0; va < VIOLATIONS.length; va++) {
      var vv = VIOLATIONS[va];
      for (var vb = 0; vb < vv.variants.length; vb++) {
        var vr0 = vv.variants[vb];
        allTable.push({
          key: vv.key, letter: vv.letter, ho: vv.ho, para: vv.para, short: vv.short, basis: vv.basis,
          article: vv.article, tiered: vv.tiered && !vr0.single, single: !!vr0.single, cap: capOf(vv.para),
          variantKey: vr0.key, variantLabel: vr0.label,
          amounts: vr0.amounts.slice(),
          selected: vv.key === violation.key && vr0.key === variant.key
        });
      }
    }

    // 표 7: 체납가산금 민감도 (현재 최종 과태료 기준)
    var lateTable = [];
    for (var li = 0; li < LATE_DAYS.length; li++) {
      var ld = LATE_DAYS[li];
      var mM = Math.min(RULES.midLateMaxMonths, Math.floor(ld / RULES.daysPerMonth));
      var lBase = finalCharge > 0 ? floor10(finalCharge * RULES.lateRate) : 0;
      var lMid = finalCharge > 0 ? floor10(finalCharge * RULES.midLateMonthlyRate * mM) : 0;
      lateTable.push({
        days: ld, months: mM, baseLate: lBase, midLate: lMid, late: lBase + lMid,
        dueTotal: finalCharge + lBase + lMid,
        capped: Math.floor(ld / RULES.daysPerMonth) > RULES.midLateMaxMonths,
        selected: overdueDays === ld && !selfPay
      });
    }

    // 표 8: 불복·의견제출 기한
    var dueTable = [
      { key: 'pre', label: '사전통지일', date: iso(preNotice), basis: '의견제출 기회를 주기 위한 사전통지 (질서위반행위규제법 제16조①)', hi: false },
      { key: 'opinion', label: '의견제출·자진납부 감경 기한', date: iso(opinionDeadline),
        basis: '사전통지일 + 10일 이상 (제16조①) · 이 기한 내 자진납부 시 20% 범위 감경 (제18조①·시행령 제5조)', hi: true },
      { key: 'notice', label: '과태료 부과 통지일 (고지서 받은 날)', date: iso(notice),
        basis: '의견제출 절차를 마친 후 서면 부과 (제17조①)', hi: false },
      { key: 'objection', label: '이의제기 기한', date: iso(objectionDeadline),
        basis: '통지를 받은 날부터 60일 이내 서면 이의제기 — 이의제기 시 부과처분 효력 상실 (제20조①·②)', hi: true },
      { key: 'court', label: '관할 법원 통보 (이의제기 기한일에 이의제기한 경우 참고)', date: iso(courtNotifyDeadline),
        basis: '이의제기를 받은 날부터 14일 이내 관할 법원에 통보 (제21조①)', hi: false },
      { key: 'due', label: '납부기한', date: '',
        basis: '고지서에 적힌 납부기한 (질서위반행위규제법에 일수 규정 없음 — 시행령 제4조 제4호)', hi: false },
      { key: 'late', label: '가산금 기산일', date: '',
        basis: '납부기한을 경과한 날부터 — 가산금 3% + 중가산금 매 1개월 1.2%·60개월 상한 (제24조①·②)', hi: false }
    ];

    // 표 9: 둘 이상 위반 병과(별표 2 일반기준 마목) 참고 — 가장 무거운 부과기준 + 1/2 가중, 법 상한·각 부과금액 합계 한도.
    //        합계 한도는 함께 적발된 다른 위반의 금액에 따라 달라지므로, 같은 금액의 위반 1건이 함께 적발됐다고 가정한 참고값이다.
    var siblingLimit = baseAmount * 2;
    var bothTable = [];
    for (var bi = 0; bi < BOTH_PCTS.length; bi++) {
      var bp = BOTH_PCTS[bi];
      var br = calcAmount(baseAmount, capAmount, bp, false);
      var afterCapB = br.capped ? capAmount : br.preCap;
      var limitApplied = afterCapB > siblingLimit;
      bothTable.push({
        pct: bp, base: baseAmount, limit: siblingLimit, adjusted: br.preCap, cap: capAmount,
        capped: br.capped, limitApplied: limitApplied,
        finalAmount: limitApplied ? siblingLimit : afterCapB,
        selected: aType === 'aggravate' && bp === adjustPct
      });
    }

    var out = {
      ok: true,
      violation: violation.key,
      letter: violation.letter,
      ho: violation.ho,
      para: violation.para,
      paraLabel: PARA_LABELS[violation.para],
      capLabel: CAP_TEXT[violation.para],
      tiered: isTiered,
      single: single,
      variant: variant.key,
      variantLabel: variant.label,
      variantCount: variantCount,
      vioShort: violation.short,
      vioName: violation.name,
      vioBasis: violation.basis,
      vioArticle: violation.article,
      capAmount: capAmount,
      round: roundKey,
      roundLabel: isTiered ? ROUNDS[roundIdx].label : '차수 미적용 (단일 정액)',
      repeatYears: RULES.repeatYears,
      longStateMonths: RULES.longStateMonths,
      exclusionYears: RULES.exclusionYears,
      baseAmount: baseAmount,
      adjustType: aType,
      adjustPct: adjustPct,
      signedInputPct: signedInputPct,
      maxPct: aType === 'discount' ? RULES.discMaxPct : (aType === 'aggravate' ? RULES.aggMaxPct : 0),
      effectivePct: effectivePct,
      signedPct: signedPct,
      delinquent: delinquent,
      discountBlocked: discountBlocked,
      selfPay: selfPay,
      selfPayPct: RULES.selfPayPct,
      adjustedAmount: adjustedAmount,
      preCapAmount: preCapAmount,
      capApplied: capApplied,
      afterAdjust: afterAdjust,
      selfPayAmount: selfPayAmount,
      finalCharge: finalCharge,
      floorCut: floorCut,
      overdueDays: overdueDays,
      overdueDaysEff: overdueDaysEff,
      overdueDaysCapped: overdueDaysCapped,
      overdueIgnoredBySelfPay: overdueIgnoredBySelfPay,
      midMonths: selfPay ? 0 : midMonths,
      baseLate: baseLate,
      midLate: midLate,
      late: late,
      lateRatePct: lateRatePct,
      dueTotal: dueTotal,
      preNoticeDate: iso(preNotice),
      opinionDeadline: iso(opinionDeadline),
      noticeDate: iso(notice),
      objectionDeadline: iso(objectionDeadline),
      courtNotifyDeadline: iso(courtNotifyDeadline),
      // 표
      roundTable: roundTable,
      generalTable: generalTable,
      aggTable: aggTable,
      capTable: capTable,
      selfTable: selfTable,
      allTable: allTable,
      lateTable: lateTable,
      dueTable: dueTable,
      bothTable: bothTable
    };
    out.tableNotes = {
      checksCaption: '적용 기준 판정 — 「도시가스사업법」 제54조·시행령 제27조·별표 2(개정 2025. 10. 1.) · 질서위반행위규제법 제16조~제24조·시행령 제5조 · 국고금 관리법 제47조① (2026-12-29 원문 대조)',
      roundCaption: isTiered
        ? '도시가스사업법 시행령 별표 2 — 1차·2차·3차 이상 위반 금액 비교 ('
          + violation.letter + (variant.label ? '. ' + variant.label : '') + ' · 현재 조정 ' + (signedPct === 0 ? '0%' : (signedPct < 0 ? '감경 ' : '가중 ') + Math.abs(signedPct) + '%')
          + (selfPay ? ' · 자진납부 20% 감경' : '') + ' 반영 · ' + PARA_LABELS[violation.para] + ' 상한 ' + comma(capAmount) + '원)'
        : '도시가스사업법 시행령 별표 2 단일 정액 — 차수 미적용 ('
          + violation.letter + '. ' + (variant.label || '단일 금액') + ' ' + comma(baseAmount) + '원 · 현재 조정 '
          + (signedPct === 0 ? '0%' : (signedPct < 0 ? '감경 ' : '가중 ') + Math.abs(signedPct) + '%')
          + (selfPay ? ' · 자진납부 20% 감경' : '') + ' 반영 · ' + PARA_LABELS[violation.para] + ' 상한 ' + comma(capAmount) + '원)',
      generalCaption: '도시가스사업법 시행령 별표 2 일반기준 다목 — 과태료의 2분의 1 범위 감경(0~50%) 시나리오 (기본 ' + comma(baseAmount) + '원'
        + (delinquent ? ' · 체납 중 감경 불가(0% 적용)' : '') + ')',
      aggCaption: '도시가스사업법 시행령 별표 2 일반기준 라목 — 2분의 1 범위 가중(0~50%) 시나리오 · 늘려 부과하더라도 ' + PARA_LABELS[violation.para] + ' 상한 ' + comma(capAmount) + '원 초과 불가 (체납 중에도 가능)',
      capCaption: '도시가스사업법 ' + PARA_LABELS[violation.para] + ' 상한 ' + comma(capAmount) + '원 — 같은 구분(' + PARA_LABELS[violation.para] + ') 항목의 금액 구간별 +50% 가중 시 상한 적용 비교',
      selfCaption: '질서위반행위규제법 제18조①·시행령 제5조 — 의견제출 기한 내 자진납부 감경(부과될 과태료의 100분의 20 범위 이내) 비교',
      allCaption: '도시가스사업법 시행령 [별표 2] 과태료의 부과기준(제27조 관련, 개정 2025. 10. 1., flSeq 162761147) — 개별기준 가.~우. 50개 목·세부 유형 54행 전체 (단일 정액은 차수 미적용으로 표시)',
      lateCaption: '질서위반행위규제법 제24조 — 체납가산금 민감도 (가산금 3% + 중가산금 매 1개월 1.2% · 60개월 상한, 30일 = 1개월 기준 참고) · 현재 최종 과태료 ' + comma(finalCharge) + '원 기준'
        + (selfPay ? ' · 자진납부 감경 선택 시 연체가산금 미적용(표는 참고)' : ''),
      dueCaption: '질서위반행위규제법 제16조①(사전통지 의견제출 10일 이상) · 제18조①(자진납부 감경) · 제20조①(이의제기 60일) · 제21조①(법원 통보 14일) — 사전통지일·부과 통지일 기준',
      bothCaption: '도시가스사업법 시행령 별표 2 일반기준 마목 — 위반행위가 둘 이상이면 가장 무거운 부과기준을 따르고 그 기준의 2분의 1까지 늘릴 수 있음(각 부과금액을 합한 금액 한도). 합계 한도는 같은 금액의 위반 1건이 함께 적발됐다고 가정한 참고값 — 실제 병과는 부과권자 계산(계산 범위 밖 안내)'
    };
    out.checks = buildChecks(out);
    out.warnings = buildWarnings(out);
    return out;
  }

  function buildChecks(r) {
    var checks = [];

    checks.push({
      label: '적용 법령',
      badge: '도시가스사업법 과태료 (별표 2)',
      detail: '「도시가스사업법」 제54조①~⑥(3천만·2천만·1천만·500만·300만·200만원 이하 과태료, 27+10+9+1+2+1=50개 호) · 시행령 제27조·[별표 2] 과태료의 부과기준(개정 2025. 10. 1., flSeq 162761147). 별표 2 개별기준은 가.~우. 50개 목(차수형 47개 목 + 단일 정액 호·루·부 3개 목, 다·코·무·우는 유형별 2구분)을 정합니다.'
    });
    checks.push({
      label: '위반행위 (별표 2 ' + r.letter + ')',
      badge: r.letter + '. ' + r.vioShort + (r.variantLabel ? ' — ' + r.variantLabel : ''),
      detail: r.vioBasis + ' · ' + r.vioArticle + ' — ' + r.vioName + ' — ' + r.paraLabel + ' 상한 ' + r.capLabel + ' 과태료.'
    });
    if (r.variantCount > 1) {
      checks.push({
        label: '세부 유형 (별표 2 ' + r.letter + '목 구분)',
        badge: r.variantLabel,
        detail: '별표 2 ' + r.letter + '목은 유형별로 금액을 나눕니다. 선택한 유형: ' + r.variantLabel + ' → '
          + (r.single ? '단일 금액 ' + comma(r.baseAmount) + '원 (차수 미적용)'
            : '1차 ' + comma(r.roundTable[0].baseAmount) + '원 · 2차 ' + comma(r.roundTable[1].baseAmount) + '원 · 3차 이상 ' + comma(r.roundTable[2].baseAmount) + '원') + '.'
      });
    }
    checks.push({
      label: '유형 구분 (차수형 · 단일 정액)',
      badge: r.tiered ? '차수형 — 1차·2차·3차 이상' : '단일 정액 — 차수 미적용',
      detail: r.tiered
        ? '이 항목은 별표 2에 1차·2차·3차 이상 위반 금액을 달리 정해 둔 차수형입니다. 최근 1년간 같은 위반행위로 과태료 부과처분을 받은 이력에 따라 위반 차수를 금액에 반영합니다(별표 2 일반기준 가목·나목).'
        : '이 항목은 별표 2에서 1차·2차·3차 구분 없이 하나의 금액으로 정한 단일 정액입니다(다 2) 3,000만 · 코 2) 300만 · 무 1) 1,000만 · 무 2) 700만 · 우 1) 2,000만 · 우 2) 500만 · 호 200만 · 루 150만 · 부 800만원). 그래서 차수 입력을 반영하지 않습니다.'
    });
    if (r.tiered) {
      checks.push({
        label: '위반 차수 (별표 2 일반기준 가목·나목)',
        badge: r.roundLabel,
        detail: '별표 2 일반기준 가목: 위반행위의 횟수에 따른 과태료의 가중된 부과기준은 최근 1년간 같은 위반행위로 과태료 부과처분을 받은 경우에 적용합니다. 기간은 과태료 부과처분을 받은 날과 그 처분 후 다시 같은 위반행위를 하여 적발된 날을 각각 기준으로 하고, 나목에 따라 가중처분의 적용 차수는 그 위반행위 전 부과처분 차수(기간 내 둘 이상이면 높은 차수)의 다음 차수로 합니다(적발일부터 소급 1년이 되는 날 전 처분은 제외). 이 항목의 차수별 금액은 1차 ' + comma(r.roundTable[0].baseAmount) + '원 · 2차 ' + comma(r.roundTable[1].baseAmount) + '원 · 3차 이상 ' + comma(r.roundTable[2].baseAmount) + '원입니다.'
      });
    } else {
      checks.push({
        label: '위반 차수 (별표 2 일반기준 가목·나목)',
        badge: '차수 미적용 (단일 정액)',
        detail: '이 항목은 별표 2 별표 칸이 1차·2차·3차로 나뉘지 않은 단일 금액입니다(차수 구분 없음). 차수 선택은 금액에 반영되지 않습니다.'
      });
    }
    checks.push({
      label: '과태료 기본 금액 (별표 2 개별기준)',
      badge: comma(r.baseAmount) + '원',
      detail: (r.tiered ? r.roundLabel + (r.variantLabel ? ' · ' + r.variantLabel : '') : '단일 정액' + (r.variantLabel ? ' · ' + r.variantLabel : '')) + ' 기준 금액은 ' + comma(r.baseAmount) + '원입니다. (별표 2 ' + r.letter + ' — 다른 차수·목의 금액은 아래 전체 비교표 참고)'
    });
    checks.push({
      label: '과태료 구분 (법 제54조 6단 상한)',
      badge: r.paraLabel + ' — ' + r.capLabel,
      detail: '법 제54조 ' + ['', '① 3천만원 이하', '② 2천만원 이하', '③ 1천만원 이하', '④ 500만원 이하', '⑤ 300만원 이하', '⑥ 200만원 이하'][r.para] + ' — ' + r.vioBasis + '에 해당하는 위반행위의 과태료 상한은 ' + comma(r.capAmount) + '원입니다.'
    });

    if (r.discountBlocked) {
      checks.push({
        label: '감경·가중 (별표 2 일반기준 다목·라목)',
        badge: '체납 중 감경 불가 — 0% 적용',
        detail: '과태료를 체납하고 있는 위반행위자에 대해서는 다목 감경을 할 수 없습니다(다목 단서). 입력한 감경률 ' + r.adjustPct + '%를 적용하지 않고 0%로 계산했습니다. 라목 가중은 체납 중에도 가능합니다.'
      });
    } else if (r.adjustType === 'discount' && r.effectivePct > 0) {
      checks.push({
        label: '감경·가중 (별표 2 일반기준 다목·라목)',
        badge: '감경 ' + r.effectivePct + '% (다목 · 최대 50%)',
        detail: '별표 2 일반기준 다목 4사유(1) 「질서위반행위규제법 시행령」 제2조의2제1항 각 호 — 국민기초생활보장 수급자·한부모가족 보호대상자·장애 정도가 심한 장애인·국가유공자 1~3급 상이등급·미성년자 2) 사소한 부주의나 오류 3) 법 위반상태를 시정·해소하기 위하여 노력 4) 그 밖에 위반 정도·동기·결과를 고려해 줄일 필요) 중 하나에 해당하면 개별기준 과태료의 2분의 1 범위에서 줄일 수 있습니다. ' + comma(r.baseAmount) + '원 × (1 − ' + r.effectivePct + '%) = ' + comma(Math.round(r.adjustedAmount)) + '원. 별표 2에는 소상공인 감경 조항이 없습니다.'
      });
    } else if (r.adjustType === 'aggravate' && r.effectivePct > 0) {
      checks.push({
        label: '감경·가중 (별표 2 일반기준 다목·라목)',
        badge: '가중 ' + r.effectivePct + '% (라목 · 최대 50%)',
        detail: '별표 2 일반기준 라목 3사유(1) 위반의 내용·정도가 중대하여 소비자 등에게 미치는 피해가 크다 2) 법 위반상태의 기간이 6개월 이상 3) 그 밖에 늘릴 필요) 중 하나에 해당하면 개별기준 과태료의 2분의 1 범위에서 늘릴 수 있습니다. 다만 법 제54조에 따른 과태료 금액의 상한(' + comma(r.capAmount) + '원)을 넘을 수 없습니다. ' + comma(r.baseAmount) + '원 × (1 + ' + r.effectivePct + '%) = ' + comma(Math.round(r.adjustedAmount)) + '원. 라목 가중은 체납 중에도 가능하며, 감경과는 택1입니다.'
      });
    } else {
      checks.push({
        label: '감경·가중 (별표 2 일반기준 다목·라목)',
        badge: '없음 (0%) — 다목 ½ · 라목 ½',
        detail: '별표 2 일반기준은 다목 2분의 1 범위(0~50%) 감경(체납 중 불가)과 라목 2분의 1 범위(0~50%) 가중(법 제54조 상한 내, 위반상태 6개월 이상 등)을 정합니다. 소상공인 감경 조항은 없습니다. 조정을 적용하지 않았습니다. 감경·가중 여부와 비율은 부과권자 재량입니다.'
      });
    }

    if (r.capApplied) {
      checks.push({
        label: '법정 상한 (' + r.paraLabel + ')',
        badge: '적용 — ' + comma(r.capAmount) + '원',
        detail: '조정 후 금액 ' + comma(r.preCapAmount) + '원이 ' + r.paraLabel + '의 상한 ' + comma(r.capAmount) + '원을 넘어 상한으로 제한했습니다.'
      });
    } else {
      checks.push({
        label: '법정 상한 (' + r.paraLabel + ')',
        badge: '해당 없음 (상한 ' + comma(r.capAmount) + '원)',
        detail: '조정 후 금액 ' + comma(r.preCapAmount) + '원은 ' + r.paraLabel + '의 상한(' + r.capLabel + ') ' + comma(r.capAmount) + '원 이하입니다.'
      });
    }

    if (r.selfPay) {
      checks.push({
        label: '자진납부 감경 (질서위반행위규제법 제18조①·시행령 제5조)',
        badge: '적용 — 20% 감경 (−' + comma(r.selfPayAmount) + '원)',
        detail: '의견제출 기한 이내에 과태료를 자진하여 납부하는 경우 부과될 과태료의 100분의 20의 범위 이내에서 감경할 수 있습니다(시행령 제5조). ' + comma(r.afterAdjust) + '원 × 80% = ' + comma(r.finalCharge) + '원. 감경된 과태료를 납부하면 부과·징수절차가 종료되어 의견제출·이의제기를 할 수 없습니다(제18조②).'
      });
    } else {
      checks.push({
        label: '자진납부 감경 (질서위반행위규제법 제18조①·시행령 제5조)',
        badge: '해당 없음',
        detail: '의견제출 기한 이내에 자진납부하면 부과될 과태료의 100분의 20의 범위 이내에서 감경받을 수 있습니다(시행령 제5조). 계산기에서 선택하면 최대 20%를 반영합니다. 감경 여부·비율은 부과권자가 정하며, 감경된 과태료를 납부하면 부과·징수절차가 종료됩니다(제18조②).'
      });
    }

    checks.push({
      label: '최종 과태료',
      badge: comma(r.finalCharge) + '원',
      detail: r.capApplied || r.effectivePct !== 0 || r.selfPay
        ? '조정, 상한, 자진납부 감경을 반영한 최종 과태료는 ' + comma(r.finalCharge) + '원입니다.'
        : '별표 2의 ' + (r.tiered ? r.roundLabel : r.letter + ' 단일 정액') + ' 기준 금액 ' + comma(r.finalCharge) + '원입니다.'
    });

    checks.push({
      label: '10원 미만 절사 (국고금 관리법 제47조①)',
      badge: r.floorCut > 0 ? '−' + comma(Math.round(r.floorCut)) + '원' : (r.selfPay ? '자진납부 감경 후 절사 반영' : '절사 없음'),
      detail: '국고금의 수입 또는 지출에서 10원 미만의 끝수는 계산하지 아니하고, 전액이 10원 미만일 때에도 그 전액을 계산하지 않습니다. ' + (r.floorCut > 0 ? comma(Math.round(r.adjustedAmount * 100) / 100) + '원 → ' + comma(r.preCapAmount) + '원' : comma(r.preCapAmount) + '원 — 10원 단위로 떨어져 절사할 끝수가 없습니다.') + (r.selfPay ? ' 자진납부 20% 감경 후 금액 ' + comma(r.finalCharge) + '원도 10원 단위로 절사했습니다.' : '')
    });

    if (r.overdueIgnoredBySelfPay) {
      checks.push({
        label: '체납가산금 (질서위반행위규제법 제24조)',
        badge: '해당 없음 — 자진납부 감경 시 부과·징수절차 종료',
        detail: '자진납부 감경을 선택하면 의견제출 기한 내 자진납부로서 감경된 과태료를 납부하면 부과·징수절차가 종료됩니다(제18조②). 입력한 연체일수 ' + comma(r.overdueDays) + '일은 적용하지 않았습니다.'
      });
    } else if (r.overdueDays > 0) {
      checks.push({
        label: '체납가산금 (질서위반행위규제법 제24조)',
        badge: comma(r.late) + '원 (가산금 3% + 중가산금 ' + r.midMonths + '개월' + (r.overdueDaysCapped ? ' · 60개월 상한' : '') + ')',
        detail: '납부기한을 경과한 날부터 체납된 과태료의 100분의 3 가산금(제24조①)과, 납부기한이 경과한 날부터 매 1개월이 경과할 때마다 체납된 과태료의 1천분의 12 중가산금(제24조②)을 더합니다. 중가산금 기간은 60개월을 초과하지 못합니다. ' + comma(r.finalCharge) + '원 × 3% = ' + comma(r.baseLate) + '원 + ' + comma(r.finalCharge) + '원 × 1.2% × ' + r.midMonths + '개월 = ' + comma(r.midLate) + '원 → 가산금 합계 ' + comma(r.late) + '원 · 과태료+가산금 = ' + comma(r.dueTotal) + '원' + (r.overdueDaysCapped ? ' · 입력 ' + comma(r.overdueDays) + '일이 60개월(1,800일) 상한을 넘어 60개월로 계산했습니다.' : '') + ' (30일 = 1개월 기준 참고 계산 — 법령에 월 일수 명시 없음)'
      });
    } else {
      checks.push({
        label: '체납가산금 (질서위반행위규제법 제24조)',
        badge: '해당 없음',
        detail: '연체일수 0일 — 납부기한 내 납부로 가산금이 없습니다. 납부기한까지 내지 않으면 납부기한을 경과한 날부터 체납된 과태료의 3% 가산금과 매 1개월 1.2% 중가산금(60개월 상한)이 붙습니다(제24조①·②).'
      });
    }

    checks.push({
      label: '납부기한 (질서위반행위규제법 시행령 제4조)',
      badge: '고지서에 적힌 납부기한 (법정 일수 규정 없음)',
      detail: '질서위반행위규제법에는 과태료 납부기한의 일수를 정하는 규정이 없습니다. 부과 고지서에 적힌 납부기한(시행령 제4조 제4호)까지 납부하며, 계산기의 연체일수는 이 납부기한을 경과한 일수입니다. 납부기한 연기·분할납부(징수유예등)는 법 제24조의3·시행령 제7조의2에 따라 결정일 다음 날부터 9개월 이내(1회 3개월 연장) 가능합니다.'
    });

    checks.push({
      label: '사전통지·의견제출 (질서위반행위규제법 제16조①)',
      badge: r.opinionDeadline + ' (사전통지일부터 10일 이상)',
      detail: '행정청은 과태료를 부과하려면 미리 당사자에게 대통령령으로 정하는 사항을 통지하고 10일 이상의 기간을 정하여 의견을 제출할 기회를 주어야 합니다. 사전통지일 ' + r.preNoticeDate + ' → 최소 기한 ' + r.opinionDeadline + '. 실제 기한은 사전통지서에 적힌 기간(10일 이상)에 따르며, 그 기한 내 자진납부하면 20% 범위 내 감경을 받을 수 있습니다(제18조①).'
    });

    checks.push({
      label: '이의제기 (질서위반행위규제법 제20조①)',
      badge: r.objectionDeadline + ' (통지를 받은 날부터 60일 이내)',
      detail: '과태료 부과에 불복하는 당사자는 과태료 부과 통지를 받은 날부터 60일 이내에 해당 행정청에 서면으로 이의제기를 할 수 있습니다. 이의제기가 있으면 과태료 부과처분은 효력을 상실하고, 행정청은 이의제기를 받은 날부터 14일 이내에 관할 법원에 통보합니다(제21조①). 통지일 ' + r.noticeDate + ' → 이의제기 기한 ' + r.objectionDeadline + '.'
    });

    checks.push({
      label: '제척기간·징수시효 (질서위반행위규제법 제19조①·제15조①)',
      badge: '제척기간 5년 · 징수시효 5년',
      detail: '질서위반행위가 종료된 날부터 5년이 경과하면 과태료를 부과할 수 없고(제19조①), 부과처분이나 법원의 과태료 재판이 확정된 후 5년간 징수하지 아니하거나 집행하지 아니하면 시효로 소멸합니다(제15조①).'
    });

    checks.push({
      label: '미납 시 (질서위반행위규제법 제24조③)',
      badge: '국세·지방세 체납처분의 예 · 관허사업 제한 등',
      detail: '이의제기 기한 내에 이의를 제기하지 아니하고 가산금을 납부하지 아니하면 국세 또는 지방세 체납처분의 예에 따라 징수합니다(제24조③). 고지서에는 가산금 부과, 관허사업 제한, 신용정보 제공, 감치, 자동차 등록번호판 영치 등의 불이익이 적힙니다(시행령 제4조⑤).'
    });

    checks.push({
      label: '부과권자 (법 제54조⑦)',
      badge: '산업통상부장관 · 시·도지사 · 시장·군수·구청장',
      detail: '법 제54조⑦은 제1항부터 제6항까지의 규정에 따른 과태료를 대통령령으로 정하는 바에 따라 산업통상부장관, 시·도지사 또는 시장·군수·구청장이 부과·징수한다고 정합니다. 실제 부과는 관할 행정청이 하며, 과태료 부과 고지서가 우선합니다.'
    });

    checks.push({
      label: '둘 이상 위반 병과 (별표 2 일반기준 마목)',
      badge: '계산 범위 밖 — 안내만 (가장 무거운 기준 + 1/2까지 · 합계 한도)',
      detail: '별표 2 일반기준 마목은 위반행위가 둘 이상이면 그 중 가장 무거운 부과기준(무거운 부과기준이 같은 경우에는 그 중 하나)을 따르며 그 기준의 2분의 1까지 늘릴 수 있고, 다만 각 부과금액을 합한 금액을 넘을 수 없다고 정합니다. 이 계산기는 한 가지 위반행위를 기준으로 계산하며, 병과는 아래 「둘 이상 위반 병과 참고」 표에서 가정값으로만 보여 줍니다. 실제 병과 금액은 부과권자가 계산합니다.'
    });

    return checks;
  }

  function buildWarnings(r) {
    var w = [];
    if (r.adjustPct !== 0 && r.adjustType === 'discount') {
      w.push({
        label: r.discountBlocked ? '감경은 재량 — 다목' : '감경은 재량 (다목)',
        detail: '도시가스사업법 시행령 별표 2 일반기준 다목 — 개별기준 과태료의 2분의 1 범위에서 줄일 수 있고, 사유(1~4호)가 있는지와 비율은 부과권자가 판단합니다. 입력한 감경률 ' + r.adjustPct + '%는 참고 계산입니다.'
      });
    }
    if (r.discountBlocked) {
      w.push({
        label: '체납 중 감경 불가',
        detail: '별표 2 일반기준 다목 단서 — 과태료를 체납하고 있는 위반행위자에 대해서는 감경할 수 없습니다. 입력한 감경률 ' + r.adjustPct + '%를 0%로 계산했습니다. 체납 과태료를 완납한 뒤라면 감경 여부를 다시 따져 볼 수 있습니다.'
      });
    }
    if (r.adjustPct !== 0 && r.adjustType === 'aggravate') {
      w.push({
        label: '가중은 재량 (라목)',
        detail: '도시가스사업법 시행령 별표 2 일반기준 라목 — 위반 내용·정도가 중대해 소비자 등 피해가 크거나, 법 위반상태 기간이 6개월 이상이거나, 그 밖에 늘릴 필요가 있으면 2분의 1 범위(0~50%)에서 늘릴 수 있습니다. 법 제54조 상한을 넘을 수 없습니다(라목 단서). 입력한 가중률 ' + r.adjustPct + '%는 참고 계산입니다.'
      });
    }
    if (r.selfPay) {
      w.push({
        label: '자진납부 감경 — 부과·징수절차 종료',
        detail: '질서위반행위규제법 제18조②·시행령 제5조 — 의견제출 기한 이내에 감경된 과태료를 납부하면 해당 질서위반행위에 대한 부과 및 징수절차가 종료되어 의견 제출과 이의제기를 할 수 없습니다. 감경은 부과될 과태료의 100분의 20 범위 이내(최대치 적용)이며 부과권자 재량입니다.'
      });
    }
    w.push({
      label: '동일 위반 가중 기간 — 최근 1년 (가목·나목)',
      detail: '도시가스사업법 시행령 별표 2 일반기준 가목 — 최근 1년간 같은 위반행위로 과태료 부과처분을 받은 경우에 다음 차수의 과태료 부과기준을 적용합니다. 나목에 따라 적용 차수는 전 부과처분 차수(기간 내 둘 이상이면 높은 차수)의 다음 차수이고, 적발된 날부터 소급하여 1년이 되는 날 전에 한 부과처분은 제외합니다.'
    });
    w.push({
      label: '소상공인 감경 없음 · 감경·가중은 2분의 1 범위 (다목·라목)',
      detail: '별표 2 일반기준은 다목 감경(0~50%)과 라목 가중(0~50%)만 둡니다. 위험물안전관리법·고압가스 안전관리법 과태료(60·62호)에 있는 소상공인 70% 감경 조항은 도시가스사업법 시행령 별표 2에는 없습니다. 체납 중 감경은 불가하고, 가중은 체납 중에도 가능합니다.'
    });
    w.push({
      label: '가중 시에도 법정 상한 — 법 제54조 6단 상한',
      detail: '법 제54조는 ① 3천만원 이하 · ② 2천만원 이하 · ③ 1천만원 이하 · ④ 500만원 이하 · ⑤ 300만원 이하 · ⑥ 200만원 이하 6단 상한을 정하고, 별표 2 일반기준 라목 단서는 법 제54조에 따른 과태료 금액의 상한을 넘을 수 없다고 정합니다. 예: 마 3차 3,000만원 +50% = 4,500만원 → 상한 3,000만원, 누 2차 1,500만원 +50% = 2,250만원 → 상한 2,000만원.'
    });
    w.push({
      label: '둘 이상 위반은 병과 규정 적용 (마목) — 계산 범위 밖',
      detail: '별표 2 일반기준 마목은 위반행위가 둘 이상이면 가장 무거운 부과기준을 따르고 그 기준의 2분의 1까지 늘릴 수 있으며(각 부과금액을 합한 금액 한도), 이 계산기는 한 가지 위반만 계산합니다. 실제로 여러 위반이 함께 적발되면 관할 행정청의 과태료 부과 고지서를 확인하세요.'
    });
    w.push({
      label: '과태료 납부기한은 고지서 기재',
      detail: '질서위반행위규제법에는 과태료 납부기한의 일수를 정하는 규정이 없습니다. 부과 고지서에 적힌 납부기한(시행령 제4조 제4호)을 기준으로 연체일수를 입력하세요.'
    });
    w.push({
      label: '중가산금 1개월 = 30일 기준 참고',
      detail: '질서위반행위규제법 제24조②는 "매 1개월이 경과할 때마다" 중가산금을 가산한다고 정하지만 월의 일수를 명시하지 않습니다. 계산기는 30일을 1개월로 환산해 참고 계산하며, 60개월을 넘는 기간은 60개월로 제한합니다.'
    });
    w.push({
      label: '실제 부과액 우선',
      detail: '실제 과태료는 부과권자가 위반행위·유형(세부 구분)·위반 차수(최근 1년 부과처분 이력)·감경 사유·가중 사유·자진납부 여부를 확인해 부과하며, 과태료 부과 고지서에 적힌 금액이 우선합니다.'
    });
    return w;
  }

  return {
    compute: compute,
    RULES: RULES,
    VIOLATIONS: VIOLATIONS,
    ROUNDS: ROUNDS,
    ADJUST_TYPES: ADJUST_TYPES,
    GENERAL_PCTS: GENERAL_PCTS,
    AGG_PCTS: AGG_PCTS,
    BOTH_PCTS: BOTH_PCTS,
    LATE_DAYS: LATE_DAYS,
    lists: lists,
    floor10: floor10,
    parseDate: parseDate
  };
});
