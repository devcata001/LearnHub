# 🚀 LearnHub Deployment Guide

## Pre-Deployment Checklist

### 1. Paystack Configuration

- [ ] Sign up at [paystack.com](https://paystack.com)
- [ ] Complete business verification
- [ ] Get your Public Key (Settings → API Keys)
- [ ] Update `assets/js/main.js` line 438 with your key
- [ ] Test payment flow with test cards

### 2. Code Review

- [ ] Review all file paths are correct
- [ ] Test all navigation links
- [ ] Verify authentication flow
- [ ] Test payment modal functionality
- [ ] Check profile picture upload
- [ ] Test WhatsApp integration links

### 3. Content Customization

- [ ] Update WhatsApp number (+234 703 475 5802) in `pages/study-groups.html`
- [ ] Customize welcome messages
- [ ] Update tutor information
- [ ] Add your branding/logo
- [ ] Review pricing (₦5,000/month)

## Deployment Options

### Option 1: Netlify (Recommended - Free)

1. **Prepare for deployment:**

```bash
cd /home/catalyst/LearnHub
```

2. **Create Netlify account:**

- Go to [netlify.com](https://netlify.com)
- Sign up with GitHub/Email

3. **Deploy via Drag & Drop:**

- Drag the entire `LearnHub` folder to Netlify
- Your site will be live in seconds!
- Custom domain available

4. **Deploy via Netlify CLI:**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
cd LearnHub
netlify deploy --prod
```

**Netlify Configuration (optional `netlify.toml`):**

```toml
[build]
  publish = "."

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 2: Vercel (Free)

1. **Install Vercel CLI:**

```bash
npm install -g vercel
```

2. **Deploy:**

```bash
cd /home/catalyst/LearnHub
vercel
```

3. **Follow prompts and your site is live!**

### Option 3: GitHub Pages (Free)

1. **Create GitHub repository:**

```bash
cd /home/catalyst/LearnHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/learnhub.git
git push -u origin main
```

2. **Enable GitHub Pages:**

- Go to repository Settings
- Navigate to Pages section
- Select "main" branch
- Click Save

3. **Access your site:**

- `https://yourusername.github.io/learnhub`

### Option 4: Traditional Web Hosting (Shared/VPS)

1. **Via FTP/cPanel:**

- Zip the LearnHub folder
- Upload to `public_html` or `www` directory
- Extract files
- Access via your domain

2. **Via Command Line (VPS):**

```bash
# Upload files
scp -r /home/catalyst/LearnHub user@yourserver.com:/var/www/html/

# Set permissions
ssh user@yourserver.com
cd /var/www/html/LearnHub
chmod -R 755 .
```

3. **Configure Web Server:**

**Nginx:**

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/html/LearnHub;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Apache (.htaccess):**

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ index.html [L]
```

## Post-Deployment Steps

### 1. Test Everything

- [ ] Sign up new account
- [ ] Login with credentials
- [ ] Test payment modal
- [ ] Complete test payment
- [ ] Navigate all pages
- [ ] Test profile picture upload
- [ ] Click WhatsApp links
- [ ] Test logout functionality
- [ ] Test on mobile devices

### 2. Switch to Production

**Paystack Live Mode:**

1. Complete Paystack business verification
2. Get Live Public Key (starts with `pk_live_`)
3. Update `assets/js/main.js`:

```javascript
key: 'pk_live_your_live_key_here',
```

4. Test with real cards

### 3. Set Up Analytics (Optional)

**Google Analytics:**
Add to `index.html` and all pages before `</head>`:

```html
<!-- Google Analytics -->
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag("js", new Date());
  gtag("config", "GA_MEASUREMENT_ID");
</script>
```

### 4. Custom Domain

**Netlify/Vercel:**

- Add custom domain in dashboard
- Update DNS settings at domain registrar
- SSL certificate auto-configured

**DNS Settings:**

```
Type: A
Name: @
Value: [Your hosting IP]

Type: CNAME
Name: www
Value: yourdomain.com
```

## Security Enhancements

### 1. Environment Variables

For sensitive data, use environment variables (backend recommended for production):

**Netlify Environment Variables:**

- Dashboard → Site Settings → Environment Variables
- Add: `PAYSTACK_PUBLIC_KEY`

### 2. Content Security Policy

Add to `index.html` `<head>`:

```html
<meta
  http-equiv="Content-Security-Policy"
  content="default-src 'self'; script-src 'self' 'unsafe-inline' https://js.paystack.co https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net;"
/>
```

### 3. HTTPS

Always use HTTPS for production:

- Netlify/Vercel provide free SSL
- Let's Encrypt for custom servers
- Cloudflare for additional security

## Monitoring & Maintenance

### 1. Payment Tracking

- Log into Paystack dashboard regularly
- Monitor successful transactions
- Check for failed payments
- Download reports

### 2. User Management

Currently uses localStorage. For production, consider:

- Backend database (Firebase, MongoDB, etc.)
- User authentication service (Auth0, Firebase Auth)
- Payment webhook verification

### 3. Backup

```bash
# Backup files
tar -czf learnhub-backup-$(date +%Y%m%d).tar.gz /var/www/html/LearnHub

# Backup localStorage data (client-side)
# Implement export feature in admin panel
```

## Scaling Considerations

### Move to Backend (Recommended for Production)

1. Set up Node.js/Python backend
2. Implement database (PostgreSQL, MongoDB)
3. Add Paystack webhook verification
4. Implement proper session management
5. Add email notifications
6. Create admin dashboard

### Backend Stack Suggestions:

- **Node.js:** Express + MongoDB + Paystack Node SDK
- **Python:** Flask/Django + PostgreSQL + Paystack Python SDK
- **PHP:** Laravel + MySQL + Paystack PHP SDK

## Troubleshooting

### Payment Modal Not Showing

- Clear browser localStorage
- Check console for JavaScript errors
- Verify Paystack script is loaded
- Check internet connection

### Navigation Links Broken

- Verify all files are in correct folders
- Check paths in HTML files (relative paths)
- Ensure folder structure: `pages/`, `assets/css/`, `assets/js/`

### Images Not Loading

- Check image paths
- Verify files exist in `assets/images/`
- Check file permissions (755 for directories, 644 for files)

## Support Resources

- **Paystack Docs:** https://paystack.com/docs
- **Netlify Docs:** https://docs.netlify.com
- **Vercel Docs:** https://vercel.com/docs
- **Bootstrap Docs:** https://getbootstrap.com/docs

## Live URL Examples

After deployment, your site will be accessible at:

- Netlify: `https://learnhub-yourname.netlify.app`
- Vercel: `https://learnhub-yourname.vercel.app`
- GitHub Pages: `https://yourusername.github.io/learnhub`
- Custom Domain: `https://yourdomain.com`

---

**Ready to Deploy?** Choose your platform and follow the steps above! 🚀

**Questions?** Check PAYSTACK_SETUP.md for payment configuration details.
