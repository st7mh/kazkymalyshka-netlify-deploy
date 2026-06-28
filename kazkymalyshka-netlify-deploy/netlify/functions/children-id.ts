import type { Handler } from '@netlify/functions';
import fs from 'fs';
import path from 'path';
import { getDb, getUploadsDir, now } from './utils/db.js';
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

  const childId = event.queryStringParameters?.id;
  if (!childId) return errorResponse(400, 'Child ID required', event);

  const db = getDb();
  const child = db.prepare(
    'SELECT * FROM children WHERE id = ? AND user_id = ?'
  ).get(childId, auth.userId) as Record<string, unknown> | undefined;

  if (!child) return errorResponse(404, 'Child not found', event);

  if (event.httpMethod === 'GET') {
    return jsonResponse(
      200,
      { success: true, data: { ...child, traits: JSON.parse(child.traits as string) } },
      {},
      event
    );
  }

  if (event.httpMethod === 'PUT') {
    try {
      const body = JSON.parse(event.body || '{}');
      const updates: string[] = [];
      const values: unknown[] = [];

      if (body.name) { updates.push('name = ?'); values.push(body.name); }
      if (body.age) { updates.push('age = ?'); values.push(body.age); }
      if (body.traits) { updates.push('traits = ?'); values.push(JSON.stringify(body.traits)); }

      if (updates.length === 0) {
        return errorResponse(400, 'No fields to update', event);
      }

      updates.push('updated_at = ?');
      values.push(now());
      values.push(childId);

      db.prepare(`UPDATE children SET ${updates.join(', ')} WHERE id = ?`).run(...values);
      const updated = db.prepare('SELECT * FROM children WHERE id = ?').get(childId) as Record<string, unknown>;

      return jsonResponse(
        200,
        { success: true, data: { ...updated, traits: JSON.parse(updated.traits as string) } },
        {},
        event
      );
    } catch (err) {
      console.error('Update child error:', err);
      return errorResponse(500, 'Internal server error', event);
    }
  }

  if (event.httpMethod === 'DELETE') {
    if (child.photo_path) {
      const filename = path.basename(child.photo_path as string);
      const filePath = path.join(getUploadsDir(), filename);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }
    db.prepare('DELETE FROM children WHERE id = ?').run(childId);
    return jsonResponse(200, { success: true }, {}, event);
  }

  return errorResponse(405, 'Method not allowed', event);
};
