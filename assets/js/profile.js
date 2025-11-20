// ============================================
// PROFILE.JS - Profile Page Logic
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    loadUserProfile();
    setupProfileForm();
});

// ============================================
// LOAD USER PROFILE
// ============================================
function loadUserProfile() {
    const session = localStorage.getItem('learnhub_session') || sessionStorage.getItem('learnhub_session');

    if (!session) {
        window.location.href = 'login.html';
        return;
    }

    const user = JSON.parse(session);
    const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');
    const fullUserData = users.find(u => u.email === user.email) || user;

    // Update profile header
    document.getElementById('profileName').textContent = fullUserData.name || 'User';
    document.getElementById('profileEmail').textContent = fullUserData.email || '';

    // Update avatar - check for profile picture first, then emoji, then initials
    const avatar = document.getElementById('profileAvatar');
    if (fullUserData.profilePicture) {
        updateAvatarDisplay(fullUserData.profilePicture);
    } else if (fullUserData.avatar) {
        avatar.innerHTML = `<span id="avatarInitials">${fullUserData.avatar}</span>`;
        avatar.classList.remove('has-image');
    } else {
        const initials = getInitials(fullUserData.name || 'User');
        avatar.innerHTML = `<span id="avatarInitials">${initials}</span>`;
        avatar.classList.remove('has-image');
    }

    // Update sidebar
    document.getElementById('sidebarUserName').textContent = fullUserData.name || 'User';

    // Update view mode
    document.getElementById('displayName').textContent = fullUserData.name || '-';
    document.getElementById('displayEmail').textContent = fullUserData.email || '-';
    document.getElementById('displayPhone').textContent = fullUserData.phone || 'Not provided';
    document.getElementById('displayBio').textContent = fullUserData.bio || 'No bio yet';

    // Format member since date
    if (fullUserData.createdAt) {
        const date = new Date(fullUserData.createdAt);
        document.getElementById('displayMemberSince').textContent = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Pre-fill edit form
    document.getElementById('editName').value = fullUserData.name || '';
    document.getElementById('editEmail').value = fullUserData.email || '';
    document.getElementById('editPhone').value = fullUserData.phone || '';
    document.getElementById('editBio').value = fullUserData.bio || '';
}

// ============================================
// GET INITIALS
// ============================================
function getInitials(name) {
    return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
}

// ============================================
// TOGGLE EDIT MODE
// ============================================
function toggleEditMode() {
    const viewMode = document.getElementById('viewMode');
    const editMode = document.getElementById('editMode');
    const editBtnText = document.getElementById('editBtnText');

    if (viewMode.classList.contains('hidden')) {
        // Switch to view mode
        viewMode.classList.remove('hidden');
        editMode.classList.remove('active');
        editBtnText.textContent = 'Edit Profile';

        // Reload profile data
        loadUserProfile();
    } else {
        // Switch to edit mode
        viewMode.classList.add('hidden');
        editMode.classList.add('active');
        editBtnText.textContent = 'Cancel Edit';
    }
}

// ============================================
// SETUP PROFILE FORM
// ============================================
function setupProfileForm() {
    const form = document.getElementById('profileForm');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        saveProfile();
    });
}

