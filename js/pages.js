'use strict';
const roster = document.getElementById('roster-grid');
if (roster) {
    monsters.forEach((m, i) => {
        const b = document.createElement('button');
        b.className = 'roster-card';
        b.setAttribute('aria-label', m.name + ' 상세 보기');
        b.innerHTML = `<img class="atlas-art" src="${m.art}" alt="" loading="lazy" /><div><small>${m.element}</small><h3>${m.name}</h3><p>${m.rarity} · COST ${m.cost}</p></div>`;
        b.addEventListener('click', () => {
            selectMonster(i);
            document.getElementById('monsters').scrollIntoView({ behavior: 'smooth' });
        });
        roster.append(b);
    });
    const chosen = new URLSearchParams(location.search).get('monster');
    if (chosen !== null && /^\d+$/.test(chosen) && Number(chosen) < monsters.length)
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
// 원화 확대 보기: viewport에 맞는 100%를 기준으로 50~250% 범위를 사용.
const monsterFrame = document.querySelector('.monster-frame');
if (monsterFrame) {
    const lightbox = document.createElement('dialog');
    lightbox.id = 'art-lightbox';
    lightbox.setAttribute('aria-labelledby', 'art-lightbox-title');
    lightbox.innerHTML = `
        <div class="art-lightbox-panel">
            <button type="button" class="modal-close" aria-label="확대 이미지 닫기">×</button>
            <h2 id="art-lightbox-title" aria-live="polite"></h2>
            <div class="art-zoom-area">
                <div class="art-zoom-viewport" tabindex="0" aria-label="원화 보기 영역. 확대 후 드래그하여 이동할 수 있습니다. 좌우 방향키로 캐릭터를 변경할 수 있습니다.">
                    <div class="art-zoom-stage"><img class="enlarged-monster" alt="" draggable="false"></div>
                </div>
                <div class="art-zoom-controls" role="group" aria-label="원화 확대 및 축소">
                    <button type="button" data-art-zoom="-1" aria-label="원화 축소"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5M7 10h6"/></svg></button>
                    <output aria-live="polite" id="art-zoom-value">100%</output>
                    <button type="button" data-art-zoom="1" aria-label="원화 확대"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5M7 10h6M10 7v6"/></svg></button>
                </div>
            </div>
        </div>
        <button type="button" class="art-gallery-arrow art-gallery-prev" data-art-prev aria-label="이전 캐릭터 원화"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15 4-8 8 8 8"/></svg></button>
        <button type="button" class="art-gallery-arrow art-gallery-next" data-art-next aria-label="다음 캐릭터 원화"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button>`;
    document.body.append(lightbox);
    const viewport = lightbox.querySelector('.art-zoom-viewport');
    const stage = lightbox.querySelector('.art-zoom-stage');
    const art = lightbox.querySelector('.enlarged-monster');
    const out = lightbox.querySelector('output');
    const minus = lightbox.querySelector('[data-art-zoom="-1"]');
    const plus = lightbox.querySelector('[data-art-zoom="1"]');
    const minZoom = .5, maxZoom = 2.5, step = .25;
    let zoom = 1, drag = null, artIndex = 0;
    function layoutArt(keepCenter = true) {
        if (!lightbox.open || !art.complete || !art.naturalWidth || !viewport.clientWidth || !viewport.clientHeight) return;
        const vw = viewport.clientWidth, vh = viewport.clientHeight;
        const cx = keepCenter ? (viewport.scrollLeft + vw / 2) / Math.max(stage.offsetWidth, 1) : .5;
        const cy = keepCenter ? (viewport.scrollTop + vh / 2) / Math.max(stage.offsetHeight, 1) : .5;
        const base = Math.min(vw / art.naturalWidth, vh / art.naturalHeight);
        const w = Math.round(art.naturalWidth * base * zoom);
        const h = Math.round(art.naturalHeight * base * zoom);
        art.style.width = w + 'px';
        art.style.height = h + 'px';
        stage.style.width = Math.max(vw, w) + 'px';
        stage.style.height = Math.max(vh, h) + 'px';
        viewport.scrollLeft = cx * stage.offsetWidth - vw / 2;
        viewport.scrollTop = cy * stage.offsetHeight - vh / 2;
        viewport.classList.toggle('can-pan', w > vw || h > vh);
    }
    function syncZoomControls() {
        const active = document.activeElement;
        out.value = Math.round(zoom * 100) + '%';
        minus.disabled = zoom <= minZoom;
        plus.disabled = zoom >= maxZoom;
        // A focused control becomes unfocusable at its limit. Keep keyboard
        // navigation inside the modal so left/right still changes the artwork.
        if (lightbox.open && ((active === minus && minus.disabled) || (active === plus && plus.disabled))) {
            viewport.focus({preventScroll:true});
        }
    }
    function changeZoom(direction) {
        const next = Math.max(minZoom, Math.min(maxZoom, zoom + direction * step));
        if (next === zoom) return;
        zoom = next;
        syncZoomControls();
        layoutArt();
    }
    minus.addEventListener('click', () => changeZoom(-1));
    plus.addEventListener('click', () => changeZoom(1));
    art.addEventListener('load', () => layoutArt(false));
    new ResizeObserver(() => layoutArt()).observe(viewport);
    lightbox.querySelector('.modal-close').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('close', () => { drag = null; viewport.classList.remove('is-panning'); monsterFrame.focus(); });
    lightbox.addEventListener('click', e => { if (e.target === lightbox) lightbox.close(); });
    lightbox.addEventListener('keydown', e => {
        if (e.key === '+' || e.key === '=') { e.preventDefault(); changeZoom(1); }
        if (e.key === '-' || e.key === '−') { e.preventDefault(); changeZoom(-1); }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            if (!e.repeat) changeArt(e.key === 'ArrowLeft' ? -1 : 1);
        }
    });
    viewport.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse' || e.button !== 0 || !viewport.classList.contains('can-pan')) return;
        drag = {id: e.pointerId, x: e.clientX, y: e.clientY, left: viewport.scrollLeft, top: viewport.scrollTop};
        viewport.setPointerCapture(e.pointerId);
        viewport.classList.add('is-panning');
        e.preventDefault();
    });
    viewport.addEventListener('pointermove', e => {
        if (!drag || drag.id !== e.pointerId) return;
        viewport.scrollLeft = drag.left - (e.clientX - drag.x);
        viewport.scrollTop = drag.top - (e.clientY - drag.y);
    });
    function endPan() { drag = null; viewport.classList.remove('is-panning'); }
    viewport.addEventListener('pointerup', endPan);
    viewport.addEventListener('pointercancel', endPan);
    viewport.addEventListener('lostpointercapture', endPan);
    function showArt(index) {
        artIndex = (index + monsters.length) % monsters.length;
        const m = monsters[artIndex];
        // Keep the viewed character synchronized with the underlying encyclopedia.
        selectMonster(artIndex);
        lightbox.querySelector('h2').textContent = m.title;
        art.alt = m.title + ' 원화';
        endPan();
        art.src = m.art;
        // Center the newly loaded artwork at its current (reset) zoom.
        layoutArt(false);
        // The adjacent artworks will usually be cached when the next arrow is pressed.
        [-1, 1].forEach(direction => {
            const preview = new Image();
            preview.src = monsters[(artIndex + direction + monsters.length) % monsters.length].art;
        });
    }
    function resetArtZoom() {
        zoom = 1;
        syncZoomControls();
        layoutArt(false);
    }
    function changeArt(direction) {
        if (!lightbox.open) return;
        resetArtZoom();
        showArt(artIndex + direction);
    }
    lightbox.querySelector('[data-art-prev]').addEventListener('click', () => changeArt(-1));
    lightbox.querySelector('[data-art-next]').addEventListener('click', () => changeArt(1));
    function enlargeMonster() {
        if (lightbox.open) return;
        artIndex = Number(document.getElementById('monster-image').dataset.character || 0);
        resetArtZoom();
        lightbox.showModal();
        showArt(artIndex);
        viewport.focus({preventScroll:true});
    }
    monsterFrame.addEventListener('click', enlargeMonster);
    monsterFrame.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); enlargeMonster(); }
    });
}

