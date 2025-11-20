# 🎓 LearnHub — Interactive Learning Platform

An immersive, fully interactive educational dashboard with stunning animations, authentication system, payment integration, and real-time features!

## ✨ Features

### 💳 Payment Integration

- **Paystack Integration**: Secure payment gateway
- **Subscription Model**: ₦5,000/month access fee
- **Payment Modal**: Auto-shows after login/signup
- **Access Control**: Dashboard locked until payment
- **Test Mode**: Full test card support for development
- **Payment Tracking**: Reference and expiry date storage

### 🎨 Visual Excellence

- **Particle Background**: Dynamic floating particles for depth
- **Gradient Animations**: Smooth color transitions on feature cards
- **Card Hover Effects**: 3D transforms and shadow elevations
- **Scroll Reveal**: Elements fade in as you scroll
- **Neon Effects**: Glowing text and pulsing badges
- **Smooth Animations**: 60fps transitions throughout

### 🚀 Interactive Elements

- **Typing Animation**: Welcome message types out on first visit
- **Live Clock**: Real-time clock in the header
- **Progress Bars**: Animated progress tracking
- **Countdown Timers**: Dynamic assignment due dates
- **Notification Bell**: Periodic shake animation
- **Confetti Effects**: Random celebration animations
- **Scroll-to-Top**: Smooth scrolling back to top
- **Search Autocomplete**: Smart search suggestions
- **Time-based Greeting**: Changes based on time of day

### 💬 WhatsApp Integration

- **Study Groups**: Direct WhatsApp links with pre-filled messages
- **Contact**: +234 703 475 5802
- **Message Template**: "Hi! I want to join the [Group Name] study group"
- **Animated Buttons**: Pulse effects and hover transforms

## 📁 Project Structure

```
LearnHub/
├── index.html                    # Main dashboard (landing page)
├── pages/                        # All application pages
│   ├── login.html               # Authentication (login/signup)
│   ├── profile.html             # User profile with edit mode
│   ├── welcome.html             # Welcome/landing page
│   ├── learning-paths.html      # Learning paths overview
│   ├── ask-tutor.html           # Tutor question form
│   ├── study-groups.html        # Study groups with WhatsApp links
│   ├── live-sessions.html       # Live and recorded sessions
│   └── learning-tools.html      # Educational tools
├── assets/                       # Static assets
│   ├── css/
│   │   ├── styles.css           # 900+ lines of custom CSS with responsive design
│   │   └── auth.css             # Authentication page styling
│   ├── js/
│   │   ├── main.js              # 380+ lines of interactive JS
│   │   ├── auth.js              # Authentication logic
│   │   └── profile.js           # Profile page functionality
│   └── images/                  # Image assets
└── README.md                     # Documentation
```

## 🚀 Quick Start

### Step 1: Setup Paystack (Important!)

Before running the application, set up Paystack payment:

