/* 다모여 공용 데이터 — 항공+호텔+렌터카 묶음 데이터와 동선 지도 좌표.
   index.html과 4개 노선 페이지가 이 파일 하나를 같이 씁니다(값이 서로 틀어지지 않게).
   값을 고칠 때는 이 파일만 고치면 모든 페이지에 반영됩니다.
   ※ 2026-12-15 전수 재조회: 영수증 금액을 영수증이 실제로 여는 트립닷컴 링크의 현재 가격으로 전부 교체했습니다.
     항공 = 그 노선·날짜 왕복 최저가(직항), 호텔 = 상세페이지 세금·서비스 포함 총금액 ÷ 숙박일, 교통패스 = 연결 상품 최저가. */
window.DAMOYO_BUNDLE = {
    CJU: {
      city: '제주', cityEn: 'Jeju', dep: '청주', flight: 46700, flightNote: '청주→제주 이스타항공 19:35→20:45 직항 최저(2027-01-19~21, 트립닷컴 실조회 2027-01-02) · 트리니티 18:00·20:10 49,400원 · 제주항공 19:15 50,400원 · 트리니티 12:50·16:50 51,500원 · 제주항공 56,900원 · 에어로케이 60,000원 · 대한항공 60,500원 · 진에어 67,700원',
      hotel: { name: '신라스테이 제주', stars: '4', area: '제주 연동', access: '제주공항 차 10분', key: '', perNight: 119460, priceNote: '트립닷컴 실조회(2026-12-15) 스탠다드 트윈룸 2박 238,919원(세금·서비스 포함)', rating: '9.0', count: '1,668', subs: '위치 9.2 · 청결 9.2 · 시설 8.8 · 서비스 9.0',
        pos: ['공항에서 차 10분, 신라면세점·번화가 도보권', '조식 만족도 높고 객실·침구가 깨끗하다는 후기 다수', '얼리 체크인·짐 보관 응대가 빨랐다는 후기'],
        neg: ['주변 공사 소음, 시설 노후 지적', '프런트 응대가 불친절했다는 후기', '조식 마감이 09:30으로 이르고 침대가 작음'] },
      car: { perDay: 24725, label: '렌터카 경차(24시간)', kind: 'vehicle', note: '트립닷컴 실조회(2026-12-15) 제주공항 소형 최저 24,725원/일' }
    },
    PUS: {
      city: '부산', cityEn: 'Busan', dep: '김포', flight: 75100, flightNote: '김포→김해 제주항공 20:05 직항 최저(2027-01-13~15, 트립닷컴 실조회 2026-12-15)',
      hotel: { name: '더쉼호텔 부산역점', stars: '3', area: '부산역·초량', access: '부산역 도보 2분', key: '김해공항 14km', perNight: 27720, priceNote: '트립닷컴 실조회(2026-12-15) 더블룸 2박 55,440원(세금 포함)', rating: '', count: '', subs: '부산역 도보 2분 · 2026년 신축 23실 · 김해공항 14km',
        pos: [], neg: [] },
      car: { perDay: 6000, label: '시내버스·지하철(1일)', kind: 'person', note: '교통카드 기준 예상 · 트립닷컴 판매 상품 아님' }
    },
    KIX: {
      city: '오사카', cityEn: 'Osaka', dep: '청주', flight: 395000, flightNote: '청주→간사이 에어로케이 16:40 직항 최저(2/23~25, 트립닷컴 실조회 2026-12-15)',
      hotel: { name: '소테츠 프레사 인 오사카-난바', stars: '3', area: '난바', access: '난바역 도보 3분', key: '간사이공항 라피트 직결', perNight: 93639, priceNote: '트립닷컴 실조회(2026-12-15) 2박 187,278원(세금·서비스 포함)', rating: '9.3', count: '1,985', subs: '위치 9.7 · 청결 9.3 · 서비스 9.2 · 시설 8.9',
        pos: ['난바역·라피트역 도보, 도톤보리 10분', '1층 편의점, 셀프 체크인에 한국어 응대', '욕실까지 물자국 없이 깔끔하다는 후기'],
        neg: ['객실이 좁아 캐리어 펼 자리가 부족', '에어컨·베개 냄새, 객실 먼지 지적', '지하철 출구에 에스컬레이터 없음'] },
      car: { perDay: 14089, label: '오사카 주유패스(1일권)', kind: 'person', note: '트립닷컴 실조회(2026-12-15) 최저 14,089원 · 지하철 무제한+명소 40곳' }
    },
    TYO: {
      city: '도쿄', cityEn: 'Tokyo', dep: '인천', flight: 397400, flightNote: '인천→나리타 이스타항공 07:15→10:10 직항 최저(2027-03-19~21, 트립닷컴 실조회 2027-01-02) · 이스타 07:00 397,400원 · 에어프레미아 08:45 397,600원 · 에어부산 07:35 414,600원 · 트리니티 08:35 424,700원 · 트리니티 10:20 424,700원 · 집에어 17:15 425,900원 · 이스타 08:40 426,600원',
      hotel: { name: 'N+호텔 이스트 아사쿠사(N+HOTEL East Asakusa)', stars: '3', area: '아사쿠사(히가시아사쿠사)·다이토', access: '미나미센주역 1.0km · 아사쿠사 450m', key: '게이세이우에노역에서 히비야선 환승', perNight: 120760, priceNote: '트립닷컴 실조회(2027-01-02) 트윈룸(금연·10㎡·싱글침대 2개·2-8층, 성인 2인) 2박 241,519원(세금·서비스 포함 · 3/16 23:59 전 무료 취소 · 정가 323,215원 63% 첫 예약 특가 · 2개 남음) · 벚꽃 주말 · 2026년 신축 21실 · 어제와 동일 120,760원/박 · 더블룸(금연·11㎡·더블 침대 1개)도 120,760원(1개 남음) · 2026-12-29 호텔 에미트 우에노 더블룸 매진으로 교체', rating: '9.0', count: '213', subs: '위치 8.3 · 청결 9.4 · 시설 9.0 · 서비스 9.0',
        pos: ['아사쿠사 450m·센소지 1.3km·스미다 공원 880m — 아사쿠사·우에노 도보권', '2026년 신축 21실 — 청결 9.4·시설 9.0, 무료 세탁실·셀프 체크인·무료 짐 보관, 지난 6개월 부정 리뷰 없음', '가격 대비 만족도가 높다는 후기 다수 — 호텔 앞 버스 정류장, 주변 슈퍼·편의점 도보권'],
        neg: ['위치 8.3 — 미나미센주역 1.0km, 지하철역까지 도보 10~15분(호텔 앞 버스 정류장 이용)', '객실 10㎡로 좁아 캐리어 펼치기 빠듯 · 트윈룸 싱글 침대 2개', '조식 없음 · 도쿄 숙박세 1박 1인 JPY100~200 현장 부과 · 엑스트라베드 불가'] },
      car: { perDay: 5933.33, label: '도쿄 지하철 72시간권', kind: 'person', note: '트립닷컴 실조회(2026-12-15) 72시간권 17,800원÷3일' }
    },
    FUK: {
      city: '후쿠오카', cityEn: 'Fukuoka', dep: '청주', flight: 405000, flightNote: '청주→후쿠오카 트리니티항공 15:35→17:00 직항 최저(2027-03-19~21, 트립닷컴 실조회 2026-12-23) · 에어로케이 06:25 406,200원 · 경유 최저 608,400원',
      hotel: { name: '호텔 뉴 가이아 도메마에(Hotel New Gaea Domemae)', stars: '3', area: '주오구·도진마치(오호리 공원 인근)', access: '도진마치역 150m', key: '후쿠오카공항 9.7km · 오호리 공원 620m', perNight: 140090, priceNote: '트립닷컴 실조회(2027-01-02) 금연 스탠다드 더블룸 A(금연·14㎡·더블 침대 1개·성인 2인·1개 남음, 3/9 23:59 전 무료 취소) 2박 280,180원(세금·서비스 포함 · 정가 156,481원 10% 할인) · 벚꽃 주말 · 어제 140,102원/박에서 12원 내림 · 더블룸 E-전자담배 전용(흡연가능) 140,091원/박(4개 남음) · 룸 A-흡연 164,264원/박 · 스탠다드룸 더블 침대(욕실) 215,018원/박', rating: '9.2', count: '99', subs: '청결 9.5 · 시설 8.8 · 위치 9.2 · 서비스 9.2',
        pos: ['도진마치역 150m — 후쿠오카공항에서 지하철 직결, 오호리 공원 620m·PayPay돔 990m 도보권', '청결 9.5 — 깨끗한 객실·편안한 침대·넓은 욕실 후기 다수, 최근 5개월 부정 리뷰 없음', '라운지 무료 음료·전자레인지·미니 오븐 구비, 주변에 편의점·슈퍼·식당이 있어 편리(30개 리뷰)'],
        neg: ['전자담배 전용 더블룸 E(140,091원/박)는 일반 담배 금지·흡연 객실 — 금연 객실은 스탠다드 더블룸 A(금연·14㎡) 140,090원/박(1개 남음)부터', '객실 14~16㎡로 크지 않고 일부 후기에 냉장고 냉동 기능 약함·욕실 협소 지적', '조식은 도시락 1인 JPY500 별도(객실가 미포함) · 후쿠오카현 숙박세 1인 1박 JPY200 별도'] },
      car: { perDay: 6100, label: '후쿠오카 지하철 1일권', kind: 'person', note: '트립닷컴 실조회(2026-12-15) 6,100원' }
    },
    SHA: {
      city: '상하이', cityEn: 'Shanghai', dep: '인천', flight: 323000, flightNote: '인천→푸둥 이스타항공 23:30 직항 최저(2027-01-19~21, 트립닷컴 실조회 2026-12-15)',
      hotel: { name: 'JL 호텔 상하이 루자쭈이(오리엔탈 펄)', stars: '4', area: '푸동 루자쭈이', access: '푸뎬루역 4번 출구 도보 5분', key: '푸동공항 차 45분', perNight: 51152, priceNote: '트립닷컴 실조회(2026-12-15) 1/19~21 2박 102,304원(세금 포함)', rating: '9.4', count: '2,563', subs: '푸동 루자쭈이 · 4성 · 9.4/10',
        pos: [], neg: [] },
      car: { perDay: 5000, label: '지하철·버스(1일)', kind: 'person', note: '교통카드 기준 예상 · 트립닷컴 판매 상품 아님' }
    },
    TAO: {
      city: '칭다오', cityEn: 'Qingdao', dep: '인천', flight: 227900, flightNote: '인천→칭다오 진에어 07:20 직항 최저(2027-01-12~15, 트립닷컴 실조회 2026-12-15)',
      hotel: { name: '칭다오 엘레강스 호텔(Qingdao Elegance Hotel)', stars: '4', area: '라오산 컨벤션센터', access: '묘령로역 도보 8분', key: '해변 930m', perNight: 10967, priceNote: '트립닷컴 실조회(2026-12-15) 3박 32,901원(세금 포함)', rating: '', count: '', subs: '라오산 4성 · 3박 기준',
        pos: [], neg: [] },
      car: { perDay: 5000, label: '지하철·버스(1일)', kind: 'person', note: '교통카드 기준 예상 · 트립닷컴 판매 상품 아님' }
    },
    DAD: {
      city: '다낭', cityEn: 'Da Nang', dep: '인천', flight: 433500, flightNote: '인천→다낭 비엣젯 07:00 직항 최저(2027-02-23~25, 트립닷컴 실조회 2026-12-15)',
      hotel: { name: '코코리코 다낭 비치 호텔', stars: '4', area: '미케비치', access: '미케비치 도보 4분', key: '다낭공항 차 14분', perNight: 33870.5, priceNote: '트립닷컴 실조회(2026-12-15) 2박 67,741원(세금 포함)', rating: '8.4', count: '537', subs: '위치 9.5 · 직원 8.8 · 가성비 8.8 · 청결 8.4 · 시설 8.1',
        pos: ['미케비치까지 150m, 주변 식당·편의점·마트가 도보권', '오션뷰 발코니로 무료 업그레이드해 줬다는 후기(한국 이용객)', '방이 넓고 깨끗하며 가성비가 좋다는 평가 다수'],
        neg: ['항목별 점수 중 시설이 8.1로 가장 낮음(직원·가성비 8.8)', '리셉션이 8층 건물의 7층 — 체크인 때 엘리베이터로 올라가야 함', '시내 중심(드래곤브리지 2.8km·한시장 3km)까지는 차로 이동해야 함'] },
      car: { perDay: 15000, label: '공항·시내 그랩·택시(예상)', kind: 'vehicle', note: '예상(조회값 아님) · 링크는 다낭공항 픽업 1회 15,637원 상품' }
    },
    BKK: {
      city: '방콕', cityEn: 'Bangkok', dep: '인천', flight: 504200, flightNote: '인천→수완나품 트리니티항공 19:50→00:10(+1) 직항 최저(2027-01-19~22 3박4일, 트립닷컴 실조회 2027-01-02) · 타이 비엣젯 12:10 539,400원 · 이스타 17:05 542,500원 · 진에어 17:20 559,900원 · 에어프레미아 17:15 563,700원 · 제주항공 19:30 616,400원 · 대한항공 20:15 658,500원 · 타이항공 17:00 686,800원 · 경유 최저 440,700원(중국동방항공, 쿤밍 경유)',
      hotel: { name: '바이욕 스카이 호텔(Baiyoke Sky Hotel)', stars: '4', area: '빠뚜남·라차텍위', access: '공항철도 라차프라롭역 도보 5분', key: '수완나품공항 25km', perNight: 111780, priceNote: '트립닷컴 실조회(2027-01-02) 주니어 스위트 스탠다드 존(성인 2인·51㎡·22-49층·금연) 3박 335,340원(세금·서비스 포함 · 1/13 23:59 전 무료 취소 · 정가 144,572원 23% 실버 등급 특가 · 4개 남음) · 어제 112,174원/박에서 394원 내림 · 조식 2인 포함 133,343원/박', rating: '9.0', count: '3,820', subs: '위치 9.1 · 청결 8.9 · 서비스 9.2 · 시설 8.8',
        pos: ['공항철도 라차프라롭역 310m·빠뚜남 시장 290m — 수완나품에서 열차 한 번', '83·77층 전망대와 고층 조식 뷔페, 방콕 시내 조망 후기 다수', '서비스 9.2·위치 9.1 — 직원 응대와 짐 보관 만족 후기'],
        neg: ['1998년 준공으로 시설 8.8 — 방음·매트리스 노후 지적', '하수구 냄새·위생 지적 일부(청결 8.9)', '프런트가 18층이라 엘리베이터 환승 필요 · 보증금 THB2,000'] },
      car: { perDay: 5924, label: 'BTS 1일 패스(래빗카드)', kind: 'person', note: '트립닷컴 실조회(2026-12-16) 5,924원/일 · 수완나품·돈므앙 공항 카운터 수령' }
    },
    SEL_KIX: {
      city: '오사카', cityEn: 'Osaka', dep: '인천', flight: 308000, flightNote: '인천→간사이 진에어 20:40→22:25 직항 최저(2027-01-19~21, 트립닷컴 실조회 2027-01-02) · 대한항공 20:55·21:00 322,500원 · 이스타 15:05 323,800원 · 에어부산 15:05 327,600원 · 대한항공 GMP 16:50 333,400원 · 에어서울 15:20 333,600원 · 대한항공 GMP 17:20 334,000원 · 제주항공 343,300원', airCodes: ['icn', 'kix'],
      hotel: { name: '소테츠 프레사 인 오사카-난바', stars: '3', area: '난바', access: '난바역 도보 3분', key: '간사이공항 라피트 직결', perNight: 111506, priceNote: '트립닷컴 실조회(2027-01-02) 더블룸(금연·성인 2인·11㎡·2-13층·욕조) 2박 223,011원(세금·서비스 포함 · 1/16 15:00 전 무료 취소 · 정가 125,383원 11% 할인 · 5개 남음)', rating: '9.3', count: '2,021', subs: '위치 9.7 · 청결 9.3 · 서비스 9.3 · 시설 8.9',
        pos: ['난바역·라피트역 도보, 도톤보리 630m', '1층 편의점, 셀프 체크인에 한국어 응대', '욕실까지 물자국 없이 깔끔하다는 후기'],
        neg: ['객실 11~13㎡로 좁아 캐리어 펼 자리가 부족', '에어컨·베개 냄새, 객실 먼지 지적', '지하철 출구에 에스컬레이터 없음'] },
      car: { perDay: 14089, label: '오사카 주유패스(1일권)', kind: 'person', note: '트립닷컴 실조회(2026-12-15) 최저 14,089원 · 지하철 무제한+명소 40곳' }
    },
    KWJ_CJU: {
      city: '제주', cityEn: 'Jeju', dep: '광주', flight: 62300, flightNote: '광주→제주 진에어 20:05 직항 최저(2027-01-19~21, 트립닷컴 실조회 2026-12-15)', airCodes: ['kwj', 'cju'],
      hotel: { name: '신라스테이 제주', stars: '4', area: '제주 연동', access: '제주공항 차 10분', key: '', perNight: 119460, priceNote: '트립닷컴 실조회(2026-12-15) 스탠다드 트윈룸 2박 238,919원(세금·서비스 포함)', rating: '9.0', count: '1,668', subs: '위치 9.2 · 청결 9.2 · 시설 8.8 · 서비스 9.0',
        pos: ['공항에서 차 10분, 신라면세점·번화가 도보권', '조식 만족도 높고 객실·침구가 깨끗하다는 후기 다수', '얼리 체크인·짐 보관 응대가 빨랐다는 후기'],
        neg: ['주변 공사 소음, 시설 노후 지적', '프런트 응대가 불친절했다는 후기', '조식 마감이 09:30으로 이르고 침대가 작음'] },
      car: { perDay: 24725, label: '렌터카 경차(24시간)', kind: 'vehicle', note: '트립닷컴 실조회(2026-12-15) 제주공항 소형 최저 24,725원/일' }
    },
    KWJ_GMP: {
      city: '서울·김포', cityEn: 'Seoul', dep: '광주', flight: 109300, flightNote: '광주→김포 대한항공 10:45 직항 최저(2027-01-19~21, 트립닷컴 실조회 2026-12-15)', airCodes: ['kwj', 'gmp'],
      hotel: { name: '부띠크 호텔 SB 여의도', stars: '3', area: '여의도·영등포', access: '영등포역 도보 5분', key: '김포공항 11km', perNight: 50464, priceNote: '트립닷컴 실조회(2026-12-15) 2박 100,928원(세금 포함)', rating: '7.5', count: '310', subs: '위치 8.3 · 청결 7.1 · 시설 7.1 · 서비스 7.6',
        pos: [], neg: [] },
      car: { perDay: 5500, label: '서울 지하철·버스(1일)', kind: 'person', note: '교통카드 기준 예상 · 트립닷컴 판매 상품 아님' }
    },
    TPE: {
      city: '타이베이', cityEn: 'Taipei', dep: '인천', flight: 395700, flightNote: '인천→타오위안 스쿠트 22:55 직항 최저(2027-01-12~15, 트립닷컴 실조회 2026-12-15)',
      hotel: { name: '펀 스테이 인 시먼(Fun Stay Inn Ximen)', stars: '3', area: '시먼딩', access: '시먼역 도보 5분', key: '타이베이역 1.7km', perNight: 70194, priceNote: '트립닷컴 실조회(2026-12-15) 1/12~15 3박 210,581원(세금 포함)', rating: '9.0', count: '742', subs: '위치 9.6 · 청결 8.8 · 서비스 9.0 · 시설 8.5',
        pos: ['시먼역 380m·시먼딩 야시장 260m, 맛집·쇼핑이 전부 도보권', '직원이 친절하고 한국어로 응대해 준다는 후기 다수', '깨끗하고 조용하며 최근 6개월 부정 리뷰가 없음'],
        neg: ['건물·객실 방음이 약하다는 지적', '침대 시트 청결·벌레 등 위생 지적 일부', '창문 없는 13~16㎡ 좁은 객실이 기본'] },
      car: { perDay: 5000, label: 'MRT·버스(1일)', kind: 'person', note: '이지카드 기준 예상 · 링크는 타오위안 공항 MRT 편도 6,460원 상품' }
    }
  };

