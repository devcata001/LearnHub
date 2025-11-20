document.addEventListener('DOMContentLoaded', function () {
    // ============================================
    // AUTHENTICATION CHECK
    // ============================================
    // Check if user is logged in
    const session = localStorage.getItem('learnhub_session') || sessionStorage.getItem('learnhub_session');
    if (!session && !window.location.pathname.includes('login.html') && !window.location.pathname.includes('welcome.html')) {
        // Determine correct path based on current location
        const loginPath = window.location.pathname.includes('/pages/') ? 'login.html' : 'pages/login.html';
        window.location.href = loginPath;
        return;
    }

    // Update user info if logged in
    if (session) {
        const user = JSON.parse(session);
        updateUserInfo(user);

        // Check payment status
        checkPaymentStatus(user);
    }

    // ============================================
    // SIDEBAR FUNCTIONALITY
    // ============================================
    const sidebar = document.getElementById('sidebar');
    const toggle = document.getElementById('sidebarToggle');

    if (toggle) {
        toggle.addEventListener('click', function (e) {
            e.stopPropagation();
            sidebar.classList.toggle('show');
        });
    }

    // Close sidebar on outside click (mobile)
    document.addEventListener('click', function (e) {
        if (window.innerWidth <= 991) {
            if (!sidebar.contains(e.target) && !e.target.closest('#sidebarToggle')) {
                sidebar.classList.remove('show');
            }
        }
    });

    // Highlight active nav by URL
    const links = document.querySelectorAll('.sidebar .nav-link');
    links.forEach(link => {
        try {
            const href = link.getAttribute('href');
            if (href && window.location.pathname.endsWith(href)) {
                link.classList.add('active');
            }
        } catch (e) { console.error(e) }
    });

    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card, .feature-card, .assignment').forEach(el => {
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });

    // ============================================
    // TYPING ANIMATION
    // ============================================
    const typingElement = document.querySelector('h2');
    if (typingElement && !sessionStorage.getItem('typingShown')) {
        const originalText = typingElement.textContent;
        typingElement.textContent = '';
        let i = 0;

        function typeWriter() {
            if (i < originalText.length) {
                typingElement.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            } else {
                sessionStorage.setItem('typingShown', 'true');
            }
        }

        setTimeout(typeWriter, 500);
    }

    // ============================================
    // PROGRESS BAR ANIMATIONS
    // ============================================
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 200);
        });
    }

    animateProgressBars();

    // ============================================
    // PARTICLE BACKGROUND (Lightweight version)
    // ============================================
    function createParticles() {
        const particlesContainer = document.createElement('div');
        particlesContainer.id = 'particles-js';
        document.body.prepend(particlesContainer);

        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = Math.random() * 5 + 2 + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = 'rgba(59, 130, 246, 0.3)';
            particle.style.borderRadius = '50%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animation = `float ${Math.random() * 10 + 5}s ease-in-out infinite`;
            particle.style.animationDelay = Math.random() * 5 + 's';
            particlesContainer.appendChild(particle);
        }
    }

    createParticles();

    // ============================================
    // NOTIFICATION BELL ANIMATION
    // ============================================
    const notificationBell = document.querySelector('.bi-bell');
    if (notificationBell) {
        setInterval(() => {
            notificationBell.closest('.btn').classList.add('shake');
            setTimeout(() => {
                notificationBell.closest('.btn').classList.remove('shake');
            }, 500);
        }, 10000); // Shake every 10 seconds
    }

    // ============================================
    // CARD HOVER EFFECTS WITH SOUND
    // ============================================
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = '';
            }, 10);
        });
    });

    // ============================================
    // SEARCH FUNCTIONALITY WITH AUTOCOMPLETE
    // ============================================
    const searchInput = document.querySelector('.search-form input');
    if (searchInput) {
        const suggestions = [
            'Mathematics',
            'Physics',
            'Chemistry',
            'Biology',
            'English',
            'Algebra',
            'Calculus',
            'Essay Writing',
            'Study Groups'
        ];

        searchInput.addEventListener('focus', function () {
            this.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.3)';
        });

        searchInput.addEventListener('blur', function () {
            this.style.boxShadow = '';
        });

        searchInput.addEventListener('input', function () {
            const value = this.value.toLowerCase();
            if (value.length > 1) {
                const filtered = suggestions.filter(s =>
                    s.toLowerCase().includes(value)
                );
                console.log('Search suggestions:', filtered);
            }
        });
    }

    // ============================================
    // SMOOTH SCROLL TO TOP
    // ============================================
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="bi bi-arrow-up"></i>';
    scrollTopBtn.className = 'btn btn-primary';
    scrollTopBtn.style.position = 'fixed';
    scrollTopBtn.style.bottom = '20px';
    scrollTopBtn.style.right = '20px';
    scrollTopBtn.style.zIndex = '1000';
    scrollTopBtn.style.display = 'none';
    scrollTopBtn.style.borderRadius = '50%';
    scrollTopBtn.style.width = '50px';
    scrollTopBtn.style.height = '50px';
    scrollTopBtn.style.opacity = '0';
    scrollTopBtn.style.transition = 'opacity 0.3s ease';
    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.display = 'block';
            setTimeout(() => scrollTopBtn.style.opacity = '1', 10);
        } else {
            scrollTopBtn.style.opacity = '0';
            setTimeout(() => scrollTopBtn.style.display = 'none', 300);
        }
    });

    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ============================================
    // TIME-BASED GREETING
    // ============================================
    const greetingElement = document.querySelector('main h2');
    if (greetingElement) {
        const hour = new Date().getHours();
        let greeting = 'Welcome back';

        if (hour < 12) greeting = 'Good morning';
        else if (hour < 18) greeting = 'Good afternoon';
        else greeting = 'Good evening';

        greetingElement.textContent = greetingElement.textContent.replace('Welcome back', greeting);
    }

    // ============================================
    // ASSIGNMENT COUNTDOWN TIMER
    // ============================================
    function updateCountdowns() {
        const dueTomorrow = document.querySelectorAll('.badge.bg-danger');
        dueTomorrow.forEach(badge => {
            if (badge.textContent === 'Due Tomorrow') {
                const hours = 24 - new Date().getHours();
                badge.textContent = `Due in ${hours} hours`;
            }
        });
    }

    updateCountdowns();
    setInterval(updateCountdowns, 60000); // Update every minute

    // ============================================
    // INTERACTIVE STREAK COUNTER
    // ============================================
    const streakBadge = document.querySelector('.badge.bg-warning');
    if (streakBadge) {
        streakBadge.style.cursor = 'pointer';
        streakBadge.addEventListener('click', function () {
            this.classList.add('glow');
            const confetti = document.createElement('div');
            confetti.textContent = '🎉';
            confetti.style.position = 'fixed';
            confetti.style.top = this.getBoundingClientRect().top + 'px';
            confetti.style.left = this.getBoundingClientRect().left + 'px';
            confetti.style.fontSize = '30px';
            confetti.style.zIndex = '9999';
            confetti.style.animation = 'float 2s ease-out';
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 2000);
        });
    }

    // ============================================
    // LIVE CLOCK
    // ============================================
    function addClock() {
        const clockDiv = document.createElement('div');
        clockDiv.className = 'text-muted small';
        clockDiv.style.marginLeft = 'auto';

        function updateClock() {
            const now = new Date();
            clockDiv.textContent = now.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
            });
        }

        updateClock();
        setInterval(updateClock, 1000);

        const topbar = document.querySelector('.topbar > div:last-child');
        if (topbar) topbar.appendChild(clockDiv);
    }

    addClock();

    // ============================================
    // CONFETTI ON COMPLETE
    // ============================================
    const continueBtns = document.querySelectorAll('.btn-primary');
    continueBtns.forEach(btn => {
        if (btn.textContent.trim() === 'Continue') {
            btn.addEventListener('click', function (e) {
                if (Math.random() > 0.7) { // 30% chance
                    e.preventDefault();
                    for (let i = 0; i < 20; i++) {
                        setTimeout(() => {
                            const confetti = document.createElement('div');
                            confetti.textContent = ['🎉', '⭐', '🏆', '✨'][Math.floor(Math.random() * 4)];
                            confetti.style.position = 'fixed';
                            confetti.style.top = Math.random() * window.innerHeight + 'px';
                            confetti.style.left = Math.random() * window.innerWidth + 'px';
                            confetti.style.fontSize = '20px';
                            confetti.style.zIndex = '9999';
                            confetti.style.animation = 'float 3s ease-out';
                            document.body.appendChild(confetti);
                            setTimeout(() => confetti.remove(), 3000);
                        }, i * 100);
                    }
                }
            });
        }
    });

    console.log('🎨 LearnHub initialized with cool animations!');
});


