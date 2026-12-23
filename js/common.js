'use strict';
// 몬스터 도감과 공통 화면 동작

const select = (selector) => document.querySelector(selector);
const selectAll = (selector) => Array.from(document.querySelectorAll(selector));
const setText = (id, value) => (document.getElementById(id).textContent = value);
let toastTimer;
function toast(message) {
    setText('toast', message);
    select('#toast').classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => select('#toast').classList.remove('show'), 3500);
}
let returnFocus;
function openModal(id) {
    returnFocus = document.activeElement;
    const d = document.getElementById(id);
    if (!d.open) d.showModal();
}
selectAll('dialog').forEach((d) => {
    d.querySelector('.modal-close').addEventListener('click', () => d.close());
    d.addEventListener('click', (e) => {
        if (e.target === d) {
            const r = d.getBoundingClientRect();
            if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
                d.close();
        }
    });
    d.addEventListener('close', () => {
        returnFocus?.focus();
    });
});
function content(title, category, html) {
    setText('content-title', title);
    setText('content-category', category);
    select('#content-body').innerHTML = html;
    openModal('content-modal');
    select('#content-modal').scrollTop = 0;
}

selectAll('[data-article]').forEach((b) =>
    b.addEventListener('click', () => {
        const a = articles[Number(b.dataset.article)];
        if (!a) return;
        content(a.title, a.category, a.html);
    })
);
selectAll('[data-filter]').forEach((b) =>
    b.addEventListener('click', () => {
        selectAll('[data-filter]').forEach((x) => {
            x.classList.toggle('active', x === b);
            x.setAttribute('aria-pressed', String(x === b));
        });
        selectAll('[data-category]').forEach(
            (x) => (x.hidden = b.dataset.filter !== 'all' && x.dataset.category !== b.dataset.filter)
        );
    })
);
function selectMonster(index) {
    if (!select('#monster-image')) return;
    const m = monsters[index];
    if (!m) return;
    setText('monster-name', m.title);
    setText('monster-en', m.en);
    setText('monster-description', m.description);
    setText('monster-element', m.element);
    setText('monster-rarity', m.rarity);
    setText('stat-cost', m.cost);
    setText('stat-attack', m.attack);
    setText('stat-health', m.health);
    setText('skill-name', m.skill);
    setText('skill-description', m.effect);
    const image = select('#monster-image');
    image.src = m.art;
    image.alt = m.title + ' 원화';
    image.dataset.character = String(index);
    if (select('#monster-card-preview')) renderSelectedCard(m);
    selectAll('.monster-option').forEach((b, i) => {
        b.classList.toggle('active', i === index);
        b.setAttribute('aria-pressed', String(i === index));
    });
    const track = select('.monster-select');
    const active = track?.querySelector('.monster-option.active');
    if (track && active) {
        const left = active.getBoundingClientRect().left - track.getBoundingClientRect().left;
        if (left < -1 || left + active.offsetWidth > track.clientWidth + 1) {
            track.scrollTo({left: track.scrollLeft + left - (track.clientWidth - active.offsetWidth) / 2,
                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
        }
    }
}
if (select('.monster-select'))
    monsters.forEach((m, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'monster-option';
        b.setAttribute('aria-label', m.name + ' 도감 보기');
        b.innerHTML = `<img class="mini-art" src="${m.art}" alt="" loading="lazy" /><span>${m.name}</span>`;
        b.addEventListener('click', () => selectMonster(i));
        select('.monster-select')?.append(b);
    });
selectMonster(0);
selectAll('[data-step]').forEach((b) =>
    b.addEventListener('click', () => {
        selectAll('[data-step]').forEach((x) => {
            const active = x === b;
            x.classList.toggle('active', active);
            x.setAttribute('aria-expanded', String(active));
            x.querySelector('b').textContent = active ? '−' : '+';
        });
    })
);
function story() {
    content(
        '일곱 왕국과 깨진 서약',
        'WORLD STORY · CHAPTER I',
        '<p>아르카나의 모든 생명은 하나의 서약으로 이어져 있었습니다. 빛과 심연, 대지와 바람. 서로 다른 힘이 균형을 이루던 시대였습니다.</p><h3>봉인이 깨진 밤</h3><p>이름 없는 균열이 하늘을 가르던 날, 일곱 왕국은 서로의 목소리를 잃었습니다. 위대한 존재들의 육신은 사라지고, 그들의 기억과 힘만이 카드 속에 남았습니다.</p><h3>마지막 소환사</h3><p>당신은 카드 속 존재들의 목소리를 들을 수 있는 소환사입니다. 그들과 새로운 서약을 맺고, 흩어진 힘을 모아 세계의 균형을 다시 세우세요.</p><h3>운명은 정해져 있지 않습니다</h3><p>수호자의 빛을 따를 것인지, 심연의 지혜를 빌릴 것인지. 어떤 카드를 손에 쥐고 어떤 순서로 펼칠지는 오직 당신의 선택입니다.</p>'
    );
}
selectAll('[data-story]').forEach((b) => b.addEventListener('click', story));
// 게임 시작은 로그인 여부에 따라 별도 페이지로 연결됩니다.
function loginPage() {
    const from = location.pathname.split('/').pop() || 'index.html';
    return 'login.html?from=' + encodeURIComponent(from + location.search);
}
function startGame() {
    if (!ArcanaAuth.isLoggedIn()) {
        select('#go-login').href = loginPage();
        openModal('start-login-modal');
        return;
    }
    selectAll('[data-start]').forEach((b) => { b.disabled = true; });
    toast('전장에 진입합니다.');
    setTimeout(() => location.assign('maintenance.html'), 900);
}
selectAll('[data-start]').forEach((b) => b.addEventListener('click', startGame));
select('#cancel-login')?.addEventListener('click', () => select('#start-login-modal').close());

// 입자마다 크기, 광량과 반짝이는 시점을 달리해 별빛처럼 표현합니다.
selectAll('.header-start').forEach(button => {
    const sparkles = document.createElement('span');
    sparkles.className = 'start-sparkles';
    sparkles.setAttribute('aria-hidden', 'true');
    [
        [10, 23, 3, 0.2], [20, 75, 5, 1.8], [35, 15, 3, 2.9],
        [52, 81, 4, 0.7], [69, 18, 6, 1.3], [85, 70, 4, 2.4],
        [93, 28, 3, 0.9], [8, 61, 4, 3.1], [77, 88, 2, 0.3]
    ].forEach(([x, y, size, delay], i) => {
        const star = document.createElement('i');
        star.className = 'start-sparkle';
        star.style.setProperty('--x', x + '%');
        star.style.setProperty('--y', y + '%');
        star.style.setProperty('--s', size + 'px');
        star.style.setProperty('--delay', -delay + 's');
        star.style.setProperty('--duration', (2.8 + (i % 4) * .55) + 's');
        sparkles.append(star);
    });
    // 별빛과 별도로 아래에서 위로 흐르는 금빛 입자를 순환시킵니다.
    [
        [6, 2, 0.2], [15, 3, 2.9], [24, 2, 1.4], [31, 3, 3.7],
        [40, 2, 2.2], [48, 2, 0.7], [57, 3, 3.2], [65, 2, 1.6],
        [76, 3, 0.4], [84, 2, 2.6], [92, 3, 1.1], [97, 2, 3.5]
    ].forEach(([x, size, delay], i) => {
        const mote = document.createElement('i');
        mote.className = 'start-flow';
        mote.style.setProperty('--x', x + '%');
        mote.style.setProperty('--s', size + 'px');
        mote.style.setProperty('--drift', (i % 2 === 0 ? 8 : -6) + 'px');
        mote.style.setProperty('--delay', -delay + 's');
        mote.style.setProperty('--duration', (3.1 + (i % 4) * .47) + 's');
        sparkles.append(mote);
    });
    button.append(sparkles);
});
function updateLogin() {
    const loggedIn = ArcanaAuth.isLoggedIn();
    selectAll('[data-login]').forEach((b) => {
        b.textContent = loggedIn ? '로그아웃' : '로그인';
        b.title = loggedIn ? '체험 계정 로그아웃' : '로그인 페이지로 이동';
    });
}
updateLogin();
window.addEventListener('pageshow', updateLogin);
selectAll('[data-login]').forEach((b) => b.addEventListener('click', () => {
    if (ArcanaAuth.isLoggedIn()) {
        ArcanaAuth.logout();
        updateLogin();
        toast('로그아웃되었습니다.');
    } else location.assign(loginPage());
}));
select('#affinity-open')?.addEventListener('click', () => openModal('affinity-modal'));
selectAll('[data-affinity]').forEach((b) =>
    b.addEventListener('click', () => {
        const index = Number(b.dataset.affinity),
            m = monsters[index];
        if (!m) return;
        selectAll('[data-affinity]').forEach((x) => {
            x.classList.toggle('selected', x === b);
            x.setAttribute('aria-pressed', String(x === b));
        });
        select('#affinity-result').innerHTML =
            `<strong>당신의 첫 번째 서약: ${m.name}</strong><p>${m.description}</p><button class="button gold" id="see-recommendation">도감에서 자세히 보기 ↗</button>`;
        select('#see-recommendation').addEventListener('click', () => {
            select('#affinity-modal').close();
            if (select('#monsters')) {
                selectMonster(index);
                select('#monsters').scrollIntoView({ behavior: 'smooth' });
            } else location.href = 'monsters.html?monster=' + index;
        });
    })
);
selectAll('[data-gallery]').forEach((b) =>
    b.addEventListener('click', () => {
        if (b.dataset.gallery === 'hero')
            content(
                '균열 너머의 빛',
                'KEY VISUAL',
                '<img src="images/hero-keyart.png" alt="금빛 천사와 푸른 심연 몬스터가 등장하는 게임 키 비주얼"><p>제공된 몬스터 디자인을 참고하여 제작한 AI 생성 콘셉트 아트입니다. 차가운 블루와 따뜻한 골드가 두 세계의 대비를 표현합니다.</p>'
            );
        else
            content(
                '열두 존재의 탄생',
                'ORIGINAL GAME ART',
                '<p>원본 캐릭터의 형태와 색상을 바탕으로 재현한 열두 존재의 일러스트입니다.</p><div class="gallery-character-grid">' + monsters.map(m => `<a href="monsters.html?monster=${monsters.indexOf(m)}"><img src="${m.art}" alt="${m.name}"><span>${m.name}</span></a>`).join('') + '</div>'
            );
    })
);
select('.menu-button').addEventListener('click', () => {
    const open = select('#navigation').classList.toggle('open');
    select('.menu-button').setAttribute('aria-expanded', String(open));
    select('.menu-button').setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    select('.menu-button').textContent = open ? '×' : '☰';
});
function closeMenu() {
    select('#navigation').classList.remove('open');
    select('.menu-button').setAttribute('aria-expanded', 'false');
    select('.menu-button').setAttribute('aria-label', '메뉴 열기');
    select('.menu-button').textContent = '☰';
}
selectAll('#navigation a').forEach((a) => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
});
select('.back-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
