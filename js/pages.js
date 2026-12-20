'use strict';
const roster = document.getElementById('roster-grid');
if (roster) {
    monsters.forEach((m, i) => {
        const b = document.createElement('button');
        b.className = 'roster-card';
        b.setAttribute('aria-label', m.name + ' 상세 보기');
        b.innerHTML = `<div class="atlas-art" style="--ax:${((i % 4) * 100) / 3}%;--ay:${Math.floor(i / 4) * 100}%"></div><div><small>${m.element}</small><h3>${m.name}</h3><p>${m.rarity} · COST ${m.cost}</p></div>`;
        b.addEventListener('click', () => {
            selectMonster(i);
            document.getElementById('monsters').scrollIntoView({ behavior: 'smooth' });
        });
        roster.append(b);
    });
    const chosen = new URLSearchParams(location.search).get('monster');
    if (chosen !== null && /^\d$/.test(chosen) && Number(chosen) < monsters.length)
        selectMonster(Number(chosen));
}
const missions = [...document.querySelectorAll('[data-mission]')];
if (missions.length) {
    let saved = [];
    try {
        const value = JSON.parse(localStorage.getItem('arcana-missions') || '[]');
        if (Array.isArray(value)) saved = value;
    } catch {}
    missions.forEach((m, i) => (m.checked = saved.includes(i)));
    const update = () => {
        const checked = missions.filter((m) => m.checked).map((m) => Number(m.dataset.mission));
        document.getElementById('mission-count').textContent = checked.length + ' / 7 서약 완료';
        document.getElementById('mission-progress').value = checked.length;
        try {
            localStorage.setItem('arcana-missions', JSON.stringify(checked));
        } catch {}
    };
    missions.forEach((m) => m.addEventListener('change', update));
    document.getElementById('mission-reset').addEventListener('click', () => {
        missions.forEach((m) => (m.checked = false));
        update();
    });
    update();
}
// 도감 및 전장 이미지 확대
const lightbox = document.createElement('dialog');
lightbox.id = 'art-lightbox';
lightbox.setAttribute('aria-labelledby', 'art-lightbox-title');
lightbox.innerHTML =
    '<button class="modal-close" aria-label="확대 이미지 닫기">×</button><h2 id="art-lightbox-title"></h2><div id="art-lightbox-body"></div>';
document.body.append(lightbox);
let artTrigger;
function closeArt() {
    lightbox.close();
}
lightbox.addEventListener('close', () => artTrigger?.focus());
lightbox.querySelector('.modal-close').addEventListener('click', closeArt);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        const r = lightbox.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
            closeArt();
    }
});
function enlargeMonster(trigger) {
    if (lightbox.open) return;
    artTrigger = trigger;
    const image = document.getElementById('monster-image');
    document.getElementById('art-lightbox-title').textContent =
        document.getElementById('monster-name').textContent;
    lightbox.classList.remove('gameplay-lightbox');
    const art = document.createElement('div');
    art.className = 'enlarged-monster';
    art.style.backgroundPosition = image.style.backgroundPosition;
    art.setAttribute('role', 'img');
    art.setAttribute('aria-label', image.getAttribute('aria-label'));
    document.getElementById('art-lightbox-body').replaceChildren(art);
    lightbox.showModal();
}
const monsterFrame = document.querySelector('.monster-frame');
if (monsterFrame) {
    monsterFrame.addEventListener('click', () => enlargeMonster(monsterFrame));
    monsterFrame.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            enlargeMonster(monsterFrame);
        }
    });
}
document.querySelectorAll('.battle-preview').forEach((b) => {
    b.setAttribute('role', 'button');
    b.tabIndex = 0;
    b.setAttribute('aria-label', '게임 화면 확대');
    function show() {
        if (lightbox.open) return;
        artTrigger = b;
        lightbox.classList.add('gameplay-lightbox');
        document.getElementById('art-lightbox-title').textContent = '아르카나 · 카드 전장';
        document.getElementById('art-lightbox-body').innerHTML =
            '<img class="lightbox-gameplay" src="images/gameplay-table.png" alt="테이블 위에서 펼쳐지는 몬스터 카드 대전">';
        lightbox.showModal();
    }
    b.addEventListener('click', show);
    b.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            show();
        }
    });
});
// 이벤트 목록과 상세 페이지

const eventList = document.getElementById('event-banner-list');
if (eventList) {
    let page = Number(new URLSearchParams(location.search).get('page')) === 2 ? 2 : 1;
    const renderEvents = (n) => {
        page = n;
        eventList.replaceChildren();
        eventEntries.slice((page - 1) * 2, page * 2).forEach((e) => {
            const a = document.createElement('a');
            a.className = 'event-banner-link';
            a.href = 'event-detail.html?id=' + e.id + '&page=' + page;
            a.innerHTML = `<img src="${e.image}" alt=""><div class="event-banner-copy"><small>${e.kicker}</small><h3>${e.title}</h3><p>${e.description}</p><span>이벤트 살펴보기 ↗</span></div>`;
            eventList.append(a);
        });
        const nav = document.getElementById('event-pagination');
        nav.replaceChildren();
        for (let i = 1; i <= 2; i++) {
            const a = document.createElement('a');
            a.href = 'events.html?page=' + i + '#event-list';
            a.textContent = i;
            a.setAttribute('aria-label', '이벤트 ' + i + '페이지');
            if (page === i) a.setAttribute('aria-current', 'page');
            a.addEventListener('click', (ev) => {
                ev.preventDefault();
                history.pushState(null, '', a.href);
                renderEvents(i);
                document.getElementById('event-list').scrollIntoView({ behavior: 'smooth' });
            });
            nav.append(a);
        }
    };
    renderEvents(page);
    window.addEventListener('popstate', () =>
        renderEvents(Number(new URLSearchParams(location.search).get('page')) === 2 ? 2 : 1)
    );
}
const eventDetail = document.getElementById('event-detail-content');
if (eventDetail) {
    const params = new URLSearchParams(location.search),
        e = eventEntries.find((e) => e.id === params.get('id'));
    if (e) {
        document.title = e.title + ' | ARCANA';
        document.getElementById('event-detail-title').textContent = e.title;
        eventDetail.innerHTML = `<img class="event-detail-visual" src="${e.image}" alt="${e.title} 이벤트 아트"><div class="event-info"><span>${e.type}</span><span>상시 체험 · 콘셉트 이벤트</span></div><p>${e.body}</p><h2>참여 방법</h2><ol>${e.steps.map((s) => '<li>' + s + '</li>').join('')}</ol><h2>이용 안내</h2><p>게임 소개를 위한 체험 콘텐츠이며 실제 게임 보상은 지급되지 않습니다. 별도 회원가입이나 참여 정보 제출 없이 살펴볼 수 있습니다.</p><a class="button gold" href="${e.target}">${e.action} ↗</a>`;
    } else {
        document.getElementById('event-detail-title').textContent = '이벤트를 찾을 수 없습니다';
        eventDetail.innerHTML = '<p>이벤트 목록에서 확인할 항목을 선택해주세요.</p>';
    }
    document.getElementById('event-back').href =
        'events.html?page=' + (params.get('page') === '2' ? '2' : '1') + '#event-list';
}
