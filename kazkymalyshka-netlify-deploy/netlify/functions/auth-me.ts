import type { Handler } from '@netlify/functions';
import { getDb, now } from './utils/db.js';
import {
  handleOptions,
  jsonResponse,
  errorResponse,
  requireAuth,
  isAuthError,
} from './utils/response.js';

export const handler: Handler = async (event) => {
  const options = handleOptions(event);
  if (options) return options;

  const auth = requireAuth(event);
  if (isAuthError(auth)) return auth;

  if (event.httpMethod === 'GET') {
    const db = getDb();
    const user = db.prepare(
      'SELECT id, email, name, account_type, tokens, locale, created_at FROM users WHERE id = ?'
    ).get(auth.userId);
    if (!user) return errorResponse(404, 'User not found', event);
    return jsonResponse(200, { success: true, data: user }, {}, event);
  }

  if (event.httpMethod === 'PUT') {
    try {
      const body = JSON.parse(event.body || '{}');
      const db = getDb();
      const updates: string[] = [];
      const values: unknown[] = [];

      if (body.name) {
        updates.push('name = ?');
        values.push(body.name);
      }
      if (body.locale) {
        updates.push('locale = ?');
        values.push(body.locale);
      }

      if (updates.length === 0) {
        return errorResponse(400, 'No fields to update', event);
      }

      updates.push('updated_at = ?');
      values.push(now());
      values.push(auth.userId);

      db.prepare(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`).run(...values);

      const user = db.prepare(
        'SELECT id, email, name, account_type, tokens, locale, created_at FROM users WHERE id = ?'
      ).get(auth.userId);

      return jsonResponse(200, { success: true, data: user }, {}, event);
    } catch (err) {
      console.error('Update user error:', err);
      return errorResponse(500, 'Internal server error', event);
    }
  }

  return errorResponse(405, 'Method not allowed', event);
};