/* 실검증 기준 날짜 — 사용자가 고른 날짜가 이 날짜와 다르면 영수증은 "최근 참고가"로 표기합니다. */
window.DAMOYO_REF_DATE = {
  CJU: ['2027-01-19', '2027-01-21'], PUS: ['2027-01-13', '2027-01-15'],
  KIX: ['2027-02-23', '2027-02-25'], TYO: ['2027-03-19', '2027-03-21'],
  FUK: ['2027-03-19', '2027-03-21'], SHA: ['2027-01-19', '2027-01-21'],
  TAO: ['2027-01-12', '2027-01-15'], DAD: ['2027-02-23', '2027-02-25'],
  KWJ_CJU: ['2027-01-19', '2027-01-21'], KWJ_GMP: ['2027-01-19', '2027-01-21'],
  TPE: ['2027-01-12', '2027-01-15'], BKK: ['2027-01-19', '2027-01-22'],
  SEL_KIX: ['2027-01-19', '2027-01-21']
};

/* 트립닷컴 공항 코드 — 영수증 항공권 버튼이 고른 노선·날짜·인원 그대로 열리도록 */
window.DAMOYO_AIR_CODE = {
  CJU: ['cjj', 'cju'], PUS: ['gmp', 'pus'], KIX: ['cjj', 'kix'], TYO: ['icn', 'nrt'],
  FUK: ['cjj', 'fuk'], SHA: ['icn', 'sha'], TAO: ['icn', 'tao'], DAD: ['icn', 'dad'],
  KWJ_CJU: ['kwj', 'cju'], KWJ_GMP: ['kwj', 'gmp'], TPE: ['icn', 'tpe'],
  BKK: ['icn', 'bkk'],
  SEL_KIX: ['icn', 'kix']
};

