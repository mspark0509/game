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
        if (d.id === 'login-modal') {
            select('#nickname').setCustomValidity('');
            select('#password').value = '';
            select('#password').type = 'password';
            select('#password-toggle').textContent = '보기';
            select('#password-toggle').setAttribute('aria-label', '비밀번호 보기');
        }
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
    image.style.backgroundPosition = `${((index % 4) * 100) / 3}% ${Math.floor(index / 4) * 100}%`;
    select('.monster-frame').style.height = '400px';
    image.setAttribute('aria-label', m.title + ' 원화');
    selectAll('.monster-option').forEach((b, i) => {
        b.classList.toggle('active', i === index);
        b.setAttribute('aria-pressed', String(i === index));
    });
}
if (select('.monster-select'))
    monsters.forEach((m, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'monster-option';
        b.setAttribute('aria-label', m.name + ' 도감 보기');
        b.innerHTML = `<span class="mini-art" aria-hidden="true" style="background-position:${((i % 4) * 100) / 3}% ${Math.floor(i / 4) * 100}%"></span><span>${m.name}</span>`;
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
selectAll('[data-start]').forEach((b) =>
    b.addEventListener('click', () => {
        content(
            '새로운 전장을 준비하고 있습니다',
            'GAME PREVIEW',
            '<p>아르카나는 현재 게임 소개 페이지로 제작되었습니다. 실제 카드 대전, 클라이언트 다운로드, 서버 연결은 아직 제공하지 않습니다.</p><p>먼저 몬스터 도감에서 소환할 존재를 만나거나, 게임 가이드에서 전투 콘셉트를 살펴보세요.</p><button class="button gold" id="go-guide">게임 가이드 살펴보기 ↗</button>'
        );
        select('#go-guide').addEventListener('click', () => {
            select('#content-modal').close();
            if (select('#guide')) select('#guide').scrollIntoView({ behavior: 'smooth' });
            else location.href = 'guide.html';
        });
    })
);
let nickname = '';
try {
    nickname = sessionStorage.getItem('arcana-nickname') || '';
} catch {}
function updateLogin() {
    selectAll('[data-login]').forEach((b) => {
        b.textContent = nickname ? nickname + ' · 로그아웃' : '로그인 ↗';
        b.title = nickname ? '클릭하여 체험 로그아웃' : '로그인창 열기';
    });
}
updateLogin();
selectAll('[data-login]').forEach((b) =>
    b.addEventListener('click', () => {
        if (nickname) {
            nickname = '';
            try {
                sessionStorage.removeItem('arcana-nickname');
            } catch {}
            updateLogin();
            toast('로그아웃되었습니다.');
        } else openModal('login-modal');
    })
);
function login(name) {
    nickname = name;
    try {
        sessionStorage.setItem('arcana-nickname', name);
    } catch {}
    select('#login-form').reset();
    select('#login-modal').close();
    updateLogin();
    toast(name + ' 소환사님, 환영합니다.');
}
select('#login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = select('#nickname').value.trim();
    if (name.length < 2) {
        select('#nickname').setCustomValidity('공백을 제외한 두 글자 이상 입력해주세요.');
        select('#nickname').reportValidity();
        return;
    }
    login(name);
});
select('#nickname').addEventListener('input', () => select('#nickname').setCustomValidity(''));
select('#guest-login').addEventListener('click', () => login('게스트'));
select('#password-toggle').addEventListener('click', () => {
    const input = select('#password');
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    select('#password-toggle').textContent = show ? '숨기기' : '보기';
    select('#password-toggle').setAttribute('aria-label', show ? '비밀번호 숨기기' : '비밀번호 보기');
});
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
                '일곱 존재의 탄생',
                'ORIGINAL GAME ART',
                '<img src="images/monsters-refined.png" alt="새로 제작한 일곱 몬스터와 서약의 수정 아트"><p>제공된 원화의 형태와 색상을 참고해 몬스터 7종을 새로 제작했습니다. 도감에서 각 몬스터를 선택해 개별 이미지를 확인하세요.</p>'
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
