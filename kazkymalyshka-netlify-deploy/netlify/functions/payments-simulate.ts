import type { Handler } from '@netlify/functions';
import { getDb, now } from './utils/db.js';
import { handleOptions, jsonResponse, errorResponse } from './utils/response.js';

export const handler: Handler = async (event) => {
  const options = handleOptions(event);
  if (options) return options;

  if (event.httpMethod !== 'GET') {
    return errorResponse(405, 'Method not allowed', event);
  }

  const paymentId = event.queryStringParameters?.payment_id;
  if (!paymentId) {
    return errorResponse(400, 'payment_id required', event);
  }

  const db = getDb();
  const payment = db.prepare('SELECT * FROM payments WHERE id = ?').get(paymentId) as {
    id: string;
    user_id: string;
    tokens: number;
    status: string;
  } | undefined;

  if (!payment) {
    return errorResponse(404, 'Payment not found', event);
  }

  if (payment.status === 'completed') {
    return jsonResponse(200, { success: true, message: 'Already processed' }, {}, event);
  }

  const timestamp = now();
  db.prepare(`UPDATE payments SET status = 'completed', updated_at = ? WHERE id = ?`).run(timestamp, payment.id);
  db.prepare(`UPDATE users SET tokens = tokens + ?, updated_at = ? WHERE id = ?`).run(payment.tokens, timestamp, payment.user_id);

  return jsonResponse(
    200,
    { success: true, message: `Added ${payment.tokens} token(s)`, tokens_added: payment.tokens },
    {},
    event
  );
};