function updateUserInfo(user) {
    // Get full user data from localStorage (includes profile picture)
    const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');
    const fullUserData = users.find(u => u.email === user.email) || user;

    // Update welcome message
    const welcomeH2 = document.querySelector('main h2');
    if (welcomeH2 && fullUserData.name) {
        const hour = new Date().getHours();
        let greeting = 'Welcome back';

        if (hour < 12) greeting = 'Good morning';
        else if (hour < 18) greeting = 'Good afternoon';
        else greeting = 'Good evening';

        welcomeH2.innerHTML = `${greeting}, ${fullUserData.name}! <span class="wave">👋</span>`;
    }

    // Update sidebar user name
    const sidebarName = document.querySelector('.sidebar-bottom .fw-bold');
    if (sidebarName && fullUserData.name) {
        sidebarName.textContent = fullUserData.name;
    }

    // Update sidebar avatar
    const sidebarAvatar = document.getElementById('sidebarAvatar');
    if (sidebarAvatar) {
        if (fullUserData.profilePicture) {
            // Show uploaded profile picture
            sidebarAvatar.innerHTML = `<img src="${fullUserData.profilePicture}" alt="Profile" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover;">`;
            sidebarAvatar.style.background = 'none';
        } else if (fullUserData.avatar) {
            // Show emoji avatar
            sidebarAvatar.innerHTML = fullUserData.avatar;
            sidebarAvatar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        } else {
            // Show initials
            const initials = getInitials(fullUserData.name || 'User');
            sidebarAvatar.innerHTML = initials;
            sidebarAvatar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        }
    }
}

