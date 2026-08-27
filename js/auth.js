/* ========================================
   Aether — Authentication Logic
   ======================================== */

// Check if already logged in
(function() {
    const session = sessionStorage.getItem('nexus_session');
    if (session) {
        window.location.href = 'dashboard.html';
    }
})();

// ---- Tab Switching ----
function switchTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const tabs = document.querySelectorAll('.auth-tab');
    const indicator = document.getElementById('tabIndicator');

    tabs.forEach(t => t.classList.remove('active'));
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');

    if (tab === 'login') {
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
        indicator.classList.remove('right');
    } else {
        loginForm.classList.remove('active');
        registerForm.classList.add('active');
        indicator.classList.add('right');
    }
}

// ---- Password Toggle ----
function togglePassword(inputId, btn) {
    const input = document.getElementById(inputId);
    const icon = btn.querySelector('i');

    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'bx bx-show';
    } else {
        input.type = 'password';
        icon.className = 'bx bx-hide';
    }
}

// ---- Login Handler ----
async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const btn = document.getElementById('loginBtn');

    if (!email || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    btn.classList.add('loading');
    btn.disabled = true;

    // Simulate network delay
    await sleep(800);

    // Check credentials
    const users = JSON.parse(localStorage.getItem('nexus_users') || '[]');
    const user = users.find(u => u.email === email);

    if (!user) {
        btn.classList.remove('loading');
        btn.disabled = false;
        showToast('No account found with this email', 'error');
        return;
    }

    if (user.password !== btoa(password)) {
        btn.classList.remove('loading');
        btn.disabled = false;
        showToast('Incorrect password', 'error');
        return;
    }

    // Success
    sessionStorage.setItem('nexus_session', JSON.stringify({
        name: user.name,
        email: user.email,
        loginTime: new Date().toISOString()
    }));

    if (document.getElementById('rememberMe').checked) {
        localStorage.setItem('nexus_remember', email);
    }

    showToast('Welcome back, ' + user.name + '!', 'success');

    await sleep(600);
    window.location.href = 'dashboard.html';
}

// ---- Register Handler ----
async function handleRegister(e) {
    e.preventDefault();

    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    const btn = document.getElementById('registerBtn');

    if (!name || !email || !password || !confirm) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }

    if (password !== confirm) {
        showToast('Passwords do not match', 'error');
        return;
    }

    btn.classList.add('loading');
    btn.disabled = true;

    await sleep(800);

    // Check if user exists
    const users = JSON.parse(localStorage.getItem('nexus_users') || '[]');

    if (users.find(u => u.email === email)) {
        btn.classList.remove('loading');
        btn.disabled = false;
        showToast('An account with this email already exists', 'error');
        return;
    }

    // Create user
    users.push({
        name: name,
        email: email,
        password: btoa(password),
        createdAt: new Date().toISOString()
    });

    localStorage.setItem('nexus_users', JSON.stringify(users));

    // Auto login
    sessionStorage.setItem('nexus_session', JSON.stringify({
        name: name,
        email: email,
        loginTime: new Date().toISOString()
    }));

    showToast('Account created successfully!', 'success');

    await sleep(600);
    window.location.href = 'dashboard.html';
}

// ---- Social Login (Demo) ----
function socialLogin(provider) {
    showToast(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login coming soon`, 'info');
}

// ---- Toast Notification ----
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');

    const icons = {
        success: 'bx-check-circle',
        error: 'bx-error-circle',
        info: 'bx-info-circle'
    };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class='bx ${icons[type]} toast-icon'></i>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class='bx bx-x'></i>
        </button>
    `;

    container.appendChild(toast);

    // Auto remove
    setTimeout(() => {
        toast.classList.add('toast-exit');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ---- Utility ----
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ---- Initialize Particles ----
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (4 + Math.random() * 4) + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        container.appendChild(particle);
    }
}

// ---- Prefill Remember Me ----
function initRememberMe() {
    const remembered = localStorage.getItem('nexus_remember');
    if (remembered) {
        document.getElementById('loginEmail').value = remembered;
        document.getElementById('rememberMe').checked = true;
    }
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initRememberMe();
});