// ============================================
// SAVE PROFILE
// ============================================
function saveProfile() {
    const name = document.getElementById('editName').value.trim();
    const email = document.getElementById('editEmail').value.trim();
    const phone = document.getElementById('editPhone').value.trim();
    const bio = document.getElementById('editBio').value.trim();

    // Validation
    if (name.length < 2) {
        alert('Name must be at least 2 characters');
        return;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Get current session
    const session = localStorage.getItem('learnhub_session') || sessionStorage.getItem('learnhub_session');
    const currentUser = JSON.parse(session);

    // Get all users
    const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');

    // Find and update user
    const userIndex = users.findIndex(u => u.email === currentUser.email);

    if (userIndex !== -1) {
        // Update user data
        users[userIndex] = {
            ...users[userIndex],
            name: name,
            email: email,
            phone: phone,
            bio: bio,
            updatedAt: new Date().toISOString()
        };

        // Save to localStorage
        localStorage.setItem('learnhub_users', JSON.stringify(users));

        // Update session
        const updatedSession = {
            ...currentUser,
            name: name,
            email: email
        };

        if (localStorage.getItem('learnhub_session')) {
            localStorage.setItem('learnhub_session', JSON.stringify(updatedSession));
        } else {
            sessionStorage.setItem('learnhub_session', JSON.stringify(updatedSession));
        }

        // Show success message with animation
        showSuccessMessage();

        // Switch back to view mode
        setTimeout(() => {
            toggleEditMode();
        }, 1500);
    }
}

// ============================================
// VALIDATE EMAIL
// ============================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ============================================
// SHOW SUCCESS MESSAGE
// ============================================
function showSuccessMessage() {
    const message = document.createElement('div');
    message.className = 'alert alert-success';
    message.style.position = 'fixed';
    message.style.top = '20px';
    message.style.right = '20px';
    message.style.zIndex = '9999';
    message.style.animation = 'slideIn 0.5s ease-out';
    message.innerHTML = '<i class="bi bi-check-circle me-2"></i>Profile updated successfully!';

    document.body.appendChild(message);

    // Add confetti effect
    createConfetti();

    setTimeout(() => {
        message.style.animation = 'fadeOut 0.5s ease-out';
        setTimeout(() => message.remove(), 500);
    }, 3000);
}

// ============================================
// CONFETTI EFFECT
// ============================================
function createConfetti() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.textContent = ['🎉', '⭐', '✨', '🌟'][Math.floor(Math.random() * 4)];
            confetti.style.position = 'fixed';
            confetti.style.top = '50%';
            confetti.style.left = '50%';
            confetti.style.fontSize = '30px';
            confetti.style.zIndex = '9999';
            confetti.style.pointerEvents = 'none';

            const angle = (Math.PI * 2 * i) / 30;
            const velocity = 200 + Math.random() * 100;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity - 200;

            confetti.style.animation = 'none';
            document.body.appendChild(confetti);

            let x = window.innerWidth / 2;
            let y = window.innerHeight / 2;
            let opacity = 1;

            const animate = () => {
                y += vy / 60;
                x += vx / 60;
                opacity -= 0.015;

                confetti.style.left = x + 'px';
                confetti.style.top = y + 'px';
                confetti.style.opacity = opacity;

                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    confetti.remove();
                }
            };

            animate();
        }, i * 30);
    }
}

// ============================================
// TOGGLE AVATAR OPTIONS
// ============================================
function toggleAvatarOptions() {
    const options = document.getElementById('avatarOptions');
    options.classList.toggle('show');
}

// Close avatar options when clicking outside
document.addEventListener('click', function (e) {
    const options = document.getElementById('avatarOptions');
    const uploadBtn = document.querySelector('.avatar-upload-btn');

    if (options && !options.contains(e.target) && !uploadBtn.contains(e.target)) {
        options.classList.remove('show');
    }
});

// ============================================
// UPLOAD PHOTO
// ============================================
function uploadPhoto() {
    document.getElementById('avatarInput').click();
    toggleAvatarOptions();
}

// ============================================
// HANDLE AVATAR UPLOAD
// ============================================
function handleAvatarUpload(event) {
    const file = event.target.files[0];

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('Image size must be less than 5MB');
        return;
    }

    // Read the file and convert to base64
    const reader = new FileReader();

    reader.onload = function (e) {
        const imageData = e.target.result;

        // Update avatar display
        updateAvatarDisplay(imageData);

        // Save to localStorage
        saveAvatarToStorage(imageData);

        // Show success message
        showSuccessMessage('Profile picture updated!');
    };

    reader.onerror = function () {
        alert('Error reading file. Please try again.');
    };

    reader.readAsDataURL(file);
}

// ============================================
// UPDATE AVATAR DISPLAY
// ============================================
function updateAvatarDisplay(imageData) {
    const avatar = document.getElementById('profileAvatar');
    const initials = document.getElementById('avatarInitials');

    // Clear existing content
    avatar.innerHTML = '';

    if (imageData) {
        // Create image element
        const img = document.createElement('img');
        img.src = imageData;
        img.alt = 'Profile Picture';
        avatar.appendChild(img);
        avatar.classList.add('has-image');
    } else {
        // Show initials
        const session = localStorage.getItem('learnhub_session') || sessionStorage.getItem('learnhub_session');
        const user = JSON.parse(session);
        const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');
        const fullUserData = users.find(u => u.email === user.email) || user;

        const span = document.createElement('span');
        span.id = 'avatarInitials';
        span.textContent = fullUserData.avatar || getInitials(fullUserData.name || 'User');
        avatar.appendChild(span);
        avatar.classList.remove('has-image');
    }

    // Add bounce animation
    avatar.style.animation = 'none';
    setTimeout(() => {
        avatar.style.animation = 'bounce 0.5s ease';
    }, 10);
}

