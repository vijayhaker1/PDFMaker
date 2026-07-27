// PDFForge — Rotate PDF Tool
import { PDFDocument, degrees } from 'pdf-lib';
import { readFileAsArrayBuffer } from '../utils/fileUtils.js';

function parsePageList(str, maxPage) {
  if (!str || str.trim() === '') return null; // null = all pages
  const pages = new Set();
  const parts = str.split(',').map(s => s.trim()).filter(Boolean);
  for (const part of parts) {
    if (part.includes('-')) {
      const [start, end] = part.split('-').map(Number);
      for (let i = start; i <= end && i <= maxPage; i++) {
        if (i >= 1) pages.add(i);
      }
    } else {
      const n = Number(part);
      if (n >= 1 && n <= maxPage) pages.add(n);
    }
  }
  return pages;
}

export async function rotatePdf(files, options, onProgress) {
  const bytes = await readFileAsArrayBuffer(files[0]);
  const pdf = await PDFDocument.load(bytes);
  const totalPages = pdf.getPageCount();
  const angle = parseInt(options.angle || '90');
  const pageSet = parsePageList(options.pages, totalPages);

  onProgress(20, 'Rotating pages...');

  for (let i = 0; i < totalPages; i++) {
    if (pageSet === null || pageSet.has(i + 1)) {
      const page = pdf.getPage(i);
      const currentRotation = page.getRotation().angle;
      page.setRotation(degrees(currentRotation + angle));
    }
    onProgress(20 + (70 * (i + 1) / totalPages), `Rotating page ${i + 1}...`);
  }

  onProgress(90, 'Saving...');
  const data = await pdf.save();
  onProgress(100, 'Done!');

  return { data, filename: 'rotated.pdf' };
}
