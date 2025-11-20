# ⚡ Quick Paystack Setup (3 Minutes)

## What You'll Get

When users click "Pay Securely with Paystack", the Paystack payment popup will open where they can enter their card details.

---

## Step 1: Get Your Paystack Key (2 minutes)

### Option A: Already Have Paystack Account?

1. Go to https://dashboard.paystack.com
2. Login with your credentials
3. Click **Settings** (⚙️ icon) in the sidebar
4. Click **API Keys & Webhooks**
5. You'll see two keys:
   - **Public Key** (starts with `pk_test_xxx`) ← Copy this!
   - **Secret Key** (starts with `sk_test_xxx`) ← Don't use in frontend

### Option B: New to Paystack?

1. Go to https://paystack.com
2. Click **"Get Started"** or **"Sign Up"**
3. Fill in your details:
   - Business Name
   - Email
   - Password
   - Phone Number
4. Verify your email
5. Login and follow **Option A** above

---

## Step 2: Add Key to Your Code (30 seconds)

Open the file: **`/home/catalyst/LearnHub/assets/js/main.js`**

Find line **438** (or search for `pk_test_xxxxxxxxxxxxxx`):

### BEFORE:

```javascript
key: 'pk_test_xxxxxxxxxxxxxx', // Replace with your Paystack public key
```

### AFTER (example):

```javascript
key: 'pk_test_abc123def456ghi789jkl', // Your actual Paystack public key
```

**Replace `pk_test_abc123def456ghi789jkl` with YOUR actual key!**

---

## Step 3: Save and Test (30 seconds)

### Save the File

```bash
# If you're editing in terminal
Ctrl + O (Save)
Ctrl + X (Exit)

# Or just save in your code editor (Ctrl+S / Cmd+S)
```

### Test It Now!

1. Open your browser and go to: `http://localhost:8000` (or your local server)
2. Signup/Login
3. Click **"Pay Securely with Paystack"**
4. ✨ **The Paystack payment popup should appear!**

### Test Payment (Use Test Card):

When the Paystack popup opens, use these test card details:

```
Card Number:  5060 6666 6666 6666 6666
CVV:          123
Expiry Date:  01/30 (any future date)
PIN:          1234
OTP:          123456
```

Or use this card:

```
Card Number:  4084 0840 8408 4081
CVV:          408
Expiry Date:  01/30
PIN:          0000
```

---

## That's It! 🎉

Your Paystack integration is now working! When users click the payment button, they'll see the official Paystack payment gateway.

---

## Troubleshooting

### Problem: "Paystack is not defined" error

**Solution:** Make sure this line is in your `index.html` (it should already be there):

```html
<script src="https://js.paystack.co/v1/inline.js"></script>
```

### Problem: "Invalid key" error

**Solution:**

- Check you copied the entire key (including `pk_test_` prefix)
- Make sure there are no extra spaces
- Verify you're using the PUBLIC key, not the SECRET key

### Problem: Payment popup doesn't open

**Solution:**

1. Open browser console (F12)
2. Look for errors
3. Make sure you have internet connection (Paystack script needs to load)

---

## Visual Reference

When everything is set up correctly:

1. User clicks "Pay Securely with Paystack" button
2. ↓
3. Paystack popup appears over your page
4. ↓
5. User enters card details in the popup
6. ↓
7. Payment is processed
8. ↓
9. Success message shows, dashboard unlocks!

---

## Quick Commands

### To Edit the File:

```bash
nano /home/catalyst/LearnHub/assets/js/main.js
# Press Ctrl+W, search for: pk_test_
# Replace with your key
# Press Ctrl+O to save, Ctrl+X to exit
```

Or use any text editor:

```bash
code /home/catalyst/LearnHub/assets/js/main.js
# Or
gedit /home/catalyst/LearnHub/assets/js/main.js
```

---

## Going Live (Production)

When ready to accept real payments:

1. Complete Paystack business verification in dashboard
2. Get your **LIVE Public Key** (starts with `pk_live_xxx`)
3. Replace the test key with live key:
   ```javascript
   key: 'pk_live_your_actual_live_key',
   ```
4. Test with real cards (small amounts first!)

---

## Need Help?

- **Paystack Docs:** https://paystack.com/docs/payments/accept-payments
- **Test Cards:** https://paystack.com/docs/payments/test-payments
- **Support:** support@paystack.com

---

**Current Status:**

- ✅ Paystack script loaded in HTML
- ⏳ Waiting for your Public Key in JavaScript
- 🎯 Once added, payment gateway will work immediately!
