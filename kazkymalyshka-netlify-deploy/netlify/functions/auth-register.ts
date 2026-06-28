import type { Handler } from '@netlify/functions';
import bcrypt from 'bcryptjs';
import { v4 as uuid } from 'uuid';
import { getDb, now } from './utils/db.js';
import { signToken, authCookie } from './utils/auth.js';
import {
  handleOptions,
  jsonResponse,
  errorResponse,
  validateEmail,
  validatePassword,
} from './utils/response.js';
import type { Locale } from './utils/types.js';

export const handler: Handler = async (event) => {
  const options = handleOptions(event);
  if (options) return options;

  if (event.httpMethod !== 'POST') {
    return errorResponse(405, 'Method not allowed', event);
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { email, password, name, account_type = 'parent', locale = 'uk' } = body;

    if (!email || !password || !name) {
      return errorResponse(400, 'Email, password, and name are required', event);
    }
    if (!validateEmail(email)) {
      return errorResponse(400, 'Invalid email format', event);
    }
    if (!validatePassword(password)) {
      return errorResponse(400, 'Password must be at least 8 characters', event);
    }
    if (!['parent', 'educator'].includes(account_type)) {
      return errorResponse(400, 'Invalid account type', event);
    }

    const db = getDb();
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return errorResponse(409, 'Email already registered', event);
    }

    const id = uuid();
    const password_hash = await bcrypt.hash(password, 12);
    const timestamp = now();

    db.prepare(
      `INSERT INTO users (id, email, password_hash, name, account_type, tokens, locale, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?)`
    ).run(id, email.toLowerCase(), password_hash, name, account_type, locale as Locale, timestamp, timestamp);

    const token = signToken({ userId: id, email: email.toLowerCase() });
    const user = db.prepare(
      'SELECT id, email, name, account_type, tokens, locale, created_at FROM users WHERE id = ?'
    ).get(id);

    return jsonResponse(
      201,
      { success: true, data: { user, token } },
      { 'Set-Cookie': authCookie(token) },
      event
    );
  } catch (err) {
    console.error('Register error:', err);
    return errorResponse(500, 'Internal server error', event);
  }
};
