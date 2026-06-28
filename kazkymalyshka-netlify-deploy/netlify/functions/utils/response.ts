import type { HandlerEvent, HandlerResponse } from '@netlify/functions';
import { verifyToken, extractToken } from './auth.js';
import type { AuthPayload } from './types.js';

const ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:8888',
  process.env.APP_URL,
].filter(Boolean) as string[];

export function corsHeaders(origin?: string): Record<string, string> {
  const allowed = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Credentials': 'true',
  };
}

export function jsonResponse(
  statusCode: number,
  body: unknown,
  headers: Record<string, string> = {},
  event?: HandlerEvent
): HandlerResponse {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders(event?.headers.origin),
      ...headers,
    },
    body: JSON.stringify(body),
  };
}

export function errorResponse(
  statusCode: number,
  message: string,
  event?: HandlerEvent
): HandlerResponse {
  return jsonResponse(statusCode, { success: false, error: message }, {}, event);
}

export function requireAuth(event: HandlerEvent): AuthPayload | HandlerResponse {
  const token = extractToken(
    event.headers.authorization,
    event.headers.cookie
  );
  if (!token) {
    return errorResponse(401, 'Unauthorized', event);
  }
  const payload = verifyToken(token);
  if (!payload) {
    return errorResponse(401, 'Invalid or expired token', event);
  }
  return payload;
}

export function isAuthError(result: AuthPayload | HandlerResponse): result is HandlerResponse {
  return 'statusCode' in result;
}

export function handleOptions(event: HandlerEvent): HandlerResponse | null {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders(event.headers.origin), body: '' };
  }
  return null;
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePassword(password: string): boolean {
  return password.length >= 8;
}

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  userId: string,
  limit: number = 5,
  windowMs: number = 3600000
): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(userId);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(userId, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count++;
  return true;
}
