# ARCANA

판타지 카드게임 소개 사이트. HTML, CSS, JavaScript로 구현했습니다.

## 실행
`index.html`을 브라우저에서 열거나 Live Server로 실행합니다. 별도 설치가 필요하지 않습니다.

## 구성
- `index.html` — 메인
- `about.html`, `news.html`, `monsters.html`, `guide.html`, `events.html`, `event-detail.html` — 소개, 새소식, 도감, 가이드, 이벤트
- `css/common.css`, `css/pages.css` — 공통 및 페이지별 스타일
- `data/game-data.js` — 몬스터 7종, 소식, 이벤트 데이터
- `js/common.js`, `js/pages.js` — 공통 UI, 도감, 확대보기, 이벤트 페이지 및 미션
- `images/`, `icons/` — 이미지와 아이콘 (출처는 ASSETS.md 참고)

로그인은 닉네임을 이용한 체험 기능이며 실제 계정이나 대전 서버에 연결되지 않습니다. 닉네임은 sessionStorage, 미션 체크 상태는 localStorage에 저장됩니다. 콘텐츠와 게임 설정은 창작 콘셉트입니다.

## 타이포그래피 수정 (Desktop 기준)
- 페이지 제목 64px / 메인 섹션 52px / 서브 섹션 46px / 카드 제목 26px
- 주요 메뉴 20px / 본문 18px / 액션 및 정보 16px / 메타 14px
- 메인 폰트 Pretendard: 메뉴, 제목, 본문, 버튼, 수치 등 일반 UI 전체. 화면 크기와 굵기별 가독성이 좋고 한글·영문이 자연스럽게 조화됩니다.
- 서브 폰트 Cormorant Garamond: 몬스터 영문명 및 카드의 테마 장식. 우아한 고전 세리프로 신화·판타지의 분위기를 표현합니다.
- 로고 폰트 Cinzel: ARCANA 워드마크, 메인 배너 브랜드명, 일부 브랜드 워터마크. 고대 로마 비문에서 연상되는 대문자 형태로 브랜드 정체성을 강조합니다.
- 기본 메뉴 400 / 선택 메뉴 600, 배너 부제 300, 페이지 및 섹션 제목 600, 카드 제목 500, 일반 안내 400, 주요 CTA 600.
- 데스크톱 서브 페이지 헤더 아래 88px 여백, 배너 최소 높이 500px. 콘텐츠 줄바꿈과 레이아웃 간격 보정.
- 공통 타입 스케일은 `css/typography.css`에 정의했습니다. 2px 기반 숫자 토큰과 의미별 타입 토큰을 사용합니다.
- 기존 태블릿·모바일 CSS는 유지하면서 글자가 다시 지나치게 작아지지 않게 타입 스케일 및 필요한 여백을 조정했습니다.
- 세 폰트는 모두 fonts/ 폴더에 WOFF2·TTF 및 OFL 라이선스로 포함되어 오프라인에서도 로드됩니다.