// 캐릭터 목록: 화살표, 마우스 드래그, 터치 스와이프, 키보드.
document.querySelectorAll('.monster-carousel').forEach(carousel => {
    const track = carousel.querySelector('.monster-select');
    const prev = carousel.querySelector('[data-monster-prev]');
    const next = carousel.querySelector('[data-monster-next]');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let drag = null, dragged = false, clickGuard = 0;
    function updateArrows() {
        prev.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    }
    // Arrow clicks advance exactly one thumbnail, including its gap.
    let arrowTarget = null, arrowTimer = null;
    function clearArrowTarget() {
        arrowTarget = null;
        clearTimeout(arrowTimer);
    }
    function slide(direction) {
        const first = track.querySelector('.monster-option');
        if (!first) return;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const distance = first.getBoundingClientRect().width + gap;
        const limit = Math.max(0, track.scrollWidth - track.clientWidth);
        arrowTarget = Math.max(0, Math.min(limit, (arrowTarget ?? track.scrollLeft) + distance * direction));
        track.scrollTo({left: arrowTarget, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
        clearTimeout(arrowTimer);
        arrowTimer = setTimeout(clearArrowTarget, 600);
    }
    track.addEventListener('scrollend', clearArrowTarget);
    track.addEventListener('pointerdown', clearArrowTarget);
    track.addEventListener('wheel', clearArrowTarget, {passive:true});
    prev.addEventListener('click', () => slide(-1));
    next.addEventListener('click', () => slide(1));
    track.addEventListener('scroll', updateArrows, {passive:true});
    new ResizeObserver(updateArrows).observe(track);
    track.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            slide(e.key === 'ArrowLeft' ? -1 : 1);
        }
    });
    track.addEventListener('wheel', e => {
        if (!e.shiftKey && Math.abs(e.deltaX) < Math.abs(e.deltaY)) return;
        if (track.scrollWidth <= track.clientWidth + 1) return;
        e.preventDefault();
        track.scrollLeft += e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
    }, {passive:false});
    track.addEventListener('dragstart', e => e.preventDefault());
    track.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        dragged = false;
        drag = {id: e.pointerId, x: e.clientX, start: track.scrollLeft};
    });
    track.addEventListener('pointermove', e => {
        if (!drag || e.pointerId !== drag.id) return;
        const delta = e.clientX - drag.x;
        if (!dragged && Math.abs(delta) < 7) return;
        if (!dragged) { dragged = true; track.classList.add('is-dragging'); track.setPointerCapture(e.pointerId); }
        track.scrollLeft = drag.start - delta;
        e.preventDefault();
    });
    function endDrag() {
        if (dragged) clickGuard = performance.now() + 220;
        drag = null; dragged = false;
        track.classList.remove('is-dragging');
        updateArrows();
    }
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('lostpointercapture', endDrag);
    track.addEventListener('pointerleave', () => { if (!dragged) drag = null; });
    track.addEventListener('click', e => {
        if (performance.now() < clickGuard && e.detail > 0) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
    updateArrows();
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
        eventDetail.innerHTML = `<div class="event-detail-banner" data-event-banner="${e.id}">
            <img class="event-detail-visual" src="${e.image}" alt="" width="1672" height="941">
            <div class="event-detail-banner-copy">
                <p class="event-detail-banner-kicker">${e.kicker}</p>
                <h2 class="event-detail-banner-title">${e.bannerTitle.join('<br>')}</h2>
                <p class="event-detail-banner-description">${e.bannerDescription}</p>
            </div>
        </div><div class="event-info"><span>${e.type}</span><span>상시 체험 · 콘셉트 이벤트</span></div><p>${e.body}</p><h2>참여 방법</h2><ol>${e.steps.map((s) => '<li>' + s + '</li>').join('')}</ol><h2>이용 안내</h2><p>게임 소개를 위한 체험 콘텐츠이며 실제 게임 보상은 지급되지 않습니다. 별도 회원가입이나 참여 정보 제출 없이 살펴볼 수 있습니다.</p><a class="button gold" href="${e.target}">${e.action} ↗</a>`;
    } else {
        document.getElementById('event-detail-title').textContent = '이벤트를 찾을 수 없습니다';
        eventDetail.innerHTML = '<p>이벤트 목록에서 확인할 항목을 선택해주세요.</p>';
    }
    document.getElementById('event-back').href =
        'events.html?page=' + (params.get('page') === '2' ? '2' : '1') + '#event-list';
}
