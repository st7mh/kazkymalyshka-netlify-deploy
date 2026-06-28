import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';
import type { Book, BookPage } from './types.js';
import { getBooksDir } from './db.js';

function resolveImagePath(imagePath: string | null, bookId: string): string | null {
  if (!imagePath) return null;
  const filename = path.basename(imagePath);
  const localPath = path.join(getBooksDir(), bookId, filename);
  if (fs.existsSync(localPath)) return localPath;
  return null;
}

export async function generateBookPdf(book: Book): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 50;

  // Cover page
  const coverPage = pdfDoc.addPage([pageWidth, pageHeight]);
  const coverImagePath = resolveImagePath(book.cover_image_path, book.id);
  if (coverImagePath) {
    const imageBytes = fs.readFileSync(coverImagePath);
    const image = await pdfDoc.embedPng(imageBytes);
    const imgDims = image.scaleToFit(pageWidth - margin * 2, pageHeight * 0.5);
    coverPage.drawImage(image, {
      x: (pageWidth - imgDims.width) / 2,
      y: pageHeight - margin - imgDims.height - 60,
      width: imgDims.width,
      height: imgDims.height,
    });
  }

  const titleSize = 28;
  const titleWidth = boldFont.widthOfTextAtSize(book.title, titleSize);
  coverPage.drawText(book.title, {
    x: (pageWidth - titleWidth) / 2,
    y: pageHeight / 2 - 40,
    size: titleSize,
    font: boldFont,
    color: rgb(0.2, 0.2, 0.4),
  });

  // Content pages
  for (const page of book.pages as BookPage[]) {
    const pdfPage = pdfDoc.addPage([pageWidth, pageHeight]);

    const imagePath = resolveImagePath(page.image_path, book.id);
    if (imagePath) {
      const imageBytes = fs.readFileSync(imagePath);
      const image = await pdfDoc.embedPng(imageBytes);
      const imgDims = image.scaleToFit(pageWidth - margin * 2, pageHeight * 0.45);
      pdfPage.drawImage(image, {
        x: (pageWidth - imgDims.width) / 2,
        y: pageHeight - margin - imgDims.height,
        width: imgDims.width,
        height: imgDims.height,
      });
    }

    const textY = pageHeight * 0.42;
    const maxWidth = pageWidth - margin * 2;
    const fontSize = 14;
    const lineHeight = fontSize * 1.5;
    const words = page.text.split(' ');
    let line = '';
    let y = textY;

    for (const word of words) {
      const testLine = line ? `${line} ${word}` : word;
      const testWidth = font.widthOfTextAtSize(testLine, fontSize);
      if (testWidth > maxWidth && line) {
        const lineWidth = font.widthOfTextAtSize(line, fontSize);
        pdfPage.drawText(line, {
          x: (pageWidth - lineWidth) / 2,
          y,
          size: fontSize,
          font,
          color: rgb(0.15, 0.15, 0.15),
        });
        line = word;
        y -= lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      const lineWidth = font.widthOfTextAtSize(line, fontSize);
      pdfPage.drawText(line, {
        x: (pageWidth - lineWidth) / 2,
        y,
        size: fontSize,
        font,
        color: rgb(0.15, 0.15, 0.15),
      });
    }
  }

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}
