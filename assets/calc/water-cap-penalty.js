/* 수질 오염총량초과과징금 계산 엔진 — 2026-12-27 기준.
   근거 (원문 대조, 2026-12-27):
     · 「물환경보전법」 [시행 2026. 2. 19.] [법률 제21368호, 2026. 2. 19., 일부개정]
       제4조① 수질오염물질 총량관리(다만 4대강수계법을 적용받는 지역은 4대강수계법에 따름),
       제4조의5① 기후에너지환경부장관이 최종방류구별·단위기간별로 오염부하량을 할당하거나 배출량을 지정
         (② 오염총량관리시행 지방자치단체장도 지정 가능), ④ 오염할당사업자등의 측정기기 부착·기록
       제4조의6① 할당오염부하량등을 초과하여 배출하는 자에게 조치명령, ④ 조업정지·폐쇄명령
       제4조의7(오염총량초과과징금)
         ① 기후에너지환경부장관 또는 오염총량관리시행 지방자치단체장은 할당오염부하량등을 초과하여
            배출한 자로부터 오염총량초과과징금을 부과·징수
         ② 오염총량초과과징금 = 초과배출이익(오염물질을 초과 배출하여 지출하지 아니하게 된 처리비용)
            × 초과율별 부과계수 × 지역별 부과계수 × 위반횟수별 부과계수
         ③ 부과계수와 산정에 필요한 사항은 대통령령
         ④ 제41조에 따른 배출부과금 또는 「환경범죄 등의 단속 및 가중처벌에 관한 법률」 제12조에 따른
            과징금(수질 부분에 부과된 과징금만 해당)이 부과된 경우에는 그에 해당하는 금액을 감액
         ⑤ 납부·징수 등에 관하여는 제41조제4항부터 제8항까지를 준용(④ 가산금, ⑤ 가산금에 「국세기본법」
            제47조의4 준용, ⑥ 환경개선특별회계 세입, ⑦ 징수비용, ⑧ 국세 체납처분의 예 또는
            「지방행정제재·부과금의 징수 등에 관한 법률」)
     · 「물환경보전법 시행령」 [시행 2026. 3. 24.] [대통령령 제36220호, 2026. 3. 24., 타법개정]
       제10조① 오염총량초과과징금 산정방법·기준 → 별표 1, ② 위반횟수는 최근 2년간 법 제4조의6①·④에 따른
         조치명령, 조업정지명령 또는 폐쇄명령을 받은 횟수로 하며 사업장별로 산정
       제11조① 부과 사유가 발생한 날부터 60일 이내 납부통지, ② 납부기간은 납부통지서를 발급한 날부터 30일
       제12조① 납부통지를 받은 날부터 30일 이내 조정 신청, ② 신청을 받은 날부터 30일 이내 처리결과 통지,
         ③ 조정신청은 납부기한에 영향을 미치지 아니함
       제13조 오염총량초과과징금의 조정(이행완료일 변동·개선 후 배출량 변동·산정 착오)
       제81조②6호 법 제4조의7① 오염총량초과과징금의 부과·징수 권한을 유역환경청장·지방환경청장에게 위임
       별표 1(제10조① 관련) 오염총량초과과징금의 산정 방법 및 기준
         1. 오염총량초과과징금 = (초과배출이익 × 초과율별 부과계수 × 지역별 부과계수 × 위반횟수별 부과계수)
            − 감액 대상 배출부과금 및 과징금 (시행규칙 별지 제5호서식 사목: (A)×(B)×(C)×(D)×(E)−(F))
         2. 가. 초과배출이익 = 초과오염배출량 × 연도별 과징금 단가
            나. 초과오염배출량 = 일일초과오염배출량 × 배출기간
               1) 가) 일일초과오염배출량 = 다음 두 값 중 큰 값(kg)
                    일일유량 × 배출농도 × 10⁻⁶ − 할당오염부하량
                    (일일유량 − 지정배출량) × 배출농도 × 10⁻⁶
                  비고 1: BOD는 소수점 이하 둘째 자리까지(셋째 자리 이하 버림), 총인(T-P)은 소수점 이하
                          셋째 자리까지(넷째 자리 이하 버림). 단위 kg.
                  비고 2~4: 일일유량은 조치명령 등의 원인이 되는 배출오염물질을 채취하였을 때의 측정유량으로
                          계산한 오수·폐수총량(L). 배출농도 ㎎/L. 할당오염부하량 kg/일, 지정배출량 L/일.
               1) 나) 일일유량 = 측정유량 × 조업시간
                  비고: 일일유량 L, 측정유량 L/min, 일일조업시간은 측정하기 전 최근 조업한 30일간의
                       오수·폐수 배출시설 조업시간 평균치(분).
               1) 다) 측정유량·배출농도는 환경오염공정시험기준으로 산정. 측정유량 산정이 불가능하거나 실제와
                     뚜렷한 차이가 있으면 (1) 적산유량계 (2) 방지시설 운영일지상 시료 채취일 직전 최근
                     조업한 30일간 평균유량(폭우 등 비정상 조업일 제외 가능) (3) 용수사용량에서 생활용수량·
                     제품함유량 등 오·폐수가 발생하지 않은 용수량을 빼는 방법.
               2) 배출기간: 가) 방지시설 미가동·미경유·처리약품 미투입 배출 또는 비밀배출구 배출은 배출을
                     시작한 날부터 중단한 날까지. 나) 그 밖에는 할당오염부하량·지정배출량을 초과하여 배출하기
                     시작한 날(알 수 없으면 초과 여부를 검사한 날)부터 조치명령등의 이행완료 예정일까지.
            다. 연도별 과징금 단가: 2004년 3,000 · 2005년 3,300 · 2006년 3,600 · 2007년 4,000 ·
               2008년 4,400 · 2009년 4,800 · 2010년 5,300 · 2011년 5,800원/kg.
               2012년 이후 = 2011년 과징금 단가 × 연도별 과징금 산정지수(전년도 산정지수 × 매년 고시
               가격변동지수, 2011년도 산정지수 = 1).
         3. 초과율별 부과계수 9구간: 20% 미만 1.0 / 20~40% 1.5 / 40~60% 2.0 / 60~80% 2.5 / 80~100% 3.0 /
            100~200% 3.5 / 200~300% 4.0 / 300~400% 4.5 / 400% 이상 5.0
            비고: 초과율 = 법 제4조의5①에 따른 할당오염부하량에 대한 일일초과배출량의 백분율
         4. 지역별 부과계수 7등급(목표수질 생물화학적산소요구량): Ia 1.6(1 이하) / Ib 1.5(1 초과 2 이하) /
            II 1.4(2 초과 3 이하) / III 1.3(3 초과 5 이하) / IV 1.2(5 초과 8 이하) / V 1.1(8 초과 10 이하) /
            VI 1.0(10 초과). 비고: 목표수질은 법 제4조의2①에 따른 고시·공고된 해당 유역의 목표수질.
            (총인 목표수질 구간은 4대강 수계법 시행령 별표 2: Ia 0.02 이하 · Ib 0.02 초과 0.04 이하 ·
             II 0.04 초과 0.1 이하 · III 0.1 초과 0.2 이하 · IV 0.2 초과 0.3 이하 · V 0.3 초과 0.5 이하 ·
             VI 0.5 초과)
         5. 위반횟수별 부과계수 8규모(1일 오수·폐수 배출량 ㎥): 10,000 이상 1.8(다음부터 ×1.5) /
            7,000~10,000 1.7(×1.5) / 4,000~7,000 1.6(×1.5) / 2,000~4,000 1.5(×1.5) / 700~2,000 1.4(×1.4) /
            200~700 1.3(×1.3) / 50~200 1.2(×1.2) / 50 미만 1.1(×1.1)
     · 「물환경보전법 시행규칙」 [시행 2026. 6. 22.] [기후에너지환경부령 제42호]
       제19조① 유역환경청장·지방환경청장 또는 오염총량관리시행 지방자치단체장은 별지 제4호서식 납부통지서에
       별지 제5호서식 오염총량초과과징금 산정명세서를 첨부하여 통지
       별지 제5호서식(개정 2018. 1. 17.): 가. 1kg당 연도별 부과단가(A) 나. 초과오염배출량(B)
       다. 초과율별 부과계수(C) 라. 지역별 부과계수(D) 마. 위반횟수별 부과계수(E) 바. 감액(F)
       사. 오염총량초과과징금 = (A)×(B)×(C)×(D)×(E)−(F) · 가산금 = 오염총량초과과징금 × 3/100 ·
       납기 후 과징금 = 오염총량초과과징금 + 가산금. 비고: 감액은 법 제4조의7④에 따른 배출부과금 또는
       과징금 중 시행령 제4조제2호에 따른 수질오염물질에 해당하는 금액.
     · 연도별 오염총량초과과징금 가격변동지수(매년 고시, 2012년~2019년은 수계별 고시로 같은 값):
       2012 1.0450(환경부고시 제2013-174호) · 2013 1.0200(제2012-245호) · 2014 0.9984(제2013-175호) ·
       2015 1.0045(제2014-243호) · 2016 0.9841(제2016-8호) · 2017 0.9933(제2017-19호) ·
       2018 1.0268(제2018-35호) · 2019 1.0156(제2019-14호) · 2020 1.0024(제2020-16호) ·
       2021 1.0007(제2021-21호) · 2022 1.0389(제2021-294호) · 2023 1.0682(제2022-272호) ·
       2024 1.0287(제2023-296호) · 2025 1.0203(제2024-278호) · 2026 1.0161(기후에너지환경부고시 제2026-6호)
       → 2011년 산정지수 1에 차례로 곱하면 2026년 산정지수 1.2936701298(BOD 단가 7,503.29원/kg).
     · 4대강 수계법(한강·낙동강·금강·영산강·섬진강) 시행령 별표 2: 2011년 BOD 5,800원/kg · 총인 25,000원/kg,
       2012년 이후 각각 × 연도별 오염총량초과과징금 산정지수. 초과율·지역·위반횟수 계수는 별표 1과 같은 표.
     · 「오염총량초과과징금 사무처리규정」 [시행 2025. 11. 11.] [기후에너지환경부훈령 제4호, 2025. 11. 5., 일부개정]
       제6조① 오염총량초과과징금·가산금·체납처분비에서 10원 미만의 단수는 계산하지 아니함, ② 삭제
         (3천원 미만 면제 규정 없음)
       제10조 납부기한까지 완납하지 아니하면 납부기한이 경과한 날부터 체납된 오염총량초과과징금의
         100분의 3에 상당하는 가산금(국가·지방자치단체는 제외)
       제11조 중가산금 삭제, 제12조 납부기한 경과 후 15일 내 독촉장(납부기한 발부일부터 20일 이내)
       제8조①1호 조치명령 등 이행을 확인한 날로부터 5일 이내 납부통지서 발부
     · 「국세기본법」 [시행 2026. 10. 2.] [법률 제21987호] 제47조의4(법 제4조의7⑤ → 제41조⑤ 준용)
       ①1호 1일 10만분의 22, ①1호의2(2026. 1. 1. 신설) 월 1만분의 67, ①3호 100분의 3, ①4호 독촉 비용,
       ⑦ 5년 상한, ⑧ 150만원 미만이면 ①1호의2 미적용 — 시행령 제27조의4① 10만분의 22, ② 1만분의 67
     · 「국고금 관리법」 제47조① 10원 미만 끝수 계산하지 아니함
     · 이 계산기는 참고값을 산정한다. 실제 부과액은 관할 기관(기후에너지환경부장관·유역환경청장·지방환경청장
       또는 오염총량관리시행 지방자치단체장)의 납부통지서와 오염총량초과과징금 산정명세서(시행규칙 별지
       제5호서식)가 우선한다. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CalcWaterCapPenalty = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RULES = {
    year: 2026,
    baseYear: 2011,           // 2011년도 산정지수 1 — 시행령 별표 1 제2호다목 비고
    cutUnit: 10,              // 10원 미만 단수 계산하지 않음 — 사무처리규정 제6조①·국고금 관리법 제47조①
    surchargeRate: 0.03,      // 가산금 100분의 3 — 사무처리규정 제10조·시행규칙 별지 제5호서식(×3/100)
    dailyRate: 0.00022,       // 납부지연가산금 1일 10만분의 22 — 국세기본법 제47조의4①1호·시행령 제27조의4①
    maxDays: 1825,            // 5년 상한 — 국세기본법 제47조의4⑦
    monthlyRate: 0.0067,      // 월 1만분의 67 — 국세기본법 제47조의4①1호의2 (2026. 1. 1. 신설, 참고)
    monthlyMin: 1500000,      // 150만원 미만 ①1호의2 미적용 — 국세기본법 제47조의4⑧
    noticeDeadlineDays: 60,   // 부과 사유가 발생한 날부터 60일 이내 납부통지 — 시행령 제11조①
    payPeriodDays: 30,        // 납부통지서를 발급한 날부터 30일 — 시행령 제11조②
    adjustApplyDays: 30,      // 납부통지를 받은 날부터 30일 이내 조정 신청 — 시행령 제12조①
    adjustProcessDays: 30,    // 신청을 받은 날부터 30일 이내 처리결과 통지 — 시행령 제12조②
    maxViolations: 20         // 입력 상한(법령상 상한 규정은 없음 — 2년간 명령 횟수)
  };

  // 부과 대상 수질오염물질 — 물환경보전법 시행령 별표 1(1kg당 단가표: BOD 5,800원),
  // 총인(T-P) 25,000원은 4대강 수계법 시행령 별표 2 단가표
  var POLLUTANTS = [
    { key: 'bod', name: 'BOD', label: 'BOD(생물화학적산소요구량)', short: 'BOD', baseUnit: 5800, digits: 2,
      basis: '물환경보전법 시행령 별표 1 제2호다목 — 2011년 5,800원/kg × 연도별 과징금 산정지수(같은 표 2012년 이후)' },
    { key: 'tp', name: '총인', label: '총인(T-P)', short: '총인', baseUnit: 25000, digits: 3,
      basis: '4대강 수계법 시행령 별표 2 — 2011년 25,000원/kg × 연도별 오염총량초과과징금 산정지수(물환경보전법 시행령 별표 1 단가표에는 BOD 5,800원만 명시)' }
  ];
  var POLL_BY_KEY = {};
  for (var pi = 0; pi < POLLUTANTS.length; pi++) POLL_BY_KEY[POLLUTANTS[pi].key] = POLLUTANTS[pi];

  // 연도별 오염총량초과과징금 가격변동지수 — 2012~2019년은 수계별 고시(같은 값)·2020년부터 통합 고시
  var MULT_YEARS = {
    '2012': { mult: 1.0450, notice: '환경부고시 제2013-174호(2013. 12. 30., 2014. 1. 1. 시행 — 수계별 고시)' },
    '2013': { mult: 1.0200, notice: '환경부고시 제2012-245호(2012. 12. 31., 2013. 1. 1. 시행 — 수계별 고시)' },
    '2014': { mult: 0.9984, notice: '환경부고시 제2013-175호(2013. 12. 30., 2014. 1. 1. 시행 — 수계별 고시)' },
    '2015': { mult: 1.0045, notice: '환경부고시 제2014-243호(2015. 1. 23. — 수계별 고시)' },
    '2016': { mult: 0.9841, notice: '환경부고시 제2016-8호(2016. 1. 21. — 수계별 고시)' },
    '2017': { mult: 0.9933, notice: '환경부고시 제2017-19호(2017. 1. 24. — 수계별 고시)' },
    '2018': { mult: 1.0268, notice: '환경부고시 제2018-35호(2018. 1. 9. — 수계별 고시)' },
    '2019': { mult: 1.0156, notice: '환경부고시 제2019-14호(2019. 1. 10. — 수계별 고시)' },
    '2020': { mult: 1.0024, notice: '환경부고시 제2020-16호(2020. 2. 3.)' },
    '2021': { mult: 1.0007, notice: '환경부고시 제2021-21호(2021. 1. 18.)' },
    '2022': { mult: 1.0389, notice: '환경부고시 제2021-294호(2021. 12. 29.)' },
    '2023': { mult: 1.0682, notice: '환경부고시 제2022-272호(2022. 12. 28.)' },
    '2024': { mult: 1.0287, notice: '환경부고시 제2023-296호(2023. 12. 28.)' },
    '2025': { mult: 1.0203, notice: '환경부고시 제2024-278호(2024. 12. 27., 2025. 1. 1. 시행)' },
    '2026': { mult: 1.0161, notice: '기후에너지환경부고시 제2026-6호(2026. 1. 9., 시행 2026. 1. 9.)' }
  };
  var MULT_ORDER = ['2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'];

  // 연도별 과징금 산정지수 = 전년도 산정지수 × 그 해 가격변동지수 (2011년 = 1)
  var INDEX_YEARS = {};
  var YEAR_ORDER = [];
  (function () {
    var cum = 1;
    INDEX_YEARS['2011'] = { year: 2011, index: 1, multiplier: null,
      notice: '물환경보전법 시행령 별표 1 제2호다목 비고 — 2011년도 과징금 산정지수는 1' };
    for (var i = 0; i < MULT_ORDER.length; i++) {
      var k = MULT_ORDER[i];
      cum = cum * MULT_YEARS[k].mult;
      INDEX_YEARS[k] = { year: Number(k), index: cum, multiplier: MULT_YEARS[k].mult, notice: MULT_YEARS[k].notice };
    }
    for (var y = 2026; y >= 2011; y--) YEAR_ORDER.push(String(y));
  })();

  // 초과율별 부과계수 — 시행령 별표 1 제3호 (9구간)
  var RATE_BRACKETS = [
    { min: 0,   max: 20,   coef: 1.0, label: '20% 미만' },
    { min: 20,  max: 40,   coef: 1.5, label: '20% 이상 40% 미만' },
    { min: 40,  max: 60,   coef: 2.0, label: '40% 이상 60% 미만' },
    { min: 60,  max: 80,   coef: 2.5, label: '60% 이상 80% 미만' },
    { min: 80,  max: 100,  coef: 3.0, label: '80% 이상 100% 미만' },
    { min: 100, max: 200,  coef: 3.5, label: '100% 이상 200% 미만' },
    { min: 200, max: 300,  coef: 4.0, label: '200% 이상 300% 미만' },
    { min: 300, max: 400,  coef: 4.5, label: '300% 이상 400% 미만' },
    { min: 400, max: null, coef: 5.0, label: '400% 이상' }
  ];

  // 지역별 부과계수 — 시행령 별표 1 제4호 (목표수질 7등급, BOD 기준 · 괄호 안은 총인(T-P) 목표수질)
  var REGIONS = {
    Ia: { key: 'Ia', label: 'Ia등급 — 목표수질 BOD 1 이하 (총인 0.02 이하)', short: 'Ia등급', coef: 1.6,
          range: 'BOD 1 이하 / 총인 0.02 이하' },
    Ib: { key: 'Ib', label: 'Ib등급 — 목표수질 BOD 1 초과 2 이하 (총인 0.02 초과 0.04 이하)', short: 'Ib등급', coef: 1.5,
          range: 'BOD 1 초과 2 이하 / 총인 0.02 초과 0.04 이하' },
    II: { key: 'II', label: 'II등급 — 목표수질 BOD 2 초과 3 이하 (총인 0.04 초과 0.1 이하)', short: 'II등급', coef: 1.4,
          range: 'BOD 2 초과 3 이하 / 총인 0.04 초과 0.1 이하' },
    III: { key: 'III', label: 'III등급 — 목표수질 BOD 3 초과 5 이하 (총인 0.1 초과 0.2 이하)', short: 'III등급', coef: 1.3,
           range: 'BOD 3 초과 5 이하 / 총인 0.1 초과 0.2 이하' },
    IV: { key: 'IV', label: 'IV등급 — 목표수질 BOD 5 초과 8 이하 (총인 0.2 초과 0.3 이하)', short: 'IV등급', coef: 1.2,
          range: 'BOD 5 초과 8 이하 / 총인 0.2 초과 0.3 이하' },
    V: { key: 'V', label: 'V등급 — 목표수질 BOD 8 초과 10 이하 (총인 0.3 초과 0.5 이하)', short: 'V등급', coef: 1.1,
         range: 'BOD 8 초과 10 이하 / 총인 0.3 초과 0.5 이하' },
    VI: { key: 'VI', label: 'VI등급 — 목표수질 BOD 10 초과 (총인 0.5 초과)', short: 'VI등급', coef: 1.0,
          range: 'BOD 10 초과 / 총인 0.5 초과' }
  };
  var REGION_ORDER = ['Ia', 'Ib', 'II', 'III', 'IV', 'V', 'VI'];

  // 위반횟수별 부과계수 — 시행령 별표 1 제5호 (1일 오수·폐수 배출량 규모 8구간)
  var VIOL_SCALES = [
    { key: 's10000', label: '10,000㎥ 이상', min: 10000, max: null,  first: 1.8, mult: 1.5 },
    { key: 's7000',  label: '7,000㎥ 이상 10,000㎥ 미만', min: 7000, max: 10000, first: 1.7, mult: 1.5 },
    { key: 's4000',  label: '4,000㎥ 이상 7,000㎥ 미만', min: 4000, max: 7000, first: 1.6, mult: 1.5 },
    { key: 's2000',  label: '2,000㎥ 이상 4,000㎥ 미만', min: 2000, max: 4000, first: 1.5, mult: 1.5 },
    { key: 's700',   label: '700㎥ 이상 2,000㎥ 미만', min: 700, max: 2000, first: 1.4, mult: 1.4 },
    { key: 's200',   label: '200㎥ 이상 700㎥ 미만', min: 200, max: 700, first: 1.3, mult: 1.3 },
    { key: 's50',    label: '50㎥ 이상 200㎥ 미만', min: 50, max: 200, first: 1.2, mult: 1.2 },
    { key: 's0',     label: '50㎥ 미만', min: 0, max: 50, first: 1.1, mult: 1.1 }
  ];
  var SCALE_BY_KEY = {};
  for (var si = 0; si < VIOL_SCALES.length; si++) SCALE_BY_KEY[VIOL_SCALES[si].key] = VIOL_SCALES[si];

  function n(v) {
    var x = Number(v);
    return isFinite(x) ? x : 0;
  }
  function floor10(x) {
    if (!(x > 0)) return 0;
    // 부동소수점 곱셈 오차가 10원 절사에서 금액을 떨어뜨리지 않게 1e-6원을 더한다.
    return Math.floor((x + 1e-6) / 10) * 10;
  }
  function truncTo(x, d) {
    if (!(x > 0)) return 0;
    var p = Math.pow(10, d);
    // 소수점 이하 버림(별표 1 제2호나목1)가): 부동소수점 오차가 정확히 떨어지는 자리를 깎지 않게 1e-9를 더한다.
    return Math.floor(x * p + 1e-9) / p;
  }
  function roundTo(x, d) {
    if (!isFinite(x)) return 0;
    var p = Math.pow(10, d);
    return Math.round(x * p) / p;
  }
  function pct(x) { return Math.round((Number(x) || 0) * 100) / 100; }
  function pct4(x) { return Math.round((Number(x) || 0) * 10000) / 10000; }
  function comma(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmtNum(x) {
    var r = Math.round((Number(x) || 0) * 1e6) / 1e6;
    if (Math.abs(r - Math.round(r)) < 1e-9) return comma(Math.round(r));
    var p = r.toFixed(6).replace(/0+$/, '').replace(/\.$/, '').split('.');
    return comma(p[0]) + '.' + p[1];
  }
  function fmtCoef(x) { var v = Number(x) || 0; return String(Math.round(v * 1e6) / 1e6); }
  function fmtIndex(x) { var v = Number(x) || 0; return String(Math.round(v * 1e10) / 1e10); }

  function bracketOf(p) {
    if (!(p > 0)) return null;
    for (var i = 0; i < RATE_BRACKETS.length; i++) {
      var b = RATE_BRACKETS[i];
      if (b.max == null || p < b.max) return b;
    }
    return RATE_BRACKETS[RATE_BRACKETS.length - 1];
  }

  // 위반횟수별 부과계수 — 규모별 최초 계수 × (다음 위반부터 배수)^(횟수−1)
  function violCoefFor(scaleKey, count) {
    var sc = SCALE_BY_KEY[scaleKey] || SCALE_BY_KEY.s50;
    var c = Math.floor(n(count));
    if (c < 1) c = 1;
    if (c > RULES.maxViolations) c = RULES.maxViolations;
    return roundTo(sc.first * Math.pow(sc.mult, c - 1), 6);
  }

  function pollutantList() {
    return POLLUTANTS.map(function (p) {
      return { key: p.key, name: p.name, label: p.label, short: p.short, baseUnit: p.baseUnit, digits: p.digits, basis: p.basis };
    });
  }
  function regionList() {
    return REGION_ORDER.map(function (k) { var r = REGIONS[k]; return { key: r.key, label: r.label, short: r.short, coef: r.coef, range: r.range }; });
  }
  function bracketList() {
    return RATE_BRACKETS.map(function (b) { return { min: b.min, max: b.max, coef: b.coef, label: b.label }; });
  }
  function scaleList() {
    return VIOL_SCALES.map(function (s) {
      return { key: s.key, label: s.label, min: s.min, max: s.max, first: s.first, mult: s.mult };
    });
  }
  function yearList() {
    return YEAR_ORDER.map(function (k) {
      var y = INDEX_YEARS[k];
      return { key: k, year: y.year, index: y.index, multiplier: y.multiplier, notice: y.notice };
    });
  }

  function resolveYear(inp) {
    var key = inp.yearIdx == null ? '2026' : String(inp.yearIdx);
    if (key === 'custom') {
      var idx = n(inp.customIndex);
      if (!(idx > 0)) return { error: '과징금 산정지수를 0보다 큰 값으로 입력하세요.' };
      return { key: 'custom', year: null, index: idx, multiplier: null, notice: '직접 입력' };
    }
    if (!INDEX_YEARS[key]) key = '2026';
    var y = INDEX_YEARS[key];
    return { key: key, year: y.year, index: y.index, multiplier: y.multiplier, notice: y.notice };
  }

  function buildChecks(ctx) {
    var checks = [];
    var y = ctx.yr;
    var poll = ctx.poll;
    var sc = { key: ctx.scaleKey, label: ctx.scaleLabel, first: ctx.scaleFirst, mult: ctx.scaleMult };

    checks.push({ label: '부과 구분',
      detail: '물환경보전법 제4조의7① 오염총량초과과징금 — 법 제4조의5①·②에 따라 최종방류구별·단위기간별로 할당된 오염부하량(할당오염부하량)이나 지정된 배출량(지정배출량)을 초과하여 배출한 자(오염할당사업자등)에게 기후에너지환경부장관 또는 오염총량관리시행 지방자치단체장이 부과·징수합니다.',
      badge: '법 제4조의7①' });

    checks.push({ label: '오염물질 · 2011년 기준 단가', badge: '별표 1 · 별표 2',
      detail: poll.label + ' → 2011년 ' + comma(poll.baseUnit) + '원/kg (' + poll.basis + ') · 2026년 적용 단가 = ' +
        comma(poll.baseUnit) + '원 × 산정지수 ' + fmtIndex(y.index) + ' = ' + fmtNum(poll.baseUnit * y.index) + '원/kg' });

    if (ctx.amountMode === 'direct') {
      checks.push({ label: '초과오염배출량 (B)',
        detail: '직접 입력 ' + fmtNum(ctx.excessLoad) + 'kg — 초과오염배출량 = 일일초과오염배출량 × 배출기간 (시행령 별표 1 제2호나목, 시행규칙 별지 제5호서식 나목)', badge: '직접 입력' });
      checks.push({ label: '초과율 (C 기준)',
        detail: '직접 입력 ' + pct4(ctx.pctRaw) + '% = 할당오염부하량에 대한 일일초과배출량의 백분율 (별표 1 제3호 비고)', badge: '직접 입력' });
    } else if (ctx.noCharge) {
      checks.push({ label: '일일유량 · 할당오염부하량 초과 여부',
        detail: '일일유량 = 측정유량 ' + fmtNum(ctx.flow) + 'L/min × 일일조업시간 ' + fmtNum(ctx.hours) + '분 = ' + fmtNum(ctx.dailyFlow) + 'L/일 (' + fmtNum(ctx.dailyFlowM3) + '㎥/일) · ' +
          (ctx.allocated > 0
            ? '일일오염배출량 ' + fmtNum(ctx.dailyFlow * ctx.conc * 1e-6) + 'kg/일 ≤ 할당오염부하량 ' + fmtNum(ctx.allocated) + 'kg/일'
            : '일일유량 ' + fmtNum(ctx.dailyFlow) + 'L ≤ 지정배출량 ' + fmtNum(ctx.designated) + 'L') +
          ' — 초과하여 배출하지 않아 오염총량초과과징금 부과 대상이 아닙니다(법 제4조의7①).',
        badge: '대상 아님' });
    } else {
      checks.push({ label: '일일유량',
        detail: '일일유량 = 측정유량 ' + fmtNum(ctx.flow) + 'L/min × 일일조업시간 ' + fmtNum(ctx.hours) + '분 = ' + fmtNum(ctx.dailyFlow) + 'L/일 (' + fmtNum(ctx.dailyFlowM3) + '㎥/일) — 일일조업시간은 측정 전 최근 조업 30일간 평균(별표 1 제2호나목1)나) 비고)',
        badge: '별표 1' });
      var f1txt = ctx.allocated > 0
        ? fmtNum(ctx.dailyFlow) + 'L × ' + fmtNum(ctx.conc) + '㎎/L × 10⁻⁶ − 할당오염부하량 ' + fmtNum(ctx.allocated) + 'kg/일 = ' + fmtNum(ctx.f1) + 'kg/일'
        : '할당오염부하량 없음(0) → 첫 번째 산식 미적용';
      var f2txt = ctx.designated > 0
        ? ' · (' + fmtNum(ctx.dailyFlow) + 'L − 지정배출량 ' + fmtNum(ctx.designated) + 'L) × ' + fmtNum(ctx.conc) + '㎎/L × 10⁻⁶ = ' + fmtNum(ctx.f2) + 'kg/일'
        : ' · 지정배출량 없음(0) → 두 번째 산식 미적용';
      var maxTxt = (ctx.allocated > 0 && ctx.designated > 0) ? '두 산식 중 큰 값' : '적용 산식';
      checks.push({ label: '일일초과오염배출량',
        detail: maxTxt + ' → ' + fmtNum(ctx.rawDailyExcess) + 'kg/일 · ' + poll.name + ' 소수점 ' + (poll.digits === 2 ? '둘째' : '셋째') + ' 자리까지(이하 버림) → ' + fmtNum(ctx.dailyExcess) + 'kg/일 (' + f1txt + f2txt + ')',
        badge: '별표 1' });
      checks.push({ label: '초과오염배출량 (B)',
        detail: '일일초과오염배출량 ' + fmtNum(ctx.dailyExcess) + 'kg/일 × 배출기간 ' + fmtNum(ctx.days) + '일 = ' + fmtNum(ctx.excessLoad) + 'kg',
        badge: '초과배출량' });
      checks.push({ label: '초과율',
        detail: '일일초과오염배출량 ' + fmtNum(ctx.dailyExcess) + 'kg/일 ÷ ' + ctx.rateBaseLabel + ' ' + fmtNum(ctx.rateDenom) + 'kg/일 × 100 = ' + pct4(ctx.pctRaw) + '% (별표 1 제3호 비고: 할당오염부하량에 대한 일일초과배출량의 백분율)',
        badge: '초과율' });
    }

    if (!ctx.noCharge) {
      checks.push({ label: '초과율별 부과계수 (C)',
        detail: '초과율 ' + pct4(ctx.pctRaw) + '% → ' + ctx.bracketLabel + ' → ' + fmtCoef(ctx.bracketCoef) + ' (시행령 별표 1 제3호 9구간)', badge: '별표 1' });
    }
    checks.push({ label: '지역별 부과계수 (D)',
      detail: ctx.region.label + ' → ' + fmtCoef(ctx.region.coef) + ' (시행령 별표 1 제4호 — 목표수질은 법 제4조의2①에 따른 고시·공고된 유역 목표수질)', badge: '별표 1' });
    checks.push({ label: '위반횟수별 부과계수 (E)',
      detail: '1일 오수·폐수 배출량 ' + sc.label + ' → 최초 위반 ' + fmtCoef(sc.first) + ', 다음 위반부터 × ' + fmtCoef(sc.mult) + ' · ' + ctx.violationCount + '회차 → ' + fmtCoef(ctx.violCoef) + ' — 시행령 제10조②: 최근 2년간 법 제4조의6①·④에 따른 조치명령, 조업정지명령 또는 폐쇄명령을 받은 횟수(사업장별)',
      badge: '별표 1 제5호' });
    checks.push({ label: '연도별 과징금 산정지수 (A 기준)',
      detail: fmtIndex(y.index) + ' — ' + y.notice + (y.multiplier ? ' · 그 해 가격변동지수 ' + y.multiplier + ' · 2011년 산정지수 1에 차례로 곱한 값' : ''),
      badge: y.key === 'custom' ? '직접 입력' : (y.key + '년') });

    if (ctx.noCharge) {
      checks.push({ label: '산정 결과', detail: '오염총량초과과징금 0원 — 부과 대상 아님', badge: '0원' });
    } else {
      checks.push({ label: '산정 금액',
        detail: fmtNum(ctx.excessLoad) + 'kg × ' + comma(poll.baseUnit) + '원 × ' + fmtIndex(y.index) + '(산정지수) × ' + fmtNum(ctx.bracketCoef) + '(초과율) × ' +
          fmtCoef(ctx.region.coef) + '(지역) × ' + fmtNum(ctx.violCoef) + '(위반횟수) = ' + fmtNum(ctx.grossRaw) + '원',
        badge: '산정' });
      checks.push({ label: '10원 미만 절사',
        detail: fmtNum(ctx.grossRaw) + '원 → ' + comma(ctx.gross) + '원 (오염총량초과과징금 사무처리규정 제6조① · 국고금 관리법 제47조① — 10원 미만의 단수는 계산하지 아니함)',
        badge: '절사' });
      checks.push({ label: '감액 (F) — 물환경보전법 제41조 배출부과금 등',
        detail: ctx.deduction > 0
          ? (ctx.deductionCapped
              ? '배출부과금·과징금 부과액 ' + comma(ctx.deduction) + '원이 산정 과징금 ' + comma(ctx.gross) + '원을 넘어 감액 후 0원입니다(법 제4조의7④).'
              : '산정 과징금 ' + comma(ctx.gross) + '원 − 감액 ' + comma(ctx.deduction) + '원 = ' + comma(ctx.chargeBeforeFloor) + '원 (법 제4조의7④ · 시행규칙 별지 제5호서식 바목)')
          : '감액 없음 — 감액 대상 배출부과금·과징금 0원 (법 제4조의7④: 제41조 배출부과금 또는 환경범죄법 제12조 과징금(수질 부분)이 부과된 경우 그에 해당하는 금액을 감액)',
        badge: ctx.deduction > 0 ? '감액' : '해당 없음' });
      if (ctx.deduction > 0 && !ctx.deductionCapped) {
        checks.push({ label: '감액 후 10원 미만 절사',
          detail: comma(ctx.chargeBeforeFloor) + '원 → ' + comma(ctx.charge) + '원 (사무처리규정 제6조①)', badge: '절사' });
      }
      checks.push({ label: '오염총량초과과징금 (납기 내)',
        detail: comma(ctx.charge) + '원 — 시행규칙 별지 제5호서식 사목: (A)×(B)×(C)×(D)×(E)−(F)', badge: '과징금' });
    }

    checks.push({ label: '3천원 미만 면제 여부',
      detail: '해당 규정 없음 — 오염총량초과과징금 사무처리규정 제6조②는 삭제되어 3천원 미만 징수 면제 규정이 없습니다. 같은 조 제1항·국고금 관리법 제47조①의 10원 미만 단수 계산만 적용합니다.',
      badge: '면제 없음' });

    if (ctx.overdueDays > 0 && ctx.charge > 0) {
      checks.push({ label: '가산금 (100분의 3)',
        detail: '납부기한 경과 ' + ctx.overdueDays + '일 → ' + comma(ctx.charge) + '원 × 3% = ' + comma(ctx.surcharge) + '원 (사무처리규정 제10조 · 시행규칙 별지 제5호서식 "가산금 = 오염총량초과과징금 × 3/100" · 국세기본법 제47조의4①3호, 법 제4조의7⑤→제41조④⑤ 준용)',
        badge: '가산금' });
      checks.push({ label: '납부지연가산금 (1일 10만분의 22)',
        detail: comma(ctx.charge) + '원 × 0.022% × ' + ctx.overdueDays + '일 = ' + comma(ctx.lateFee) + '원 (국세기본법 제47조의4①1호 · 같은 법 시행령 제27조의4① · 5년 상한 ⑦)',
        badge: '납부지연' });
    } else {
      checks.push({ label: '가산금·납부지연가산금',
        detail: '납부기한 경과 일수 0일 — 납기 내 납부로 가산금 없음 (사무처리규정 제10조 · 국세기본법 제47조의4)',
        badge: '해당 없음' });
    }
    checks.push({ label: '납부통지·납부기간·조정신청',
      detail: '부과 사유가 발생한 날부터 60일 이내 납부통지 · 납부기간은 납부통지서를 발급한 날부터 30일 (시행령 제11조①②). 납부통지서(시행규칙 별지 제4호서식)에 오염총량초과과징금 산정명세서(별지 제5호서식)를 첨부합니다(시행규칙 제19조①). 납부통지를 받은 날부터 30일 이내 조정 신청, 신청을 받은 날부터 30일 이내 처리결과 통지(시행령 제12조).',
      badge: '제11조' });
    return checks;
  }

  function buildWarnings(ctx) {
    var w = [];
    w.push(
      { label: '오염할당사업자등만 해당', detail: '물환경보전법 제4조의5①·②에 따라 최종방류구별·단위기간별로 오염부하량(할당오염부하량)을 할당받거나 배출량(지정배출량)을 지정받은 시설(오염할당사업자등)이 대상입니다. 오염총량관리지역은 법 제4조①·②에 따라 지정·고시된 지역이며, 같은 조 제1항 단서에 따라 4대강수계법을 적용받는 지역은 해당 수계법에서 정하는 바에 따릅니다. 할당오염부하량·지정배출량은 관할 기관의 할당·지정 통지서를 확인하세요.' },
      { label: '4대강 수계법 적용 지역', detail: '물환경보전법 제4조① 단서: 한강·낙동강·금강·영산강·섬진강 수계법을 적용받는 지역의 오염총량초과과징금은 해당 수계법(법 제8조의5·제13조 등)과 시행령 별표 2에 따릅니다. 산정 구조(초과오염배출량 → 초과배출이익 × 초과율별 × 지역별 × 위반횟수별 부과계수 − 감액)와 계수표는 별표 1과 같고, 단가표에 BOD 5,800원/kg과 함께 총인(T-P) 25,000원/kg이 적혀 있습니다.' },
      { label: '총인(T-P) 단가 — 4대강 수계법 별표 2', detail: '물환경보전법 시행령 별표 1 제2호다목의 단가표에는 2011년 5,800원/kg(BOD)만 적혀 있고, 총인 25,000원/kg은 4대강 수계법 시행령 별표 2(2011년 BOD 5,800원·총인 25,000원)에 명시되어 있습니다. 이 계산기는 총인 선택 시 25,000원/kg × 산정지수를 쓰며, 일일초과오염배출량은 4대강 수계법 별표 2의 비고처럼 총인 소수점 셋째 자리까지(넷째 자리 이하 버림) 계산합니다. 비4대강 수계에서 총인 단가를 어떻게 적용하는지는 관할 기관 고지서의 A(1kg당 부과단가)를 확인하세요.' },
      { label: '위반횟수 — 최근 2년간 명령 횟수', detail: '시행령 제10조②: 위반횟수는 최근 2년간 법 제4조의6① 및 ④에 따른 조치명령, 조업정지명령 또는 폐쇄명령을 받은 횟수로 하며 사업장별로 산정합니다. 시행령 별표 1 제5호는 1일 오수·폐수 배출량 규모(㎥) 8구간별로 최초 위반 계수(10,000㎥ 이상 1.8 … 50㎥ 미만 1.1)와 다음 위반부터 곱하는 배수(×1.5 … ×1.1)를 정합니다. 이 계산기는 (최초 계수) × (배수)^(횟수−1)로 계산합니다.' },
      { label: '초과율 — 할당오염부하량에 대한 일일초과배출량의 백분율', detail: '시행령 별표 1 제3호 비고: 초과율은 법 제4조의5①에 따른 할당오염부하량에 대한 일일초과배출량의 백분율입니다. 9구간은 20% 미만 1.0 · 20~40% 1.5 · 40~60% 2.0 · 60~80% 2.5 · 80~100% 3.0 · 100~200% 3.5 · 200~300% 4.0 · 300~400% 4.5 · 400% 이상 5.0입니다. 경계값(예: 정확히 20%)은 상위 구간의 “이상”에 들어갑니다. 지정배출량만 받은 시설은 지정배출량 × 배출농도 × 10⁻⁶을 기준 일일오염배출량으로 놓고 초과율을 계산합니다.' },
      { label: '일일유량과 일일조업시간', detail: '시행령 별표 1 제2호나목1)나): 일일유량(L) = 측정유량(L/min) × 조업시간(분). 일일조업시간은 측정하기 전 최근 조업한 30일간의 오수·폐수 배출시설 조업시간 평균치를 분으로 표시한 값입니다. 측정유량은 조치명령 등의 원인이 되는 배출오염물질을 채취하였을 때의 유량이며, 산정이 불가능하거나 실제와 뚜렷한 차이가 있으면 (1) 적산유량계 (2) 방지시설 운영일지상 시료 채취일 직전 최근 조업 30일간 평균유량(폭우 등 비정상 조업일은 제외 가능) (3) 용수사용량에서 생활용수량·제품함유량 등 오·폐수가 발생하지 않은 용수량을 빼는 방법으로 산정합니다.' },
      { label: '일일초과오염배출량 — 두 산식 중 큰 값', detail: '일일초과오염배출량(kg) = max(일일유량 × 배출농도 × 10⁻⁶ − 할당오염부하량, (일일유량 − 지정배출량) × 배출농도 × 10⁻⁶). 지정배출량이 없는 사업장은 두 번째 산식을 적용하지 않습니다. 일일초과오염배출량은 BOD는 소수점 이하 둘째 자리까지(셋째 자리 이하 버림), 총인(T-P)은 소수점 이하 셋째 자리까지(넷째 자리 이하 버림) 계산합니다. 초과오염배출량 = 일일초과오염배출량 × 배출기간(일).' },
      { label: '배출기간 — 방지시설 미가동은 배출 시작일부터', detail: '시행령 별표 1 제2호나목2): 방지시설을 가동하지 않거나 거치지 않고 배출하거나 처리약품을 투입하지 않고 배출한 경우, 비밀배출구로 배출한 경우에는 수질오염물질을 배출하기 시작한 날부터 그 행위를 중단한 날까지가 배출기간입니다. 그 밖에는 할당오염부하량·지정배출량을 초과하여 배출하기 시작한 날(알 수 없으면 초과 여부를 검사한 날)부터 조치명령·조업정지명령·폐쇄명령의 이행완료 예정일까지입니다.' },
      { label: '연도별 과징금 단가와 산정지수', detail: '시행령 별표 1 제2호다목: 2011년 과징금 단가 BOD 5,800원/kg, 2012년 이후는 2011년 단가 × 연도별 과징금 산정지수. 산정지수는 전년도 산정지수 × 기후에너지환경부장관이 매년 고시하는 가격변동지수이고 2011년도 산정지수는 1입니다. 2012~2019년도 가격변동지수는 수계별 고시로 같은 값이 고시되었고(한강·낙동강·기타수계 교차 확인), 2020년부터 통합 고시입니다. 이 계산기의 2011~2026년 산정지수는 1.0000 → 1.2936701298(2026년)이며, 원문 고시의 값을 그대로 곱한 값입니다. 고지서의 A(1kg당 연도별 부과단가)를 직접 확인하려면 산정지수에 A ÷ 단가(5,800 또는 25,000)를 입력하세요.' },
      { label: '감액 — 배출부과금·환경범죄법 과징금', detail: '법 제4조의7④: 오염총량초과과징금을 부과하는 경우 제41조에 따른 배출부과금 또는 「환경범죄 등의 단속 및 가중처벌에 관한 법률」 제12조에 따른 과징금(수질 부분에 부과된 과징금만 해당)이 부과된 경우에는 그에 해당하는 금액을 감액합니다. 시행규칙 별지 제5호서식 비고는 바목의 감액을 “법 제4조의7제4항에 따른 배출부과금 또는 과징금 중 같은 법 시행령 제4조제2호에 따른 수질오염물질에 해당하는 금액”으로 설명합니다. 수질 기본배출부과금(41호)·수질 초과배출부과금(47호) 계산기로 고지 금액을 확인해 감액 칸에 넣으세요.' },
      { label: '10원 미만 절사 — 3천원 미만 면제는 없음', detail: '오염총량초과과징금 사무처리규정 제6조①: 오염총량초과과징금, 가산금 또는 체납처분비에서 10원 미만의 단수가 있는 때에는 그 단수는 계산하지 아니합니다(국고금 관리법 제47조①). 같은 조 제2항(3천원 미만 면제)은 삭제되어, 오염총량초과과징금에는 3천원 미만 징수 면제 규정이 없습니다.' },
      { label: '가산금 — 사무처리규정 3% + 국세기본법 제47조의4 준용', detail: '법 제4조의7⑤ → 제41조④⑤: 납부기한까지 내지 아니하면 가산금을 징수하고, 가산금에 관하여는 「국세기본법」 제47조의4를 준용합니다(“국세”는 “과징금”). 사무처리규정 제10조는 납부기한이 경과한 날부터 체납된 오염총량초과과징금의 100분의 3에 상당하는 가산금을 징수합니다(제11조 중가산금은 삭제). 이 계산기는 가산금 3%(국세기본법 제47조의4①3호·시행규칙 별지 제5호서식 ×3/100)와 제1호의1일 10만분의 22(시행령 제27조의4①)를 경과 일수만큼 곱한 납부지연가산금을 단순 계산합니다. 2026년 1월 1일 신설된 제47조의4①1호의2(월 1만분의 67, 150만원 미만 미적용 ⑧)와 ①4호 독촉 비용은 반영하지 않았습니다. 국가·지방자치단체에 대하여는 가산금을 징수하지 않습니다(사무처리규정 제10조 단서).' },
      { label: '납부통지 60일 · 납부기간 30일 · 조정신청', detail: '시행령 제11조①: 오염총량초과과징금의 납부통지는 부과 사유가 발생한 날부터 60일 이내에 하여야 합니다. ② 납부기간은 납부통지서를 발급한 날부터 30일까지입니다. 사무처리규정 제8조①1호는 조치명령 등을 한 경우 명령이행을 확인한 날로부터 5일 이내에 납부통지서를 발부한다고 정합니다. 납부통지를 받은 날부터 30일 이내 조정을 신청할 수 있고(제12조①), 기관은 신청을 받은 날부터 30일 이내 처리결과를 통지하며(②), 조정신청은 납부기한에 영향을 미치지 않습니다(③). 조정 사유는 이행완료일 변동·개선 후 배출량 변동·산정 착오입니다(제13조①).' },
      { label: '관할 기관과 실제 금액', detail: '법 제4조의7①에 따라 기후에너지환경부장관 또는 오염총량관리시행 지방자치단체장이 부과·징수하고, 시행령 제81조②6호에 따라 기후에너지환경부장관의 권한은 유역환경청장·지방환경청장에게 위임되어 있습니다. 실제 금액은 관할 기관의 납부통지서(시행규칙 별지 제4호서식)와 오염총량초과과징금 산정명세서(별지 제5호서식)가 우선합니다. 이 계산기는 참고값입니다.' }
    );
    return w;
  }

  function assemble(ctx) {
    var y = ctx.yr;
    var poll = ctx.poll;
    var bracket = ctx.bracket;
    var bracketCoef = bracket ? bracket.coef : 0;
    var sc = ctx.scale;

    var grossRaw, gross, deductionApplied, deductionCapped, chargeBeforeFloor, charge;
    if (ctx.noCharge) {
      grossRaw = 0; gross = 0; deductionApplied = 0; deductionCapped = false; chargeBeforeFloor = 0; charge = 0;
    } else {
      grossRaw = ctx.excessLoad * poll.baseUnit * y.index * bracketCoef * ctx.region.coef * ctx.violCoef;
      gross = floor10(grossRaw);
      deductionCapped = ctx.deduction > gross;
      deductionApplied = Math.min(ctx.deduction, gross);
      chargeBeforeFloor = gross - deductionApplied;
      charge = floor10(chargeBeforeFloor);
    }

    var surcharge = 0, lateFee = 0;
    if (charge > 0 && ctx.overdueDays > 0) {
      surcharge = floor10(charge * RULES.surchargeRate);
      lateFee = floor10(charge * RULES.dailyRate * ctx.overdueDays);
    }
    var dueTotal = charge + surcharge + lateFee;

    function amountFor(baseUnit, index, regionCoef, brCoef, vCoef) {
      if (ctx.noCharge) return 0;
      var raw = ctx.excessLoad * baseUnit * index * brCoef * regionCoef * vCoef;
      var g = floor10(raw);
      return floor10(Math.max(0, g - Math.min(ctx.deduction, g)));
    }

    // 표 — 초과율 구간별 민감도(9구간)
    var bracketTable = [];
    if (!ctx.noCharge) {
      bracketTable = RATE_BRACKETS.map(function (b) {
        return { label: b.label, min: b.min, max: b.max, coef: b.coef,
          charge: amountFor(poll.baseUnit, y.index, ctx.region.coef, b.coef, ctx.violCoef),
          selected: !!bracket && bracket.min === b.min };
      });
    }

    // 표 — 지역별 비교(7등급)
    var regionTable = [];
    if (!ctx.noCharge) {
      regionTable = REGION_ORDER.map(function (k) {
        var r = REGIONS[k];
        return { key: r.key, label: r.label, short: r.short, coef: r.coef, range: r.range,
          charge: amountFor(poll.baseUnit, y.index, r.coef, bracketCoef, ctx.violCoef),
          selected: r.key === ctx.region.key };
      });
    }

    // 표 — 위반횟수 1~5회차(현재 규모 기준)
    var countTable = [];
    if (!ctx.noCharge) {
      for (var c = 1; c <= 5; c++) {
        var vc = violCoefFor(sc.key, c);
        countTable.push({ count: c, violCoef: vc,
          charge: amountFor(poll.baseUnit, y.index, ctx.region.coef, bracketCoef, vc),
          selected: c === ctx.violationCount });
      }
    }

    // 표 — 1일 배출량 규모 8구간(최초 위반 계수·다음부터 배수, 같은 회차 계수와 금액)
    var scaleTable = [];
    if (!ctx.noCharge) {
      scaleTable = VIOL_SCALES.map(function (s) {
        var vcs = violCoefFor(s.key, ctx.violationCount);
        return { key: s.key, label: s.label, first: s.first, mult: s.mult, violCoef: vcs,
          charge: amountFor(poll.baseUnit, y.index, ctx.region.coef, bracketCoef, vcs),
          selected: s.key === sc.key };
      });
    }

    // 표 — 연도별 산정지수 비교(2011~2026)
    var yearTable = YEAR_ORDER.map(function (k) {
      var yy = INDEX_YEARS[k];
      return { year: yy.year, index: yy.index, multiplier: yy.multiplier, notice: yy.notice,
        charge: amountFor(poll.baseUnit, yy.index, ctx.region.coef, bracketCoef, ctx.violCoef),
        selected: y.key === k };
    });

    // 표 — 오염물질 단가 비교(같은 초과오염배출량 기준)
    var pollutantTable = [];
    if (!ctx.noCharge) {
      pollutantTable = POLLUTANTS.map(function (p) {
        return { key: p.key, label: p.label, short: p.short, baseUnit: p.baseUnit,
          unitPrice: p.baseUnit * y.index,
          charge: amountFor(p.baseUnit, y.index, ctx.region.coef, bracketCoef, ctx.violCoef),
          selected: p.key === poll.key };
      });
    }

    var out = {
      ok: true, amountMode: ctx.amountMode,
      poll: { key: poll.key, name: poll.name, label: poll.label, short: poll.short, baseUnit: poll.baseUnit, digits: poll.digits, basis: poll.basis },
      region: { key: ctx.region.key, label: ctx.region.label, short: ctx.region.short, coef: ctx.region.coef, range: ctx.region.range },
      regionKey: ctx.region.key, regionLabel: ctx.region.label, regionShort: ctx.region.short, regionCoef: ctx.region.coef,
      yr: { key: y.key, year: y.year, index: y.index, multiplier: y.multiplier, notice: y.notice },
      pollutantKey: poll.key, pollutantLabel: poll.label, pollutantShort: poll.short,
      pollutantBaseUnit: poll.baseUnit, pollutantDigits: poll.digits, pollutantBasis: poll.basis,
      pollutantUnit: poll.baseUnit * y.index,
      scaleKey: sc.key, scaleLabel: sc.label, scaleFirst: sc.first, scaleMult: sc.mult,
      flow: ctx.flow, hours: ctx.hours, conc: ctx.conc, allocated: ctx.allocated, designated: ctx.designated, days: ctx.days,
      dailyFlow: ctx.dailyFlow, dailyFlowM3: ctx.dailyFlowM3, rawDailyExcess: ctx.rawDailyExcess, dailyExcess: ctx.dailyExcess,
      f1: ctx.f1, f2: ctx.f2, rateDenom: ctx.rateDenom, rateBaseLabel: ctx.rateBaseLabel,
      excessLoad: ctx.excessLoad,
      pctRaw: ctx.pctRaw == null ? null : pct4(ctx.pctRaw), pct: ctx.pctRaw == null ? null : pct(ctx.pctRaw),
      noCharge: ctx.noCharge, bracket: bracket ? { min: bracket.min, max: bracket.max, coef: bracket.coef } : null,
      bracketLabel: bracket ? bracket.label : '해당 없음', bracketCoef: bracketCoef,
      violationCount: ctx.violationCount, violCoef: ctx.violCoef,
      yearKey: y.key, year: y.year, index: y.index, indexNotice: y.notice, multiplier: y.multiplier,
      grossRaw: grossRaw, gross: gross, deduction: ctx.deduction, deductionApplied: deductionApplied, deductionCapped: deductionCapped,
      chargeBeforeFloor: chargeBeforeFloor, charge: charge,
      overdueDays: ctx.overdueDays, overdueCapped: ctx.overdueCapped,
      surcharge: surcharge, lateFee: lateFee, dueTotal: dueTotal,
      surchargeRate: RULES.surchargeRate, dailyRate: RULES.dailyRate,
      bracketTable: bracketTable, regionTable: regionTable, countTable: countTable,
      scaleTable: scaleTable, yearTable: yearTable, pollutantTable: pollutantTable,
      tableNotes: {
        checksCaption: '적용 기준 확인 — 물환경보전법 제4조의7 · 시행령 제10조~제13조·별표 1 · 시행규칙 제19조·별지 제5호서식 · 사무처리규정 제6조·제10조 · 국세기본법 제47조의4 (2026-12-27 원문 대조)',
        bracketCaption: '초과율 구간별 민감도 — 시행령 별표 1 제3호 9구간 (다른 입력·감액은 그대로)',
        regionCaption: '지역별 부과계수 비교 — 시행령 별표 1 제4호 목표수질 7등급 (Ia 1.6 → VI 1.0)',
        countCaption: '위반횟수 1~5회차 — 시행령 별표 1 제5호 현재 규모(최초 계수 × 다음부터 배수)',
        scaleCaption: '1일 오수·폐수 배출량 규모 8구간 — 시행령 별표 1 제5호 (최초 계수·다음부터 배수, 현재 회차 기준)',
        yearCaption: '연도별 오염총량초과과징금 산정지수 비교 — 2011년 1 · 2012~2026년 전년도 지수 × 가격변동지수 고시(2026년 기후에너지환경부고시 제2026-6호 1.0161)',
        pollutantCaption: '오염물질 2종 단가 비교 — 같은 초과오염배출량·초과율·지역·위반횟수 기준 (BOD 5,800원 · 총인 25,000원 × 산정지수)'
      }
    };
    out.checks = buildChecks(out);
    out.warnings = buildWarnings(out);
    return out;
  }

  function compute(inp) {
    inp = inp || {};
    var errors = [];
    var amountMode = inp.amountMode === 'direct' ? 'direct' : 'meas';

    var pollKey = inp.pollutant && POLL_BY_KEY[inp.pollutant] ? inp.pollutant : 'bod';
    var poll = POLL_BY_KEY[pollKey];

    var yr = resolveYear(inp);
    if (yr.error) errors.push(yr.error);

    var violationCount = Math.floor(n(inp.violationCount));
    if (violationCount < 1) violationCount = 1;
    if (violationCount > RULES.maxViolations) errors.push('위반횟수는 1~20회 사이로 입력하세요.');

    var overdueDays = Math.floor(n(inp.overdueDays));
    if (overdueDays < 0) errors.push('납부기한 경과 일수는 0 이상으로 입력하세요.');
    var overdueCapped = false;
    if (overdueDays > RULES.maxDays) { overdueDays = RULES.maxDays; overdueCapped = true; }

    var deduction = n(inp.deduction);
    if (deduction < 0) errors.push('감액(배출부과금·과징금 부과액)은 0 이상으로 입력하세요.');

    var regionKey = inp.region && REGIONS[inp.region] ? inp.region : 'III';
    var region = REGIONS[regionKey];

    var scaleKey = inp.scale && SCALE_BY_KEY[inp.scale] ? inp.scale : 's50';
    var scale = SCALE_BY_KEY[scaleKey];

    var flow = 0, hours = 0, conc = 0, allocated = 0, designated = 0, days = 0;
    var dailyFlow = 0, dailyFlowM3 = 0, rawDailyExcess = 0, dailyExcess = 0, f1 = 0, f2 = null;
    var rateDenom = 0, rateBaseLabel = '할당오염부하량';
    var excessLoad = 0, pctRaw = null, noCharge = false;

    if (amountMode === 'direct') {
      excessLoad = n(inp.excessKg);
      pctRaw = n(inp.ratePct);
      if (!(excessLoad > 0)) errors.push('초과오염배출량을 0보다 크게 입력하세요. (kg)');
      if (!(pctRaw > 0)) errors.push('초과율을 0보다 크게 입력하세요. (%)');
    } else {
      flow = n(inp.flow); hours = n(inp.hours); conc = n(inp.conc);
      allocated = n(inp.allocated); designated = n(inp.designated); days = n(inp.days);
      if (!(flow > 0)) errors.push('측정유량을 0보다 크게 입력하세요. (L/min)');
      if (!(hours > 0)) errors.push('일일조업시간을 0보다 크게 입력하세요. (분)');
      if (!(conc > 0)) errors.push('배출농도를 0보다 크게 입력하세요. (㎎/L)');
      if (allocated < 0) errors.push('할당오염부하량은 0 이상으로 입력하세요. (kg/일)');
      if (designated < 0) errors.push('지정배출량은 0 이상으로 입력하세요. (L/일)');
      if (!(days > 0)) errors.push('배출기간을 0보다 크게 입력하세요. (일)');
      if (allocated === 0 && designated === 0) errors.push('할당오염부하량(kg/일) 또는 지정배출량(L/일) 중 하나는 0보다 크게 입력하세요.');
      if (flow > 0 && hours > 0) {
        dailyFlow = flow * hours;
        dailyFlowM3 = dailyFlow / 1000;
        f1 = dailyFlow * conc * 1e-6 - allocated;
        if (designated > 0) f2 = (dailyFlow - designated) * conc * 1e-6;
        // 할당오염부하량만 있으면 첫 산식, 지정배출량만 있으면 둘째 산식, 둘 다 있으면 큰 값(별표 1 제2호나목1)가))
        rawDailyExcess = Math.max(allocated > 0 ? f1 : -Infinity, designated > 0 ? f2 : -Infinity);
        if (!(rawDailyExcess > 0)) {
          noCharge = true; rawDailyExcess = rawDailyExcess > 0 ? rawDailyExcess : rawDailyExcess; dailyExcess = 0; excessLoad = 0;
        } else {
          dailyExcess = truncTo(rawDailyExcess, poll.digits);
          if (!(dailyExcess > 0)) { noCharge = true; dailyExcess = 0; excessLoad = 0; }
          else {
            excessLoad = roundTo(dailyExcess * days, 6);
            if (allocated > 0) { rateDenom = allocated; rateBaseLabel = '할당오염부하량'; }
            else { rateDenom = designated * conc * 1e-6; rateBaseLabel = '지정배출량 기준 일일오염배출량'; }
            pctRaw = rateDenom > 0 ? dailyExcess / rateDenom * 100 : 0;
          }
        }
      }
    }
    if (errors.length) return { ok: false, errors: errors, amountMode: amountMode };

    var bracket = noCharge ? null : bracketOf(pctRaw);
    var violCoef = violCoefFor(scaleKey, violationCount);

    return assemble({
      amountMode: amountMode, poll: poll, yr: yr, region: region, scale: scale,
      violationCount: violationCount, violCoef: violCoef, bracket: bracket,
      flow: flow, hours: hours, conc: conc, allocated: allocated, designated: designated, days: days,
      dailyFlow: dailyFlow, dailyFlowM3: dailyFlowM3, rawDailyExcess: rawDailyExcess, dailyExcess: dailyExcess,
      f1: f1, f2: f2, rateDenom: rateDenom, rateBaseLabel: rateBaseLabel,
      excessLoad: excessLoad, pctRaw: pctRaw, noCharge: noCharge, deduction: deduction,
      overdueDays: overdueDays, overdueCapped: overdueCapped
    });
  }

  return {
    compute: compute,
    RULES: RULES,
    POLLUTANTS: POLLUTANTS,
    MULT_YEARS: MULT_YEARS,
    MULT_ORDER: MULT_ORDER,
    INDEX_YEARS: INDEX_YEARS,
    YEAR_ORDER: YEAR_ORDER,
    RATE_BRACKETS: RATE_BRACKETS,
    REGIONS: REGIONS,
    REGION_ORDER: REGION_ORDER,
    VIOL_SCALES: VIOL_SCALES,
    bracketOf: bracketOf,
    violCoefFor: violCoefFor,
    pollutantList: pollutantList,
    regionList: regionList,
    bracketList: bracketList,
    scaleList: scaleList,
    yearList: yearList,
    truncTo: truncTo,
    floor10: floor10
  };
});
