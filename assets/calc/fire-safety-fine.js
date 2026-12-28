/* 소방시설법 과태료 계산 엔진 — 2026-12-28 기준.
   근거 (원문 대조, 2026-12-28):
     · 「소방시설 설치 및 관리에 관한 법률」(약칭: 소방시설법) [시행 2024. 12. 1.] [법률 제18522호, 2021. 11. 30., 전부개정]
       제61조(과태료) ① 다음 각 호의 어느 하나에 해당하는 자에게는 300만원 이하의 과태료를 부과한다. (1호~15호)
         ② 제1항에 따른 과태료는 대통령령으로 정하는 바에 따라 소방청장, 시ㆍ도지사, 소방본부장 또는 소방서장이 부과ㆍ징수한다.
     · 「소방시설 설치 및 관리에 관한 법률 시행령」 [시행 2026. 10. 2.] [대통령령 제36728호, 2026. 9. 29., 타법개정]
       제52조(과태료의 부과기준) 법 제61조제1항에 따른 과태료의 부과기준은 별표 10과 같다.
       [별표 10] 과태료의 부과기준(제52조 관련, 개정 2025. 11. 25., 대통령령 제35860호, 시행 2025. 12. 1.)
         1. 일반기준
            가. 위반행위의 횟수에 따른 과태료의 가중된 부과기준은 최근 1년간 같은 위반행위로 과태료 부과처분을 받은 경우에 적용한다.
               이 경우 기간의 계산은 위반행위에 대하여 과태료 부과처분을 받은 날과 그 처분 후 다시 같은 위반행위를 하여 적발된 날을 기준으로 한다.
            나. 가목에 따라 가중된 부과처분을 하는 경우 가중처분의 적용 차수는 그 위반행위 전 부과처분 차수
               (가목에 따른 기간 내에 과태료 부과처분이 둘 이상 있었던 경우에는 높은 차수를 말한다)의 다음 차수로 한다.
            다. 부과권자는 다음의 어느 하나에 해당하는 경우에는 제2호의 개별기준에 따른 과태료의 2분의 1 범위에서 그 금액을 줄여 부과할 수 있다.
               다만, 과태료를 체납하고 있는 위반행위자에 대해서는 그렇지 않다.
               1) 위반행위가 사소한 부주의나 오류로 인한 것으로 인정되는 경우
               2) 위반행위자가 법 위반상태를 시정하거나 해소하기 위하여 노력한 사실이 인정되는 경우
               3) 위반행위자가 처음 위반행위를 한 경우로서 3년 이상 해당 업종을 모범적으로 영위한 사실이 인정되는 경우
               4) 위반행위자가 화재 등 재난으로 재산에 현저한 손실을 입거나 사업 여건의 악화로 그 사업이 중대한 위기에 처하는 등 사정이 있는 경우
               5) 위반행위자가 같은 위반행위로 다른 법률에 따라 과태료ㆍ벌금ㆍ영업정지 등의 처분을 받은 경우
               6) 그 밖에 위반행위의 정도, 위반행위의 동기와 그 결과 등을 고려하여 과태료 금액을 줄일 필요가 있다고 인정되는 경우
            (별표 10 일반기준에는 다목의 감경 규정만 있고, 별도의 가중 조항(라목 등)은 없다.)
         2. 개별기준 — 가.~거. 15개 목, 세부 27개 항목 (단위: 만원; 1차/2차/3차 이상)
            가. 법 제12조제1항 위반(법 제61조 제1항 제1호) — 1) 100 · 2) 200 · 3) 300
            나. 법 제15조제1항 위반(제2호) — 300
            다. 법 제16조제1항 위반(제3호) — 100 / 200 / 300
            라. 법 제20조제1항 위반(제4호) — 200
            마. 법 제22조제1항 전단 위반(제5호) — 300
            바. 법 제22조제1항 후단 위반(제6호) — 300
            사. 법 제22조제2항 위반(제7호) — 1) 아파트등 세대별 자체점검 미실시 50 · 2) 그 밖의 자체점검 준수사항 위반 300
            아. 법 제23조제3항 위반(제8호) — 1) 50 · 2) 100 · 3) 200 · 4) 300
            자. 법 제23조제4항 위반(제9호) — 1) 50 · 2) 100 · 3) 200 · 4) 300
            차. 법 제24조제1항 위반(제10호) — 100 / 200 / 300
            카. 법 제31조 또는 제32조제3항 위반(제11호) — 1) 50 · 2) 100 · 3) 200 · 4) 300
            타. 법 제33조제3항 위반(제12호) — 300
            파. 법 제33조제4항 위반(제13호) — 300
            하. 법 제34조제2항 위반(제14호) — 300
            거. 법 제52조제1항 위반(제15호) — 50 / 100 / 300
     · 「질서위반행위규제법」 [시행 2026. 10. 2.] [법률 제21490호, 2026. 3. 24., 타법개정]
       제15조(과태료의 시효) ① 과태료는 부과처분이나 법원의 과태료 재판이 확정된 후 5년간 징수하지 아니하거나 집행하지 아니하면 시효로 소멸한다.
       제16조(사전통지 및 의견 제출 등) ① 과태료를 부과하려면 미리 통지하고 10일 이상의 기간을 정하여 의견을 제출할 기회를 주어야 한다.
       제17조(과태료의 부과) ① 의견 제출 절차를 마친 후에 서면(당사자가 동의하는 경우 전자문서 포함)으로 과태료를 부과하여야 한다.
       제18조(자진납부자에 대한 과태료 감경) ① 당사자가 제16조에 따른 의견 제출 기한 이내에 과태료를 자진하여 납부하고자 하는 경우에는
         대통령령으로 정하는 바에 따라 과태료를 감경할 수 있다. ② 감경된 과태료를 납부한 경우 해당 질서위반행위에 대한 과태료 부과 및 징수절차는 종료한다.
       제19조(과태료 부과의 제척기간) ① 질서위반행위가 종료된 날부터 5년이 경과한 경우에는 과태료를 부과할 수 없다.
       제20조(이의제기) ① 과태료 부과에 불복하는 당사자는 제17조제1항에 따른 과태료 부과 통지를 받은 날부터 60일 이내에 해당 행정청에 서면으로 이의제기를 할 수 있다.
         ② 이의제기가 있는 경우에는 과태료 부과처분은 그 효력을 상실한다.
       제21조(법원에의 통보) ① 이의제기를 받은 행정청은 이의제기를 받은 날부터 14일 이내에 의견 및 증빙서류를 첨부하여 관할 법원에 통보하여야 한다.
       제24조(가산금 징수 및 체납처분 등) ① 당사자가 납부기한까지 과태료를 납부하지 아니한 때에는 납부기한을 경과한 날부터
         체납된 과태료에 대하여 100분의 3에 상당하는 가산금을 징수한다.
         ② 체납된 과태료를 납부하지 아니한 때에는 납부기한이 경과한 날부터 매 1개월이 경과할 때마다 체납된 과태료의
         1천분의 12에 상당하는 가산금(중가산금)을 제1항에 따른 가산금에 가산하여 징수한다. 이 경우 중가산금을 가산하여 징수하는 기간은 60개월을 초과하지 못한다.
         ③ 제20조제1항에 따른 기한 이내에 이의를 제기하지 아니하고 제1항에 따른 가산금을 납부하지 아니한 때에는 국세 또는 지방세 체납처분의 예에 따라 징수한다.
     · 「질서위반행위규제법 시행령」 [시행 2026. 6. 30.] [대통령령 제36452호, 2026. 6. 30., 일부개정]
       제4조(과태료 부과 고지서) — 과태료 납부 기한·납부 방법·수납 기관, 이의제기 기간·방법 등을 적은 서면
         (질서위반행위규제법에는 과태료 납부기한의 일수를 정하는 규정이 없다 — 고지서 기재에 따름)
       제5조(자진납부자에 대한 과태료 감경) 법 제18조제1항에 따라 자진납부하는 경우 감경할 수 있는 금액은
         부과될 과태료의 100분의 20의 범위 이내로 한다.
       제7조의2(과태료의 징수유예등) 결정한 날의 다음 날부터 9개월 이내(1회에 한정 3개월 연장)
     · 「국고금 관리법」 [시행 2026. 1. 2.] [법률 제21065호] 제47조① — 10원 미만의 끝수는 계산하지 아니하고,
       전액이 10원 미만일 때에도 계산하지 아니함
     · 이 계산기는 참고값을 산정한다. 실제 부과액은 부과권자가 교부한 과태료 부과 고지서가 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcFireSafetyFine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    cutUnit: 10,                       // 10원 미만 끝수 계산하지 않음 — 국고금 관리법 제47조①
    cap: 3000000,                      // 법 제61조① 300만원 이하
    discMaxPct: 50,                    // 별표 10 일반기준 다목 2분의 1 범위 감경 (가중 조항 없음)
    selfPayPct: 20,                    // 자진납부 감경 20% 범위 이내 — 질서위반행위규제법 시행령 제5조
    opinionMinDays: 10,                // 사전통지 의견제출 기간 10일 이상 — 질서위반행위규제법 제16조①
    objectionDays: 60,                 // 이의제기 60일 — 질서위반행위규제법 제20조①
    courtNotifyDays: 14,               // 이의제기 받은 날부터 관할 법원 통보 14일 이내 — 제21조①
    lateRate: 0.03,                    // 가산금 100분의 3 — 제24조①
    midLateMonthlyRate: 0.012,         // 중가산금 1천분의 12(1.2%) — 제24조②
    midLateMaxMonths: 60,              // 중가산금 60개월 초과 금지 — 제24조②
    daysPerMonth: 30,                  // 중가산금 개월 환산 참고 기준(법령에 1개월 일수 명시 없음)
    maxOverdueDays: 36500,             // 입력 상한(100년) — 법령상 상한 아님
    repeatYears: 1,                    // 별표 10 일반기준 가목 — 최근 1년간
    exclusionYears: 5,                 // 과태료 부과 제척기간 5년 — 질서위반행위규제법 제19조①
    prescriptionYears: 5               // 과태료 징수 시효 5년 — 질서위반행위규제법 제15조①
  };

  // 소방시설법 시행령 [별표 10] 과태료의 부과기준(제52조 관련, 개정 2025. 11. 25.) — 15개 목, 세부 27개 항목
  // amounts: [1차 위반, 2차 위반, 3차 이상 위반] (단위: 원). 1·2·3차가 같은 항목은 세 값이 같다.
  var VIOLATIONS = [
    { key: 'f_ga1', letter: '가 1)', ho: 1, article: '법 제12조제1항', tiered: false,
      basis: '법 제61조 제1항 제1호',
      short: '소방시설을 최근 1년 이내에 2회 이상 화재안전기준에 따라 관리하지 않은 경우',
      name: '법 제12조제1항을 위반한 경우로서 2) 및 3)의 규정을 제외하고 소방시설을 최근 1년 이내에 2회 이상 화재안전기준에 따라 관리하지 않은 경우',
      amounts: [1000000, 1000000, 1000000] },
    { key: 'f_ga2', letter: '가 2)', ho: 1, article: '법 제12조제1항', tiered: false,
      basis: '법 제61조 제1항 제1호',
      short: '소방시설을 고장 상태 등으로 방치한 경우',
      name: '법 제12조제1항을 위반하여 소방시설을 다음에 해당하는 고장 상태 등으로 방치한 경우 — 가) 소화펌프를 고장 상태로 방치 / 나) 화재 수신기, 동력·감시 제어반 또는 소방시설용 전원(비상전원을 포함한다)을 차단하거나, 고장난 상태로 방치하거나, 임의로 조작하여 자동으로 작동이 되지 않도록 한 경우 / 다) 소방시설이 작동할 때 소화배관을 통하여 소화수가 방수되지 않는 상태 또는 소화약제가 방출되지 않는 상태로 방치한 경우',
      amounts: [2000000, 2000000, 2000000] },
    { key: 'f_ga3', letter: '가 3)', ho: 1, article: '법 제12조제1항', tiered: false,
      basis: '법 제61조 제1항 제1호',
      short: '소방시설을 설치하지 않은 경우',
      name: '법 제12조제1항을 위반하여 소방시설을 설치하지 않은 경우',
      amounts: [3000000, 3000000, 3000000] },
    { key: 'f_na', letter: '나', ho: 2, article: '법 제15조제1항', tiered: false,
      basis: '법 제61조 제1항 제2호',
      short: '공사 현장에 임시소방시설을 설치·관리하지 않은 경우',
      name: '법 제15조제1항을 위반하여 공사 현장에 임시소방시설을 설치·관리하지 않은 경우',
      amounts: [3000000, 3000000, 3000000] },
    { key: 'f_da', letter: '다', ho: 3, article: '법 제16조제1항', tiered: true,
      basis: '법 제61조 제1항 제3호',
      short: '피난시설, 방화구획 또는 방화시설을 폐쇄·훼손·변경하는 등의 행위를 한 경우',
      name: '법 제16조제1항을 위반하여 피난시설, 방화구획 또는 방화시설의 폐쇄·훼손·변경 등의 행위를 한 경우',
      amounts: [1000000, 2000000, 3000000] },
    { key: 'f_ra', letter: '라', ho: 4, article: '법 제20조제1항', tiered: false,
      basis: '법 제61조 제1항 제4호',
      short: '방염대상물품을 방염성능기준 이상으로 설치하지 않은 경우',
      name: '법 제20조제1항을 위반하여 방염대상물품을 방염성능기준 이상으로 설치하지 않은 경우',
      amounts: [2000000, 2000000, 2000000] },
    { key: 'f_ma', letter: '마', ho: 5, article: '법 제22조제1항 전단', tiered: false,
      basis: '법 제61조 제1항 제5호',
      short: '점검능력 평가를 받지 않고 점검을 한 관리업자',
      name: '법 제22조제1항 전단을 위반하여 점검능력 평가를 받지 않고 점검을 한 관리업자',
      amounts: [3000000, 3000000, 3000000] },
    { key: 'f_ba', letter: '바', ho: 6, article: '법 제22조제1항 후단', tiered: false,
      basis: '법 제61조 제1항 제6호',
      short: '관계인에게 점검 결과를 제출하지 않은 관리업자등',
      name: '법 제22조제1항 후단을 위반하여 관계인에게 점검 결과를 제출하지 않은 관리업자등',
      amounts: [3000000, 3000000, 3000000] },
    { key: 'f_sa1', letter: '사 1)', ho: 7, article: '법 제22조제2항', tiered: false,
      basis: '법 제61조 제1항 제7호',
      short: '자체점검 시 준수사항에 따른 아파트등 세대별 자체점검을 하지 않은 경우',
      name: '법 제22조제2항에 따른 자체점검의 구분 및 대상 등 자체점검 시 준수사항에 따른 아파트등 세대별 자체점검을 하지 않은 경우 — 2025. 11. 25. 개정으로 300만원에서 50만원으로 낮춤',
      amounts: [500000, 500000, 500000] },
    { key: 'f_sa2', letter: '사 2)', ho: 7, article: '법 제22조제2항', tiered: false,
      basis: '법 제61조 제1항 제7호',
      short: '1)을 제외하고 자체점검의 구분·대상, 점검인력의 배치기준 등 자체점검 시 준수사항을 위반한 경우',
      name: '법 제22조제2항에 따른 자체점검의 구분 및 대상, 점검인력의 배치기준 등 자체점검 시 준수사항을 위반한 경우(1)의 규정은 제외)',
      amounts: [3000000, 3000000, 3000000] },
    { key: 'f_ah1', letter: '아 1)', ho: 8, article: '법 제23조제3항', tiered: false,
      basis: '법 제61조 제1항 제8호',
      short: '점검 결과 보고 지연 — 지연 보고 기간 10일 미만',
      name: '법 제23조제3항을 위반하여 점검 결과를 보고하지 않거나 거짓으로 보고한 경우 중 지연 보고 기간이 10일 미만인 경우',
      amounts: [500000, 500000, 500000] },
    { key: 'f_ah2', letter: '아 2)', ho: 8, article: '법 제23조제3항', tiered: false,
      basis: '법 제61조 제1항 제8호',
      short: '점검 결과 보고 지연 — 지연 보고 기간 10일 이상 1개월 미만',
      name: '법 제23조제3항을 위반하여 점검 결과를 보고하지 않거나 거짓으로 보고한 경우 중 지연 보고 기간이 10일 이상 1개월 미만인 경우',
      amounts: [1000000, 1000000, 1000000] },
    { key: 'f_ah3', letter: '아 3)', ho: 8, article: '법 제23조제3항', tiered: false,
      basis: '법 제61조 제1항 제8호',
      short: '점검 결과 보고 지연 — 지연 보고 기간 1개월 이상이거나 보고하지 않은 경우',
      name: '법 제23조제3항을 위반하여 점검 결과를 보고하지 않거나 거짓으로 보고한 경우 중 지연 보고 기간이 1개월 이상이거나 보고하지 않은 경우',
      amounts: [2000000, 2000000, 2000000] },
    { key: 'f_ah4', letter: '아 4)', ho: 8, article: '법 제23조제3항', tiered: false,
      basis: '법 제61조 제1항 제8호',
      short: '점검 결과를 축소·삭제하는 등 거짓으로 보고한 경우',
      name: '법 제23조제3항을 위반하여 점검 결과를 축소·삭제하는 등 거짓으로 보고한 경우',
      amounts: [3000000, 3000000, 3000000] },
    { key: 'f_ja1', letter: '자 1)', ho: 9, article: '법 제23조제4항', tiered: false,
      basis: '법 제61조 제1항 제9호',
      short: '이행계획 미완료·완료 결과 미보고 — 지연 완료 기간 또는 지연 보고 기간 10일 미만',
      name: '법 제23조제4항을 위반하여 이행계획을 기간 내에 완료하지 않은 경우 또는 이행계획 완료 결과를 보고하지 않거나 거짓으로 보고한 경우 중 지연 완료 기간 또는 지연 보고 기간이 10일 미만인 경우',
      amounts: [500000, 500000, 500000] },
    { key: 'f_ja2', letter: '자 2)', ho: 9, article: '법 제23조제4항', tiered: false,
      basis: '법 제61조 제1항 제9호',
      short: '지연 완료 기간 또는 지연 보고 기간 10일 이상 1개월 미만',
      name: '법 제23조제4항을 위반한 경우 중 지연 완료 기간 또는 지연 보고 기간이 10일 이상 1개월 미만인 경우',
      amounts: [1000000, 1000000, 1000000] },
    { key: 'f_ja3', letter: '자 3)', ho: 9, article: '법 제23조제4항', tiered: false,
      basis: '법 제61조 제1항 제9호',
      short: '지연 완료 기간 또는 지연 보고 기간 1개월 이상이거나, 완료 또는 보고를 하지 않은 경우',
      name: '법 제23조제4항을 위반한 경우 중 지연 완료 기간 또는 지연 보고 기간이 1개월 이상이거나, 완료 또는 보고를 하지 않은 경우',
      amounts: [2000000, 2000000, 2000000] },
    { key: 'f_ja4', letter: '자 4)', ho: 9, article: '법 제23조제4항', tiered: false,
      basis: '법 제61조 제1항 제9호',
      short: '이행계획 완료 결과를 거짓으로 보고한 경우',
      name: '법 제23조제4항을 위반하여 이행계획 완료 결과를 거짓으로 보고한 경우',
      amounts: [3000000, 3000000, 3000000] },
    { key: 'f_cha', letter: '차', ho: 10, article: '법 제24조제1항', tiered: true,
      basis: '법 제61조 제1항 제10호',
      short: '점검기록표를 기록하지 않거나 특정소방대상물의 출입자가 쉽게 볼 수 있는 장소에 게시하지 않은 경우',
      name: '법 제24조제1항을 위반하여 점검기록표를 기록하지 않거나 특정소방대상물의 출입자가 쉽게 볼 수 있는 장소에 게시하지 않은 경우',
      amounts: [1000000, 2000000, 3000000] },
    { key: 'f_ka1', letter: '카 1)', ho: 11, article: '법 제31조 또는 제32조제3항', tiered: false,
      basis: '법 제61조 제1항 제11호',
      short: '신고 지연 — 지연 신고 기간 1개월 미만',
      name: '법 제31조 또는 제32조제3항을 위반하여 신고를 하지 않거나 거짓으로 신고한 경우 중 지연 신고 기간이 1개월 미만인 경우',
      amounts: [500000, 500000, 500000] },
    { key: 'f_ka2', letter: '카 2)', ho: 11, article: '법 제31조 또는 제32조제3항', tiered: false,
      basis: '법 제61조 제1항 제11호',
      short: '지연 신고 기간 1개월 이상 3개월 미만',
      name: '법 제31조 또는 제32조제3항을 위반한 경우 중 지연 신고 기간이 1개월 이상 3개월 미만인 경우',
      amounts: [1000000, 1000000, 1000000] },
    { key: 'f_ka3', letter: '카 3)', ho: 11, article: '법 제31조 또는 제32조제3항', tiered: false,
      basis: '법 제61조 제1항 제11호',
      short: '지연 신고 기간 3개월 이상이거나 신고를 하지 않은 경우',
      name: '법 제31조 또는 제32조제3항을 위반한 경우 중 지연 신고 기간이 3개월 이상이거나 신고를 하지 않은 경우',
      amounts: [2000000, 2000000, 2000000] },
    { key: 'f_ka4', letter: '카 4)', ho: 11, article: '법 제31조 또는 제32조제3항', tiered: false,
      basis: '법 제61조 제1항 제11호',
      short: '거짓으로 신고한 경우',
      name: '법 제31조 또는 제32조제3항을 위반하여 거짓으로 신고한 경우',
      amounts: [3000000, 3000000, 3000000] },
    { key: 'f_ta', letter: '타', ho: 12, article: '법 제33조제3항', tiered: false,
      basis: '법 제61조 제1항 제12호',
      short: '지위승계, 행정처분 또는 휴업·폐업의 사실을 특정소방대상물의 관계인에게 알리지 않거나 거짓으로 알린 경우',
      name: '법 제33조제3항을 위반하여 지위승계, 행정처분 또는 휴업·폐업의 사실을 특정소방대상물의 관계인에게 알리지 않거나 거짓으로 알린 관리업자',
      amounts: [3000000, 3000000, 3000000] },
    { key: 'f_pa', letter: '파', ho: 13, article: '법 제33조제4항', tiered: false,
      basis: '법 제61조 제1항 제13호',
      short: '소속 기술인력의 참여 없이 자체점검을 한 경우',
      name: '법 제33조제4항을 위반하여 소속 기술인력의 참여 없이 자체점검을 한 관리업자',
      amounts: [3000000, 3000000, 3000000] },
    { key: 'f_ha', letter: '하', ho: 14, article: '법 제34조제2항', tiered: false,
      basis: '법 제61조 제1항 제14호',
      short: '점검실적을 증명하는 서류 등을 거짓으로 제출한 경우',
      name: '법 제34조제2항에 따른 점검실적을 증명하는 서류 등을 거짓으로 제출한 경우',
      amounts: [3000000, 3000000, 3000000] },
    { key: 'f_geo', letter: '거', ho: 15, article: '법 제52조제1항', tiered: true,
      basis: '법 제61조 제1항 제15호',
      short: '보고·자료제출 하지 않거나 거짓, 또는 정당한 사유 없이 관계 공무원의 출입·검사를 거부·방해·기피한 경우',
      name: '법 제52조제1항에 따른 명령을 위반하여 보고 또는 자료제출을 하지 않거나 거짓으로 보고 또는 자료제출을 한 경우 또는 정당한 사유 없이 관계 공무원의 출입 또는 검사를 거부·방해 또는 기피한 경우',
      amounts: [500000, 1000000, 3000000] }
  ];

  var ROUNDS = [
    { key: '1', label: '1차 위반' },
    { key: '2', label: '2차 위반' },
    { key: '3', label: '3차 이상 위반' }
  ];
  var DISCOUNT_PCTS = [0, 10, 20, 25, 30, 40, 50];
  var LATE_DAYS = [30, 90, 180, 365, 730, 1800, 2000];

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

  function lists() {
    return {
      violations: VIOLATIONS.map(function (v) {
        return {
          key: v.key, letter: v.letter, ho: v.ho, article: v.article, tiered: v.tiered,
          basis: v.basis, short: v.short, name: v.name, cap: RULES.cap, amounts: v.amounts.slice()
        };
      }),
      rounds: ROUNDS.map(function (r) { return { key: r.key, label: r.label }; }),
      discountPcts: DISCOUNT_PCTS.slice(),
      lateDays: LATE_DAYS.slice(),
      selfPayPct: RULES.selfPayPct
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

  function calcAmount(base, cap, discountPct, selfPay) {
    var raw = base * (1 - discountPct / 100);
    var preCap = floor10(raw);
    var capped = preCap > cap;
    var afterAdj = capped ? cap : preCap;
    var finalAmount = selfPay ? floor10(afterAdj * (1 - RULES.selfPayPct / 100)) : afterAdj;
    return { raw: raw, preCap: preCap, capped: capped, afterAdj: afterAdj, finalAmount: finalAmount };
  }

  function compute(inp) {
    inp = inp || {};
    var errors = [];

    var vKey = inp.violation == null || inp.violation === '' ? 'f_ga2' : String(inp.violation);
    var violation = findKey(VIOLATIONS, vKey);
    if (!violation) {
      errors.push('위반행위를 선택하세요. (시행령 별표 10 개별기준 항목)');
      violation = VIOLATIONS[1];
    }

    var roundKey = inp.round == null || inp.round === '' ? '1' : String(inp.round).trim();
    if (roundKey !== '1' && roundKey !== '2' && roundKey !== '3') {
      errors.push('위반 차수를 선택하세요. (1차 · 2차 · 3차 이상)');
      roundKey = '1';
    }
    var roundIdx = Number(roundKey) - 1;

    var discountPct = n(inp.discountPct);
    if (discountPct < 0 || discountPct > RULES.discMaxPct) {
      errors.push('감경률은 0%에서 50% 사이로 입력하세요. (별표 10 일반기준 다목의 2분의 1 범위 — 가중 조항은 없습니다)');
    }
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

    var baseAmount = violation.amounts[roundIdx];
    var capAmount = RULES.cap;

    // 별표 10 일반기준 다목 단서: 과태료를 체납하고 있는 위반행위자는 금액을 줄여 부과할 수 없다.
    var effectivePct = discountPct;
    var discountBlocked = false;
    if (delinquent && discountPct > 0) {
      effectivePct = 0;
      discountBlocked = true;
    }

    var r1 = calcAmount(baseAmount, capAmount, effectivePct, selfPay);
    var adjustedAmount = r1.raw;
    var preCapAmount = r1.preCap;
    var capApplied = r1.capped;
    var afterAdjust = r1.afterAdj;
    var finalCharge = r1.finalAmount;
    var selfPayAmount = afterAdjust - finalCharge;
    var floorCut = adjustedAmount - preCapAmount;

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

    // 표 1: 1·2·3차 비교 (현재 위반행위)
    var roundTable = [];
    for (var ri = 0; ri < ROUNDS.length; ri++) {
      var rBase = violation.amounts[ri];
      var rr = calcAmount(rBase, capAmount, effectivePct, selfPay);
      roundTable.push({
        key: ROUNDS[ri].key, label: ROUNDS[ri].label, baseAmount: rBase,
        finalAmount: rr.finalAmount, capped: rr.capped, selected: ri === roundIdx
      });
    }

    // 표 2: 감경 시나리오 (0~50%)
    var adjustTable = [];
    for (var ai = 0; ai < DISCOUNT_PCTS.length; ai++) {
      var p = DISCOUNT_PCTS[ai];
      var blocked = delinquent && p > 0;
      var eff = blocked ? 0 : p;
      var ar = calcAmount(baseAmount, capAmount, eff, selfPay);
      adjustTable.push({
        pct: p, effectivePct: eff, blocked: blocked, preCap: ar.preCap,
        capped: ar.capped, finalAmount: ar.finalAmount, selected: p === discountPct
      });
    }

    // 표 3: 자진납부 감경 적용 비교
    var selfNone = calcAmount(baseAmount, capAmount, effectivePct, false);
    var selfYes = calcAmount(baseAmount, capAmount, effectivePct, true);
    var selfTable = [
      { key: 'none', label: '일반 부과 (자진납부 감경 없음)', pct: 0,
        amount: selfNone.afterAdj, discount: 0, finalAmount: selfNone.finalAmount, selected: !selfPay },
      { key: 'self', label: '의견제출 기한 내 자진납부 — 20% 감경', pct: RULES.selfPayPct,
        amount: selfYes.afterAdj, discount: selfYes.afterAdj - selfYes.finalAmount,
        finalAmount: selfYes.finalAmount, selected: selfPay }
    ];

    // 표 4: 위반행위 전체 비교표 (별표 10 개별기준 27개 항목)
    var allTable = VIOLATIONS.map(function (v) {
      return {
        key: v.key, letter: v.letter, ho: v.ho, short: v.short, basis: v.basis, article: v.article,
        tiered: v.tiered, cap: RULES.cap, amounts: v.amounts.slice(), selected: v.key === violation.key
      };
    });

    // 표 5: 체납가산금 민감도 (현재 최종 과태료 기준)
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

    // 표 6: 불복·의견제출 기한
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

    var out = {
      ok: true,
      violation: violation.key,
      letter: violation.letter,
      ho: violation.ho,
      vioShort: violation.short,
      vioName: violation.name,
      vioBasis: violation.basis,
      vioArticle: violation.article,
      tiered: violation.tiered,
      capAmount: capAmount,
      round: roundKey,
      roundLabel: ROUNDS[roundIdx].label,
      repeatYears: RULES.repeatYears,
      baseAmount: baseAmount,
      discountPct: discountPct,
      effectivePct: effectivePct,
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
      adjustTable: adjustTable,
      selfTable: selfTable,
      allTable: allTable,
      lateTable: lateTable,
      dueTable: dueTable
    };
    out.tableNotes = {
      checksCaption: '적용 기준 판정 — 「소방시설 설치 및 관리에 관한 법률」 제61조·시행령 제52조·별표 10(개정 2025. 11. 25.) · 질서위반행위규제법 제16조~제24조·시행령 제5조 · 국고금 관리법 제47조① (2026-12-28 원문 대조)',
      roundCaption: '소방시설법 시행령 별표 10 — 1차·2차·3차 이상 위반 금액 비교 ('
        + violation.letter + ' ' + violation.short + ' · 현재 감경 ' + effectivePct + '%'
        + (selfPay ? ' · 자진납부 20% 감경' : '') + ' 반영 · 법 제61조① 상한 ' + comma(capAmount) + '원)'
        + (violation.tiered ? '' : ' — 이 항목은 1·2·3차 구분 없이 단일 금액'),
      adjustCaption: '소방시설법 시행령 별표 10 일반기준 다목 — 과태료 금액의 2분의 1 범위 감경(0~50%) 시나리오 (기본 ' + comma(baseAmount) + '원 · 가중 조항 없음'
        + (delinquent ? ' · 체납 중 감경 불가(0% 적용)' : '') + ')',
      selfCaption: '질서위반행위규제법 제18조①·시행령 제5조 — 의견제출 기한 내 자진납부 감경(부과될 과태료의 100분의 20 범위 이내) 비교',
      allCaption: '소방시설 설치 및 관리에 관한 법률 시행령 [별표 10] 과태료의 부과기준(제52조 관련, 개정 2025. 11. 25.) — 개별기준 27개 항목 전체 (단위: 원; 1·2·3차 칸이 같은 항목은 단일 금액)',
      lateCaption: '질서위반행위규제법 제24조 — 체납가산금 민감도 (가산금 3% + 중가산금 매 1개월 1.2% · 60개월 상한, 30일 = 1개월 기준 참고) · 현재 최종 과태료 ' + comma(finalCharge) + '원 기준'
        + (selfPay ? ' · 자진납부 감경 선택 시 연체가산금 미적용(표는 참고)' : ''),
      dueCaption: '질서위반행위규제법 제16조①(사전통지 의견제출 10일 이상) · 제18조①(자진납부 감경) · 제20조①(이의제기 60일) · 제21조①(법원 통보 14일) — 사전통지일·부과 통지일 기준'
    };
    out.checks = buildChecks(out);
    out.warnings = buildWarnings(out);
    return out;
  }

  function buildChecks(r) {
    var checks = [];

    checks.push({
      label: '적용 법령',
      badge: '소방시설법 과태료 (별표 10)',
      detail: '「소방시설 설치 및 관리에 관한 법률」 제61조①(15개 호, 300만원 이하의 과태료) · 시행령 제52조·[별표 10] 과태료의 부과기준(개정 2025. 11. 25.). 별표 10 개별기준 15개 목·27개 항목이 1차·2차·3차 이상 금액(또는 단일 금액)을 정합니다.'
    });
    checks.push({
      label: '위반행위 (별표 10 ' + r.letter + ')',
      badge: r.letter + '. ' + r.vioShort,
      detail: r.vioBasis + ' · ' + r.vioArticle + ' — ' + r.vioName + ' — 법 제61조① 300만원 이하 과태료.'
    });
    checks.push({
      label: '위반 차수 (별표 10 일반기준 가목·나목)',
      badge: r.roundLabel,
      detail: '동일 위반행위 가중 부과기준은 최근 1년간 같은 위반행위로 과태료 부과처분을 받은 경우에 적용합니다. 기간은 부과처분을 받은 날과 그 처분 후 다시 같은 위반행위를 하여 적발된 날을 기준으로 하고, 가중처분의 적용 차수는 그 위반행위 전 부과처분 차수(기간 내 둘 이상이면 높은 차수)의 다음 차수로 합니다. '
        + (r.tiered
          ? '이 항목(다·차·거)은 1차·2차·3차 이상 금액이 다릅니다.'
          : '이 항목은 별표 10에 1차·2차·3차 이상 구분 없이 단일 금액만 정해져 있어, 반복 위반이어도 같은 금액입니다.')
    });
    checks.push({
      label: '과태료 기본 금액 (별표 10 개별기준)',
      badge: comma(r.baseAmount) + '원',
      detail: r.roundLabel + ' 기준 금액은 ' + comma(r.baseAmount) + '원입니다. (별표 10 ' + r.letter + ' — 1차·2차·3차 이상 금액은 아래 표 참고)'
    });

    if (r.discountBlocked) {
      checks.push({
        label: '감경·가중 (별표 10 일반기준 다목)',
        badge: '체납 중 감경 불가 — 0% 적용',
        detail: '과태료를 체납하고 있는 위반행위자에 대해서는 금액을 줄여 부과할 수 없습니다(일반기준 다목 단서). 입력한 감경률 ' + r.discountPct + '%를 적용하지 않고 0%로 계산했습니다. 별표 10에는 별도의 가중 조항이 없어 가중도 적용하지 않습니다.'
      });
    } else if (r.effectivePct > 0) {
      checks.push({
        label: '감경·가중 (별표 10 일반기준 다목)',
        badge: '감경 ' + r.effectivePct + '%',
        detail: '사소한 부주의·오류, 시정·해소 노력, 처음 위반으로 3년 이상 모범 영위, 화재 등 재난·사업 여건 악화, 다른 법률에 따른 처분, 그 밖에 감경이 필요하다고 인정되는 경우(1~6호)에는 개별기준 과태료의 2분의 1 범위에서 줄여 부과할 수 있습니다(다목). ' + comma(r.baseAmount) + '원 × (1 − ' + r.effectivePct + '%) = ' + comma(Math.round(r.adjustedAmount)) + '원'
      });
    } else {
      checks.push({
        label: '감경·가중 (별표 10 일반기준 다목)',
        badge: '없음 (0%) — 감경만 가능',
        detail: '별표 10 일반기준은 다목의 2분의 1 범위 감경(0~50%)만 정하고 별도의 가중 조항(라목 등)은 없습니다. 감경을 적용하지 않았습니다. 감경 여부와 비율은 부과권자가 위반정도·동기·결과 등을 고려해 정합니다.'
      });
    }

    if (r.capApplied) {
      checks.push({
        label: '법정 상한 (법 제61조①)',
        badge: '적용 — ' + comma(r.capAmount) + '원',
        detail: '감경 후 금액 ' + comma(r.preCapAmount) + '원이 법 제61조①의 상한 ' + comma(r.capAmount) + '원을 넘어 상한으로 제한했습니다.'
      });
    } else {
      checks.push({
        label: '법정 상한 (법 제61조①)',
        badge: '해당 없음 (상한 ' + comma(r.capAmount) + '원)',
        detail: '감경 후 금액 ' + comma(r.preCapAmount) + '원은 법 제61조①의 상한(300만원 이하) ' + comma(r.capAmount) + '원 이하입니다. 별표 10에는 가중 조항이 없어 상한을 넘는 경우는 생기지 않습니다.'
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
        ? '감경, 자진납부 감경을 반영한 최종 과태료는 ' + comma(r.finalCharge) + '원입니다.'
        : '별표 10의 ' + r.roundLabel + ' 기준 금액 ' + comma(r.finalCharge) + '원입니다.'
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
      label: '부과권자 (법 제61조②)',
      badge: '소방청장 · 시·도지사 · 소방본부장 · 소방서장',
      detail: '법 제61조②는 제1항에 따른 과태료를 대통령령으로 정하는 바에 따라 소방청장, 시·도지사, 소방본부장 또는 소방서장이 부과·징수한다고 정합니다. 실제 부과는 관할 소방서장 등이 하며, 고지서가 우선합니다.'
    });

    checks.push({
      label: '별표 10 일반기준 — 가중 조항 없음',
      badge: '감경(다목)만 ½ 범위 · 가중 규정 없음',
      detail: '현행 별표 10(개정 2025. 11. 25.) 일반기준은 가목·나목(최근 1년간 반복 시 다음 차수)과 다목(2분의 1 범위 감경, 체납 중 감경 불가)만 두고 별도의 가중 조항은 없습니다. 다른 법령 별표에 있는 「과태료 금액의 2분의 1 범위 가중」 조항이 이 별표에는 없으므로, 계산기는 감경만 적용합니다.'
    });

    return checks;
  }

  function buildWarnings(r) {
    var w = [];
    if (r.discountPct !== 0) {
      w.push({
        label: '감경은 재량',
        detail: '소방시설법 시행령 별표 10 일반기준 다목 — 개별기준 과태료의 2분의 1 범위에서 줄여 부과할 수 있고, 사유(1~6호)가 있는지와 비율은 부과권자가 판단합니다. 입력한 감경률 ' + r.discountPct + '%는 참고 계산입니다.'
      });
    }
    if (r.discountBlocked) {
      w.push({
        label: '체납 중 감경 불가',
        detail: '별표 10 일반기준 다목 단서 — 과태료를 체납하고 있는 위반행위자에 대해서는 감경할 수 없습니다. 입력한 감경률 ' + r.discountPct + '%를 0%로 계산했습니다. 체납 과태료를 완납한 뒤라면 감경 여부를 다시 따져 볼 수 있습니다.'
      });
    }
    if (r.selfPay) {
      w.push({
        label: '자진납부 감경 — 부과·징수절차 종료',
        detail: '질서위반행위규제법 제18조②·시행령 제5조 — 의견제출 기한 이내에 감경된 과태료를 납부하면 해당 질서위반행위에 대한 부과 및 징수절차가 종료되어 의견 제출과 이의제기를 할 수 없습니다. 감경은 부과될 과태료의 100분의 20 범위 이내(최대치 적용)이며 부과권자 재량입니다.'
      });
    }
    w.push({
      label: '동일 위반 가중 기간 — 최근 1년',
      detail: '소방시설법 시행령 별표 10 일반기준 가목 — 최근 1년간 같은 위반행위로 과태료 부과처분을 받은 경우에 2차·3차 이상 부과기준을 적용합니다. 다만 별표 10에서 1차·2차·3차 이상 금액을 달리 정한 항목은 다(피난시설·방화시설), 차(점검기록표), 거(보고·자료제출·출입검사) 3개뿐이고, 나머지 24개 항목은 반복 위반이어도 같은 금액입니다.'
    });
    w.push({
      label: '가중 조항 없음 — 감경만 가능',
      detail: '별표 10 일반기준에는 다목의 2분의 1 범위 감경만 있고 별도의 가중 조항이 없습니다. 과태료는 법 제61조①의 상한 300만원 이하 범위에서 감경만 계산합니다.'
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
      detail: '실제 과태료는 부과권자가 위반행위·위반 차수·감경 사유·자진납부 여부를 확인해 부과하며, 과태료 부과 고지서에 적힌 금액이 우선합니다.'
    });
    return w;
  }

  return {
    compute: compute,
    RULES: RULES,
    VIOLATIONS: VIOLATIONS,
    ROUNDS: ROUNDS,
    DISCOUNT_PCTS: DISCOUNT_PCTS,
    LATE_DAYS: LATE_DAYS,
    lists: lists,
    floor10: floor10,
    parseDate: parseDate
  };
});