/* 트립닷컴 호텔 ID — 2026-12-15 브라우저로 하나씩 열어 이름·날짜·객실 가격까지 확인한 값.
   영수증의 호텔 버튼이 도시 목록이 아니라 '그 호텔' 상세로 바로 열립니다.
   TPE는 레드 캐빈 인이 2027-01-12~15 예약 불가("현재 예약할 수 없는 호텔입니다")로 확인돼
   같은 시먼딩 3성·9.0점인 펀 스테이 인 시먼(122219813)으로 교체했습니다. */
window.DAMOYO_HOTEL_ID = {
  CJU: '1875914',      /* 신라스테이 제주 */
  PUS: '135486396',    /* 더쉼호텔 부산역점 */
  KIX: '35536156',     /* 소테츠 프레사 인 오사카-난바 */
  TYO: '104430737',    /* N+호텔 이스트 아사쿠사 — 2026-12-29 교체(에미트 우에노 3/19~21 더블룸 매진) · 01-02 120,760/박 · 2박 241,519원 · 9.0 */
  FUK: '7632186',      /* 호텔 뉴 가이아 도메마에 — 2026-12-19 교체(01-02 벚꽃 주말 140,090/박 금연 스탠다드 더블룸 A, 3성 9.2) */
  BKK: '700948',      /* 바이욕 스카이 호텔 — 2026-12-16 방콕 신규 */
  SEL_KIX: '35536156', /* 소테츠 프레사 인 오사카-난바 — 인천 출발 오사카 */
  TAO: '12252847',     /* 엘레강스 호텔 칭다오 */
  DAD: '128915998',    /* 코코리코 다낭 비치 호텔 */
  TPE: '122219813',    /* 펀 스테이 인 시먼(Fun Stay Inn Ximen) — 2026-12-15 교체(레드 캐빈 인은 트립닷컴에서 해당 날짜 예약 불가) */
  KWJ_CJU: '1875914',
  KWJ_GMP: '2031521',  /* 부띠크 호텔 SB 여의도 */
  SHA: '2147597'       /* JL 호텔 상하이 루자쭈이 (옛 징라이 셀렉트 · 푸디안루역 500m) */
};

/* 렌터카 픽업지 — 트립닷컴 렌터카 목록 URL에 그대로 들어가는 값(2026-12-15 제주국제공항으로 실검증).
   ptime/rtime은 'YYYY/MM/DD 10:00' 형식이고, 영수증이 고른 가는 날·오는 날로 채웁니다. */
window.DAMOYO_CAR_PICK = {
  CJU: { pcode: 'CJU', paddress: '제주국제공항', pcity: 737, pcityname: '제주시',
    scountry: 42, countryname: '대한민국', lat: 33.506244, lon: 126.492902 },
  KWJ_CJU: { pcode: 'CJU', paddress: '제주국제공항', pcity: 737, pcityname: '제주시',
    scountry: 42, countryname: '대한민국', lat: 33.506244, lon: 126.492902 },
  PUS: { pcode: 'PUS', paddress: '김해국제공항', pcity: 253, pcityname: '부산' },
  RSU: { pcode: 'RSU', paddress: '여수공항', pcity: 4016, pcityname: '여수' },
  USN: { pcode: 'USN', paddress: '울산공항', pcity: 0, pcityname: '울산' },
  KKJ: { pcode: 'KKJ', paddress: '기타큐슈공항', pcity: 0, pcityname: '기타큐슈' },
  FUK: { pcode: 'FUK', paddress: '후쿠오카 공항', pcity: 248, pcityname: '후쿠오카' },
  KIX: { pcode: 'KIX', paddress: '간사이국제공항', pcity: 219, pcityname: '오사카' },
  NRT: { pcode: 'NRT', paddress: '나리타 공항', pcity: 228, pcityname: '도쿄' },
  TAK: { pcode: 'TAK', paddress: '다카마쓰 공항', pcity: 0, pcityname: '다카마쓰' },
  MYJ: { pcode: 'MYJ', paddress: '마쓰야마 공항', pcity: 0, pcityname: '마쓰야마' },
  OIT: { pcode: 'OIT', paddress: '오이타 공항', pcity: 0, pcityname: '오이타' },
  TPE: { pcode: 'TPE', paddress: '타오위안 공항', pcity: 0, pcityname: '타이베이' },
  OKA: { pcode: 'OKA', paddress: '나하 공항', pcity: 92573, pcityname: '나하' }
};

/* 교통패스·픽업 실제 상품 상세(things-to-do) — 2026-12-15 트립닷컴에서 하나씩 열어 확인한 상품 ID.
   영수증의 교통패스 버튼이 검색 목록이 아니라 '그 상품'으로 바로 열립니다. */
window.DAMOYO_TOUR_DETAIL = {
  KIX: '48361291',   /* [공식 티켓] 오사카 주유패스 OSAKA AMAZING PASS */
  TYO: '105043952',  /* [공식 티켓] 도쿄 지하철 24/48/72시간 QR 전자티켓 */
  FUK: '53919882',   /* 후쿠오카 지하철 패스 1일권 */
  DAD: '86994062',   /* 다낭 국제공항 픽업/하차 서비스 */
  TPE: '49429117',   /* 타오위안 공항 MRT 티켓 */
  BKK: '94873244',   /* [공식 티켓] 방콕 BTS 래빗카드 1일 패스 */
  SEL_KIX: '48361291' /* 오사카 주유패스 */
};

/* 교통패스·투어 검색어 — 영수증의 교통 항목과 같은 상품이 첫 줄에 뜨는지 브라우저로 확인한 값.
   (오사카 주유 패스 / 도쿄 지하철 24·48·72시간권 / 후쿠오카 지하철 패스 1일권 / 다낭 국제공항 픽업) */
window.DAMOYO_TOUR_KEYWORD = {
  KIX: '오사카 주유 패스',
  TYO: '도쿄 지하철',
  FUK: '후쿠오카 지하철 패스',
  DAD: '다낭 공항 픽업',
  TPE: '타이베이 MRT',
  BKK: '방콕 BTS 패스',
  SEL_KIX: '오사카 주유 패스'
};

/* 트립닷컴 제휴(어필리에이트) 링크 — 2026-12-15 승인: Allianceid=11714046 · SID=338331036
   영수증의 항공권·호텔·렌터카 버튼 3개가 모두 이 파라미터를 답니다. */
window.DAMOYO_AFF = { allianceId: '11714046', sid: '338331036' };
/* 현지 eSIM — 트립닷컴 eSIM 상품 검색(2026-12-16 브라우저 확인: 833개 상품, 일본 SoftBank 771원~·아시아 10개 지역 212원~).
   해외 노선 영수증의 버튼이 이 주소를 씁니다. */
