# DodoPay — Payment Setup Guide

## Overview

The app uses **DodoPay** for token purchases:
- **1 token = $7 USD** = 1 book generation
- Checkout is created server-side (API key never exposed to browser)
- Tokens are credited automatically via webhook after successful payment

---

## Step 1: Create DodoPay Account

1. Go to [dodopay.com](https://dodopay.com) and sign up
2. Complete merchant verification (KYC if required)
3. Open **Dashboard → API Keys**
4. Copy:
   - **API Key** (secret, starts with `dp_` or similar)
   - **Webhook Signing Secret**

---

## Step 2: Configure Netlify Environment Variables

In **Netlify Dashboard → Site → Site configuration → Environment variables**, add:

| Variable | Value | Example |
|----------|-------|---------|
| `DODOPAY_API_KEY` | Your secret API key | `dp_live_xxxxx` |
| `DODOPAY_WEBHOOK_SECRET` | Webhook HMAC secret | `whsec_xxxxx` |
| `DODOPAY_API_URL` | DodoPay API base URL | `https://api.dodopay.com/v1` |
| `APP_URL` | Your live site URL | `https://your-app.netlify.app` |
| `TOKEN_PRICE_USD` | Price per token | `7` |
| `JWT_SECRET` | Random 32+ char string | `openssl rand -hex 32` |
| `OPENAI_API_KEY` | OpenAI key for books | `sk-...` |

**Important:** `APP_URL` must match your exact Netlify URL (no trailing slash). This is used for payment redirect URLs.

---

## Step 3: Register Webhook in DodoPay

1. DodoPay Dashboard → **Developers → Webhooks**
2. Click **Add endpoint**
3. Set URL to:

```
https://YOUR-SITE.netlify.app/api/payments-webhook
```

Replace `YOUR-SITE` with your Netlify subdomain.

4. Enable events:
   - `payment.completed`
   - `checkout.session.completed` (if available)

5. Copy the **Signing secret** → paste into Netlify as `DODOPAY_WEBHOOK_SECRET`

---

## Step 4: Test Payment Flow

### Production test (with DodoPay)

1. Deploy site with all env vars set
2. Register a test user on your site
3. Go to **Dashboard → Buy Tokens**
4. Select quantity → **Proceed to Payment**
5. Complete checkout on DodoPay (use test card if in sandbox mode)
6. After redirect to `/dashboard?payment=success`, token balance should update

### Dev / simulation mode (no DodoPay key)

If `DODOPAY_API_KEY` is empty, the app auto-redirects to:

```
/api/payments-simulate?payment_id=...
```

This instantly credits tokens — useful for local testing only. **Never deploy to production without a real API key.**

---

## How It Works (Technical)

```
User clicks "Buy Tokens"
        │
        ▼
POST /api/payments  { tokens: 3 }
        │
        ▼
Backend creates payment record (status: pending)
        │
        ▼
POST DodoPay /checkout/sessions
  • amount: tokens × $7 × 100 (cents)
  • success_url: APP_URL/dashboard?payment=success
  • cancel_url:  APP_URL/dashboard?payment=cancelled
  • metadata: { payment_id, tokens }
        │
        ▼
User redirected to DodoPay checkout
        │
        ▼
User pays ──────────────────────────────┐
        │                               │
        ▼                               ▼
Redirect to success_url          DodoPay sends webhook
                                         │
                                         ▼
                              POST /api/payments-webhook
                              • Verify HMAC signature
                              • Find payment by metadata.payment_id
                              • Set status = completed
                              • Add tokens to user account
```

---

## Webhook Security

The webhook handler verifies every request:

```
X-DodoPay-Signature  (or  X-Webhook-Signature)
```

HMAC-SHA256 of raw request body using `DODOPAY_WEBHOOK_SECRET`.

Invalid signatures are rejected with `401`.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Redirect goes to localhost | Set `APP_URL` to your Netlify URL and redeploy |
| Tokens not added after payment | Check webhook URL in DodoPay dashboard; check Netlify function logs |
| `DodoPay API error` on checkout | Verify `DODOPAY_API_KEY` and `DODOPAY_API_URL` |
| Webhook returns 401 | `DODOPAY_WEBHOOK_SECRET` doesn't match DodoPay dashboard |
| Payment stuck on pending | Resend webhook from DodoPay dashboard or contact support |

### Check Netlify logs

**Netlify → Functions → payments-webhook** — look for errors after a test payment.

---

## API Reference (your endpoints)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/payments` | POST | Create checkout session |
| `/api/payments` | GET | Payment history |
| `/api/payments-webhook` | POST | DodoPay callback (do not call manually) |
| `/api/payments-simulate` | GET | Dev-only auto-complete |

---

## Going Live Checklist

- [ ] `DODOPAY_API_KEY` set (live key, not test)
- [ ] `DODOPAY_WEBHOOK_SECRET` set
- [ ] `APP_URL` = production Netlify URL
- [ ] Webhook registered in DodoPay with correct URL
- [ ] Test purchase with real/sandbox card
- [ ] Confirm token balance updates
- [ ] Remove or block `/api/payments-simulate` in production (optional: add env guard)
