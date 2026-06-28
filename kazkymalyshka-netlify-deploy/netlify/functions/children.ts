import type { Handler } from '@netlify/functions';
import { v4 as uuid } from 'uuid';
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

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 5 * 1024 * 1024;

function parseMultipart(body: string, contentType: string) {
  const boundary = contentType.split('boundary=')[1];
  if (!boundary) return null;

  const parts = body.split(`--${boundary}`);
  const fields: Record<string, string> = {};
  let fileData: { name: string; type: string; data: Buffer } | null = null;

  for (const part of parts) {
    if (!part || part === '--\r\n' || part === '--') continue;
    const [headers, ...rest] = part.split('\r\n\r\n');
    const content = rest.join('\r\n\r\n').replace(/\r\n$/, '');
    if (!headers) continue;

    const nameMatch = headers.match(/name="([^"]+)"/);
    const filenameMatch = headers.match(/filename="([^"]+)"/);
    const typeMatch = headers.match(/Content-Type:\s*([^\r\n]+)/);

    if (filenameMatch && nameMatch) {
      fileData = {
        name: filenameMatch[1],
        type: typeMatch?.[1] || 'application/octet-stream',
        data: Buffer.from(content, 'binary'),
      };
    } else if (nameMatch) {
      fields[nameMatch[1]] = content.replace(/\r\n$/, '');
    }
  }

  return { fields, fileData };
}

export const handler: Handler = async (event) => {
  const options = handleOptions(event);
  if (options) return options;

  const auth = requireAuth(event);
  if (isAuthError(auth)) return auth;

  const db = getDb();

  if (event.httpMethod === 'GET') {
    const children = db.prepare(
      'SELECT * FROM children WHERE user_id = ? ORDER BY created_at DESC'
    ).all(auth.userId);

    const parsed = children.map((c: Record<string, unknown>) => ({
      ...c,
      traits: JSON.parse(c.traits as string),
    }));

    return jsonResponse(200, { success: true, data: parsed }, {}, event);
  }

  if (event.httpMethod === 'POST') {
    try {
      const contentType = event.headers['content-type'] || '';
      let name: string, age: number, traits: string[] = [];
      let photoPath: string | null = null;

      if (contentType.includes('multipart/form-data')) {
        const parsed = parseMultipart(
          event.isBase64Encoded
            ? Buffer.from(event.body || '', 'base64').toString('binary')
            : event.body || '',
          contentType
        );
        if (!parsed) return errorResponse(400, 'Invalid form data', event);

        name = parsed.fields.name;
        age = parseInt(parsed.fields.age, 10);
        traits = parsed.fields.traits ? JSON.parse(parsed.fields.traits) : [];

        if (parsed.fileData) {
          if (!ALLOWED_TYPES.includes(parsed.fileData.type)) {
            return errorResponse(400, 'Invalid file type. Use JPEG, PNG, or WebP', event);
          }
          if (parsed.fileData.data.length > MAX_SIZE) {
            return errorResponse(400, 'File too large. Max 5MB', event);
          }
          const ext = parsed.fileData.type.split('/')[1] === 'jpeg' ? 'jpg' : parsed.fileData.type.split('/')[1];
          const filename = `${uuid()}.${ext}`;
          const uploadPath = path.join(getUploadsDir(), filename);
          fs.writeFileSync(uploadPath, parsed.fileData.data);
          photoPath = `/api/uploads/${filename}`;
        }
      } else {
        const body = JSON.parse(event.body || '{}');
        name = body.name;
        age = body.age;
        traits = body.traits || [];
      }

      if (!name || !age || age < 1 || age > 18) {
        return errorResponse(400, 'Valid name and age (1-18) are required', event);
      }

      const id = uuid();
      const timestamp = now();

      db.prepare(
        `INSERT INTO children (id, user_id, name, age, photo_path, traits, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      ).run(id, auth.userId, name, age, photoPath, JSON.stringify(traits), timestamp, timestamp);

      const child = db.prepare('SELECT * FROM children WHERE id = ?').get(id) as Record<string, unknown>;
      return jsonResponse(
        201,
        { success: true, data: { ...child, traits: JSON.parse(child.traits as string) } },
        {},
        event
      );
    } catch (err) {
      console.error('Create child error:', err);
      return errorResponse(500, 'Internal server error', event);
    }
  }

  return errorResponse(405, 'Method not allowed', event);
};
