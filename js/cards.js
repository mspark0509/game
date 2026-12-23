'use strict';
// Printed cards use reusable raster artwork: frame, rank jewel, and card back.
const cardCopy = {
    SERAPHION: ['Wings of Sanctuary', 'Shields all allies when summoned.'],
    'SEA SLUG': ['Echo of the Deep', 'Delays an enemy’s next attack.'],
    IRONHORN: ['Rending Charge', 'Deals extra damage on its first attack.'],
    GRIFFIN: ['Sky Ambush', 'May attack a weakened enemy on summon.'],
    VERDANT: ['Chain Hunt', 'Gains ATK with another nature ally.'],
    DRAKARIS: ['Twilight Roar', 'Damages all enemies in the front row.'],
    SOLARIS: ['Solar Judgment', 'Deals more damage for each allied light card used.'],
    AURELIA: ['Healing Light', 'Restores an ally’s health on summon.'],
    NOCTIS: ['Nightfall Strike', 'First attack deals extra damage to weakened foes.'],
    HWARYEONG: ['Westwind Arrow', 'Damages a chosen enemy on summon.'],
    STINGER: ['Iron Snare', 'Reduces an enemy’s next attack.'],
    VESPERA: ['Golden Bulwark', 'Shields another steel ally on summon.']
};
function arcanaCard(m) {
    const tier = m.rarity.toLowerCase();
    const count = tier === 'legendary' ? 3 : tier === 'epic' ? 2 : 1;
    const name = m.en.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
    const [skill, effect] = cardCopy[m.en];
    const frame = 'images/card-parts/front-frame.png';
    return `<div class="arcana-card ${tier}" role="img" aria-label="${m.name}, 소환 비용 ${m.cost}, 공격력 ${m.attack}, 생명력 ${m.health}">
        <img class="card-character-art" src="${m.art}" alt="" draggable="false">
        <img class="card-frame-overlay" src="${frame}" alt="" draggable="false">
        <img class="card-gem-overlay" src="${frame}" alt="" draggable="false">
        <span class="card-cost">${m.cost}</span>
        <span class="card-rank" aria-label="${m.rarity}">${Array(count).fill('<img src="images/card-parts/rank-jewel.png" alt="">').join('')}</span>
        <span class="card-name">${name}</span>
        <div class="card-details">
            <strong>${skill}</strong>
            <p>${effect}</p>
            <div class="card-values"><span>ATK &nbsp;${m.attack}</span><span>HP &nbsp;${m.health}</span></div>
        </div>
    </div>`;
}
function renderSelectedCard(m) {
    const preview = document.getElementById('monster-card-preview');
    if (!preview) return;
    preview.innerHTML = arcanaCard(m);
    preview.dataset.cardIndex = String(monsters.indexOf(m));
    preview.setAttribute('aria-label', m.name + ' 카드 상세 보기');
}
function cardBack() {
    return '<img class="arcana-card-back" src="images/card-back.webp" alt="아르카나 카드 뒷면" draggable="false">';
}
function initCards() {
    const original = document.getElementById('monster-image');
    const artButton = document.querySelector('[data-view="art"]');
    const cardButton = document.querySelector('[data-view="card"]');
    const selectedCard = document.getElementById('monster-card-preview');
    if (artButton && cardButton && original && selectedCard) {
        const frame = original.closest('.monster-frame');
        function change(view) {
            const isCard = view === 'card';
            frame.hidden = isCard;
            selectedCard.hidden = !isCard;
            artButton.setAttribute('aria-pressed', String(!isCard));
            cardButton.setAttribute('aria-pressed', String(isCard));
        }
        artButton.addEventListener('click', () => change('art'));
        cardButton.addEventListener('click', () => change('card'));
        selectedCard.addEventListener('click', () => openCardDetail(Number(selectedCard.dataset.cardIndex), selectedCard));
        renderSelectedCard(monsters[Number(original.dataset.character || 0)]);
    }
    const cardPair = document.getElementById('card-design-pair');
    if (cardPair) {
        cardPair.innerHTML = `<div><div class="guide-card-front">${arcanaCard(monsters[0])}</div><span>카드 앞면</span></div><div>${cardBack()}<span>카드 뒷면</span></div>`;
    }
}
let cardDetailReturn;
function openCardDetail(index, trigger) {
    const m = monsters[index];
    if (!m) return;
    let dialog = document.getElementById('card-detail-dialog');
    if (!dialog) {
        dialog = document.createElement('dialog');
        dialog.id = 'card-detail-dialog';
        dialog.setAttribute('aria-labelledby', 'card-detail-name');
        dialog.innerHTML = '<button type="button" class="modal-close" aria-label="카드 상세 닫기">×</button><div class="card-detail-content"></div>';
        document.body.append(dialog);
        dialog.querySelector('.modal-close').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', e => {
            const r = dialog.getBoundingClientRect();
            if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
        });
        dialog.addEventListener('close', () => cardDetailReturn?.focus());
    }
    cardDetailReturn = trigger;
    dialog.querySelector('.card-detail-content').innerHTML = `<div class="detail-card-art">${arcanaCard(m)}</div><div class="detail-card-copy">
        <p class="eyebrow">${m.element} · ${m.rarity}</p>
        <h2 id="card-detail-name">${m.name}</h2>
        <p class="detail-ename">${m.en}</p><p>${m.description}</p>
        <div class="detail-card-skill"><strong>${m.skill}</strong><p>${m.effect}</p></div>
        <div class="detail-card-stats"><div><small>소환 비용</small><b>${m.cost}</b></div><div><small>공격력 (ATK)</small><b>${m.attack}</b></div><div><small>생명력 (HP)</small><b>${m.health}</b></div></div>
        <a href="monsters.html?monster=${index}" class="text-link">도감에서 확인하기 ↗</a>
    </div>`;
    dialog.showModal();
}
document.addEventListener('DOMContentLoaded', initCards);