// Helper function to get initials
function getInitials(name) {
    return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
}


function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('learnhub_session');
        sessionStorage.removeItem('learnhub_session');
        // Determine correct path based on current location
        const loginPath = window.location.pathname.includes('/pages/') ? 'login.html' : 'pages/login.html';
        window.location.href = loginPath;
    }
}

// ============================================
// PAYMENT FUNCTIONS
// ============================================

function checkPaymentStatus(user) {
    // Check if user has paid
    const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');
    const fullUserData = users.find(u => u.email === user.email) || user;

    if (!fullUserData.hasPaid) {
        // Show payment modal and block access
        const modal = new bootstrap.Modal(document.getElementById('paymentModal'));
        modal.show();

        // Keep content blurred and disabled
        document.getElementById('app').style.filter = 'blur(5px)';
        document.getElementById('app').style.pointerEvents = 'none';
    } else {
        // Enable access
        document.getElementById('app').style.filter = 'none';
        document.getElementById('app').style.pointerEvents = 'auto';
    }
}

function makePayment() {
    const session = localStorage.getItem('learnhub_session') || sessionStorage.getItem('learnhub_session');
    const user = JSON.parse(session);

    // Initialize Paystack payment
    const handler = PaystackPop.setup({
        key: 'pk_test_f56cc9f27a927af6dadbc4653123594a385a3624',
        email: user.email,
        amount: 500000, // Amount in kobo (₦5,000)
        currency: 'NGN',
        ref: 'LH-' + Math.floor((Math.random() * 1000000000) + 1), // Generate unique reference
        metadata: {
            custom_fields: [
                {
                    display_name: "User Name",
                    variable_name: "user_name",
                    value: user.name
                },
                {
                    display_name: "User Email",
                    variable_name: "user_email",
                    value: user.email
                }
            ]
        },
        callback: function (response) {
            // Payment successful
            handlePaymentSuccess(response, user);
        },
        onClose: function () {
            // User closed payment modal
            alert('Payment cancelled. You need to complete payment to access LearnHub.');
        }
    });

    handler.openIframe();
}

function handlePaymentSuccess(response, user) {
    // Update user payment status in localStorage
    const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');
    const userIndex = users.findIndex(u => u.email === user.email);

    if (userIndex !== -1) {
        users[userIndex].hasPaid = true;
        users[userIndex].paymentReference = response.reference;
        users[userIndex].paymentDate = new Date().toISOString();
        users[userIndex].subscriptionExpiry = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(); // 30 days

        localStorage.setItem('learnhub_users', JSON.stringify(users));

        // Update session
        const updatedUser = { ...user, hasPaid: true, paymentReference: response.reference };
        if (localStorage.getItem('learnhub_session')) {
            localStorage.setItem('learnhub_session', JSON.stringify(updatedUser));
        } else {
            sessionStorage.setItem('learnhub_session', JSON.stringify(updatedUser));
        }
    }

    // Close modal and enable access
    const modal = bootstrap.Modal.getInstance(document.getElementById('paymentModal'));
    modal.hide();

    document.getElementById('app').style.filter = 'none';
    document.getElementById('app').style.pointerEvents = 'auto';

    // Show success message with confetti
    showPaymentSuccessMessage();
}

function showPaymentSuccessMessage() {
    // Create success overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        animation: fadeIn 0.3s ease;
    `;

    overlay.innerHTML = `
        <div style="background: white; padding: 40px; border-radius: 20px; text-align: center; max-width: 500px; animation: scaleIn 0.5s ease;">
            <div style="font-size: 80px; margin-bottom: 20px;">🎉</div>
            <h2 style="color: #10b981; margin-bottom: 15px;">Payment Successful!</h2>
            <p style="color: #666; margin-bottom: 25px; font-size: 18px;">
                Welcome to LearnHub Premium! You now have full access to all features.
            </p>
            <button onclick="this.parentElement.parentElement.remove()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 15px 40px; border-radius: 25px; font-size: 16px; font-weight: bold; cursor: pointer;">
                Start Learning
            </button>
        </div>
    `;

    document.body.appendChild(overlay);

    // Trigger confetti
    if (typeof createConfetti === 'function') {
        createConfetti();
    }

    // Add animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes scaleIn {
            from { transform: scale(0.5); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}
