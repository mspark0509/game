'use strict';

const monsters = [
    {
        art: 'images/characters/seraphion.webp',
        name: '세라피온',
        title: '서약의 수호자, 세라피온',
        en: 'SERAPHION',
        element: '빛 / CELESTIAL',
        rarity: 'LEGENDARY',
        cost: 10,
        attack: 8,
        health: 12,
        description:
            '빛의 성역을 지키는 마지막 파수꾼. 거대한 날개 아래 아군을 보호하고, 황금의 검으로 전장의 흐름을 바꿉니다.',
        skill: '성역의 날개',
        effect: '소환 시, 아군 전체에 보호막을 부여합니다.'
    },
    {
        art: 'images/characters/sea-slug.webp',
        name: '씨 슬러그',
        title: '심연의 속삭임, 씨 슬러그',
        en: 'SEA SLUG',
        element: '심연 / ABYSS',
        rarity: 'EPIC',
        cost: 8,
        attack: 5,
        health: 10,
        description:
            '푸른 바다의 가장 깊은 곳에서 모습을 드러낸 고대의 존재. 보랏빛 나선 껍질에 숨겨진 힘으로 적의 움직임을 늦춥니다.',
        skill: '심해의 메아리',
        effect: '상대 몬스터 하나의 다음 공격을 지연시킵니다.'
    },
    {
        art: 'images/characters/ironhorn.webp',
        name: '아이언혼',
        title: '강철의 돌격대장, 아이언혼',
        en: 'IRONHORN',
        element: '대지 / EARTH',
        rarity: 'RARE',
        cost: 6,
        attack: 7,
        health: 8,
        description:
            '전장의 최전선을 가르는 거대한 도끼. 묵직한 갑옷과 굽히지 않는 의지로 아군의 길을 열어주는 돌격형 몬스터입니다.',
        skill: '쇄도의 일격',
        effect: '첫 공격 시, 추가 피해를 입힙니다.'
    },
    {
        art: 'images/characters/griffin.webp',
        name: '그리폰',
        title: '창공의 감시자, 그리폰',
        en: 'GRIFFIN',
        element: '바람 / WIND',
        rarity: 'RARE',
        cost: 5,
        attack: 6,
        health: 5,
        description:
            '폭풍 위를 날며 전장을 내려다보는 하늘의 사냥꾼. 날카로운 발톱과 비행 능력으로 상대의 빈틈을 노립니다.',
        skill: '창공의 급습',
        effect: '소환한 턴에 약화된 적을 공격할 수 있습니다.'
    },
    {
        art: 'images/characters/verdant.webp',
        name: '베르단트',
        title: '녹빛의 추적자, 베르단트',
        en: 'VERDANT',
        element: '자연 / NATURE',
        rarity: 'EPIC',
        cost: 4,
        attack: 5,
        health: 4,
        description:
            '고대 숲에서 태어난 날렵한 사냥꾼. 날카로운 녹색 날개와 긴 생체 병기로 작은 기회를 커다란 승리로 이어갑니다.',
        skill: '연쇄 사냥',
        effect: '다른 자연 속성 몬스터가 있으면 공격력이 증가합니다.'
    },
    {
        art: 'images/characters/drakaris.webp',
        name: '드라카리스',
        title: '황혼의 지배자, 드라카리스',
        en: 'DRAKARIS',
        element: '어둠 / SHADOW',
        rarity: 'LEGENDARY',
        cost: 9,
        attack: 10,
        health: 8,
        description:
            '검은 비늘 아래 오랜 세월의 기억을 품은 용. 거대한 날개가 전장을 덮는 순간, 상대의 방어선이 무너집니다.',
        skill: '황혼의 포효',
        effect: '상대 전열의 모든 몬스터에게 피해를 입힙니다.'
    },
    {
        art: 'images/characters/solaris.webp',
        name: '솔라리스',
        title: '태양의 집행자, 솔라리스',
        en: 'SOLARIS',
        element: '태양 / SOLAR',
        rarity: 'LEGENDARY',
        cost: 7,
        attack: 8,
        health: 6,
        description:
            '황금빛 성운을 두른 신비로운 존재. 태양의 정수를 모아 결정적인 순간에 전장을 뒤집는 강력한 힘을 발산합니다.',
        skill: '태양의 심판',
        effect: '아군이 사용한 빛 속성 카드 수에 따라 피해가 증가합니다.'
    },
    {
        art: 'images/characters/aurelia.webp',
        name: '아우렐리아',
        title: '성광의 사제, 아우렐리아',
        en: 'AURELIA',
        element: '빛 / CELESTIAL',
        rarity: 'EPIC',
        cost: 5,
        attack: 4,
        health: 7,
        description: '태양의 성역에서 빛의 서약을 이어받은 사제. 황금 지팡이와 성광으로 상처 입은 동료를 지킵니다.',
        skill: '치유의 성광',
        effect: '소환 시, 아군 하나의 생명력을 회복합니다.'
    },
    {
        art: 'images/characters/noctis.webp',
        name: '녹티스',
        title: '밤의 집행자, 녹티스',
        en: 'NOCTIS',
        element: '어둠 / SHADOW',
        rarity: 'EPIC',
        cost: 7,
        attack: 8,
        health: 5,
        description: '붉은 뿔과 어두운 갑주를 지닌 검객. 거대한 검으로 균열의 그림자를 베어 전열을 돌파합니다.',
        skill: '흑야의 일격',
        effect: '첫 공격 시, 방어가 약화된 적에게 추가 피해를 입힙니다.'
    },
    {
        art: 'images/characters/hwaryeong.webp',
        name: '화령',
        title: '서풍의 궁수, 화령',
        en: 'HWARYEONG',
        element: '바람 / WIND',
        rarity: 'RARE',
        cost: 4,
        attack: 5,
        health: 4,
        description: '붉은 띠와 흰 소매를 두른 명궁. 고요한 호흡으로 전장의 흐름을 읽고 가장 작은 틈을 겨눕니다.',
        skill: '서풍의 화살',
        effect: '소환 시, 지정한 적 하나에게 피해를 입힙니다.'
    },
    {
        art: 'images/characters/stinger.webp',
        name: '스팅거',
        title: '폐허의 기계수, 스팅거',
        en: 'STINGER',
        element: '강철 / STEEL',
        rarity: 'RARE',
        cost: 5,
        attack: 6,
        health: 5,
        description: '고대 공방에 남겨진 기계수. 휘어진 절단 집게와 분절된 꼬리로 전열을 무력화합니다.',
        skill: '철갑 포획',
        effect: '적 하나의 다음 공격력을 낮춥니다.'
    },
    {
        art: 'images/characters/vespera.webp',
        name: '베스페라',
        title: '황금 군집의 파수꾼, 베스페라',
        en: 'VESPERA',
        element: '강철 / STEEL',
        rarity: 'EPIC',
        cost: 6,
        attack: 5,
        health: 8,
        description: '황금색 기갑을 두른 비행 기계체. 예리한 금속 날개와 푸른 감응핵으로 아군 전열을 수호합니다.',
        skill: '황금 방벽',
        effect: '소환 시, 다른 강철 속성 아군 하나에게 보호막을 부여합니다.'
    }
];

