'use strict';
if (!ArcanaAuth.isLoggedIn()) {
    location.replace('login.html');
} else {
    const loading = document.getElementById('battle-loading');
    const maintenance = document.getElementById('maintenance-panel');
    setTimeout(() => {
        loading.hidden = true;
        maintenance.hidden = false;
        maintenance.focus();
    }, 1800);
}