// ============================================
// SAVE AVATAR TO STORAGE
// ============================================
function saveAvatarToStorage(imageData) {
    const session = localStorage.getItem('learnhub_session') || sessionStorage.getItem('learnhub_session');
    const currentUser = JSON.parse(session);
    const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');
    const userIndex = users.findIndex(u => u.email === currentUser.email);

    if (userIndex !== -1) {
        users[userIndex].profilePicture = imageData;
        users[userIndex].avatar = null; // Clear emoji avatar if exists
        localStorage.setItem('learnhub_users', JSON.stringify(users));

        // Update session
        const updatedUser = { ...currentUser, profilePicture: imageData, avatar: null };
        if (localStorage.getItem('learnhub_session')) {
            localStorage.setItem('learnhub_session', JSON.stringify(updatedUser));
        } else {
            sessionStorage.setItem('learnhub_session', JSON.stringify(updatedUser));
        }
    }
}

// ============================================
// REMOVE PHOTO
// ============================================
function removePhoto() {
    const confirmed = confirm('Are you sure you want to remove your profile picture?');

    if (!confirmed) {
        toggleAvatarOptions();
        return;
    }

    // Update display
    updateAvatarDisplay(null);

    // Remove from storage
    const session = localStorage.getItem('learnhub_session') || sessionStorage.getItem('learnhub_session');
    const currentUser = JSON.parse(session);
    const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');
    const userIndex = users.findIndex(u => u.email === currentUser.email);

    if (userIndex !== -1) {
        delete users[userIndex].profilePicture;
        delete users[userIndex].avatar;
        localStorage.setItem('learnhub_users', JSON.stringify(users));

        // Update session
        const updatedUser = { ...currentUser };
        delete updatedUser.profilePicture;
        delete updatedUser.avatar;
        if (localStorage.getItem('learnhub_session')) {
            localStorage.setItem('learnhub_session', JSON.stringify(updatedUser));
        } else {
            sessionStorage.setItem('learnhub_session', JSON.stringify(updatedUser));
        }
    }

    toggleAvatarOptions();
    showSuccessMessage('Profile picture removed');
}

// ============================================
// CHANGE AVATAR (EMOJI)
// ============================================
function changeAvatar() {
    const emojis = ['😊', '😎', '🤓', '🥳', '🚀', '⭐', '💡', '🎯', '🏆', '📚', '✨', '🌟', '🎓', '💻', '🌈', '🔥'];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];

    // Remove profile picture and set emoji
    const session = localStorage.getItem('learnhub_session') || sessionStorage.getItem('learnhub_session');
    const currentUser = JSON.parse(session);
    const users = JSON.parse(localStorage.getItem('learnhub_users') || '[]');
    const userIndex = users.findIndex(u => u.email === currentUser.email);

    if (userIndex !== -1) {
        users[userIndex].avatar = randomEmoji;
        delete users[userIndex].profilePicture;
        localStorage.setItem('learnhub_users', JSON.stringify(users));

        // Update session
        const updatedUser = { ...currentUser, avatar: randomEmoji };
        delete updatedUser.profilePicture;
        if (localStorage.getItem('learnhub_session')) {
            localStorage.setItem('learnhub_session', JSON.stringify(updatedUser));
        } else {
            sessionStorage.setItem('learnhub_session', JSON.stringify(updatedUser));
        }
    }

    // Update display
    const avatar = document.getElementById('profileAvatar');
    avatar.innerHTML = `<span id="avatarInitials">${randomEmoji}</span>`;
    avatar.classList.remove('has-image');

    // Add bounce animation
    avatar.style.animation = 'none';
    setTimeout(() => {
        avatar.style.animation = 'bounce 0.5s ease';
    }, 10);

    toggleAvatarOptions();
    showSuccessMessage('Avatar updated!');
}

// ============================================
// SHOW SUCCESS MESSAGE
// ============================================
function showSuccessMessage(message) {
    // Create toast element
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
    `;
    toast.innerHTML = `<i class="bi bi-check-circle me-2"></i>${message}`;

    document.body.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(-20px); }
    }
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
