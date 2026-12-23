'use strict';
(() => {
    const hero = document.getElementById('home');
    if (!hero?.classList.contains('hero-carousel')) return;
    const slides = [...hero.querySelectorAll('.hero-slide')];
    const dots = [...hero.querySelectorAll('[data-hero-index]')];
    const prev = document.getElementById('hero-prev');
    const next = document.getElementById('hero-next');
    const play = document.getElementById('hero-play');
    const number = document.getElementById('hero-current-number');
    const label = document.getElementById('hero-current-label');
    const status = document.getElementById('hero-slide-status');
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const interval = 9000;
    let active = 0, timer, userPaused = reduceMotion.matches, hovered = false, inView = true;
    let touchStart;
    function schedule() {
        clearTimeout(timer);
        if (userPaused || hovered || !inView || document.hidden || hero.contains(document.activeElement) || document.querySelector('dialog[open]')) return;
        timer = setTimeout(() => {
            if (!document.hidden && !document.querySelector('dialog[open]')) show(active + 1, false);
        }, interval);
    }
    function show(index, manual = true) {
        active = (index + slides.length) % slides.length;
        slides.forEach((slide, i) => {
            const selected = i === active;
            slide.classList.toggle('is-active', selected);
            slide.inert = !selected;
            if (selected) slide.removeAttribute('aria-hidden');
            else slide.setAttribute('aria-hidden', 'true');
            if (selected) dots[i].setAttribute('aria-current', 'true');
            else dots[i].removeAttribute('aria-current');
        });
        number.textContent = String(active + 1).padStart(2, '0');
        label.textContent = slides[active].dataset.label;
        status.setAttribute('aria-live', manual ? 'polite' : 'off');
        status.textContent = `${active + 1} / ${slides.length}: ${label.textContent}`;
        schedule();
    }
    function syncPlay() {
        play.setAttribute('aria-pressed', String(userPaused));
        play.setAttribute('aria-label', userPaused ? '배너 자동 전환 재생' : '배너 자동 전환 일시 정지');
        play.querySelector('span').textContent = userPaused ? '▶' : 'Ⅱ';
        schedule();
    }
    prev.addEventListener('click', () => show(active - 1));
    next.addEventListener('click', () => show(active + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    play.addEventListener('click', () => { userPaused = !userPaused; syncPlay(); });
    hero.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovered = true; schedule(); } });
    hero.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hovered = false; schedule(); } });
    hero.addEventListener('focusin', schedule);
    hero.addEventListener('focusout', () => setTimeout(schedule, 0));
    hero.querySelector('.hero-carousel-controls').addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault(); show(active + (event.key === 'ArrowRight' ? 1 : -1));
        }
    });
    hero.addEventListener('touchstart', (e) => { const t = e.changedTouches[0]; touchStart = [t.clientX, t.clientY]; }, {passive: true});
    hero.addEventListener('touchend', (e) => {
        if (!touchStart) return;
        const t = e.changedTouches[0], dx = t.clientX - touchStart[0], dy = t.clientY - touchStart[1];
        touchStart = null;
        if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.5) show(active + (dx < 0 ? 1 : -1));
    }, {passive: true});
    document.addEventListener('visibilitychange', schedule);
    document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('close', schedule));
    reduceMotion.addEventListener('change', (e) => { if (e.matches) userPaused = true; syncPlay(); });
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; schedule(); }, {threshold: .25}).observe(hero);
    }
    const stories = {
        solar: ['잿빛 왕국에 다시 뜨는 태양', 'WORLD STORY · THE SUNFALL WAR', '<p>태양의 성역이 무너지던 날, 마지막 봉인에서 붉은 빛이 새어 나왔다. 오래된 왕국의 깃발은 재가 되었고 전선은 깊은 균열에 잠겼다.</p><h3>꺼지지 않은 불꽃</h3><p>일식 아래 깨어난 태양의 힘은 멸망의 징조이자 새로운 서약의 가능성이었다. 불꽃을 절제할 수 있는 소환사만이 어둠 속에서 왕국의 길을 다시 열 수 있다.</p>'],
        verdant: ['침묵의 숲, 되살아난 전선', 'WORLD STORY · THE WILD FRONTIER', '<p>오랜 전쟁이 끝난 뒤 고대 숲은 버려진 요새를 삼켰다. 뿌리는 갈라진 성벽을 잇고, 오래된 깃발 위로 새 잎이 돋았다.</p><h3>숲이 기억하는 서약</h3><p>균열이 다시 열리자 숲의 수호자들이 침묵을 깨고 나타났다. 자연의 힘은 잃어버린 땅을 되찾기 위한 새로운 전선이 되었다.</p>'],
        bastion: ['하늘과 대지가 맞닿는 전장', 'WORLD STORY · THE LAST BASTION', '<p>산악 왕국의 마지막 성채는 거친 폭풍과 기나긴 포위 속에 놓였다. 하늘은 감시하고 대지는 굳건히 버티며 무너져 가는 방어선을 이어 나갔다.</p><h3>하나의 방어선</h3><p>서로 다른 힘이 하나의 서약으로 묶인 순간, 두 왕국의 방어선은 다시 살아났다. 바람과 대지의 연대는 균열 너머의 전쟁을 끝낼 새로운 희망이 되었다.</p>']
    };
    hero.querySelectorAll('[data-hero-story]').forEach(button => button.addEventListener('click', () => {
        clearTimeout(timer);
        const [title, category, html] = stories[button.dataset.heroStory];
        content(title, category, html);
    }));
    show(0, false);
    syncPlay();
})();