window.DAMOYO_ESIM = 'https://kr.trip.com/things-to-do/list?keyword=eSIM&Allianceid=11714046&SID=338331036&locale=ko-KR&curr=KRW';
window.DAMOYO_TRIP = (function () {
  var A = window.DAMOYO_AFF;
  function tail() {
    return 'Allianceid=' + A.allianceId + '&SID=' + A.sid + '&locale=ko-KR&curr=KRW';
  }
  function enc(v) { return encodeURIComponent(String(v == null ? '' : v)); }
  return {
    /* 항공권: 고른 출발·도착·가는 날·오는 날·인원 그대로 */
    flights: function (o) {
      var codes = (o.airCodes && o.airCodes.length === 2) ? o.airCodes
        : (window.DAMOYO_AIR_CODE || {})[o.code] || null;
      if (!codes) return 'https://kr.trip.com/flights/?' + tail();
      return 'https://kr.trip.com/flights/showfarefirst?dcity=' + codes[0] + '&acity=' + codes[1] +
        '&ddate=' + enc(o.outD) + '&rdate=' + enc(o.inD) + '&triptype=rt&class=y&quantity=' +
        (Math.round(Number(o.people) || 1)) + '&' + tail();
    },
    /* 호텔: 그 호텔 상세(호텔ID) + 체크인·체크아웃 + 성인·객실.
       호텔ID가 없는 노선은 호텔명으로 트립닷컴 숙소 검색을 엽니다. */
    hotels: function (o) {
      var adult = Math.round(Number(o.people) || 1);
      var crn = Math.round(Number(o.rooms) || 1);
      var id = o.hotelId || (window.DAMOYO_HOTEL_ID || {})[o.code] || '';
      if (id) {
        return 'https://kr.trip.com/hotels/detail/?hotelId=' + id +
          '&checkIn=' + enc(o.outD) + '&checkOut=' + enc(o.inD) +
          '&adult=' + adult + '&children=0&crn=' + crn + '&' + tail();
      }
      return 'https://kr.trip.com/hotels/list?keyword=' + enc(o.hotelName || o.city || o.cityEn || '') +
        '&checkin=' + enc(o.outD) + '&checkout=' + enc(o.inD) +
        '&adult=' + adult + '&crn=' + crn + '&' + tail();
    },
    /* 렌터카: 픽업/반납 공항 + 가는 날·오는 날(10:00 기준) + 운전자 나이 30-60대.
       scountry는 '운전면허 발급 국가'(대한민국=42)입니다 — 트립닷컴이 이 값으로 대여 가능 차량을 거릅니다. */
    carhire: function (o) {
      var p = (window.DAMOYO_CAR_PICK || {})[o.code] || null;
      if (!p) return 'https://kr.trip.com/carhire/?' + tail();
      function stamp(d) { return enc(String(d || '').replace(/-(\d\d)-(\d\d)$/, '/$1/$2') + ' 10:00'); }
      var q = 'https://kr.trip.com/carhire/online/list?scountry=' + (p.scountry || 42) +
        '&fromPage=Home&ptime=' + stamp(o.outD) + '&pcode=' + p.pcode + '&paddress=' + enc(p.paddress) + '&ptype=1' +
        '&rtime=' + stamp(o.inD) + '&rcode=' + p.pcode + '&raddress=' + enc(p.paddress) + '&rtype=1&age=30-60';
      if (p.pcity) {
        q += '&pcity=' + p.pcity + '&pcityname=' + enc(p.pcityname) +
          '&rcity=' + p.pcity + '&rcityname=' + enc(p.pcityname);
      }
      if (p.lat) q += '&plat=' + p.lat + '&plon=' + p.lon + '&rlat=' + p.lat + '&rlon=' + p.lon;
      return q + '&' + tail();
    },
    /* 교통패스·투어 (렌터카가 필요 없는 도시) — 확인된 상품은 그 상세로, 나머지는 패스 이름으로 검색 */
    /* 현지 eSIM — 해외 노선이면 같은 링크(국가별 상품이 한 화면에 뜹니다) */
    esim: function () {
      return window.DAMOYO_ESIM || 'https://kr.trip.com/things-to-do/list?keyword=eSIM&' + tail();
    },
    tours: function (o) {
      var id = (window.DAMOYO_TOUR_DETAIL || {})[o.code];
      if (id) return 'https://kr.trip.com/things-to-do/detail/' + id + '/?' + tail();
      var kw = (window.DAMOYO_TOUR_KEYWORD || {})[o.code] || o.tourKeyword || o.city || o.cityEn || '';
      return 'https://kr.trip.com/things-to-do/list?keyword=' + enc(kw) + '&' + tail();
    }
  };
})();


/* 항공+호텔+렌터카 묶음 합계 계산 — index.html과 노선 페이지가 같은 함수를 씁니다.
   호텔 1박가 × 숙박일 + 렌터카·교통 1일가 × 일수 + 항공 왕복 총액 */
window.DAMOYO_CALC = function (opt) {
  var a = new Date(opt.outD + 'T00:00:00'), b = new Date(opt.inD + 'T00:00:00');
  var nights = Math.round((b - a) / 86400000);
  if (!(nights > 0)) nights = 1;
  var days = nights + 1;
  var hotelTotal = Math.round((opt.hotelPerNight || 0) * nights);
  var carTotal = Math.round((opt.carPerDay || 0) * days);
  var total = (opt.flight || 0) + hotelTotal + carTotal;
  return { nights: nights, days: days, hotelTotal: hotelTotal, carTotal: carTotal, total: total };
};

/* 인원수별 예상 경비 — 영수증의 인원 선택이 쓰는 계산.
   항공권 = 1인 항공가 × 인원수 / 호텔 = 2인 1실이므로 객실수(Math.ceil(인원/2)) × 1박가 × 숙박일
   렌터카 = 4인 이하 1대(Math.ceil(인원/4)) × 1일가 × 일수 / 대중교통 = 인원수 × 1일 운임 × 일수
   1인당 = 총액 ÷ 인원수 (원 단위 반올림). */
window.DAMOYO_PEOPLE_COST = function (opt, people) {
  var p = Math.round(Number(people) || 1);
  if (!(p >= 1)) p = 1;
  if (p > 10) p = 10;
  var base = window.DAMOYO_CALC(opt);
  var kind = opt.carKind || (/렌터카|렌트|택시|그랩|픽업|샌딩/.test(opt.carLabel || '') ? 'vehicle' : 'person');
  /* 2베드룸·가족룸은 1실에 4명까지 — 방 스타일이 '방 2개+'면 hotelPax 4로 객실수를 셉니다. */
  var hotelPax = Math.round(Number(opt.hotelPax) || 2);
  if (!(hotelPax >= 1)) hotelPax = 2;
  if (hotelPax > 6) hotelPax = 6;
  /* 렌터카는 트립닷컴이 픽업일 10:00 → 반납일 10:00(24시간 단위)로 견적합니다.
     2박3일이면 3일이 아니라 48시간 = 2일치라서 영수증도 숙박일수만큼만 곱합니다.
     (그랩·택시처럼 하루 단위 예상 경비는 종전대로 여행 일수만큼 곱합니다.) */
  var isRental = kind === 'vehicle' && /렌터카|렌트/.test(opt.carLabel || '');
  var carDays = isRental ? base.nights : base.days;
  var rooms = Math.ceil(p / hotelPax);
  var cars = Math.ceil(p / 4);
  /* 공항 픽업·샌딩(kind 'transfer')은 하루 요금이 아니라 1회·차량 1대 요금 — 6인 1대로 셉니다. */
  var transfer = kind === 'transfer';
  var transferCars = transfer ? Math.ceil(p / 6) : 0;
  var flightTotal = Math.round((opt.flight || 0) * p);
  var hotelTotal = Math.round((opt.hotelPerNight || 0) * base.nights * rooms);
  var carTotal = transfer
    ? Math.round((opt.carPerDay || 0) * transferCars)
    : Math.round((opt.carPerDay || 0) * carDays * (kind === 'vehicle' ? cars : p));
  var total = flightTotal + hotelTotal + carTotal;
  return {
    people: p, kind: kind, nights: base.nights, days: base.days, rooms: rooms, hotelPax: hotelPax, carDays: carDays,
    cars: kind === 'vehicle' ? cars : 0, transferCars: transferCars,
    flightTotal: flightTotal, hotelTotal: hotelTotal, carTotal: carTotal,
    total: total, perPerson: Math.round(total / p)
  };
};

/* 견적 공유 문구 — 카톡·문자에 그대로 붙여넣는 글. 다모여 공개 주소가 늘 들어갑니다. */
window.DAMOYO_SHARE = {
  SITE: 'https://zxzx0617-hue.github.io/Damoyo/',
  won: function (n) { return Math.round(n).toLocaleString('ko-KR') + '원'; },
  dateText: function (outD, inD) {
    var a = String(outD || '').split('-'), b = String(inD || '').split('-');
    if (a.length < 3 || b.length < 3) return '';
    var head = a[0] + '.' + Number(a[1]) + '.' + Number(a[2]);
    var tail = (a[1] === b[1]) ? String(Number(b[2])) : (Number(b[1]) + '.' + Number(b[2]));
    return head + '~' + tail;
  },
  text: function (o, people) {
    var c = window.DAMOYO_PEOPLE_COST(o, people);
    var won = window.DAMOYO_SHARE.won;
    var carUnit = c.kind === 'transfer' ? (c.transferCars + '대')
      : (c.kind === 'vehicle' ? (c.cars + '대') : (c.people + '인'));
    var lines = [
      '[다모여] 여행 경비 견적',
      o.dep + ' ↔ ' + o.city + ' · ' + window.DAMOYO_SHARE.dateText(o.outD, o.inD) +
        ' (' + c.nights + '박 ' + c.days + '일) · 성인 ' + c.people + '명',
      '왕복 항공권 ' + won(c.flightTotal) + ' (1인 ' + won(o.flight) + ')',
      '호텔 ' + c.nights + '박 · ' + c.rooms + '객실 ' + won(c.hotelTotal) +
        (o.hotelName ? ' · ' + o.hotelName + (o.hotelStars ? '(★' + o.hotelStars + ')' : '') : ''),
      (o.carLabel || '렌터카·교통') +
        (c.kind === 'transfer' ? ' 1회 · ' : ' ' + c.carDays + '일 · ') + carUnit + ' ' + won(c.carTotal),
      '합계 ' + won(c.total) + ' · 1인당 ' + won(c.perPerson),
      '기준: 성인 ' + c.people + '명 · ' + c.hotelPax + '인 1실' +
        (c.kind === 'transfer'
          ? ' · 공항 픽업·샌딩 6인 1대(' + c.transferCars + '대)'
          : (c.kind === 'vehicle'
            ? (c.people <= 4 ? ' · 렌터카 4인 이하 1대' : ' · 렌터카 4인 1대(' + c.cars + '대)')
            : ' · 대중교통 인원수×운임')),
      '남들과 다른 당신의 모든여행, 다모여',
      window.DAMOYO_SHARE.SITE
    ];
    // 고른 출발지와 다른 공항 기준 금액이면 그 사실을 견적에 같이 적는다.
    if (o.flightSource) {
      lines.splice(3, 0, '  ↳ 기준: ' + o.flightSource + ' 출발 참고가 · 트립닷컴에서 실시간 확인');
    }
    return lines.join('\n');
  }
};

