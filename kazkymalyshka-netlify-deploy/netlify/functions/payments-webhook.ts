import type { Handler } from '@netlify/functions';
import { getDb, now } from './utils/db.js';
import { verifyWebhookSignature } from './payments.js';
import { handleOptions, jsonResponse, errorResponse } from './utils/response.js';

export const handler: Handler = async (event) => {
  const options = handleOptions(event);
  if (options) return options;

  if (event.httpMethod !== 'POST') {
    return errorResponse(405, 'Method not allowed', event);
  }

  const webhookSecret = process.env.DODOPAY_WEBHOOK_SECRET || '';
  const signature = event.headers['x-dodopay-signature'] || event.headers['x-webhook-signature'] || '';

  if (webhookSecret && signature) {
    const valid = verifyWebhookSignature(event.body || '', signature, webhookSecret);
    if (!valid) {
      return errorResponse(401, 'Invalid webhook signature', event);
    }
  }

  try {
    const payload = JSON.parse(event.body || '{}');
    const { event: eventType, data } = payload;

    if (eventType !== 'payment.completed' && eventType !== 'checkout.session.completed') {
      return jsonResponse(200, { received: true }, {}, event);
    }

    const externalId = data?.id || data?.session_id;
    const metadata = data?.metadata || {};
    const paymentId = metadata.payment_id;

    const db = getDb();
    let payment: { id: string; user_id: string; tokens: number; status: string } | undefined;

    if (paymentId) {
      payment = db.prepare('SELECT * FROM payments WHERE id = ?').get(paymentId) as typeof payment;
    } else if (externalId) {
      payment = db.prepare('SELECT * FROM payments WHERE external_id = ?').get(externalId) as typeof payment;
    }

    if (!payment) {
      return errorResponse(404, 'Payment not found', event);
    }

    if (payment.status === 'completed') {
      return jsonResponse(200, { received: true, already_processed: true }, {}, event);
    }

    const timestamp = now();
    db.prepare(
      `UPDATE payments SET status = 'completed', updated_at = ? WHERE id = ?`
    ).run(timestamp, payment.id);

    db.prepare(
      `UPDATE users SET tokens = tokens + ?, updated_at = ? WHERE id = ?`
    ).run(payment.tokens, timestamp, payment.user_id);

    return jsonResponse(200, { received: true, tokens_added: payment.tokens }, {}, event);
  } catch (err) {
    console.error('Webhook error:', err);
    return errorResponse(500, 'Webhook processing failed', event);
  }
};
