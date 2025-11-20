// ============================================
// AUTH.JS - Authentication Logic
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // Check if user is already logged in
    if (isLoggedIn() && window.location.pathname.includes('login.html')) {
        window.location.href = '../index.html';
        return;
    }

    // Tab switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const formContents = document.querySelectorAll('.form-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const tab = this.dataset.tab;

            tabBtns.forEach(b => b.classList.remove('active'));
            formContents.forEach(f => f.classList.remove('active'));

            this.classList.add('active');
            document.getElementById(`${tab}-form`).classList.add('active');
        });
    });

    // Create particles
    createParticles();

    // Login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Signup form submission
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }

    // Forgot password
    const forgotPassword = document.getElementById('forgotPassword');
    if (forgotPassword) {
        forgotPassword.addEventListener('click', function (e) {
            e.preventDefault();
            alert('Password reset link would be sent to your email!');
        });
    }
});

// ============================================
// LOGIN HANDLER
// ============================================
function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Clear previous errors
    clearErrors();

    // Validation
    if (!validateEmail(email)) {
        showError('loginEmailError', 'Please enter a valid email address');
        return;
    }

    if (password.length < 6) {
        showError('loginPasswordError', 'Password must be at least 6 characters');
        return;
    }

    // Show loading
    const btn = e.target.querySelector('.btn-primary');
    btn.classList.add('loading');

    // Simulate API call
    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        btn.classList.remove('loading');

        if (user) {
            // Store session
            const sessionData = {
                email: user.email,
                name: user.name,
                loginTime: new Date().toISOString(),
                remember: rememberMe
            };

            if (rememberMe) {
                localStorage.setItem('learnhub_session', JSON.stringify(sessionData));
            } else {
                sessionStorage.setItem('learnhub_session', JSON.stringify(sessionData));
            }

            // Show success and redirect
            showSuccess('Login successful! Redirecting...');

            setTimeout(() => {
                window.location.href = '../index.html';
            }, 1500);
        } else {
            showError('loginPasswordError', 'Invalid email or password');
        }
    }, 1000);
}

// ============================================
// SIGNUP HANDLER
// ============================================
function handleSignup(e) {
    e.preventDefault();

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    // Clear previous errors
    clearErrors();

    // Validation
    if (name.length < 2) {
        showError('signupNameError', 'Name must be at least 2 characters');
        return;
    }

    if (!validateEmail(email)) {
        showError('signupEmailError', 'Please enter a valid email address');
        return;
    }

    if (password.length < 6) {
        showError('signupPasswordError', 'Password must be at least 6 characters');
        return;
    }

    if (password !== confirmPassword) {
        showError('signupConfirmPasswordError', 'Passwords do not match');
        return;
    }

    // Show loading
    const btn = e.target.querySelector('.btn-primary');
    btn.classList.add('loading');

    // Simulate API call
    setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');

        // Check if email already exists
        if (users.find(u => u.email === email)) {
            btn.classList.remove('loading');
            showError('signupEmailError', 'Email already registered');
            return;
        }

        // Add new user
        users.push({ name, email, password, createdAt: new Date().toISOString() });
        localStorage.setItem('learnhub_users', JSON.stringify(users));

        btn.classList.remove('loading');

        // Show success
        showSuccess('Account created successfully! Please login.');

        // Switch to login tab
        setTimeout(() => {
            document.querySelector('[data-tab="login"]').click();
            document.getElementById('loginEmail').value = email;
            document.getElementById('loginPassword').value = password;
        }, 1500);
    }, 1000);
}

// ============================================
// HELPER FUNCTIONS
// ============================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

function clearErrors() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.classList.remove('show');
        el.textContent = '';
    });
}

function showSuccess(message) {
    const successMessage = document.getElementById('successMessage');
    successMessage.textContent = message;
    successMessage.classList.add('show');
}

function isLoggedIn() {
    return !!(localStorage.getItem('learnhub_session') || sessionStorage.getItem('learnhub_session'));
}

function getCurrentUser() {
    const session = localStorage.getItem('learnhub_session') || sessionStorage.getItem('learnhub_session');
    return session ? JSON.parse(session) : null;
}

function logout() {
    localStorage.removeItem('learnhub_session');
    sessionStorage.removeItem('learnhub_session');
    window.location.href = 'login.html';
}

// ============================================
// PARTICLE BACKGROUND
// ============================================
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 255, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.left = Math.random() * 100 + '%';

        const duration = Math.random() * 10 + 5;
        const delay = Math.random() * 5;

        particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
        particlesContainer.appendChild(particle);
    }
}

// Add float animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% {
            transform: translateY(0) translateX(0);
        }
        25% {
            transform: translateY(-20px) translateX(10px);
        }
        50% {
            transform: translateY(-40px) translateX(-10px);
        }
        75% {
            transform: translateY(-20px) translateX(10px);
        }
    }
`;
document.head.appendChild(style);

// Export functions for use in other files
window.learnhubAuth = {
    isLoggedIn,
    getCurrentUser,
    logout
};
