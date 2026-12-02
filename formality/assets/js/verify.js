const verifyBtn = document.getElementById('verify-btn');
const verifyMessage = document.getElementById('verify-message');

function showError(message) {
    verifyMessage.textContent = message;
    verifyMessage.style.display = 'block';
    verifyBtn.disabled = true;
}

const token = (new URLSearchParams(window.location.search).get('token') || '').trim();

if (!token) {
    showError('This verification link is missing its token. Please use the link from your email.');
} else {
    verifyBtn.disabled = false;

    verifyBtn.addEventListener('click', () => {
        verifyBtn.disabled = true;
        verifyBtn.textContent = 'Verifying…';
        window.location.assign('/api/auth/verify?token=' + encodeURIComponent(token));
    });
}
