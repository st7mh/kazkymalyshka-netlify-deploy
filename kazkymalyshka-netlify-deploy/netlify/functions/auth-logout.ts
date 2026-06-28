import type { Handler } from '@netlify/functions';
import { clearAuthCookie } from './utils/auth.js';
import { handleOptions, jsonResponse, errorResponse } from './utils/response.js';

export const handler: Handler = async (event) => {
  const options = handleOptions(event);
  if (options) return options;

  if (event.httpMethod !== 'POST') {
    return errorResponse(405, 'Method not allowed', event);
  }

  return jsonResponse(
    200,
    { success: true },
    { 'Set-Cookie': clearAuthCookie() },
    event
  );
};
