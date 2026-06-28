import type { Handler } from '@netlify/functions';
import fs from 'fs';
import path from 'path';
import { getBooksDir } from './utils/db.js';
import { handleOptions, errorResponse } from './utils/response.js';

export const handler: Handler = async (event) => {
  const options = handleOptions(event);
  if (options) return options;

  const rawPath = event.rawUrl ? new URL(event.rawUrl).pathname : event.path || '';
  const parts = rawPath.split('/').filter(Boolean);
  const imagesIdx = parts.indexOf('images');
  const bookId = imagesIdx > 0 ? parts[imagesIdx - 1] : '';
  const filename = imagesIdx >= 0 ? parts[imagesIdx + 1] : '';

  if (!bookId || !filename) {
    return errorResponse(400, 'Invalid path');
  }

  const filePath = path.join(getBooksDir(), bookId, filename);
  if (!fs.existsSync(filePath)) {
    return errorResponse(404, 'Image not found');
  }

  const data = fs.readFileSync(filePath);
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000',
    },
    body: data.toString('base64'),
    isBase64Encoded: true,
  };
};