/* 다모여 동선 지도 — Leaflet + OpenStreetMap(무료·API 키 없음)
   공항 → 렌터카·교통 거점 → 추천 호텔을 점선 동선으로 잇고, 구간 거리·예상 시간을 계산합니다.
   좌표 출처: OpenStreetMap(Nominatim) 지오코딩 결과와 공개된 지점 좌표. 숙소는 '주소 기준 지점'이며
   실제 출입구와 수십 m 차이날 수 있습니다. 좌표를 확인하지 못한 지점은 지도에 찍지 않고 글로만 안내합니다. */
window.DAMOYO_MAP = (function () {
  'use strict';

  var ROUTES = {
    CJU: {
      route: '청주 ↔ 제주',
      airport: { label: '제주국제공항', lat: 33.50707, lng: 126.49164, note: '여객터미널' },
      hub: null,
      hubNote: '렌터카는 공항 셔틀(약 5분)로 렌터카하우스에서 받습니다. 렌터카하우스 정확한 좌표는 확인하지 못해 지도에는 찍지 않았습니다.',
      hotel: { lat: 33.4859, lng: 126.4882, note: '제주시 노연로 56 (주소 기준 지점)' },
      mode: 'driving'
    },
    PUS: {
      route: '김포 ↔ 부산',
      airport: { label: '김해국제공항', lat: 35.1795, lng: 128.9382, note: '국내선 터미널' },
      hub: { label: '부산역', lat: 35.11555, lng: 129.04259, note: '공항철도·지하철 환승' },
      hubNote: '',
      hotel: { lat: 35.1137, lng: 129.04041, note: '중앙대로196번길 (주소 기준 지점)' },
      mode: 'transit'
    },
    KIX: {
      route: '인천 · 청주 ↔ 오사카',
      airport: { label: '간사이국제공항', lat: 34.4342, lng: 135.2225, note: '제1터미널' },
      hub: { label: '난바역', lat: 34.66366, lng: 135.50178, note: '난카이 라피트·공항리무진 도착' },
      hubNote: '',
      hotel: { lat: 34.66598, lng: 135.49965, note: '난바 4-1-2 (주소 블록 기준 지점)' },
      mode: 'transit'
    },
    TYO: {
      route: '인천 ↔ 도쿄',
      airport: { label: '나리타국제공항', lat: 35.77295, lng: 140.38864, note: '제2터미널 기준' },
      hub: { label: '게이세이우에노역', lat: 35.71177, lng: 139.77518, note: '스카이라이너 종점' },
      hubNote: '',
      hotel: { lat: 35.7246, lng: 139.7999, note: 'N+호텔 이스트 아사쿠사 · 다이토구 히가시아사쿠사 2-17-13 (동네 중심 기준 지점)' },
      mode: 'transit'
    },
    FUK: {
      route: '청주 ↔ 후쿠오카',
      airport: { label: '후쿠오카공항', lat: 33.5859, lng: 130.4506, note: '국제선 터미널' },
      hub: { label: '도진마치역', lat: 33.59022, lng: 130.37024, note: '후쿠오카공항에서 지하철 직결' },
      hubNote: '',
      hotel: { lat: 33.5897, lng: 130.3674, note: '호텔 뉴 가이아 도메마에 · 주오구 지교(地行) 1-4-6 (OSM 지점 기준)' },
      mode: 'transit'
    },
    SEL_KIX: {
      route: '인천 · 김포 ↔ 오사카',
      airport: { label: '간사이국제공항', lat: 34.4342, lng: 135.2225, note: '제1터미널' },
      hub: { label: '난바역', lat: 34.66366, lng: 135.50178, note: '난카이 라피트·공항리무진 도착' },
      hubNote: '',
      hotel: { lat: 34.66598, lng: 135.49965, note: '난바 4-1-2 (주소 블록 기준 지점)' },
      mode: 'transit'
    },
    KWJ_CJU: {
      route: '광주 ↔ 제주',
      airport: { label: '제주국제공항', lat: 33.50707, lng: 126.49164, note: '여객터미널' },
      hub: null,
      hubNote: '렌터카는 공항 셔틀(약 5분)로 렌터카하우스에서 받습니다. 렌터카하우스 정확한 좌표는 확인하지 못해 지도에는 찍지 않았습니다.',
      hotel: { lat: 33.4859, lng: 126.4882, note: '제주시 노연로 56 (주소 기준 지점)' },
      mode: 'driving'
    },
    DAD: {
      route: '인천 ↔ 다낭',
      airport: { label: '다낭국제공항', lat: 16.04258, lng: 108.19716, note: '국제선 터미널' },
      hub: null,
      hubNote: '다낭은 시내 철도·지하철이 없어 공항에서 호텔까지 그랩·택시로 바로 갑니다. 중간 환승 거점이 없어 지도에는 공항과 호텔만 찍었습니다.',
      hotel: { label: '코코리코 다낭 비치 호텔', lat: 16.05457, lng: 108.24039, note: '192 Nguyễn Văn Thoại (주소 기준 지점)' },
      mode: 'driving'
    }
  };

  function bundleName(code) {
    var b = window.DAMOYO_BUNDLE && window.DAMOYO_BUNDLE[code];
    return b && b.hotel ? b.hotel.name : '';
  }

  function meter(a, b) {
    var R = 6371000, toRad = Math.PI / 180;
    var dLat = (b.lat - a.lat) * toRad, dLng = (b.lng - a.lng) * toRad;
    var s = Math.sin(dLat / 2), t = Math.sin(dLng / 2);
    var h = s * s + Math.cos(a.lat * toRad) * Math.cos(b.lat * toRad) * t * t;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  // 직선거리 기준 예상 시간 — 실제 도로·노선에 따라 더 길어집니다.
  //   도보(직선 1.2km 이내): 13분/km · 차: 직선거리×1.35(도로 우회) ÷ 25km/h · 철도·공항철도: 직선거리 ÷ 55km/h
  function legInfo(a, b, mode) {
    var m = meter(a, b);
    var km = m / 1000;
    var walk = km <= 1.2;
    var min, how;
    if (walk) {
      how = '도보';
      min = Math.max(3, Math.round(km * 13));
    } else if (mode === 'transit') {
      how = '철도·공항철도';
      min = Math.max(8, Math.round(km / 55 * 60));
    } else {
      how = '차';
      min = Math.max(6, Math.round(km * 1.35 / 25 * 60));
    }
    return {
      km: km,
      walk: walk,
      min: min,
      text: '직선 ' + (km < 1 ? (Math.round(km * 1000) + 'm') : km.toFixed(1) + 'km') +
            ' · ' + how + ' 약 ' + min + '분(예상)'
    };
  }

  function buildPoints(code) {
    var r = ROUTES[code];
    if (!r) return null;
    var pts = [];
    pts.push({ kind: 'airport', icon: '', label: r.airport.label, lat: r.airport.lat, lng: r.airport.lng, note: r.airport.note });
    if (r.hub) pts.push({ kind: 'hub', icon: '', label: r.hub.label, lat: r.hub.lat, lng: r.hub.lng, note: r.hub.note });
    if (r.hotel) pts.push({ kind: 'hotel', icon: '', label: r.hotel.label || bundleName(code) || '추천 호텔', lat: r.hotel.lat, lng: r.hotel.lng, note: r.hotel.note });
    return { route: r.route, pins: pts, mode: r.mode, hubNote: r.hubNote || '' };
  }

  var map = null, layer = null, currentCode = null, currentBounds = null;
  var lastCode = null, lastOpts = null, lastEl = null;

  function ensureMap(el) {
    if (map) return map;
    // 접힌 <details> 안에서는 크기가 0이라 Leaflet이 잘못된 크기로 깔린다. 보일 때만 만든다.
    if (!el || !el.offsetParent) return null;
    var isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    map = L.map(el, {
      scrollWheelZoom: false,
      dragging: !isTouch,
      touchZoom: !isTouch,
      tap: false,
      zoomControl: true,
      attributionControl: true
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '지도 © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> 기여자'
    }).addTo(map);
    var unlock = document.getElementById(el.id + '-unlock');
    if (isTouch && unlock) {
      unlock.hidden = false;
      unlock.addEventListener('click', function () {
        map.dragging.enable();
        map.touchZoom.enable();
        unlock.hidden = true;
      });
    }
    layer = L.layerGroup().addTo(map);
    return map;
  }

  function pinIcon(p) {
    return L.divIcon({
      className: 'map-pin-wrap',
      html: '<span class="map-pin map-pin-' + p.kind + '">' + p.icon + '</span>',
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });
  }

  function render(code, opts) {
    opts = opts || {};
    lastOpts = opts;
    var el = document.getElementById(opts.mapId || 'route-map');
    if (!el) return;
    lastEl = el;
    if (!window.L) {
      var n0 = document.getElementById(opts.noteId || 'route-map-note');
      if (n0) n0.textContent = '지도(OpenStreetMap)를 불러오지 못했습니다. 잠시 뒤 새로고침하거나 구글 지도 길찾기 버튼을 눌러 주세요.';
      return;
    }
    var data = buildPoints(code);
    // 화면에서 고른 출발지·도착지를 그대로 쓰도록 노선 이름을 덮어쓸 수 있다.
    if (data && opts.routeLabel) data.route = opts.routeLabel;
    var card = document.getElementById(opts.cardId || 'route-map-card');
    var legs = document.getElementById(opts.legsId || 'route-map-legs');
    var note = document.getElementById(opts.noteId || 'route-map-note');
    var gmaps = document.getElementById(opts.gmapsId || 'route-map-gmaps');
    var titleEl = document.getElementById(opts.titleId || 'route-map-title');

    if (!data) {
      if (card) card.classList.add('hidden');
      lastCode = null;
      return;
    }
    if (card) card.classList.remove('hidden');
    if (titleEl) titleEl.textContent = data.route + ' · ' + data.pins.length + '개 지점';

    // 지도 카드는 기본이 접힘 — 지도는 펼칠 때(reveal) 그린다. 구간·링크 안내는 접힌 상태에서도 채워 둔다.
    lastCode = code;
    var m = ensureMap(el);
    if (!m) return;
    layer.clearLayers();
    var latlngs = [];
    data.pins.forEach(function (p, i) {
      var ll = [p.lat, p.lng];
      latlngs.push(ll);
      L.marker(ll, { icon: pinIcon(p), title: p.label, keyboard: false })
        .bindPopup('<b>' + p.label + '</b><br>' + (p.note || ''))
        .addTo(layer);
    });
    if (latlngs.length > 1) {
      L.polyline(latlngs, {
        color: '#0f766e', weight: 3, opacity: 0.85, dashArray: '7 7', lineJoin: 'round'
      }).addTo(layer);
    }
    currentBounds = L.latLngBounds(latlngs);
    m.fitBounds(currentBounds, { padding: [34, 34] });
    if (currentCode !== code) { m.setZoom(Math.min(m.getZoom(), 13)); currentCode = code; }
    setTimeout(function () { m.invalidateSize(); m.fitBounds(currentBounds, { padding: [34, 34] }); }, 120);

    if (legs) {
      var rows = [];
      for (var i = 1; i < data.pins.length; i++) {
        var a = data.pins[i - 1], b = data.pins[i];
        var info = legInfo(a, b, data.mode);
        rows.push(
          '<div class="map-leg"><span class="map-leg-name">' + a.icon + ' ' + a.label + ' → ' + b.icon + ' ' + b.label + '</span>' +
          '<span class="map-leg-meta">' + info.text + '</span></div>'
        );
      }
      if (data.hubNote) rows.push('<div class="map-leg map-leg-note">ℹ️ ' + data.hubNote + '</div>');
      legs.innerHTML = rows.join('');
    }
    if (note) {
      note.textContent = '동선은 지도 서비스(OpenStreetMap) 좌표를 직선으로 이은 것이고, 거리·시간은 직선거리로 계산한 예상치입니다. 실제 도로·노선에 따라 더 길어질 수 있고, 숙소 핀은 주소 기준 지점이라 실제 출입구와 다를 수 있습니다.';
    }
    if (gmaps) {
      var origin = data.pins[0];
      var dest = data.pins[data.pins.length - 1];
      var mid = data.pins.length > 2 ? data.pins.slice(1, -1).map(function (p) { return p.lat + ',' + p.lng; }).join('|') : '';
      var url = 'https://www.google.com/maps/dir/?api=1&origin=' + origin.lat + ',' + origin.lng +
        '&destination=' + dest.lat + ',' + dest.lng + '&travelmode=' + data.mode;
      if (mid) url += '&waypoints=' + encodeURIComponent(mid);
      gmaps.href = url;
    }
  }

  // 접힌 지도 카드를 펼치면 그때 지도를 그리고, 크기를 다시 계산한다.
  function reveal() {
    if (!lastCode) return;
    render(lastCode, lastOpts);
    if (map) {
      setTimeout(function () {
        map.invalidateSize();
        if (currentBounds) map.fitBounds(currentBounds, { padding: [34, 34] });
      }, 80);
    }
  }

  document.addEventListener('toggle', function (e) {
    if (e.target && (e.target.id === 'route-map-details' || e.target.id === 'route-map-card') && e.target.open) reveal();
  }, true);

  return { render: render, reveal: reveal, data: ROUTES };
})();

/* 원스톱 여행팩 — 도착 도시별 현지 통화·맛집·공구·꿀팁을 한 카드에 묶는 설정.
   - 맛집은 맛집 탭에 실제 등록된 카드에서 그때그때 읽습니다(도시별 최대 3곳). 그래서 맛집을 추가하면 팩도 같이 늘어납니다.
   - 환율은 환전 계산기(#fx2-curr)의 오늘 고시(data-rate)를 그대로 씁니다.
   - perDay = 1인 하루 현지 경비(식비·교통·입장료, 숙소 제외). 일정 일수만큼 곱해 반올림해 보여 줍니다.
   - ggSet 은 원스톱 여행팩의 공구 블록 세트(jp·cn·tw·sea·kr)입니다. 신청 링크는 HTML에 적어 둔 그대로 씁니다. */
window.DAMOYO_PACK = {
  CJU: {
    city: '제주', flag: '', region: '국내', domSido: '제주특별자치도',
    cur: 'KRW', perDayKrw: 60000,
    ggSet: 'kr',
    tips: [
      '렌터카는 <b>완전자차(자기부담금 0원)</b> 조건을 먼저 확인하세요',
      '탐나는전 지역화폐 10% 적립 — 식당·편의점 결제'
    ]
  },
  GMP: {
    city: '서울·김포', flag: '', region: '국내', domSido: '서울특별시',
    cur: 'KRW', perDayKrw: 65000,
    ggSet: 'kr',
    tips: [
      '김포공항 → 시내는 <b>5·9호선·공항철도</b> 한 번에',
      '티머니 충전이 무난 · 주말 고궁·한강은 혼잡 시간 피하기'
    ]
  },
  PUS: {
    city: '부산', flag: '', region: '국내', domSido: '부산광역시',
    cur: 'KRW', perDayKrw: 60000,
    ggSet: 'kr',
    tips: [
      '지하철·버스 <b>교통카드 환승 할인</b> · 광안리 야경이 해운대보다 한산해요',
      '해운대·광안리 숙소는 <b>주차 가능 여부</b>를 먼저 확인하세요'
    ]
  },
  KIX: {
    city: '오사카', flag: '', region: '일본',
    cur: 'JPY', unit: '엔', perDay: 10000, step: 1000, rate100: true,
    ggSet: 'jp',
    tips: [
      '일본 무제한 eSIM <b>하루 1,200원대</b> — 공항 유심보다 간편',
      '<b>스이카·이코카</b> 교통카드 필수 (지하철·편의점 결제)'
    ]
  },
  TYO: {
    city: '도쿄', flag: '', region: '일본',
    cur: 'JPY', unit: '엔', perDay: 11000, step: 1000, rate100: true,
    ggSet: 'jp',
    tips: [
      '일본 무제한 eSIM <b>하루 1,200원대</b> — 나리타 도착 후 바로 켜기',
      '<b>스이카</b> + 지하철 72시간권 조합이 이동 많은 일정에 유리'
    ]
  },
  FUK: {
    city: '후쿠오카', flag: '', region: '일본',
    cur: 'JPY', unit: '엔', perDay: 9000, step: 1000, rate100: true,
    ggSet: 'jp',
    tips: [
      '일본 무제한 eSIM <b>하루 1,200원대</b>',
      '하카타↔텐진은 지하철 2정거장 — <b>교통카드</b>가 편해요'
    ]
  },
  SHA: {
    city: '상하이', flag: '', region: '중국',
    cur: 'CNY', unit: '위안', perDay: 400, step: 100,
    ggSet: 'cn',
    tips: [
      '<b>알리페이·위챗페이</b> 사전 등록 — 현금 안 받는 가게가 많아요',
      '구글·카톡·인스타는 막혀요 — <b>로밍·VPN</b> 미리 준비'
    ]
  },
  TAO: {
    city: '칭다오', flag: '', region: '중국',
    cur: 'CNY', unit: '위안', perDay: 350, step: 100,
    ggSet: 'cn',
    tips: [
      '<b>알리페이·위챗페이</b> 사전 등록 — 현금 안 받는 가게가 많아요',
      '구글·카톡·인스타는 막혀요 — <b>로밍·VPN</b> 미리 준비'
    ]
  },
  TPE: {
    city: '타이베이', flag: '', region: '대만',
    cur: 'TWD', unit: '대만달러', perDay: 1200, step: 100,
    ggSet: 'tw',
    tips: [
      '<b>이지카드</b> 한 장으로 MRT·버스·편의점 결제',
      '야시장은 현금 위주 · 스콜 대비 <b>접이식 우산</b>'
    ]
  },
  DAD: {
    city: '다낭', flag: '', region: '베트남',
    cur: 'VND', unit: '동', perDay: 1000000, step: 100000, rate100: true,
    ggSet: 'sea',
    tips: [
      '<b>그랩(Grab)</b> 카드 사전 등록 — 공항 택시 바가지 방지',
      '상비약(설사·발진) 챙기기 · <b>수돗물은 마시지 않기</b>'
    ]
  },
  BKK: {
    city: '방콕', flag: '', region: '태국',
    cur: 'THB', unit: '바트', perDay: 1500, step: 100,
    ggSet: 'sea',
    tips: [
      '<b>그랩(Grab)</b> 카드 사전 등록 — 택시 흥정보다 안전',
      '상비약 챙기기 · 우기(6~10월)엔 <b>우비</b>'
    ]
  }
};

/* 화면 아래 짧은 안내(toast) — 페이지에 #toast 가 있으면 그걸 씁니다. */
window.DAMOYO_TOAST = (function () {
  var timer = null;
  return function (msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(function () { el.hidden = true; }, 2800);
  };
})();

/* 인원 선택 줄 — 누를 때마다 같은 영수증을 인원만 바꾸어 다시 그립니다. */
window.DAMOYO_MOUNT_PEOPLE = function (rowEl, receiptEl, o) {
  if (!rowEl || !receiptEl || !window.DAMOYO_RECEIPT) return;
  var max = 6;
  var cur = Math.max(1, Math.min(max, Math.round(Number(o.people) || 1)));
  var html = '<span class="people-label">인원</span><div class="people-opts" role="group" aria-label="여행 인원 선택">';
  for (var i = 1; i <= max; i++) {
    html += '<button class="btn' + (i === cur ? ' on' : '') + '" type="button" data-people="' + i +
      '" aria-pressed="' + (i === cur ? 'true' : 'false') + '">' + i + '명</button>';
  }
  rowEl.classList.add('people-row');
  rowEl.innerHTML = html + '</div>';
  var opts = rowEl.querySelector('.people-opts');
  opts.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-people]') : null;
    if (!b) return;
    o.people = Number(b.dataset.people) || 1;
    Array.prototype.forEach.call(opts.querySelectorAll('[data-people]'), function (x) {
      var on = x === b;
      x.classList.toggle('on', on);
      x.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    window.DAMOYO_RECEIPT.render(receiptEl, o);
  });
};

