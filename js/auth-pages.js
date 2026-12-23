'use strict';
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const message = document.getElementById('auth-message');
const params = new URLSearchParams(location.search);

function announce(text, error = false) {
    if (!message) return;
    message.textContent = text;
    message.classList.toggle('error', error);
}

document.querySelectorAll('[data-password-toggle]').forEach(button => {
    button.addEventListener('click', () => {
        const input = document.getElementById(button.dataset.passwordToggle);
        const show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        button.textContent = show ? '숨기기' : '보기';
        button.setAttribute('aria-label', show ? '비밀번호 숨기기' : '비밀번호 보기');
    });
});

function finishLogin() {
    if (!ArcanaAuth.login()) {
        announce('로그인 상태를 저장할 수 없습니다. 브라우저의 저장 설정을 확인해 주세요.', true);
        return;
    }
    announce('소환사님, 환영합니다.');
    location.assign(ArcanaAuth.returnPage());
}

if (loginForm) {
    loginForm.elements.id.value = ArcanaAuth.id;
    loginForm.elements.password.value = ArcanaAuth.password;
    if (params.get('joined') === '1') announce('회원가입 체험이 완료되었습니다. 테스트 계정으로 로그인해 주세요.');
    loginForm.addEventListener('submit', event => {
        event.preventDefault();
        if (loginForm.elements.id.value.trim() !== ArcanaAuth.id || loginForm.elements.password.value !== ArcanaAuth.password) {
            announce('테스트 아이디와 비밀번호를 확인해 주세요.', true);
            return;
        }
        finishLogin();
    });
    document.querySelectorAll('[data-social]').forEach(button => button.addEventListener('click', finishLogin));
    document.getElementById('signup-link').href = 'signup.html?from=' + encodeURIComponent(ArcanaAuth.returnPage());
}

if (signupForm) {
    document.getElementById('login-return').href = 'login.html?from=' + encodeURIComponent(ArcanaAuth.returnPage());
    const confirmation = signupForm.elements.confirmation;
    const password = signupForm.elements.password;
    const validate = () => confirmation.setCustomValidity(
        confirmation.value && confirmation.value !== password.value ? '비밀번호가 일치하지 않습니다.' : '');
    confirmation.addEventListener('input', validate);
    password.addEventListener('input', validate);
    signupForm.addEventListener('submit', event => {
        event.preventDefault();
        validate();
        if (!signupForm.reportValidity()) return;
        location.assign('login.html?joined=1&from=' + encodeURIComponent(ArcanaAuth.returnPage()));
    });
}
