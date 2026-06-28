import type { Handler } from '@netlify/functions';
import bcrypt from 'bcryptjs';
import { getDb } from './utils/db.js';
import { signToken, authCookie } from './utils/auth.js';
import {
  handleOptions,
  jsonResponse,
  errorResponse,
} from './utils/response.js';

export const handler: Handler = async (event) => {
  const options = handleOptions(event);
  if (options) return options;

  if (event.httpMethod !== 'POST') {
    return errorResponse(405, 'Method not allowed', event);
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const { email, password } = body;

    if (!email || !password) {
      return errorResponse(400, 'Email and password are required', event);
    }

    const db = getDb();
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email.toLowerCase()) as {
      id: string;
      email: string;
      password_hash: string;
      name: string;
      account_type: string;
      tokens: number;
      locale: string;
      created_at: string;
    } | undefined;

    if (!user) {
      return errorResponse(401, 'Invalid email or password', event);
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return errorResponse(401, 'Invalid email or password', event);
    }

    const token = signToken({ userId: user.id, email: user.email });
    const { password_hash: _, ...safeUser } = user;

    return jsonResponse(
      200,
      { success: true, data: { user: safeUser, token } },
      { 'Set-Cookie': authCookie(token) },
      event
    );
  } catch (err) {
    console.error('Login error:', err);
    return errorResponse(500, 'Internal server error', event);
  }
};
