/* 대체초지조성비 계산 엔진 — 2026-12-25 기준.
   근거 (원문 대조, 2026-12-25):
     · 「초지법」 [시행 2026. 6. 16.] [법률 제21808호, 2026. 6. 16., 일부개정]
       제2조제5호(초지조성단가 = 초지 1제곱미터 조성 비용, 농림축산식품부장관이 매년 산출·고시),
       제23조(초지의 전용 등 — ① 전용 가능 9호, ② 허가, ③ 조성 완료 후 25년 지난 초지는 신고, ④ 국가·지방자치단체 협의,
       ⑤ 축사 용지 전용은 허가·신고 제외, ⑥⑦ 35일 처리·간주, ⑧ 대체초지조성비는 시장·군수·구청장 부과·징수,
       축산발전기금 납부, 감면 단서 5호, ⑨ 납입기준금액 = 초지조성단가(경운초지 기준) + 초지조성 후 3년간 초지관리비,
       ⑩ 매년 고시, ⑪ 감면기준은 대통령령, ⑫ 1천만원 초과 시 분할납부, ⑬ 납입보증보험증서 등 예치 — 국가·지자체·공공기관 면제, ⑭ 시행령 위임),
       제23조의2(전용허가 취소 등 — 제23조⑧ 대체초지조성비 미납 포함), 제23조의3(용도변경 승인 — 전용 목적사업 완료 후 5년 이내 다른 목적;
       감면 시설 부지로 전용된 토지를 감면되지 않거나 감면비율이 낮은 시설 부지로 사용 시 차액 납부), 제27조(원상회복 명령),
       제30조①(1년 이하 징역 또는 확인된 연도의 초지조성단가 × 전용면적(㎡) × 3배 이하 벌금), ②(1년 이하 징역 또는 1천만원 이하 벌금).
       2026. 6. 16. 개정(법률 제21808호)은 제12조① 허가취소 사유에 '정당한 사유 없이'를 추가한 것으로 제23조는 변동 없음.
     · 「초지법 시행령」 [시행 2026. 12. 3.] [대통령령 제36878호, 2026. 12. 1., 타법개정]
       제16조(전용허가 등), 제16조의2(납부절차 등 — ① 허가등 시 전부·일부 미리 납부 또는 납부를 허가등의 조건, ② 시·군·구 → 기금관리자 통보,
       ③ 기금관리자 납부고지(국가·지자체는 납부기간 1년까지), ④ 신고납부, ⑤ 납부기간 20일 이상 30일 이내, 연장은 재난 1년 이내·그 밖의 사유 30일 이내 각 1회,
       ⑥ 지체금 3%, ⑦ 환급 사유(과오납부·사업 중단 등·전용면적 감소), ⑧ 환급 요청 시 지급, ⑨ 훼손 부분 복구 후 환급 요청, ⑩ 수납상황 보고, ⑪ 이의신청 30일),
       제16조의3(감면대상 등 — ① 중요 산업시설 9호, ② 공용·공공용시설 11호, ④ 수도권 외 읍·면지역 농업인 주택, ⑤ 감면기준 = 별표 2),
       제17조(분할납부 — ① 1천만원, ② 부과금액의 100분의 30 허가등 전 납부 + 잔액 3년 이내 3회 이내, ③ 신청서, ④ 결정·통지),
       제18조(납입보증보험증서 등의 예치 — ① 기금관리자 수취인 보증서, 보증기간 각 납부기한 + 30일, 보증금액 100분의 110 이상,
       ② 미납 시 대지급금 충당, ③ 공공기관의 운영에 관한 법률 제4조 공공기관은 면제),
       제20조(용도변경 승인 — 5년, 전용 목적사업 완료일부터), 제21조(용도변경에 따른 납부절차 — ② 용도변경 승인 당시 감면비율 적용 금액 − 이미 납부한 금액)
       [별표 2] <개정 2023. 12. 19.> 대체초지조성비의 감면기준(제16조의3제5항 관련).
     · 「초지법 시행규칙」 [시행 2025. 12. 26.] [농림축산식품부령 제745호, 2025. 12. 26., 타법개정]
       제15조의3(고지납부 — 수납기관 농업협동조합중앙회·축산업협동조합), 제15조의4(신고납부 — 허가등 받은 날부터 30일 이내, 30일 범위 1회 연장, 지체금 3%),
       제15조의5(납부기간 연장 — 지체금 3%), 제15조의6(환급 — 국세환급가산금 이율), 제15조의7(분할납부 — 별지 제14호의9·10서식),
       제15조의8(보증서 등 예치 — 허가등 한 날부터 30일 이내)
     · 농림축산식품부고시 제2026-112호 [2026. 12. 2. 시행] (종전 제2025-330호 폐지):
       초지조성단가(1ha당) 경운초지 13,189천원 · 불경운초지 10,510천원 · 임간초지 8,582천원,
       대체초지조성비 납입기준액 21,477천원/ha = 초지조성단가(A) 13,189천원 + 3년간 초지관리비(B) 8,288천원.
       제2025-330호(2025. 7. 31. 시행): 경운 12,000 · 불경운 9,392 · 임간 7,754 · 관리비 7,508 · 납입기준액 19,508천원/ha.
       제2022-23호(2022. 2. 14. 시행): 경운 9,291 · 불경운 6,422 · 임간 4,755 · 관리비 6,935 · 납입기준액 16,226천원/ha.
     · 「국고금 관리법」 [시행 2026. 1. 2.] [법률 제21065호] 제3조①2호(중앙관서의 장이 관리·운용하거나 그 업무를 위탁한 기금에 적용),
       제47조①(국고금의 수입·지출에서 10원 미만의 끝수는 계산하지 아니하고, 전액이 10원 미만일 때에도 계산하지 않음).
       「축산발전기금 운영 규정」 [시행 2026. 2. 2.] [농림축산식품부훈령 제580호] 제3조(국고금관리법 등 관계 법령에서 따로 정한 사항 우선) ·
       대체초지조성비는 축산발전기금 수입(초지법 제23조⑧). 초지법령에 별도 끝수 규정은 없음.
     · 이 계산기는 참고값을 산정한다. 실제 부과액은 시장·군수·구청장이 결정하고 농협경제지주회사(기금관리자)가 고지한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcGrasslandReplacementFee = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PYEONG_SQM = 3.305785; // 1평 = 400/121㎡ ≈ 3.305785㎡

  var RULES = {
    year: 2026,
    roundUnit: 10,               // 국고금 관리법 제47조① — 10원 미만 절사
    splitThreshold: 10000000,    // 시행령 제17조① — 1천만원
    splitPrepayRate: 0.30,       // 시행령 제17조② — 부과금액의 100분의 30, 허가등 전
    splitMaxYears: 3,            // 시행령 제17조② — 3년 이내
    splitMaxCount: 3,            // 시행령 제17조② — 3회 이내
    bondRate: 1.10,              // 시행령 제18조① — 보증금액 100분의 110 이상
    bondGraceDays: 30,           // 시행령 제18조① — 보증기간 = 각 납부기한 + 30일
    bondDepositDays: 30,         // 시행규칙 제15조의8 — 허가등 한 날부터 30일 이내 예치
    payMinDays: 20,              // 시행령 제16조의2⑤ — 20일 이상
    payMaxDays: 30,              // 시행령 제16조의2⑤ — 30일 이내
    payExtDisasterMonths: 12,    // 시행령 제16조의2⑤1호 — 재난: 1년 이내
    payExtOtherDays: 30,         // 시행령 제16조의2⑤2호 — 그 밖의 사유: 30일 이내
    declaredPayDays: 30,         // 시행규칙 제15조의4② — 허가등 받은 날부터 30일 이내
    declaredExtDays: 30,         // 시행규칙 제15조의4② — 30일 범위 1회
    lateFeeRate: 0.03,           // 시행규칙 제15조의5②·제15조의4② — 지체금 100분의 3
    objectionDays: 30,           // 시행령 제16조의2⑪ — 이의신청 30일
    reuseYears: 5,               // 시행령 제20조 — 용도변경 승인 5년
    newReportYears: 25,          // 법 제23조③ — 조성 완료 후 25년 지난 초지 신고
    permitDays: 35,              // 법 제23조⑥ — 허가·신고 처리 35일
    penaltyRate: 3,              // 법 제30조① — 초지조성단가 × 면적 × 3배 이하 벌금
    penalty2Max: 10000000,       // 법 제30조② — 1천만원 이하 벌금
    school660: 660               // [별표 2] 제5호 가목 — 660㎡ 이내
  };

  // 농림축산식품부고시 — 초지조성단가 및 대체초지조성비 납입기준액 (1ha당, 원)
  var NOTICES = {
    '2026-112': {
      key: '2026-112', label: '농림축산식품부고시 제2026-112호', short: '제2026-112호', date: '2026. 12. 2.',
      noticeDate: '2026-12-02', current: true,
      cultivated: 13189000, noTill: 10510000, forest: 8582000,
      manage: 8288000, base: 21477000, repealed: '제2025-330호'
    },
    '2025-330': {
      key: '2025-330', label: '농림축산식품부고시 제2025-330호', short: '제2025-330호', date: '2025. 7. 31.',
      noticeDate: '2025-07-31', current: false,
      cultivated: 12000000, noTill: 9392000, forest: 7754000,
      manage: 7508000, base: 19508000, repealed: '제2022-23호'
    },
    '2022-23': {
      key: '2022-23', label: '농림축산식품부고시 제2022-23호', short: '제2022-23호', date: '2022. 2. 14.',
      noticeDate: '2022-02-14', current: false,
      cultivated: 9291000, noTill: 6422000, forest: 4755000,
      manage: 6935000, base: 16226000, repealed: '제2019-10호'
    }
  };
  var NOTICE_ORDER = ['2026-112', '2025-330', '2022-23'];      // 최신 순 (선택 상자)
  var NOTICE_CHRONO = ['2022-23', '2025-330', '2026-112'];     // 연대순 (비교표)

  var KINDS = {
    cultivated: { key: 'cultivated', short: '경운초지', label: '경운초지 — 갈아엎어 조성', note: '대체초지조성비 납입기준액의 기준(법 제23조⑨)' },
    noTill: { key: 'noTill', short: '불경운초지', label: '불경운초지 — 갈지 않고 조성', note: '' },
    forest: { key: 'forest', short: '임간초지', label: '임간초지 — 나무 사이 조성', note: '' }
  };
  var KIND_ORDER = ['cultivated', 'noTill', 'forest'];

  // 초지법 시행령 [별표 2] <개정 2023. 12. 19.> 대체초지조성비의 감면기준(제16조의3제5항 관련)
  var RELIEFS = {
    none: { key: 'none', group: '', label: '해당 없음 (감면 없음)', short: '해당 없음', rate: 0, note: '', caution: '' },

    // 1. 중요 산업시설 — 법 제23조⑧1호 · 영 제16조의3①
    impDefense: { key: 'impDefense', group: '1. 중요 산업시설', label: '중요군수산업시설·기간산업시설 — 중앙행정기관의 장이 감면추천', short: '중요군수·기간산업시설 50%', rate: 0.5, note: '[별표 2] 1호 가목 · 제16조의3①1·2호', caution: '중앙행정기관의 장이 감면 추천하는 경우로 한정' },
    impIndustrial: { key: 'impIndustrial', group: '1. 중요 산업시설', label: '산업입지 및 개발에 관한 법률 제2조제8호 산업단지', short: '산업단지 100% (수도권 제외)', rate: 1, note: '[별표 2] 1호 나목', caution: '「수도권정비계획법」 제2조제1호 수도권에 소재하는 산업단지는 제외' },
    impVenture: { key: 'impVenture', group: '1. 중요 산업시설', label: '벤처기업집적시설·산업기술단지', short: '벤처기업집적시설·산업기술단지 100%', rate: 1, note: '[별표 2] 1호 다목', caution: '' },
    impEnterprise: { key: 'impEnterprise', group: '1. 중요 산업시설', label: '기업도시개발구역 안에 설치하는 시설용지', short: '기업도시 시설용지 50%', rate: 0.5, note: '[별표 2] 1호 라목', caution: '택지로 조성하는 경우 제외' },
    impLogistics: { key: 'impLogistics', group: '1. 중요 산업시설', label: '물류시설 — 종합물류기업 인증자가 설치', short: '물류시설 50%', rate: 0.5, note: '[별표 2] 1호 마목', caution: '「물류정책기본법」 제38조 종합물류기업으로 인증받은 자가 설치하는 것에 한정' },
    impTourism: { key: 'impTourism', group: '1. 중요 산업시설', label: '관광진흥법 제2조 관광지·관광단지', short: '관광지·관광단지 100%', rate: 1, note: '[별표 2] 1호 바목', caution: '' },
    impInnovation: { key: 'impInnovation', group: '1. 중요 산업시설', label: '혁신도시개발예정지구 안에 설치하는 시설용지', short: '혁신도시 시설용지 50%', rate: 0.5, note: '[별표 2] 1호 사목', caution: '택지로 조성하는 경우 제외' },
    impAdvanced: { key: 'impAdvanced', group: '1. 중요 산업시설', label: '첨단투자지구에 설치하는 시설용지 (2024. 1. 1.~2025. 12. 31. 한시)', short: '첨단투자지구 50% (한시 종료)', rate: 0.5, note: '[별표 2] 1호 아목 · 제16조의3①9호', caution: '2024. 1. 1.부터 2025. 12. 31.까지 초지전용허가를 신청하거나 초지전용신고를 하는 경우로 한정 — 2026년 이후 신청분은 해당 없음' },

    // 2. 공용 또는 공공용시설 — 법 제23조⑧2호 · 영 제16조의3②
    pubDefense: { key: 'pubDefense', group: '2. 공용·공공용시설', label: '국방·군사시설', short: '국방·군사시설 100%', rate: 1, note: '[별표 2] 2호 가목', caution: '국가 또는 지방자치단체가 공용·공공용 목적으로 전용하는 경우로 한정' },
    pubOffice: { key: 'pubOffice', group: '2. 공용·공공용시설', label: '공공청사', short: '공공청사 100%', rate: 1, note: '[별표 2] 2호 나목', caution: '국가 또는 지방자치단체가 공용·공공용 목적으로 전용하는 경우로 한정' },
    pubRoad: { key: 'pubRoad', group: '2. 공용·공공용시설', label: '도로·하천·철도', short: '도로·하천·철도 100%', rate: 1, note: '[별표 2] 2호 다목', caution: '국가 또는 지방자치단체가 공용·공공용 목적으로 전용하는 경우로 한정' },
    pubPort: { key: 'pubPort', group: '2. 공용·공공용시설', label: '항만 및 공항시설', short: '항만·공항시설 50%', rate: 0.5, note: '[별표 2] 2호 라목', caution: '국가 또는 지방자치단체가 공용·공공용 목적으로 전용하는 경우로 한정' },
    pubFarmland: { key: 'pubFarmland', group: '2. 공용·공공용시설', label: '농지개량시설', short: '농지개량시설 100%', rate: 1, note: '[별표 2] 2호 마목', caution: '국가 또는 지방자치단체가 공용·공공용 목적으로 전용하는 경우로 한정' },
    pubLand: { key: 'pubLand', group: '2. 공용·공공용시설', label: '국토보존시설', short: '국토보존시설 100%', rate: 1, note: '[별표 2] 2호 바목', caution: '국가 또는 지방자치단체가 공용·공공용 목적으로 전용하는 경우로 한정' },
    pubDam: { key: 'pubDam', group: '2. 공용·공공용시설', label: '댐시설 및 그 수몰대상지', short: '댐시설·수몰대상지 100%', rate: 1, note: '[별표 2] 2호 사목', caution: '국가 또는 지방자치단체가 공용·공공용 목적으로 전용하는 경우로 한정' },
    pubElementary: { key: 'pubElementary', group: '2. 공용·공공용시설', label: '초등학교 시설 (초·중등교육법)', short: '초등학교 시설 60%', rate: 0.6, note: '[별표 2] 2호 아목 1)', caution: '「초·중등교육법」에 따른 초등학교 시설만 100분의 60 면제 — 그 밖의 학교는 50%' },
    pubSchool: { key: 'pubSchool', group: '2. 공용·공공용시설', label: '학교시설 (초·중등교육법·고등교육법, 초등학교 제외)', short: '그 밖의 학교시설 50%', rate: 0.5, note: '[별표 2] 2호 아목 2)', caution: '초등학교는 제외(초등학교 시설은 100분의 60 면제)' },
    pubYouth: { key: 'pubYouth', group: '2. 공용·공공용시설', label: '청소년수련시설·체육시설', short: '청소년수련·체육시설 50%', rate: 0.5, note: '[별표 2] 2호 자목', caution: '국가 또는 지방자치단체가 공용·공공용 목적으로 전용하는 경우로 한정' },
    pubWaste: { key: 'pubWaste', group: '2. 공용·공공용시설', label: '폐기물처리시설·분뇨처리시설·공공처리시설', short: '폐기물·분뇨·공공처리시설 100%', rate: 1, note: '[별표 2] 2호 차목', caution: '국가 또는 지방자치단체가 공용·공공용 목적으로 전용하는 경우로 한정' },
    pubRelocate: { key: 'pubRelocate', group: '2. 공용·공공용시설', label: '공공기관 지방이전 시설', short: '공공기관 지방이전 시설 100%', rate: 1, note: '[별표 2] 2호 카목', caution: '국가 또는 지방자치단체가 공용·공공용 목적으로 전용하는 경우로 한정' },
    pubOther: { key: 'pubOther', group: '2. 공용·공공용시설', label: '그 밖에 공용·공공용 시설', short: '그 밖의 공용·공공용 시설 50%', rate: 0.5, note: '[별표 2] 2호 타목', caution: '시·도지사와 협의하여 초지전용허가를 한 것으로서 농림축산식품부장관이 타당하다고 인정하는 경우로 한정' },

    // 3. 농업·축산업·임업 및 수산업 용지 — 법 제23조⑧3호
    agOwner: { key: 'agOwner', group: '3. 농업·축산업·임업·수산업 용지', label: '초지를 조성한 자(상속인 포함)가 전용', short: '초지 조성자 전용 100%', rate: 1, note: '[별표 2] 3호 가목', caution: '' },
    agOld: { key: 'agOld', group: '3. 농업·축산업·임업·수산업 용지', label: '타인이 조성한 초지로서 조성 완료 후 5년 이상 경과', short: '타인 조성 5년 경과 100%', rate: 1, note: '[별표 2] 3호 나목', caution: '' },
    agOther: { key: 'agOther', group: '3. 농업·축산업·임업·수산업 용지', label: '그 밖의 농업·축산업·임업·수산업 용지', short: '그 밖의 농업용지 50%', rate: 0.5, note: '[별표 2] 3호 다목', caution: '' },

    // 4. 제주 골프장업 시설 용지 — 법 제23조⑧4호
    jejuGolf: { key: 'jejuGolf', group: '4. 제주 골프장업 시설용지', label: '제주특별자치도 제229조 시행승인 골프장업 시설용지', short: '제주 골프장업 시설 50%', rate: 0.5, note: '[별표 2] 4호', caution: '' },

    // 5. 농업인이 건축하는 주택의 용지 — 법 제23조⑧5호 · 영 제16조의3④
    houseOwner: { key: 'houseOwner', group: '5. 농업인이 건축하는 주택의 용지', label: '초지를 소유한 농업인이 본인·가족 거주 또는 민박업을 위해 660㎡ 이내 전용', short: '농업인 주택 660㎡ 이내 100%', rate: 1, note: '[별표 2] 5호 가목 · 법 제23조⑧5호', caution: '660㎡ 이내의 범위에서 그 초지를 전용하는 경우로 한정' },
    houseOther: { key: 'houseOther', group: '5. 농업인이 건축하는 주택의 용지', label: '그 밖에 농업인이 주택을 건축하기 위하여 전용', short: '그 밖의 농업인 주택 50%', rate: 0.5, note: '[별표 2] 5호 나목 · 제16조의3④', caution: '「수도권정비계획법」 제2조제1호 수도권 외의 읍·면지역에 한정' },

    // 6. 제주투자진흥지구 등 — 법 제23조⑧ 각 호 외의 부분 단서
    freeJeju: { key: 'freeJeju', group: '6. 제주투자진흥지구 등', label: '제주투자진흥지구로 지정하기 위하여 전용', short: '제주투자진흥지구 50%', rate: 0.5, note: '[별표 2] 6호 가목', caution: '' },
    freeEconomy: { key: 'freeEconomy', group: '6. 제주투자진흥지구 등', label: '경제자유구역으로 지정하기 위하여 전용', short: '경제자유구역 100%', rate: 1, note: '[별표 2] 6호 나목', caution: '' },
    freeSpecial: { key: 'freeSpecial', group: '6. 제주투자진흥지구 등', label: '지역특화발전특구로 지정하기 위하여 전용', short: '지역특화발전특구 50%', rate: 0.5, note: '[별표 2] 6호 다목', caution: '' },
    freeStartup: { key: 'freeStartup', group: '6. 제주투자진흥지구 등', label: '중소기업창업 지원법에 따른 창업을 위하여 전용', short: '중소기업창업 100%', rate: 1, note: '[별표 2] 6호 라목', caution: '' }
  };
  var RELIEF_ORDER = [
    'none',
    'impDefense', 'impIndustrial', 'impVenture', 'impEnterprise', 'impLogistics', 'impTourism', 'impInnovation', 'impAdvanced',
    'pubDefense', 'pubOffice', 'pubRoad', 'pubPort', 'pubFarmland', 'pubLand', 'pubDam', 'pubElementary', 'pubSchool',
    'pubYouth', 'pubWaste', 'pubRelocate', 'pubOther',
    'agOwner', 'agOld', 'agOther',
    'jejuGolf',
    'houseOwner', 'houseOther',
    'freeJeju', 'freeEconomy', 'freeSpecial', 'freeStartup'
  ];

  // ---------------------------------------------------------------- 도우미
  function toNum(v, dflt) {
    if (v === null || v === undefined || v === '') return dflt;
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    return n;
  }
  function round2(x) { return Math.round(x * 100) / 100; }
  function round4(x) { return Math.round(x * 10000) / 10000; }
  function floor10(x) {
    if (!(x > 0)) return 0;
    var r = Math.round(x * 1e6) / 1e6;
    return Math.floor(r / RULES.roundUnit + 1e-9) * RULES.roundUnit;
  }
  function ceil10(x) {
    if (!(x > 0)) return 0;
    var r = Math.round(x * 1e6) / 1e6;
    return Math.ceil(r / RULES.roundUnit - 1e-9) * RULES.roundUnit;
  }
  function round1(x) { return Math.round(x * 10) / 10; }
  function comma(n) {
    var r = Math.round(Number(n) || 0);
    var neg = r < 0;
    var s = String(Math.abs(r)).replace(/\B(?=(?:\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + s;
  }
  function numText(x) {
    var n = Number(x) || 0;
    var r = round4(n);
    if (Math.abs(r) < 1e-9 && Math.abs(n) > 0) r = Math.round(n * 1e8) / 1e8;
    if (Math.abs(r - Math.round(r)) < 1e-9) return comma(r);
    var s = String(r);
    var parts = s.split('.');
    return parts[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, ',') + '.' + parts[1];
  }
  function pctText(x) {
    var r = round2(x);
    return (Math.abs(r - Math.round(r)) < 1e-9) ? String(Math.round(r)) : String(r);
  }

  function noticeList() {
    return NOTICE_ORDER.map(function (k) {
      var n = NOTICES[k];
      return {
        key: n.key, label: n.label, short: n.short, date: n.date, noticeDate: n.noticeDate, current: n.current,
        cultivated: n.cultivated, noTill: n.noTill, forest: n.forest, manage: n.manage, base: n.base,
        perSqm: round4(n.base / 10000)
      };
    });
  }
  function reliefList() {
    return RELIEF_ORDER.map(function (k) {
      var p = RELIEFS[k];
      return { key: p.key, group: p.group, label: p.label, short: p.short, rate: p.rate, note: p.note, caution: p.caution };
    });
  }
  function kindList() {
    return KIND_ORDER.map(function (k) {
      var p = KINDS[k];
      return { key: p.key, short: p.short, label: p.label, note: p.note };
    });
  }
  function reliefBuckets() {
    var out = [
      { rate: 0, key: 'none', label: '해당 없음 (감면 없음)', count: 0 },
      { rate: 1, key: 'full', label: '전액 면제 (100%)', count: 0 },
      { rate: 0.6, key: 'sixty', label: '100분의 60 면제 (초등학교 시설)', count: 0 },
      { rate: 0.5, key: 'half', label: '100분의 50 면제', count: 0 }
    ];
    RELIEF_ORDER.forEach(function (k) {
      var r = RELIEFS[k].rate;
      out.forEach(function (b) { if (Math.abs(b.rate - r) < 1e-9) b.count += 1; });
    });
    return out;
  }

  // ---------------------------------------------------------------- 계산
  function compute(input) {
    var o = input || {};
    var errors = [];
    var warnings = [];

    var noticeKey = NOTICES[o.notice] ? o.notice : '2026-112';
    var notice = NOTICES[noticeKey];
    var reliefKey = RELIEFS[o.relief] ? o.relief : 'none';
    var relief = RELIEFS[reliefKey];
    var kindKey = KINDS[o.kind] ? o.kind : 'cultivated';
    var kind = KINDS[kindKey];
    var areaUnit = (o.areaUnit === 'pyeong' || o.areaUnit === 'ha') ? o.areaUnit : 'sqm';
    var payMode = (o.payMode === 'split') ? 'split' : 'lump';
    var entity = (o.entity === 'state' || o.entity === 'publicOrg') ? o.entity : 'person';
    var splitCount = Math.round(toNum(o.splitCount, 3));
    if (!(splitCount >= 1 && splitCount <= RULES.splitMaxCount)) splitCount = RULES.splitMaxCount;

    var rawArea = toNum(o.area, 10000);
    if (!(rawArea > 0)) errors.push('초지 전용면적을 0보다 큰 값으로 입력하세요.');
    if (rawArea < 0) errors.push('초지 전용면적은 0 이상이어야 합니다.');

    var refundAreaSqm = toNum(o.refundArea, 0);
    if (refundAreaSqm < 0) errors.push('환급 대상 면적은 0 이상으로 입력하세요.');

    var areaSqm = areaUnit === 'ha' ? rawArea * 10000 : (areaUnit === 'pyeong' ? rawArea * PYEONG_SQM : rawArea);
    var areaHa = areaSqm / 10000;
    var areaPyeong = areaSqm / PYEONG_SQM;

    if (refundAreaSqm > areaSqm + 1e-9 && areaSqm > 0) {
      errors.push('환급 대상 면적(' + numText(refundAreaSqm) + '㎡)은 전용면적(' + numText(areaSqm) + '㎡)보다 클 수 없습니다.');
    }

    // ------------------------------------------------------------ 부과금액 · 감면
    var perSqm = notice.base / 10000;                   // 2026-112호: 2,147.7원/㎡
    var baseRaw = areaSqm > 0 ? areaSqm * perSqm : 0;
    var baseFee = floor10(baseRaw);
    var reliefAmount = floor10(baseFee * relief.rate);
    var final = baseFee - reliefAmount;
    if (final < 0) final = 0;

    // ------------------------------------------------------------ 고시 비교표
    var noticeTable = NOTICE_CHRONO.map(function (k, i) {
      var n = NOTICES[k];
      var amt = floor10(areaSqm * n.base / 10000);
      var prev = i > 0 ? NOTICES[NOTICE_CHRONO[i - 1]] : null;
      return {
        key: k, label: n.label, short: n.short, date: n.date,
        cultivated: n.cultivated, noTill: n.noTill, forest: n.forest, manage: n.manage, base: n.base,
        perSqm: round4(n.base / 10000),
        amount: amt,
        afterRelief: amt - floor10(amt * relief.rate),
        risePct: prev ? round2((n.base / prev.base - 1) * 100) : 0,
        selected: k === noticeKey
      };
    });

    // ------------------------------------------------------------ 초지조성단가 3종 · 벌금
    var kindTable = KIND_ORDER.map(function (k) {
      var p = KINDS[k];
      var price = notice[k];                              // 1ha당 초지조성단가
      var priceSqm = price / 10000;
      return {
        key: k, short: p.short, label: p.label, note: p.note,
        price: price, perSqm: round4(priceSqm),
        cost: floor10(areaSqm * priceSqm),
        penaltyMax: floor10(areaSqm * priceSqm * RULES.penaltyRate),
        selected: k === kindKey
      };
    });
    var kindRow = null;
    kindTable.forEach(function (r) { if (r.selected) kindRow = r; });

    // ------------------------------------------------------------ 면적별 표
    var areaList = [0.1, 0.5, 1, 3, 5, 10, 30];          // ha
    var areaTable = areaList.map(function (ha) {
      var sqm = ha * 10000;
      var amt = floor10(sqm * perSqm);
      var cut = floor10(amt * relief.rate);
      return { ha: ha, area: sqm, amount: amt, reliefAmount: cut, after: amt - cut, selected: Math.abs(ha - areaHa) < 0.0005 };
    });

    // ------------------------------------------------------------ 감면율별 요약
    var reliefTable = reliefBuckets().map(function (b) {
      var cut = floor10(baseFee * b.rate);
      return {
        key: b.key, label: b.label, rate: b.rate, count: b.count,
        reliefAmount: cut, after: baseFee - cut,
        selected: Math.abs(b.rate - relief.rate) < 1e-9
      };
    });

    // ------------------------------------------------------------ 분할납부
    var splitEligible = final > RULES.splitThreshold;
    var prepay = splitEligible ? floor10(final * RULES.splitPrepayRate) : 0;
    var remainder = splitEligible ? final - prepay : 0;
    var installs = [];
    if (splitEligible) {
      var per = floor10(remainder / splitCount);
      for (var i = 1; i <= splitCount; i += 1) {
        var amt = (i === splitCount) ? (remainder - per * (splitCount - 1)) : per;
        installs.push({
          no: i, amount: amt,
          bond: entity === 'person' ? ceil10(amt * RULES.bondRate) : 0,
          note: i === 1 ? '허가등 후 1년 이내' : (i === 2 ? '2년 이내' : (i === 3 ? '3년 이내' : '3년 이내'))
        });
      }
    }
    var bondTotal = (splitEligible && entity === 'person') ? ceil10(remainder * RULES.bondRate) : 0;
    var bondExempt = (entity !== 'person');
    var splitReason;
    if (final <= 0) splitReason = '납부할 대체초지조성비가 0원입니다.';
    else if (final > RULES.splitThreshold) splitReason = '부과금액 ' + comma(final) + '원 > 1천만원 — 시장·군수·구청장의 결정으로 분할납부 가능 (시행령 제17조①·②)';
    else splitReason = '부과금액 ' + comma(final) + '원 ≤ 1천만원 — 분할납부 대상 아님 (시행령 제17조①)';

    // ------------------------------------------------------------ 용도변경 · 환급
    var hasNewRelief = !!(o.newRelief && RELIEFS[o.newRelief]);
    var newRelief = hasNewRelief ? RELIEFS[o.newRelief] : null;
    var newRate = newRelief ? newRelief.rate : relief.rate;
    var newAmount = baseFee - floor10(baseFee * newRate);
    var additional = hasNewRelief ? Math.max(0, newAmount - final) : 0;
    var refundAmount = 0;
    if (refundAreaSqm > 0 && areaSqm > 0 && refundAreaSqm <= areaSqm + 1e-9) {
      refundAmount = Math.min(final, floor10(final * refundAreaSqm / areaSqm));
    }
    var refundRatio = areaSqm > 0 ? refundAreaSqm / areaSqm : 0;

    // ------------------------------------------------------------ 기타 금액
    var lateFee = floor10(final * RULES.lateFeeRate);
    var penaltyMax = kindRow ? kindRow.penaltyMax : 0;

    // ------------------------------------------------------------ 적용 기준 확인
    var checks = [];
    checks.push({
      key: 'notice',
      label: '적용 고시 — ' + notice.label + ' (' + notice.date + ' 시행)' + (notice.current ? ' · 현행' : ' · 종전'),
      ok: true,
      detail: '대체초지조성비 납입기준액 ' + comma(notice.base) + '원/ha = 경운초지 ' + comma(notice.cultivated) + '원 + 3년간 초지관리비 ' + comma(notice.manage) + '원 · ' + round4(perSqm) + '원/㎡'
        + (notice.current ? ' · 종전 ' + notice.repealed + ' 폐지' : ' · 현행은 제2026-112호(' + comma(NOTICES['2026-112'].base) + '원/ha)')
    });
    checks.push({
      key: 'area',
      label: '전용면적 — ' + numText(areaSqm) + '㎡ (' + numText(areaHa) + 'ha · ' + numText(round1(areaPyeong)) + '평)',
      ok: areaSqm > 0,
      detail: '입력 ' + numText(rawArea) + (areaUnit === 'ha' ? 'ha' : (areaUnit === 'pyeong' ? '평' : '㎡'))
        + ' → ' + numText(areaSqm) + '㎡ · ' + numText(round1(areaPyeong)) + '평 · ' + numText(areaHa) + 'ha (1평 = 3.305785㎡)'
    });
    checks.push({
      key: 'formula',
      label: '산정식 — ' + comma(notice.base) + '원/ha × ' + numText(areaHa) + 'ha = ' + comma(baseFee) + '원',
      ok: true,
      detail: '전용면적 ' + numText(areaSqm) + '㎡ × ' + round4(perSqm) + '원/㎡ = ' + numText(round4(baseRaw)) + '원 → 10원 미만 절사 ' + comma(baseFee) + '원 (법 제23조⑨ · ' + notice.short + ')'
    });
    checks.push({
      key: 'relief',
      label: '감면 — ' + (reliefKey === 'none' ? '해당 없음' : relief.short + ' (' + pctText(relief.rate * 100) + '%)'),
      ok: true,
      detail: reliefKey === 'none'
        ? '해당 없음 — 감면 전 금액 ' + comma(baseFee) + '원 전액'
        : relief.label + ' · ' + relief.note + (relief.caution ? ' · 조건: ' + relief.caution : '') + ' → 감면액 ' + comma(reliefAmount) + '원, 납부액 ' + comma(final) + '원'
    });
    checks.push({
      key: 'round',
      label: '10원 미만 절사',
      ok: true,
      detail: '국고금 관리법 제47조①: 국고금의 수입·지출에서 10원 미만의 끝수는 계산하지 아니하고, 전액이 10원 미만일 때에도 계산하지 않습니다. 대체초지조성비는 축산발전기금 수입(초지법 제23조⑧)이고 축산발전기금 운영 규정 제3조가 국고금관리법을 적용 법령으로 들고 있습니다. 초지법령에 별도 끝수 규정은 없습니다.'
    });
    checks.push({
      key: 'split',
      label: '분할납부 — ' + (splitEligible ? '대상 (1천만원 초과)' : '대상 아님'),
      ok: splitEligible,
      detail: splitEligible
        ? splitReason + ' · 허가등 전 30% ' + comma(prepay) + '원 + 잔액 ' + comma(remainder) + '원을 3년 이내 ' + splitCount + '회로 분할 (시행령 제17조②)'
        : splitReason
    });
    checks.push({
      key: 'bond',
      label: '납입보증보험증서 등 예치 — ' + (bondExempt ? '면제' : (bondTotal > 0 ? '잔액의 110% = ' + comma(bondTotal) + '원' : '대상 아님')),
      ok: true,
      detail: bondExempt
        ? (entity === 'state' ? '국가·지방자치단체' : '「공공기관의 운영에 관한 법률」 제4조 공공기관') + ' — 법 제23조⑬ 단서·시행령 제18조③에 따라 예치 면제'
        : (splitEligible
          ? '잔액 ' + comma(remainder) + '원 × 110% 이상 = ' + comma(bondTotal) + '원 · 보증기간은 분할 납부하는 대체초지조성비 각각의 납부기한에 30일을 가산 · 기금관리자(농협경제지주회사 대표이사) 수취인 보증서 · 허가등을 한 날부터 30일 이내 예치 (시행령 제18조①, 시행규칙 제15조의8)'
          : '분할납부 대상이 아니면 보증서 예치 의무가 없습니다(일시 납부).')
    });
    checks.push({
      key: 'period',
      label: '납부기간 — 20일 이상 30일 이내 (고지서 발행일부터)',
      ok: true,
      detail: '시행령 제16조의2⑤: 납부고지서 발행일부터 20일 이상 30일 이내의 납부기간을 정해 고지. 재난(1년 이내) 또는 그 밖의 부득이한 사유(30일 이내)로 각 한 차례 연장 가능(⑥ 지체금 3% 조건). 신고납부는 허가등을 받은 날부터 30일 이내, 30일 범위 1회 연장 가능(시행규칙 제15조의4②).'
    });
    checks.push({
      key: 'objection',
      label: '이의신청 — 납부고지 받은 날부터 30일 이내',
      ok: true,
      detail: '시행령 제16조의2⑪: 대체초지조성비 납부고지를 받은 납부의무자 중 이의가 있는 자는 고지 받은 날부터 30일 이내 관할 시장·군수·구청장에게 이의를 신청할 수 있습니다.'
    });
    checks.push({
      key: 'change',
      label: '용도변경 승인 — 전용 목적사업 완료 후 5년 이내',
      ok: true,
      detail: '법 제23조의3①·시행령 제20조: 초지전용 목적사업에 사용되고 있거나 사용된 토지를 목적사업 완료일부터 5년 이내 다른 목적으로 사용하려면 시장·군수·구청장의 승인. 감면 시설 부지로 전용된 토지를 감면되지 않거나 감면비율이 낮은 시설 부지로 사용하면 차액 납부(법 제23조의3②, 시행령 제21조②).'
    });
    checks.push({
      key: 'penalty',
      label: '무단전용 벌금 상한 — ' + comma(penaltyMax) + '원 (' + kind.short + ' 기준)',
      ok: true,
      detail: '법 제30조①: 허가를 받지 아니하거나 신고를 하지 아니하고 초지를 전용하거나 부정한 방법으로 허가를 받은 자는 1년 이하의 징역 또는 그 사실이 확인된 연도의 초지조성단가 × 전용면적(㎡) × 3배 이하의 벌금 (' + kind.short + ' ' + comma(notice[kindKey]) + '원/ha = ' + round4(notice[kindKey] / 10000) + '원/㎡ × ' + numText(areaSqm) + '㎡ × 3 = ' + comma(penaltyMax) + '원)'
    });
    checks.push({
      key: 'fund',
      label: '부과·징수 — 시장·군수·구청장 · 축산발전기금 납부',
      ok: true,
      detail: '법 제23조⑧: 대체초지조성비는 시장·군수·구청장이 부과·징수하며, 초지전용 허가·신고·협의를 하고 전용하려는 자는 「축산법」 제43조 축산발전기금에 납부. 시장·군수·구청장이 기금관리자(농협경제지주회사 대표이사)에게 통보하고 기금관리자가 납부고지(시행령 제16조의2②·③). 수납기관은 농협중앙회·축협(시행규칙 제15조의3③).'
    });

    // ------------------------------------------------------------ 확인할 점 (경고)
    warnings.push({
      label: '2026. 12. 2. 고시 인상 — 21,477천원/ha',
      detail: '농림축산식품부고시 제2026-112호가 2026. 12. 2. 공포·시행으로 대체초지조성비 납입기준액이 종전 19,508천원/ha에서 21,477천원/ha로 올랐습니다(19,508 → 21,477, +10.09%; 2022년 고시 16,226천원/ha 대비 +32.36%). 초지조성단가도 경운 12,000→13,189, 불경운 9,392→10,510, 임간 7,754→8,582천원/ha로 인상됐고, 3년간 초지관리비는 7,508→8,288천원/ha입니다. 고시는 공포한 날부터 시행되고 종전 제2025-330호는 폐지됩니다 — 허가·신고·협의 등 부과 시점의 현행 고시를 적용합니다.'
    });
    warnings.push({
      label: '초지조성단가 3종 — 대체초지조성비는 경운초지 기준',
      detail: '법 제23조⑨: 대체초지조성비의 납입기준금액은 제2조제5호의 초지조성단가[경운초지를 기준으로 한다]와 초지조성 후 3년간의 초지관리비를 합한 금액입니다. 고시 제2026-112호 기준 경운초지 13,189천원/ha · 불경운초지 10,510천원/ha · 임간초지 8,582천원/ha이고, 납입기준액은 경운초지 13,189천원 + 3년간 초지관리비 8,288천원 = 21,477천원/ha(2,147.7원/㎡)입니다. 초지조성 방법(경운·불경운·임간)은 납입기준액을 바꾸지 않고 초지조성단가 비교와 무단전용 벌금 참고에만 쓰입니다.'
    });
    warnings.push({
      label: '감면 — 시장·군수·구청장의 재량과 조건',
      detail: '법 제23조⑧ 단서는 시장·군수·구청장이 감면할 수 있다고 정하고, 감면 대상과 비율은 시행령 제16조의3·[별표 2] <개정 2023. 12. 19.>에 따릅니다. [별표 2] 비고의 조건(수도권 산업단지 제외, 택지 제외, 중앙행정기관 감면추천, 종합물류기업 인증, 시·도지사 협의·농림축산식품부장관 인정 등)을 함께 따져야 합니다. 이 계산기의 감면은 선택한 항목의 비율을 그대로 적용한 참고값입니다.'
    });
    warnings.push({
      label: '첨단투자지구 50% 감면 — 2024. 1. 1.~2025. 12. 31. 한시 종료',
      detail: '[별표 2] 1호 아목(시행령 제16조의3①9호)의 첨단투자지구 시설용지 100분의 50 면제는 「산업집적활성화 및 공장설립에 관한 법률」 제2조제8호의4 첨단투자지구에 설치하는 시설용지(택지로 조성하는 경우 제외)로서 2024년 1월 1일부터 2025년 12월 31일까지 초지전용허가를 신청하거나 초지전용신고를 하는 경우로 한정됩니다. 한시 기간이 지나 2026년 이후 신청·신고분에는 적용되지 않습니다.'
    });
    warnings.push({
      label: '초등학교 시설 60% — 그 밖의 학교는 50%',
      detail: '[별표 2] 2호 아목: 「초·중등교육법」에 따른 초등학교 시설은 100분의 60 면제, 「초·중등교육법」 및 「고등교육법」에 따른 학교(초등학교는 제외) 시설은 100분의 50 면제입니다. 국가 또는 지방자치단체가 공용·공공용 목적으로 전용하는 경우로 한정됩니다.'
    });
    warnings.push({
      label: '분할납부 — 1천만원 초과 · 30% 선납 · 잔액 3년 이내 3회',
      detail: '법 제23조⑫·시행령 제17조: 부과금액이 1천만원을 초과하면 시장·군수·구청장이 분할납부하게 할 수 있습니다. 부과금액의 100분의 30을 허가등 전에 내고, 잔액을 3년 이내의 기간 동안 3회 이내로 분할합니다. 허가등을 신청할 때 「초지법 시행규칙」 별지 제14호의9서식 분할납부신청서를 제출하고(처리기간 7일), 시장·군수·구청장이 분할납부 여부를 결정해 신청인(결정한 경우 기금관리자 포함)에게 알립니다. 이 조건의 부과금액 ' + comma(final) + '원은 ' + (splitEligible ? '1천만원을 초과해 분할납부 대상입니다. 선납 30% ' + comma(prepay) + '원, 잔액 ' + comma(remainder) + '원.' : '1천만원 이하로 분할납부 대상이 아닙니다.')
    });
    warnings.push({
      label: '납입보증보험증서 등 예치 — 110% 이상 · 각 납부기한 + 30일',
      detail: '법 제23조⑬·시행령 제18조①: 분할납부할 대체초지조성비는 기금관리자를 수취인으로 발행한 보증서 등(「지방자치단체를 당사자로 하는 계약에 관한 법률 시행령」 제37조제2항 각 호)을 예치해야 합니다. 보증기간은 분할 납부하는 대체초지조성비 각각의 납부기한에 30일을 가산한 기간, 보증금액은 해당 대체초지조성비의 100분의 110 이상입니다. 허가등을 한 날부터 30일 이내 예치합니다(시행규칙 제15조의8). 납부기한까지 내지 않으면 기금관리자가 보증서 발행기관에 대지급금을 청구해 충당합니다(제18조②). 국가·지방자치단체와 「공공기관의 운영에 관한 법률」 제4조 공공기관은 예치가 면제됩니다(법 제23조⑬ 단서·제18조③).'
    });
    warnings.push({
      label: '납부기간 20~30일 · 연장 · 지체금 3%',
      detail: '시행령 제16조의2⑤: 기금관리자는 납부고지서 발행일부터 20일 이상 30일 이내의 납부기간을 정해 고지합니다. 「재난 및 안전관리 기본법」에 따른 재난으로 어려우면 1년 이내, 그 밖의 부득이한 사유로 어려우면 30일 이내로 각 한 차례만 연장할 수 있고(⑤1·2호), 그 밖의 사유 연장은 납부기간이 지난 날부터 납부고지금액의 100분의 3에 상당하는 지체금 납부를 조건으로 할 수 있습니다(⑥·시행규칙 제15조의5②). 초지전용 허가등을 받은 자가 납부고지 전에 신고납부하려면 허가등 받은 날부터 30일 이내에 내야 하고 30일 범위에서 1회 연장할 수 있습니다(시행규칙 제15조의4②). 이 조건의 지체금 참고값은 ' + comma(lateFee) + '원(납부액의 3%)입니다.'
    });
    warnings.push({
      label: '10원 미만 절사 — 국고금 관리법 제47조①',
      detail: '초지법령에는 끝수 처리 규정이 따로 없습니다. 대체초지조성비는 축산발전기금 수입(초지법 제23조⑧)이고, 「축산발전기금 운영 규정」(농림축산식품부훈령 제580호) 제3조는 기금 운용·관리에 관하여 「국고금관리법」 등 관계 법령을 우선 적용하며, 국고금 관리법 제3조①2호는 중앙관서의 장이 관리·운용하거나 위탁한 기금에 이 법을 적용합니다. 국고금 관리법 제47조①에 따라 10원 미만의 끝수는 계산하지 않고 전액이 10원 미만일 때에도 계산하지 않습니다. 이 계산기는 부과금액·감면액·반환참고액을 10원 단위로 내림합니다.'
    });
    warnings.push({
      label: '무단전용 — 1년 이하 징역 또는 초지조성단가 × 면적 × 3배 이하 벌금',
      detail: '법 제30조①: 제23조제2항 또는 제3항을 위반하여 허가를 받지 아니하거나 신고를 하지 아니하고 초지를 전용하거나 부정한 방법으로 초지전용허가를 받은 자는 1년 이하의 징역 또는 그 사실이 확인된 연도의 초지조성단가에 전용한 부분의 면적(제곱미터)을 곱하여 산출한 금액의 3배 이하의 벌금에 처합니다. 법 제30조②: 제23조의3제1항을 위반해 승인을 받지 않고 초지에서 전용된 토지를 다른 용도로 사용한 자는 1년 이하의 징역 또는 1천만원 이하 벌금. 시장·군수·구청장은 원상회복을 명할 수 있고(제27조), 대체초지조성비를 내지 않으면 전용허가를 취소할 수 있습니다(제23조의2①4호). 이 조건의 벌금 상한 참고값(경운초지 기준)은 ' + comma(penaltyMax) + '원입니다.'
    });
    warnings.push({
      label: '용도변경 승인 — 전용 목적사업 완료 후 5년',
      detail: '법 제23조의3①·시행령 제20조: 초지전용 허가·신고 절차를 거쳐 목적사업에 사용되고 있거나 사용된 토지를 목적사업 완료일부터 5년 이내 다른 목적으로 사용하려면 「초지법 시행령」이 정하는 바에 따라 시장·군수·구청장의 승인을 받아야 합니다. 감면 비율이 높은 시설 부지로 전용된 토지를 감면이 없거나 감면비율이 낮은 시설 부지로 사용하려면 그에 해당하는 대체초지조성비를 내야 합니다(법 제23조의3②). 금액은 용도변경 승인 당시 해당 감면비율을 적용해 산정한 금액에서 이미 납부한 대체초지조성비를 뺀 금액입니다(시행령 제21조②). 이 계산기의 「용도변경 후 시설의 감면 항목」으로 차액을 미리 볼 수 있습니다.'
    });
    warnings.push({
      label: '환급 — 과오납·사업 중단·면적 감소 (가산금 포함)',
      detail: '시행령 제16조의2⑦: ① 과오납부한 금액이 있는 때, ② 사업의 중단 등으로 초지를 전용하지 아니하게 된 때, ③ 사업계획의 변경 등으로 전용하고자 하는 초지의 면적이 당초보다 감소한 때 시장·군수·구청장이 환급액을 결정해 납부자와 기금관리자에게 알립니다. 납부자 요청이 있으면 기금관리자가 지급합니다(⑧). ②·③으로 환급받으려면 환급대상 면적 중 초지가 훼손된 부분을 복구한 후에 요청해야 합니다(⑨). 환급가산금은 「국세기본법 시행령」 제43조의3제2항에 따른 국세환급가산금 이율로 계산합니다(시행규칙 제15조의6②). 이 계산기의 환급 참고액은 ' + comma(refundAmount) + '원입니다(환급가산금 제외).'
    });
    warnings.push({
      label: '축산발전기금 납부 — 시·군·구 부과, 농협경제지주 고지, 농협·축협 수납',
      detail: '법 제23조⑧: 대체초지조성비는 시장·군수·구청장이 부과·징수하며 「축산법」 제43조에 따른 축산발전기금에 납부합니다. 시장·군수·구청장은 초지전용 허가·신고·협의를 할 때 대체초지조성비 전부 또는 일부를 미리 납부하게 하거나 납부를 허가등의 조건으로 합니다(시행령 제16조의2①). 기금관리자는 농협경제지주회사 대표이사이고(시행령 제16조의2②), 납부고지는 기금관리자가 합니다(③). 수납기관은 농업협동조합중앙회와 축산업협동조합입니다(시행규칙 제15조의3③).'
    });
    warnings.push({
      label: '초지가 아닌 농지의 전용은 별도 — 농지보전부담금',
      detail: '이 계산기는 「초지법」에 따라 조성된 초지의 전용에 부과되는 대체초지조성비만 계산합니다. 「초지법」 제23조는 제5조에 따른 초지조성허가를 받아 조성된 초지의 전용에 적용됩니다. 전·답·과수원 등 일반 농지를 다른 용도로 전용할 때 부과되는 「농지법」 제38조 농지보전부담금, 산지전용부담금, 공유수면 점용료 등 다른 법령의 부담금은 이 계산기의 대상이 아닙니다.'
    });
    warnings.push({
      label: '초지조성 허가·신고 — 35일 처리, 25년 경과 초지는 신고',
      detail: '법 제23조②·③: 초지전용을 하려면 시장·군수·구청장의 허가를 받아야 하고, 초지조성이 완료된 날부터 25년이 지난 초지는 허가 대신 신고합니다. 국가·지방자치단체가 공용·공공용 시설 용지로 사용하려면 허가·신고를 갈음해 시장·군수·구청장과 협의합니다(④). 허가·신고 신청일부터 35일 이내 처리 결과를 통지하고, 기간 내 통지하지 않으면 기간이 끝난 다음 날 허가·신고수리한 것으로 봅니다(⑥·⑦). 「축산법」 제2조제1호에 따른 가축을 기르기 위한 축사 용지(초지법 제2조제1호의 축사는 제외)는 허가·신고 없이 전용할 수 있습니다(⑤) — 대체초지조성비 부과 대상인지는 관할 시·군·구에 확인하세요.'
    });
    if (newRelief && additional > 0) {
      warnings.push({
        label: '용도변경 추가 납부 — ' + comma(additional) + '원',
        detail: '당초 감면(' + (reliefKey === 'none' ? '해당 없음' : relief.short) + ')으로 납부한 ' + comma(final) + '원에서, 용도변경 후 감면(' + (o.newRelief === 'none' ? '해당 없음' : newRelief.short) + ')을 적용한 ' + comma(newAmount) + '원으로 다시 산정한 차액 ' + comma(additional) + '원을 냅니다(법 제23조의3②, 시행령 제21조②). 용도변경 승인 당시 감면비율을 적용하고 이미 납부한 대체초지조성비를 뺀 금액입니다.'
      });
    }
    warnings.push({
      label: '시장·군수·구청장 고지서 금액이 우선',
      detail: '실제 부과액은 관할 시장·군수·구청장이 초지전용 허가·신고·협의 내용과 면적, 감면 여부를 확인해 결정하고, 농협경제지주회사(기금관리자)가 보낸 납부고지서 금액으로 확정됩니다. 이 계산기는 입력값과 고시 제2026-112호·시행령 [별표 2]로 산정한 참고값입니다.'
    });

    var base = {
      ok: false, errors: errors, warnings: warnings,
      noticeKey: noticeKey, noticeLabel: notice.label, noticeShort: notice.short, noticeDate: notice.date,
      noticeCurrent: notice.current,
      base: notice.base, perSqm: round4(perSqm), cultivated: notice.cultivated, noTill: notice.noTill,
      forest: notice.forest, manage: notice.manage,
      reliefKey: reliefKey, reliefLabel: relief.label, reliefShort: relief.short, reliefRate: relief.rate,
      reliefNote: relief.note, reliefCaution: relief.caution,
      kindKey: kindKey, kindShort: kind.short, kindLabel: kind.label, kindPrice: notice[kindKey],
      kindPerSqm: round4(notice[kindKey] / 10000), penaltyMax: penaltyMax, penalty2Max: RULES.penalty2Max,
      areaUnit: areaUnit, rawArea: rawArea, areaSqm: areaSqm, areaHa: areaHa, areaPyeong: round1(areaPyeong),
      baseRaw: round4(baseRaw), baseFee: baseFee, reliefAmount: reliefAmount, final: final,
      payMode: payMode, entity: entity, splitCount: splitCount,
      splitEligible: splitEligible, splitReason: splitReason,
      prepay: prepay, remainder: remainder, installs: installs,
      bondTotal: bondTotal, bondExempt: bondExempt,
      lateFee: lateFee,
      hasNewRelief: hasNewRelief, newReliefKey: hasNewRelief ? o.newRelief : '',
      newReliefShort: newRelief ? (o.newRelief === 'none' ? '해당 없음' : newRelief.short) : '',
      newReliefRate: newRate, newAmount: newAmount, additional: additional,
      refundArea: refundAreaSqm, refundRatio: round4(refundRatio), refundAmount: refundAmount,
      checks: [], noticeTable: [], kindTable: [], areaTable: [], reliefTable: []
    };

    if (errors.length) {
      base.errors = errors;
      base.final = 0;
      base.baseFee = 0;
      base.reliefAmount = 0;
      base.penaltyMax = 0;
      base.splitEligible = false;
      base.prepay = 0;
      base.remainder = 0;
      base.installs = [];
      base.bondTotal = 0;
      base.additional = 0;
      base.refundAmount = 0;
      base.lateFee = 0;
      return base;
    }

    base.ok = true;
    base.checks = checks;
    base.noticeTable = noticeTable;
    base.kindTable = kindTable;
    base.areaTable = areaTable;
    base.reliefTable = reliefTable;
    return base;
  }

  return {
    compute: compute,
    noticeList: noticeList,
    reliefList: reliefList,
    kindList: kindList,
    reliefBuckets: reliefBuckets,
    RULES: RULES,
    NOTICES: NOTICES,
    KINDS: KINDS,
    RELIEFS: RELIEFS,
    PYEONG_SQM: PYEONG_SQM
  };
});
