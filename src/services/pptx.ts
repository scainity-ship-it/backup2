
'use server';

/**
 * @fileoverview A service for creating PPTX documents.
 */

import pptxgen from 'pptxgenjs';

/**
 * Creates a PPTX document from a title and content.
 * @param title The title of the presentation.
 * @param content The main content of the presentation, formatted in Markdown.
 * @returns A promise that resolves to the PPTX file as a data URI.
 */
export async function createPptx(title: string, content: string): Promise<string> {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_WIDE';

  // Title Slide
  const titleSlide = pptx.addSlide();
  titleSlide.addText(title, {
    x: 0.5,
    y: 1.5,
    w: '90%',
    h: 1,
    align: 'center',
    fontSize: 48,
    bold: true,
  });

  // Content Slides
  const lines = content.split('\n').filter(line => line.trim() !== '');
  let currentSlide = pptx.addSlide();
  let y = 0.5;

  for (const line of lines) {
    if (y > 5) { // Check if slide is full
        currentSlide = pptx.addSlide();
        y = 0.5;
    }
    
    if (line.startsWith('# ')) {
        // New slide for each main heading
        if(y > 0.5) { // don't create an empty slide
            currentSlide = pptx.addSlide();
        }
        y = 0.5;
        currentSlide.addText(line.substring(2), { x: 0.5, y, w: '90%', h: 0.75, fontSize: 32, bold: true });
        y += 1.0;
    } else if (line.startsWith('## ')) {
        currentSlide.addText(line.substring(3), { x: 0.5, y, w: '90%', h: 0.5, fontSize: 24, bold: true });
        y += 0.7;
    } else if (line.startsWith('* ')) {
        currentSlide.addText(line.substring(2), { x: 0.75, y, w: '85%', h: 0.4, fontSize: 18, bullet: true });
        y += 0.5;
    } else {
        currentSlide.addText(line, { x: 0.5, y, w: '90%', h: 0.4, fontSize: 18 });
        y += 0.5;
    }
  }

  const base64 = await pptx.write('base64') as string;
  return `data:application/vnd.openxmlformats-officedocument.presentationml.presentation;base64,${base64}`;
}