1. Get your Paystack public key from [paystack.com](https://paystack.com)
2. Open `assets/js/main.js`
3. Replace `pk_test_xxxxxxxxxxxxxx` with your actual key (line ~438)
4. See [PAYSTACK_SETUP.md](PAYSTACK_SETUP.md) for detailed instructions

### Step 2: Run the Application

**Method 1: Direct Browser Open**

Simply double-click `index.html` or drag it to your browser!

**Method 2: Local Server (Recommended)**

```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server

# PHP
php -S localhost:8000
```

Then visit: `http://localhost:8000`

### Step 3: Test Payment

Use Paystack test card:

- **Card:** 4084 0840 8408 4081
- **CVV:** 408
- **Expiry:** Any future date
- **PIN:** 0000

## 🎯 Key Pages

### � Authentication (login.html)

- Tab-based login/signup forms
- Email validation
- Password strength checking
- "Remember me" functionality
- Social login UI (Google, GitHub, Facebook)
- Particle background animation
- Session management

### 👤 Profile Page (profile.html)

- **Profile Picture Upload** - Upload custom photos (max 5MB)
- **Avatar Options** - Upload photo, change emoji, or remove picture
- **View/Edit Mode** - Toggle between viewing and editing
- **User Stats** - Day streak, lessons completed, badges, average score
- **Editable Fields** - Name, email, phone, bio
- **Achievements** - Display earned badges
- **Activity Timeline** - Recent learning activities
- **Profile Picture Storage** - Images stored as base64 in localStorage

### �📊 Dashboard (index.html)

- Welcome message with wave animation
- Three feature cards (Study Sessions, Ask Tutor, Learning Path)
- Upcoming assignments with progress tracking
- Continue Learning section
- Recent Activity feed
- Available Tutors list
- Saved Questions
- Protected route (requires login)

### 👥 Study Groups (study-groups.html)

- **STEM Club** - Mathematics, Physics, Chemistry
- **Essay Writers** - English, Literature
- **Biology Masters** - Life sciences & lab discussions
- **Calculus Warriors** - Advanced math problem solving
- **All with WhatsApp integration!** 💚

## 🎨 Animations & Effects

- ✅ Logo floating animation
- ✅ Gradient shifting backgrounds
- ✅ Card hover elevations
- ✅ Progress bar transitions
- ✅ Badge pulse effects
- ✅ Button ripple effects
- ✅ Typing animations
- ✅ Scroll reveal effects
- ✅ Particle floating
- ✅ Notification shake
- ✅ Confetti celebrations
- ✅ Glow effects
- ✅ Smooth scrolling
- ✅ WhatsApp button animations

## 🔧 Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Advanced animations and transitions
- **JavaScript ES6+** - Modern interactive features
- **Bootstrap 5.3.2** - Responsive grid and components
- **Bootstrap Icons** - Icon library
- **Intersection Observer API** - Scroll animations
- **WhatsApp Web API** - Direct messaging integration

## 📱 Responsive Design

Works perfectly on all devices:

- ✅ Desktop (1920px+)
- ✅ Laptop (1024px+)
- ✅ Tablet (768px+)
- ✅ Mobile (320px+)

## 🎨 Color Palette

```css
--accent-blue: #3b82f6    /* Primary actions */
--accent-purple: #8b5cf6  /* Secondary features */
--accent-green: #10b981   /* Success states */
--orange: #f97316         /* Warnings & highlights */
```

## 🌟 Cool Features

1. **Particle Background** - 30 floating particles with random animations
2. **Time-based Greeting** - Shows "Good morning/afternoon/evening"
3. **Assignment Countdown** - Real-time countdown to due dates
4. **Interactive Streak Badge** - Click for confetti! 🎉
5. **Search Suggestions** - Autocomplete as you type
6. **Progress Animation** - Bars animate from 0% on load
7. **Scroll-to-Top Button** - Appears after 300px scroll
8. **WhatsApp Confetti** - Emoji burst when joining groups 💬
9. **Notification Shake** - Bell shakes every 10 seconds
10. **Random Celebrations** - 30% chance on assignment continue

## 📝 Customization Guide

### Change Colors

Edit `css/styles.css` (lines 1-7):

```css
:root {
  --accent-blue: #your-color;
  --accent-purple: #your-color;
}
```

### Update WhatsApp Number

Replace `2347034755802` in `study-groups.html` with your number.

### Modify Welcome Message

Edit `index.html` (line ~74):

```html
<h2>Welcome back, [Your Name]! 👋</h2>
```

## 🐛 Browser Support

| Browser | Version |
| ------- | ------- |
| Chrome  | 90+     |
| Firefox | 88+     |
| Safari  | 14+     |
| Edge    | 90+     |

## 📞 WhatsApp Integration

**Phone**: +234 703 475 5802

All study group buttons send pre-filled messages like:
"Hi! I want to join the [Group Name] study group"

## 🎯 Future Ideas

- User authentication
- Backend API integration
- Real-time chat
- Video conferencing
- Assignment submission
- Grade tracking

## 📄 License

Free to use for educational purposes.

## 🙌 Credits

Created with ❤️ for the LearnHub Community

---

**Version**: 2.0.0 - Interactive Edition 🚀

**Last Updated**: November 20, 2025
