// PDFForge — Add Page Numbers Tool
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { readFileAsArrayBuffer } from '../utils/fileUtils.js';

export async function addPageNumbers(files, options, onProgress) {
  const bytes = await readFileAsArrayBuffer(files[0]);
  const pdf = await PDFDocument.load(bytes);
  const totalPages = pdf.getPageCount();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const fontSize = 11;
  const position = options.position || 'bottom-center';
  const startNum = parseInt(options.startNum || '1');
  const format = options.format || 'number';
  const margin = 30;

  onProgress(20, 'Adding page numbers...');

  for (let i = 0; i < totalPages; i++) {
    const page = pdf.getPage(i);
    const { width, height } = page.getSize();
    const num = i + startNum;

    let text;
    switch (format) {
      case 'dash': text = `- ${num} -`; break;
      case 'page-of': text = `Page ${num} of ${totalPages + startNum - 1}`; break;
      default: text = `${num}`;
    }

    const textWidth = font.widthOfTextAtSize(text, fontSize);
    let x, y;

    if (position.startsWith('bottom')) y = margin;
    else y = height - margin;

    if (position.endsWith('left')) x = margin;
    else if (position.endsWith('right')) x = width - margin - textWidth;
    else x = (width - textWidth) / 2;

    page.drawText(text, {
      x, y, size: fontSize, font,
      color: rgb(0.35, 0.35, 0.35),
    });

    onProgress(20 + (70 * (i + 1) / totalPages), `Page ${i + 1} of ${totalPages}...`);
  }

  onProgress(90, 'Saving...');
  const data = await pdf.save();
  onProgress(100, 'Done!');

  return { data, filename: 'numbered.pdf' };
}
