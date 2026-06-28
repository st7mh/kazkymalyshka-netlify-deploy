import type { Handler } from '@netlify/functions';
import { v4 as uuid } from 'uuid';
import { getDb, now } from './utils/db.js';
import { generateStory, generateBookImages, generateImage } from './utils/ai.js';
import {
  handleOptions,
  jsonResponse,
  errorResponse,
  requireAuth,
  isAuthError,
  checkRateLimit,
} from './utils/response.js';
import type { Locale } from './utils/types.js';

export const handler: Handler = async (event) => {
  const options = handleOptions(event);
  if (options) return options;

  const auth = requireAuth(event);
  if (isAuthError(auth)) return auth;

  const db = getDb();

  if (event.httpMethod === 'GET') {
    const books = db.prepare(
      'SELECT id, user_id, child_id, title, language, status, cover_image_path, error_message, created_at, updated_at FROM books WHERE user_id = ? ORDER BY created_at DESC'
    ).all(auth.userId);
    return jsonResponse(200, { success: true, data: books }, {}, event);
  }

  if (event.httpMethod === 'POST') {
    try {
      const body = JSON.parse(event.body || '{}');
      const { child_id, language = 'uk' } = body;

      if (!child_id) {
        return errorResponse(400, 'child_id is required', event);
      }

      const user = db.prepare('SELECT tokens FROM users WHERE id = ?').get(auth.userId) as { tokens: number } | undefined;
      if (!user || user.tokens < 1) {
        return errorResponse(402, 'Insufficient tokens. Please purchase more tokens.', event);
      }

      const child = db.prepare(
        'SELECT * FROM children WHERE id = ? AND user_id = ?'
      ).get(child_id, auth.userId) as Record<string, unknown> | undefined;

      if (!child) {
        return errorResponse(404, 'Child not found', event);
      }

      const rateLimit = parseInt(process.env.RATE_LIMIT_GENERATION_PER_HOUR || '5', 10);
      if (!checkRateLimit(auth.userId, rateLimit)) {
        return errorResponse(429, 'Rate limit exceeded. Try again later.', event);
      }

      const bookId = uuid();
      const timestamp = now();
      const traits = JSON.parse(child.traits as string) as string[];

      db.prepare(
        `INSERT INTO books (id, user_id, child_id, title, language, status, pages, created_at, updated_at)
         VALUES (?, ?, ?, '', ?, 'generating', '[]', ?, ?)`
      ).run(bookId, auth.userId, child_id, language, timestamp, timestamp);

      db.prepare('UPDATE users SET tokens = tokens - 1, updated_at = ? WHERE id = ?').run(timestamp, auth.userId);
      db.prepare('INSERT INTO generation_logs (id, user_id, book_id, created_at) VALUES (?, ?, ?, ?)').run(uuid(), auth.userId, bookId, timestamp);

      try {
        const story = await generateStory(
          child.name as string,
          child.age as number,
          traits,
          language as Locale
        );

        const imageResults = await generateBookImages(
          bookId,
          story.pages,
          child.name as string
        );

        const pages = story.pages.map((page, i) => ({
          text: page.text,
          image_prompt: page.image_prompt,
          image_path: imageResults[i]?.image_path || null,
        }));

        const coverPath = await generateImage(
          `Book cover illustration for "${story.title}" featuring ${child.name} as the hero. Children's book cover art, warm watercolor style.`,
          bookId,
          -1
        );

        db.prepare(
          `UPDATE books SET title = ?, status = 'completed', pages = ?, cover_image_path = ?, updated_at = ? WHERE id = ?`
        ).run(story.title, JSON.stringify(pages), coverPath, now(), bookId);
      } catch (genErr) {
        const errMsg = genErr instanceof Error ? genErr.message : 'Generation failed';
        db.prepare(
          `UPDATE books SET status = 'failed', error_message = ?, updated_at = ? WHERE id = ?`
        ).run(errMsg, now(), bookId);
        db.prepare('UPDATE users SET tokens = tokens + 1, updated_at = ? WHERE id = ?').run(now(), auth.userId);
        return errorResponse(500, `Book generation failed: ${errMsg}`, event);
      }

      const book = db.prepare('SELECT * FROM books WHERE id = ?').get(bookId) as Record<string, unknown>;
      return jsonResponse(
        201,
        {
          success: true,
          data: {
            ...book,
            pages: JSON.parse(book.pages as string),
          },
        },
        {},
        event
      );
    } catch (err) {
      console.error('Generate book error:', err);
      return errorResponse(500, 'Internal server error', event);
    }
  }

  return errorResponse(405, 'Method not allowed', event);
};
