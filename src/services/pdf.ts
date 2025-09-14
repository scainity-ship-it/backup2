
'use server';

/**
 * @fileoverview A service for creating PDF documents.
 */

import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

/**
 * Creates a PDF document from a title and content.
 * @param title The title of the document.
 * @param content The main content of the document, formatted in Markdown.
 * @returns A promise that resolves to the PDF file as a data URI.
 */
export async function createPdf(title: string, content: string): Promise<string> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage();
  const { width, height } = page.getSize();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const margin = 50;
  let y = height - margin;

  // Title
  page.drawText(title, {
    x: margin,
    y,
    font: boldFont,
    size: 24,
    color: rgb(0, 0, 0),
  });
  y -= 40;

  // Content
  const lines = content.split('\n');
  for (const line of lines) {
    // Simple Markdown parsing for headers and bold text
    if (line.startsWith('# ')) {
        page.drawText(line.substring(2), { x: margin, y, font: boldFont, size: 18 });
        y -= 25;
    } else if (line.startsWith('## ')) {
        page.drawText(line.substring(3), { x: margin, y, font: boldFont, size: 16 });
        y -= 20;
    } else if (line.startsWith('* ')) {
        page.drawText(`• ${line.substring(2)}`, { x: margin + 10, y, font, size: 12 });
        y -= 15;
    } 
    else {
        // Handle word wrapping for long lines
        const words = line.split(' ');
        let currentLine = '';
        for (const word of words) {
            const testLine = currentLine.length > 0 ? `${currentLine} ${word}` : word;
            const textWidth = font.widthOfTextAtSize(testLine, 12);
            if (textWidth < width - 2 * margin) {
                currentLine = testLine;
            } else {
                page.drawText(currentLine, { x: margin, y, font, size: 12, color: rgb(0.1, 0.1, 0.1) });
                y -= 15;
                currentLine = word;
            }
        }
        page.drawText(currentLine, { x: margin, y, font, size: 12, color: rgb(0.1, 0.1, 0.1) });
        y -= 15;
    }

    if (y < margin) {
      const newPage = pdfDoc.addPage();
      y = newPage.getHeight() - margin;
    }
  }

  const pdfBytes = await pdfDoc.save();
  const pdfBase64 = Buffer.from(pdfBytes).toString('base64');
  return `data:application/pdf;base64,${pdfBase64}`;
}