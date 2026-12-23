# 에셋 정보

## 디자인 참고
https://tfd.nexon.com/ko/main
게임 소개, 새소식, 세계관, 가이드 등 풍부한 게임 공식 사이트 구성을 참고했습니다.
넥슨의 로고, 게임 이미지 및 실제 게임 문구를 복사하지 않았습니다.

## 원화
images/monster-source.jpg: 사용자가 제공한 KakaoTalk_20261109_153316171_02.jpg.
이전 버전의 참고 원본이며, 현재 몬스터와 카드에는 개별 WebP 원화를 표시합니다.
원본 이미지에는 하단 제작자 표기가 포함되어 있으며 사이트 화면에서는 해당 영역을 표시하지 않습니다.

## 메인 일러스트
images/hero-keyart.png: 내장 이미지 생성 도구로 생성. 제공된 몬스터 원화를 참고했습니다.
프롬프트: Create a cinematic ultrawide 16:9 dark fantasy game website hero artwork, no text, no letters, no UI. Reference supplied image for monster design: the white-winged gold-armored faceless angel with halo and sword, and blue sea slug monster with purple spiral shell. Reimagine these two as high quality detailed fantasy concept art facing one another in a ruined black cathedral, angel on right half prominently with huge feathered wings and golden light, distant blue creature at far left, an electric blue magical rift across floor. Left middle 40 percent relatively dark uncluttered negative space for website headings. Palette charcoal black, antique gold, steel grey, electric sapphire blue. Epic volumetric lighting, atmospheric particles, sophisticated premium PC card strategy game key art. Artwork only.

## 아이콘·폰트
icons/emblem.svg 및 icons/spark.svg: 이번 페이지에 맞춰 작성한 SVG.
카드 앞면 프레임·등급 보석·뒷면: 이미지 에셋 사용.
폰트: Pretendard, Cormorant Garamond, Cinzel (웹 UI), 카드 내부 영문 Georgia 계열 세리프.
외부 폰트 서버, 이미지 핫링크, 외부 JavaScript 라이브러리에 의존하지 않습니다.

## 확장판 몬스터 이미지
images/monsters-refined.png: 내장 이미지 생성 도구로 제작. 원본의 일곱 몬스터 형태와 색상을 참고한 리디자인입니다.
프롬프트 요약: 어두운 차콜·블루 배경에 블루와 골드 조명, 동일한 4열 2행 패널. 윗줄은 금빛 천사, 푸른 씨 슬러그, 도끼 미노타우로스, 회색 그리폰. 아랫줄은 녹색 곤충형 드래곤, 검은 용, 황금 마법사, 푸른 수정. 텍스트 없이 캐릭터 전신을 각 셀 안에 배치.

## 추가 배경과 게임 화면
- images/gameplay-table.png: 사용자 승인 게임 화면. 상대 덱을 위로 옮기고 전장 카드 배치와 내용을 조정한 생성 이미지.
- images/archive-room.png: 내장 이미지 생성. 조용한 석재 서재, 오른쪽 창문과 책·황동 천문기구, 왼쪽은 어두운 여백.
- images/strategy-desk.png: 내장 이미지 생성. 어두운 목재 테이블, 남색 천과 푸른 마나석·황동 나침반, 왼쪽 여백.

## 이벤트 배너
images/event-cards.png: 내장 이미지 생성. 남색 바탕에 금빛 카드 3장, 리본과 푸른 빛, 왼쪽 텍스트 여백.
images/event-chest.png: 내장 이미지 생성. 목재 책상과 작은 황동 보물상자, 푸른 토큰 7개와 금화, 왼쪽 텍스트 여백.

images/story-center.png: 내장 이미지 생성. 중앙 정렬 문구용으로 중앙에 어두운 여백을 둔 조용한 석재 안뜰, 양쪽 기둥과 작은 푸른 수정·금빛 등불.


