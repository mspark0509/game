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
