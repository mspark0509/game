'use strict';
// 포트폴리오 전용 데모 로그인. 서버 인증이나 비밀번호 저장은 하지 않습니다.
const ArcanaAuth = (() => {
    const key = 'arcana-demo-session';
    const id = 'arcana_test';
    const password = 'arcana1234';
    const publicPages = new Set(['index.html', 'about.html', 'news.html', 'monsters.html', 'guide.html', 'events.html', 'event-detail.html']);

    function isLoggedIn() {
        try { return sessionStorage.getItem(key) === id; }
        catch { return false; }
    }
    function login() {
        try { sessionStorage.setItem(key, id); return true; }
        catch { return false; }
    }
    function logout() {
        try { sessionStorage.removeItem(key); } catch {}
    }
    function returnPage() {
        const from = new URLSearchParams(location.search).get('from') || 'index.html';
        const [page] = from.split('?');
        return publicPages.has(page) ? from : 'index.html';
    }
    return Object.freeze({ id, password, isLoggedIn, login, logout, returnPage });
})();