## 최신 캐릭터 개별 원화 및 카드
`images/원본 그림/`은 사용자가 제공한 원본입니다. 원화의 구도와 재질을 검토하고, 내장 이미지 생성으로 12종의 캐릭터를 각각 제작했습니다. 전체 원화 표시를 위해 단일 스프라이트를 사용하지 않습니다.
| 원본 파일 | 사이트 사용 이미지 | 캐릭터 |
| --- | --- | --- |
| 캐픽터_포징_A.jpg | characters/seraphion.webp | 세라피온 |
| 5.jpg | characters/sea-slug.webp | 씨 슬러그 |
| 7.jpg | characters/ironhorn.webp | 아이언혼 |
| 4.jpg | characters/griffin.webp | 그리폰 |
| 6.jpg | characters/verdant.webp | 베르단트 |
| 3.jpg | characters/drakaris.webp | 드라카리스 |
| 2.jpg | characters/solaris.webp | 솔라리스 |
| 1.jpg | characters/aurelia.webp | 아우렐리아 (임시) |
| 캐픽터_포징_B.jpg | characters/noctis.webp | 녹티스 (임시) |
| 캐픽터_포징_C3.jpg | characters/hwaryeong.webp | 화령 (임시) |
| 8.jpg 좌측 | characters/stinger.webp | 스팅거 (임시) |
| 8.jpg 우측 | characters/vespera.webp | 베스페라 (임시) |

- `hero-sunfall.webp`: 솔라리스의 개별 원화 기반, 거대한 행성과 황금빛 천체 유적.
- `hero-verdant.webp`: 베르단트의 개별 원화 기반, 고대 밀림과 에메랄드빛 에너지.
- `hero-bastion.webp`: 그리폰과 아이언혼의 개별 원화 기반, 화산 협곡과 산악 성채.
- `card-back.webp`: 사용자 제공 카드 뒷면 원화의 금빛 날개·푸른 보석·금속 프레임을 유지하여 이미지 생성. 기존 ARCANA 워드마크로 변경.
- `gameplay-card-detail.webp`, `gameplay-board.webp`: 기존 전장 원본에 새 카드와 영문 세리프 상세 정보를 구성한 정적 콘셉트 이미지 / 이전 버전 전장 UI 캡처(현재 미사용).
- 기존 `hero-keyart.png`, `hero-maintenance.gif`, 서브 페이지 배경, 첫 이벤트를 제외한 이벤트 배너, `gameplay-table.png`, 이전 `monster-source.jpg` 및 `monsters-refined.png`는 삭제하거나 덮어쓰지 않았습니다.
- 새 캐릭터 원화와 추가 배너는 WebP 최적화 처리했습니다. 게임 화면 참고 이미지와 카드 디자인 참고 이미지의 원본은 `images/원본 그림/`에 저장했습니다.

## 원화 확대 및 카드 프레임 보강
- `characters/*.webp`: 사용자 제공 원본 그림을 참고해 처음 제작한 12종 개별 WebP 원화로 복원했습니다.
- `card-parts/front-frame.png`: 사용자 앞면 시안을 참고한 투명 PNG 프레임(비용 보석, 곡선 이름띠, 설명 패널 포함). 등급별 색상은 CSS 필터로 적용합니다.
- `card-parts/rank-jewel.png`: 등급 표시용 금빛 장식·청색 보석 투명 PNG.
- `card-back.webp`: 얇은 인쇄 카드 디자인, 금빛 날개·푸른 보석.
- `event-cards.png`: 기존 첫 이벤트 배너를 새 카드 뒷면과 얇은 종이 카드 형태로 재작업했습니다.
- `gameplay-card-detail.webp`: 기존 gameplay-table.png 위에 동일한 카드 프레임과 현재 사이트 수치를 사용해 제작한 영문 상세 화면 정적 이미지.

## 메인 배너 최신 개편
- `hero-sunfall.webp`, `hero-verdant.webp`, `hero-bastion.webp`: 사용자가 제공한 캐릭터 원화와 첫 번째 천사 배너를 참고하여 제작한 새 이미지로 교체했습니다. 배너 2는 솔라리스, 배너 3은 베르단트, 배너 4는 아이언혼과 그리폰이며 캐릭터를 오른쪽에 배치하여 왼쪽의 기존 문구와 버튼 영역을 확보했습니다. 3장 모두 1672×941px 생성 원본 크기를 유지하고 고품질 WebP(품질 96)로 변환했습니다.
- 첫 메인 배너 `hero-keyart.png`는 이전과 바이트 단위로 동일합니다.
- `gameplay-card-detail.webp`는 기존 정적 전장 배경에 복원된 씨 슬러그 카드 원화를 반영하여 다시 렌더링했습니다.
