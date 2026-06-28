import type { Handler } from '@netlify/functions';
import fs from 'fs';
import path from 'path';
import { getUploadsDir } from './utils/db.js';
import { handleOptions, errorResponse } from './utils/response.js';

export const handler: Handler = async (event) => {
  const options = handleOptions(event);
  if (options) return options;

  const rawPath = event.rawUrl ? new URL(event.rawUrl).pathname : event.path || '';
  const filename = rawPath.split('/').pop();
  if (!filename || filename.includes('..')) {
    return errorResponse(400, 'Invalid filename');
  }

  const filePath = path.join(getUploadsDir(), filename);
  if (!fs.existsSync(filePath)) {
    return errorResponse(404, 'File not found');
  }

  const ext = path.extname(filename).toLowerCase();
  const mimeTypes: Record<string, string> = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
  };

  const data = fs.readFileSync(filePath);
  return {
    statusCode: 200,
    headers: {
      'Content-Type': mimeTypes[ext] || 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000',
    },
    body: data.toString('base64'),
    isBase64Encoded: true,
  };
};