const articles = [
    {
        title: '처음 만나는 아르카나',
        category: 'NOTICE · BEGINNER’S GUIDE',
        html: '<p>아르카나에 오신 것을 환영합니다. 이곳은 몬스터와 서약하고, 카드의 조합으로 자신만의 전술을 완성하는 판타지 세계입니다.</p><h3>01. 나와 어울리는 몬스터 찾기</h3><p>빛은 보호, 심연은 제어, 자연은 빠른 연계에 특화되어 있습니다. 몬스터 도감에서 각 존재의 특징을 확인해 보세요.</p><h3>02. 균형 있는 덱 만들기</h3><p>강력한 카드만큼 낮은 비용의 카드도 중요합니다. 공격형, 방어형, 지원형을 함께 구성해 다양한 상황에 대비하세요.</p><h3>03. 첫 전투 준비하기</h3><p>게임 가이드에서 덱 구성과 전장 흐름을 익혀보세요. 현재 페이지는 소개용 프로토타입이며 실제 대전 기능은 추후 개발 범위입니다.</p>'
    },
    {
        title: '시즌 01 — 깨어나는 신화',
        category: 'UPDATE · THE AWAKENING',
        html: '<img src="images/hero-keyart.png" alt="빛의 수호자와 심연의 몬스터가 대치하는 균열의 성역"><p>오랜 침묵을 깨고 첫 번째 균열이 열렸습니다. 무너진 성역에서 깨어난 세라피온과 심해의 기억을 품은 씨 슬러그. 당신은 어느 존재와 서약하시겠습니까?</p><h3>서로 다른 열두 존재</h3><p>빛, 심연, 대지, 바람, 자연, 어둠, 태양, 강철. 각 속성은 서로 다른 전투 방식과 이야기를 지닙니다. 몬스터를 선택해 창작 설정과 원화를 함께 감상하세요.</p><p>※ 시즌명과 소개 내용은 이 웹사이트를 위한 가상 설정입니다.</p>'
    },
    {
        title: '일곱 번의 서약',
        category: 'EVENT · SPECIAL CHALLENGE',
        html: '<p>매일 하나씩, 새로운 전략을 상상해 보세요. 아래는 첫 플레이 경험을 위한 콘셉트 미션입니다.</p><ol><li>마음에 드는 몬스터 한 장 선택하기</li><li>공격과 방어 역할 구분하기</li><li>같은 속성으로 조합 만들기</li><li>서로 다른 속성의 조합 생각하기</li><li>소환 비용의 균형 맞추기</li><li>상대의 공격을 막을 방법 찾기</li><li>나만의 결정적인 한 수 정하기</li></ol><p>현재 운영 중인 보상 이벤트는 아니며, 계정 보상이나 출석 정보를 수집하지 않습니다.</p>'
    }
];

