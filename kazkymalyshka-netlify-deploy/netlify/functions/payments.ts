import type { Handler } from '@netlify/functions';
import { v4 as uuid } from 'uuid';
import crypto from 'crypto';
import { getDb, now } from './utils/db.js';
import {
  handleOptions,
  jsonResponse,
  errorResponse,
  requireAuth,
  isAuthError,
} from './utils/response.js';

const DODOPAY_API_URL = process.env.DODOPAY_API_URL || 'https://api.dodopay.com/v1';
const DODOPAY_API_KEY = process.env.DODOPAY_API_KEY || '';
const TOKEN_PRICE = parseFloat(process.env.TOKEN_PRICE_USD || '7');
const APP_URL = process.env.APP_URL || 'http://localhost:8888';

async function createDodoCheckout(
  paymentId: string,
  tokens: number,
  amount: number,
  userEmail: string
): Promise<{ checkout_url: string; external_id: string }> {
  const response = await fetch(`${DODOPAY_API_URL}/checkout/sessions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${DODOPAY_API_KEY}`,
    },
    body: JSON.stringify({
      amount: Math.round(amount * 100),
      currency: 'USD',
      description: `${tokens} book generation token(s)`,
      customer_email: userEmail,
      success_url: `${APP_URL}/dashboard?payment=success`,
      cancel_url: `${APP_URL}/dashboard?payment=cancelled`,
      metadata: { payment_id: paymentId, tokens: String(tokens) },
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`DodoPay API error: ${err}`);
  }

  const data = await response.json() as { id: string; checkout_url: string };
  return { checkout_url: data.checkout_url, external_id: data.id };
}

export const handler: Handler = async (event) => {
  const options = handleOptions(event);
  if (options) return options;

  const auth = requireAuth(event);
  if (isAuthError(auth)) return auth;

  if (event.httpMethod === 'GET') {
    const db = getDb();
    const payments = db.prepare(
      'SELECT id, amount_usd, tokens, status, created_at FROM payments WHERE user_id = ? ORDER BY created_at DESC LIMIT 20'
    ).all(auth.userId);
    return jsonResponse(200, { success: true, data: payments }, {}, event);
  }

  if (event.httpMethod === 'POST') {
    try {
      const body = JSON.parse(event.body || '{}');
      const tokens = parseInt(body.tokens, 10);

      if (!tokens || tokens < 1 || tokens > 100) {
        return errorResponse(400, 'Tokens must be between 1 and 100', event);
      }

      const db = getDb();
      const user = db.prepare('SELECT email FROM users WHERE id = ?').get(auth.userId) as { email: string };
      const amount = tokens * TOKEN_PRICE;
      const paymentId = uuid();
      const timestamp = now();

      let checkoutUrl: string | null = null;
      let externalId: string | null = null;

      if (DODOPAY_API_KEY) {
        const checkout = await createDodoCheckout(paymentId, tokens, amount, user.email);
        checkoutUrl = checkout.checkout_url;
        externalId = checkout.external_id;
      } else {
        checkoutUrl = `${APP_URL}/api/payments/simulate?payment_id=${paymentId}`;
        externalId = `sim_${paymentId}`;
      }

      db.prepare(
        `INSERT INTO payments (id, user_id, external_id, amount_usd, tokens, status, checkout_url, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, 'pending', ?, ?, ?)`
      ).run(paymentId, auth.userId, externalId, amount, tokens, checkoutUrl, timestamp, timestamp);

      return jsonResponse(
        201,
        {
          success: true,
          data: { payment_id: paymentId, checkout_url: checkoutUrl, amount, tokens },
        },
        {},
        event
      );
    } catch (err) {
      console.error('Create payment error:', err);
      return errorResponse(500, 'Failed to create payment', event);
    }
  }

  return errorResponse(405, 'Method not allowed', event);
};

export function verifyWebhookSignature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  const expected = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expected)
  );
}