/* 견적 공유 버튼 — 모바일은 시스템 공유 시트(카톡 포함), 안 되면 문구 복사 + 안내. */
window.DAMOYO_MOUNT_SHARE = function (btnEl, getOpt, copyFn) {
  if (!btnEl) return;
  btnEl.addEventListener('click', function () {
    var o = getOpt && getOpt();
    if (!o || !window.DAMOYO_SHARE) return;
    var text = window.DAMOYO_SHARE.text(o, o.people || 1);
    var copied = copyFn ? copyFn(text) : false;
    var toast = function (msg) { if (window.DAMOYO_TOAST) window.DAMOYO_TOAST(msg); };
    var kakaoIntent = function () {
      if (!/Android/i.test(navigator.userAgent || '')) return false;
      var uri = 'intent:#Intent;action=android.intent.action.SEND;type=text/plain;' +
        'S.android.intent.extra.TEXT=' + encodeURIComponent(text) +
        ';package=com.kakao.talk;end';
      try { window.location.href = uri; return true; } catch (e) { return false; }
    };
    if (navigator.share) {
      try {
        navigator.share({ title: '다모여 여행 경비 견적', text: text })
          .catch(function (err) {
            if (err && err.name === 'AbortError') return;
            if (!kakaoIntent()) toast(copied ? '견적 문구를 복사했어요 · 카톡에 붙여넣기' : '견적을 길게 눌러 복사해 주세요');
          });
        return;
      } catch (e) { /* 아래로 */ }
    }
    if (kakaoIntent()) {
      toast(copied ? '견적 문구를 복사하고 카톡을 열었어요 · 대화방에 붙여넣기' : '카톡을 열었어요 · 대화방에 붙여넣기');
      return;
    }
    toast(copied ? '견적 문구를 복사했어요 · 카톡에 붙여넣기' : '공유가 막혀 있어요 · 견적을 길게 눌러 복사해 주세요');
  });
};