const eventEntries = [
    {
        id: 'first-oath',
        title: '첫 서약의 선물',
        kicker: 'THE FIRST COVENANT',
        image: 'images/event-cards.png',
        bannerTitle: ['운명을 여는', '첫 번째 서약'],
        bannerDescription: '열두 존재 중 당신과 어울리는 시작 카드를 만나보세요.',
        description: '당신과 어울리는 시작 카드를 찾아보세요.',
        type: '시작 카드 추천',
        body: '빛의 수호, 심연의 제어, 자연의 연계. 가장 마음에 드는 힘을 선택하고 첫 번째 서약을 맺어보세요.',
        steps: [
            '몬스터 도감의 나의 시작 카드 찾기를 엽니다.',
            '마음에 드는 속성을 선택합니다.',
            '추천된 몬스터의 도감에서 고유 능력을 살펴봅니다.'
        ],
        action: '나의 시작 카드 찾기',
        target: 'monsters.html#events'
    },
    {
        id: 'seven-oaths',
        title: '일곱 번의 서약',
        kicker: 'SEVEN DAYS, SEVEN OATHS',
        image: 'images/event-chest.png',
        bannerTitle: ['일곱 번의 도전,', '하나의 서약'],
        bannerDescription: '한 걸음씩 미션을 완성하며 당신만의 전략을 만들어 보세요.',
        description: '일곱 가지 작은 도전으로 전략을 완성하세요.',
        type: '전술 미션',
        body: '카드를 처음 고르는 순간부터 결정적인 한 수까지. 일곱 가지 미션으로 나만의 전투 방식을 천천히 정리해보세요.',
        steps: [
            '이벤트 페이지의 미션 목록을 확인합니다.',
            '각 미션을 생각해보고 완료 표시를 합니다.',
            '일곱 항목을 모두 체크해 첫 여정을 완성합니다.'
        ],
        action: '미션 확인하기',
        target: 'events.html#mission-count'
    },
    {
        id: 'deck-workshop',
        title: '나만의 덱 연구실',
        kicker: 'BUILD YOUR OWN STRATEGY',
        image: 'images/strategy-desk.png',
        bannerTitle: ['한 장의 선택이', '전략이 되는 순간'],
        bannerDescription: '다양한 속성과 능력을 조합해 새로운 덱을 구상해 보세요.',
        description: '서로 다른 힘을 조합하는 즐거움.',
        type: '덱 구성 챌린지',
        body: '한 속성에 집중하거나 여러 속성을 조합해보세요. 수호자, 공격수, 지원 역할을 함께 구성하면 새로운 가능성이 보입니다.',
        steps: [
            '몬스터 도감에서 세 가지 역할을 골라봅니다.',
            '소환 비용과 고유 능력을 비교합니다.',
            '게임 가이드에서 전장 흐름을 확인합니다.'
        ],
        action: '몬스터 조합 살펴보기',
        target: 'monsters.html'
    },
    {
        id: 'archive-hunt',
        title: '신화의 조각을 찾아서',
        kicker: 'DISCOVER THE ARCHIVE',
        image: 'images/archive-room.png',
        bannerTitle: ['잊힌 신화를', '다시 만나는 여정'],
        bannerDescription: '일곱 왕국과 열두 존재에 담긴 균열의 이야기를 탐험해 보세요.',
        description: '열두 존재의 이야기 속으로 떠나는 탐험.',
        type: '세계관 탐험',
        body: '깨진 서약의 흔적은 각 존재의 이야기 속에 남아 있습니다. 일곱 왕국의 연대기를 읽고 가장 마음에 남는 몬스터를 찾아보세요.',
        steps: [
            '게임 소개에서 균열의 연대기를 읽습니다.',
            '도감의 열두 캐릭터 이야기를 둘러봅니다.',
            '가장 마음에 드는 몬스터 이미지를 확대해 감상합니다.'
        ],
        action: '세계관 탐험하기',
        target: 'about.html'
    }
];
