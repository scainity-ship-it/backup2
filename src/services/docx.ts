
'use server';

/**
 * @fileoverview A service for creating DOCX documents.
 */

import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';

/**
 * Creates a DOCX document from a title and content.
 * @param title The title of the document.
 * @param content The main content of the document, formatted in Markdown.
 * @returns A promise that resolves to the DOCX file as a data URI.
 */
export async function createDocx(title: string, content: string): Promise<string> {
  const children: (Paragraph)[] = [
    new Paragraph({
      heading: HeadingLevel.TITLE,
      children: [new TextRun(title)],
      alignment: 'center' as any,
    }),
  ];

  const lines = content.split('\n');
  for (const line of lines) {
    if (line.startsWith('# ')) {
      children.push(new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun(line.substring(2))],
      }));
    } else if (line.startsWith('## ')) {
      children.push(new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun(line.substring(3))],
      }));
    } else if (line.startsWith('* ')) {
      children.push(new Paragraph({
        bullet: { level: 0 },
        children: [new TextRun(line.substring(2))],
      }));
    } else {
      children.push(new Paragraph({
        children: [new TextRun(line)],
      }));
    }
  }

  const doc = new Document({
    sections: [{
      properties: {},
      children,
    }],
  });

  const buffer = await Packer.toBuffer(doc);
  const base64 = buffer.toString('base64');
  return `data:application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,${base64}`;
}