/* 묶음 영수증 렌더 — index.html·노선 페이지·미니앱이 같은 계산·같은 표기를 씁니다.
   o.people(인원수, 기본 1명)를 주면 항공은 인원수만큼, 호텔은 2인 1실 객실수만큼,
   렌터카는 4인 1대·대중교통은 인원수만큼 계산해 합계와 1인당을 함께 보여 줍니다. */
window.DAMOYO_RECEIPT = {
  render: function (el, o) {
    if (!el) return;
    var c = window.DAMOYO_PEOPLE_COST(o, o.people || 1);
    var won = function (n) { return Math.round(n).toLocaleString('ko-KR') + '원'; };
    var short = function (s) { return s ? parseInt(s.slice(5, 7), 10) + '/' + parseInt(s.slice(8, 10), 10) : ''; };
    var row = function (icon, label, amount, note) {
      return '<div class="receipt-row"><span class="rr-label">' + (icon ? icon + ' ' : '') + label +
        (note ? '<span class="rr-note">' + note + '</span>' : '') +
        '</span><b>' + won(amount) + '</b></div>';
    };
    var carUnit = c.kind === 'vehicle' ? (' · ' + c.cars + '대') : '';
    var carBasis = c.kind === 'transfer'
      ? ('공항 픽업·샌딩 6인 1대(' + c.transferCars + '대)')
      : (c.kind === 'vehicle'
        ? (c.people <= 4 ? '렌터카 4인 이하 1대' : '렌터카 4인 1대(' + c.cars + '대)')
        : '대중교통 인원수×운임');    var refD = (o.refOut && o.refIn) ? [o.refOut, o.refIn]
      : ((o.code && window.DAMOYO_REF_DATE) ? window.DAMOYO_REF_DATE[o.code] : null);
    var refDiffers = !!(refD && (refD[0] !== o.outD || refD[1] !== o.inD));
    var flightNote = refDiffers
      ? '1인 ' + won(o.flight) + ' · 선택하신 ' + short(o.outD) + '~' + short(o.inD) + ' 기준 · 최근 참고가 · 아래 트립닷컴에서 실시간 확인' +
        (o.flightSource ? ' (기준: ' + o.flightSource + ' 출발 참고가)' : '')
      : '1인 ' + won(o.flight) + (o.flightNote ? ' · ' + o.flightNote : '') +
        (o.flightSource ? ' (기준: ' + o.flightSource + ' 출발 참고가 · 아래 트립닷컴에서 실시간 확인)' : '');
    var hotelNote = o.hotelNote || '';
    var carNote = o.carNote || '';
    /* 호텔 줄은 무슨 호텔인지 접지 않고 바로 보이게 — 이름·성급·평점 / 위치·공항·1박가.
       값이 없으면(노선 페이지처럼 이름만 있는 데이터) 예전처럼 hotelNote 한 줄로 떨어집니다. */
    var hotelSub = hotelNote;
    if (o.hotelName) {
      var hTags = '';
      if (o.hotelStars) hTags += '<span class="rr-hotel-star">★' + o.hotelStars + '</span>';
      if (o.hotelRating) hTags += '<span class="rr-hotel-score">' + o.hotelRating + '</span>';
      var hMeta = [];
      if (o.hotelArea) hMeta.push(o.hotelArea);
      if (o.hotelAccess) hMeta.push(o.hotelAccess);
      if (o.hotelKey) hMeta.push(o.hotelKey);
      if (o.hotelPerNight) hMeta.push('1박 ' + won(o.hotelPerNight));
      hotelSub = '<span class="rr-hotel-name">' + o.hotelName + hTags + '</span>' +
        (hMeta.length ? '<span class="rr-hotel-meta">' + hMeta.join(' · ') + '</span>' : '');
    }
    el.innerHTML =
      '<div class="receipt-head">' + o.dep + ' ↔ ' + o.city + ' · ' + short(o.outD) + '~' + short(o.inD) +
      ' (' + c.nights + '박 ' + c.days + '일) · 성인 ' + c.people + '명</div>' +
      row('', '왕복 항공권 ×' + c.people, c.flightTotal, flightNote) +
      row('', '호텔 ' + c.nights + '박 · ' + c.rooms + '객실', c.hotelTotal, hotelSub) +
      row(c.kind === 'transfer' ? '' : (c.kind === 'vehicle' ? '' : ''),
        (o.carLabel || '렌터카·교통') + (c.kind === 'transfer' ? ' · ' + c.transferCars + '대' : ' ' + c.carDays + '일' + carUnit),
        c.carTotal, carNote) +
      '<div class="receipt-total"><span>합계 예상 경비</span><span class="rt-amount">' + won(c.total) + '</span></div>' +
      '<div class="receipt-perperson"><span>1인당 예상 경비 <small>합계 ÷ ' + c.people + '명</small></span><b>' + won(c.perPerson) + '</b></div>' +
      '<div class="receipt-foot">계산 기준: 성인 ' + c.people + '명 · ' + c.hotelPax + '인 1실(' + c.rooms + '객실) · ' + carBasis +
      (o.totalNote ? ' · ' + o.totalNote : '') + '</div>';
    return c;
  }
};

/* ─────────────────────────────────────────────────────────────────────────
   일반 vs 효도 · 방 2개+ 숙소와 SUV·승합/공항 픽업 (2026-12-16 트립닷컴 실조회)

   · 숙소: 트립닷컴 숙소 목록에서 '2베드룸' 필터 + 성인 4명·1객실(세금·서비스 포함)로 조회.
     perNight = 그 1박가, priceNote = 조회한 날짜와 총액 근거. 리뷰 좋은 점/아쉬운 점은
     이 호텔들의 상세 리뷰를 아직 정리하지 않아 비워 두었습니다(카드가 '리뷰 요약 준비 중'으로 안내).
   · 차량: 제주는 트립닷컴 렌터카 목록(2027/01/19 10:00~01/21 10:00, 만 30-60세, 면허 대한민국)에서
     '6~7인승' 필터로 확인한 실제 상품가. 해외는 트립닷컴 투어·티켓의 공항 픽업·샌딩 상품 최저가이며
     kind:'transfer'는 차량 1대 기준 1회 요금입니다(6인 1대).
   담당: 방 스타일·차량을 바꾸면 영수증이 이 값으로 다시 계산됩니다.
   ───────────────────────────────────────────────────────────────────────── */
