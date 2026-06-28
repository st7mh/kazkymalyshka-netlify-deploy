import type { Handler } from '@netlify/functions';
import fs from 'fs';
import path from 'path';
import { getDb, getBooksDir } from './utils/db.js';
import { generateBookPdf } from './utils/pdf.js';
import {
  handleOptions,
  jsonResponse,
  errorResponse,
  requireAuth,
  isAuthError,
} from './utils/response.js';
import type { Book, BookPage } from './utils/types.js';

export const handler: Handler = async (event) => {
  const options = handleOptions(event);
  if (options) return options;

  const auth = requireAuth(event);
  if (isAuthError(auth)) return auth;

  const bookId = event.path?.split('/').pop() || event.queryStringParameters?.id;
  if (!bookId) return errorResponse(400, 'Book ID required', event);

  const db = getDb();
  const book = db.prepare(
    'SELECT * FROM books WHERE id = ? AND user_id = ?'
  ).get(bookId, auth.userId) as Record<string, unknown> | undefined;

  if (!book) return errorResponse(404, 'Book not found', event);

  const parsedBook: Book = {
    ...(book as unknown as Book),
    pages: JSON.parse(book.pages as string) as BookPage[],
  };

  if (event.httpMethod === 'GET') {
    const action = event.queryStringParameters?.action;

    if (action === 'pdf') {
      if (parsedBook.status !== 'completed') {
        return errorResponse(400, 'Book is not ready for download', event);
      }
      try {
        const pdfBuffer = await generateBookPdf(parsedBook);
        return {
          statusCode: 200,
          headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename="${parsedBook.title}.pdf"`,
          },
          body: pdfBuffer.toString('base64'),
          isBase64Encoded: true,
        };
      } catch (err) {
        console.error('PDF generation error:', err);
        return errorResponse(500, 'Failed to generate PDF', event);
      }
    }

    return jsonResponse(
      200,
      { success: true, data: parsedBook },
      {},
      event
    );
  }

  if (event.httpMethod === 'DELETE') {
    const booksDir = path.join(getBooksDir(), bookId);
    if (fs.existsSync(booksDir)) {
      fs.rmSync(booksDir, { recursive: true });
    }
    db.prepare('DELETE FROM books WHERE id = ?').run(bookId);
    return jsonResponse(200, { success: true }, {}, event);
  }

  return errorResponse(405, 'Method not allowed', event);
};
