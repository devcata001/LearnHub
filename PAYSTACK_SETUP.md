# 🔐 Paystack Payment Integration Setup

## Quick Setup Guide

### 1. Get Your Paystack API Keys

1. Go to [Paystack](https://paystack.com) and create an account
2. Complete your business verification
3. Navigate to **Settings** → **API Keys & Webhooks**
4. Copy your **Public Key**

### 2. Update the Code

Open `assets/js/main.js` and find line ~438:

```javascript
key: 'pk_test_xxxxxxxxxxxxxx', // Replace with your Paystack public key
```

Replace `pk_test_xxxxxxxxxxxxxx` with your actual Paystack public key:

```javascript
key: 'pk_test_your_actual_key_here',
```

### 3. Update Payment Amount (Optional)

The default amount is ₦5,000 per month. To change it:

In `assets/js/main.js` around line 440:

```javascript
amount: 500000, // Amount in kobo (₦5,000)
```

**Note:** Paystack amounts are in kobo (₦1 = 100 kobo)

- ₦1,000 = 100000 kobo
- ₦5,000 = 500000 kobo
- ₦10,000 = 1000000 kobo

Also update the display in `index.html` around line 32:

```html
<span style="font-size: 48px; font-weight: bold;">₦5,000</span>
```

### 4. Test Payment

#### Test Mode (Development)

Use Paystack test cards:

- **Card Number:** 4084 0840 8408 4081
- **CVV:** 408
- **Expiry:** Any future date
- **PIN:** 0000

#### Live Mode (Production)

1. Complete Paystack business verification
2. Switch to Live mode in Paystack dashboard
3. Replace `pk_test_xxx` with `pk_live_xxx`

## How It Works

1. **After Signup/Login:** Users are redirected to the dashboard
2. **Payment Modal:** Modal appears automatically blocking access
3. **Payment Required:** Users must pay to access any features
4. **Payment Success:**
   - User gains full access
   - Payment status saved to localStorage
   - 30-day subscription activated
5. **Return Visits:** If paid, users access dashboard directly

## Payment Status Storage

Payment information is stored in localStorage:

```javascript
{
    email: "user@example.com",
    name: "User Name",
    hasPaid: true,
    paymentReference: "LH-123456789",
    paymentDate: "2025-11-20T10:30:00.000Z",
    subscriptionExpiry: "2025-12-20T10:30:00.000Z"
}
```

## Security Notes

⚠️ **Important:**

- Never expose your Paystack Secret Key in frontend code
- Only use Public Keys in JavaScript
- Always verify payments on your backend (for production)
- Current implementation uses localStorage (suitable for MVP/Demo)

## Testing the Flow

1. Clear localStorage: `localStorage.clear()`
2. Go to login page: `pages/login.html`
3. Sign up with new account
4. Login with credentials
5. Payment modal appears
6. Click "Pay Securely with Paystack"
7. Use test card for payment
8. Success! Dashboard unlocked

## Customization

### Change Subscription Period

In `assets/js/main.js` around line 470:

```javascript
subscriptionExpiry: new Date(
  Date.now() + 30 * 24 * 60 * 60 * 1000
).toISOString(); // 30 days
```

Change `30` to desired number of days.

### Modify Payment Benefits

Edit `index.html` around lines 35-50 to add/remove features in the benefits list.

## Production Checklist

- [ ] Replace test key with live key
- [ ] Set up webhook for payment verification
- [ ] Implement backend payment validation
- [ ] Add subscription expiry checking
- [ ] Set up email notifications
- [ ] Add payment history page
- [ ] Implement auto-renewal option

## Support

- **Paystack Docs:** https://paystack.com/docs
- **Paystack Support:** support@paystack.com
- **Test Cards:** https://paystack.com/docs/payments/test-payments

---

**Current Payment Amount:** ₦5,000/month  
**Integration Type:** Popup/Inline  
**Payment Gateway:** Paystack