window.DAMOYO_FAMILY = {
  CJU: { id: '6139018', name: '제주 흰수염고래 리조트', stars: '', area: '제주 애월', access: '제주공항 차 25분', key: '애월 해안',
    perNight: 144500, priceNote: '트립닷컴 실조회(2026-12-16) 2베드룸 패밀리 스위트 83㎡·침실 2·침대 3, 성인 4인 2박 289,000원(세금·서비스 포함)',
    rating: '8.9', count: '153', subs: '침실 2 · 83㎡ · 침대 3 · 애월', pos: [], neg: [] },
  PUS: { id: '135486396', name: '더쉼호텔 부산역점', stars: '3', area: '부산역·초량', access: '부산역 도보 2분', key: '김해공항 14km',
    perNight: 55440, priceNote: '트립닷컴 조회(2026-12-15) 2인 더블룸 기준가 · 부산은 2베드룸 재고가 없어 2객실로 계산합니다',
    rating: '', count: '', subs: '2객실(2인 1실) 기준 · 부산역 도보 2분', pos: [], neg: [] },
  KIX: { id: '106650075', name: '촨 하우스 도톤보리', stars: '', area: '도톤보리', access: '도톤보리 도보 8분', key: '난바역 도보 10분',
    perNight: 114243, priceNote: '트립닷컴 실조회(2026-12-16) 2베드룸 스위트 40㎡·침실 2·침대 3, 성인 4인 2박 228,486원(세금·서비스 포함)',
    rating: '9.3', count: '475', subs: '침실 2 · 40㎡ · 침대 3 · 난바', pos: [], neg: [] },
  SEL_KIX: { id: '106650075', name: '촨 하우스 도톤보리', stars: '', area: '도톤보리', access: '도톤보리 도보 8분', key: '난바역 도보 10분',
    perNight: 114243, priceNote: '트립닷컴 실조회(2026-12-16) 2베드룸 스위트 40㎡·침실 2·침대 3, 성인 4인 2박 228,486원(세금·서비스 포함)',
    rating: '9.3', count: '475', subs: '침실 2 · 40㎡ · 침대 3 · 난바', pos: [], neg: [] },
  TYO: { id: '10574477', name: '잇슈쿠 호텔 아사쿠사바시', stars: '', area: '아사쿠사바시', access: '아사쿠사바시역 도보 3분', key: '나리타공항 55km',
    perNight: 225549, priceNote: '트립닷컴 실조회(2026-12-16) 2베드룸 아파트 61㎡·침실 2, 성인 4인 2박 451,098원(세금 포함) · 벚꽃 주말',
    rating: '8.6', count: '121', subs: '침실 2 · 61㎡ · 아사쿠사', pos: [], neg: [] },
  FUK: { id: '132980704', name: '레지던스 호텔 하카타에키미나미', stars: '', area: '하카타역 남쪽', access: '하카타역 도보 12분', key: '후쿠오카공항 차 10분',
    perNight: 314021, priceNote: '트립닷컴 실조회(2026-12-16) 2베드룸 41㎡·침실 2·침대 3, 성인 4인 2박 628,042원(세금 포함) · 벚꽃 주말',
    rating: '8.0', count: '62', subs: '침실 2 · 41㎡ · 하카타', pos: [], neg: [] },
  SHA: { id: '113616578', name: '유에셴 부티크 아파트먼트(난징동루)', stars: '', area: '난징동루', access: '난징동루역 도보 5분', key: '푸동공항 차 45분',
    perNight: 149432, priceNote: '트립닷컴 실조회(2026-12-16) 이그제큐티브 스위트 60㎡·침실 2, 성인 4인 2박 298,864원(세금 포함)',
    rating: '9.4', count: '3,028', subs: '침실 2 · 60㎡ · 난징동루', pos: [], neg: [] },
  TAO: { id: '12252847', name: '칭다오 엘레강스 호텔', stars: '4', area: '라오산', access: '묘령로역 도보 8분', key: '해변 930m',
    perNight: 10967, priceNote: '트립닷컴 조회(2026-12-15) 3박 32,901원(세금 포함) · 칭다오는 2베드룸 재고가 없어 2객실로 계산합니다',
    rating: '', count: '', subs: '2객실(2인 1실) 기준 · 라오산', pos: [], neg: [] },
  DAD: { id: '92373311', name: '세기 호텔(Century Hotel Da Nang)', stars: '', area: '다낭 시내', access: '한강 도보 10분', key: '다낭공항 차 10분',
    perNight: 78921, priceNote: '트립닷컴 실조회(2026-12-16) 패밀리 스위트 60㎡·침실 2·조식 포함, 성인 4인 2박 157,842원(세금 포함)',
    rating: '9.0', count: '114', subs: '침실 2 · 60㎡ · 조식 포함', pos: [], neg: [] },
  BKK: { id: '700877', name: 'BU 플레이스 호텔', stars: '', area: '라차다피섹', access: 'MRT 프라라마9 도보 10분', key: '수완나품공항 25km',
    perNight: 104796, priceNote: '트립닷컴 실조회(2026-12-16) 패밀리 스위트 85㎡·침실 2·침대 3, 성인 4인 3박 314,388원(세금 포함)',
    rating: '9.0', count: '647', subs: '침실 2 · 85㎡ · 라차다피섹', pos: [], neg: [] },
  TPE: { id: '1994003', name: '메인 인 타이베이', stars: '', area: '타이베이역', access: '타이베이역 도보 6분', key: '타오위안공항 MRT 40분',
    perNight: 98450, priceNote: '트립닷컴 실조회(2026-12-16) 패밀리 4인룸·더블침대 2개·조식 포함, 성인 4인 3박 295,350원(세금 포함) · 타이베이는 2베드룸 재고가 없어 가족룸(침실 1)입니다',
    rating: '8.5', count: '1,093', subs: '가족룸 · 더블 2 · 조식 포함', pos: [], neg: [] }
};
window.DAMOYO_FAMILY.KWJ_CJU = window.DAMOYO_FAMILY.CJU;

window.DAMOYO_CAR_BIG = {
  CJU: { perDay: 43279, label: '렌터카 카니발 하이리무진(7인승)', kind: 'vehicle',
    note: '트립닷컴 실조회(2026-12-16) 제주공항 1/19 10:00~1/21 10:00 · 6~7인승 최저 카니발 하이리무진 43,279원/일(총 86,558원) · SUV 최저는 28,284원/일' },
  KWJ_CJU: { perDay: 43279, label: '렌터카 카니발 하이리무진(7인승)', kind: 'vehicle',
    note: '트립닷컴 실조회(2026-12-16) 제주공항 1/19 10:00~1/21 10:00 · 6~7인승 최저 43,279원/일' },
  PUS: { perDay: 46000, label: '렌터카 SUV·승합(1일)', kind: 'vehicle',
    note: '트립닷컴 실조회(2026-12-15) 김해공항 렌터카 최저 46,000원/일 · 6~7인승 클래스는 조회 시 확인' },
  KIX: { perDay: 108696, label: '공항 프라이빗 픽업·샌딩(1회)', kind: 'transfer',
    note: '트립닷컴 실조회(2026-12-16) 간사이공항 전세 차량 픽업 최저 108,696원 · 지하철·주유패스 대비 4인 이상에서 유리' },
  SEL_KIX: { perDay: 108696, label: '공항 프라이빗 픽업·샌딩(1회)', kind: 'transfer',
    note: '트립닷컴 실조회(2026-12-16) 간사이공항 전세 차량 픽업 최저 108,696원' },
  TYO: { perDay: 20000, label: '공항 프라이빗 픽업·샌딩(1회)', kind: 'transfer',
    note: '트립닷컴 실조회(2026-12-16) 하네다·나리타 전용차 픽업 20,000원부터(5.0점·117명 예약) · 짐 많고 어르신 동반이면 유리' },
  FUK: { perDay: 19892, label: '공항 프라이빗 픽업·샌딩(1회)', kind: 'transfer',
    note: '트립닷컴 실조회(2026-12-16) 후쿠오카 포인트 투 포인트 픽업·샌딩 19,892원부터 · 지하철 2정거장이라 1~2인은 패스가 싸요' },
  SHA: { perDay: 130000, label: '공항 프라이빗 차량(4~8시간)', kind: 'transfer',
    note: '트립닷컴 실조회(2026-12-16) 상하이 프라이빗 차량 4/8시간·공항 픽업 130,000원부터' },
  TAO: { perDay: 5000, label: '지하철·버스(1일)', kind: 'person',
    note: '교통카드 기준 예상 · 칭다오는 공항 픽업 상품 최저가를 확인하지 못했습니다' },
  DAD: { perDay: 15637, label: '공항 프라이빗 픽업(1회)', kind: 'transfer',
    note: '트립닷컴 실조회(2026-12-15) 다낭공항 픽업/하차 상품 15,637원 · 그랩보다 조금 비싸지만 새벽 도착에 안전' },
  BKK: { perDay: 15218, label: '공항 프라이빗 픽업·샌딩(1회)', kind: 'transfer',
    note: '트립닷컴 실조회(2026-12-16) 수완나품·돈므앙→시내 프라이빗 픽업 15,218원(5.0점) · BTS 패스 5,924원/일보다 3인이면 이득' },
  TPE: { perDay: 10000, label: '타오위안 공항↔타이베이 국광버스 1819 왕복', kind: 'person',
    note: '트립닷컴 실조회(2026-12-16) 국광버스 1819 왕복 10,000원 · 타이베이는 전용차 픽업 상품이 없어 공항 MRT(이지카드 3,977원)와 버스를 씁니다' }
};

/* 부모님 모시기 좋은 집 — 맛집 탭에 이미 검증해 올린 집 중 좌석·국물·정식·딤섬처럼
   어르신이 편하게 드실 수 있는 곳만 골랐습니다. 맛집 취향을 '부모님 집'으로 고르면
   원스톱 여행팩의 이 도시 맛집 목록이 이 순서로 바뀝니다. */
window.DAMOYO_FOOD_PARENTS = {
  '제주': ['용두네해장국', '옥만이네', '제주순풍해장국'],
  '부산': ['정짓간', '향택', '청춘조개'],
  '서울·김포': ['백랑', '성수 담린', '수락이오냉면'],
  '오사카': ['스시 구로몬수에히로', '오코노미야키 사카바O', '츠케멘 시라이시'],
  '도쿄': ['츠키지 이타도리 초밥', '마루고 톤카츠', '텐푸라 아사쿠사 사쿠라'],
  '후쿠오카': ['하카타 모츠나베 오오야마', '마구로토 고항 쿠로다한', '야키니쿠 보우야'],
  '상하이': ['게진향', '헌지우이치엔'],
  '칭다오': ['카이하이 홍다오', '솽허위안'],
  '타이베이': ['딘타이펑', '딤섬 키친', '반다오 우육면'],
  '다낭': ['벱꾸온', '미꽝 꼬사우', '목식당'],
  '방콕': ['HAGOW', '카존', '콧탈레 씨푸드'],
  '삿포로': ['오쿠시바 쇼텐', '홋카이도 징기스칸 마사진'],
  '마쓰야마': ['우와지마 타이메시'],
  '오이타': ['시게노야'],
  '기타큐슈': ['미츠바치 카레'],
  '다카마쓰': ['호르몬 야마토']
};
