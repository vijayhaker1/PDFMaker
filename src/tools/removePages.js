// PDFForge — Remove Pages Tool
import { PDFDocument } from 'pdf-lib';
import { readFileAsArrayBuffer } from '../utils/fileUtils.js';

function parsePageList(str, maxPage) {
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

export async function removePages(files, options, onProgress) {
  const bytes = await readFileAsArrayBuffer(files[0]);
  const srcPdf = await PDFDocument.load(bytes);
  const totalPages = srcPdf.getPageCount();

  const pagesToRemove = parsePageList(options.pages || '', totalPages);
  if (pagesToRemove.size === 0) throw new Error('Please specify which pages to remove.');
  if (pagesToRemove.size >= totalPages) throw new Error('Cannot remove all pages.');

  onProgress(20, 'Removing pages...');

  const newPdf = await PDFDocument.create();
  const keepIndices = [];
  for (let i = 0; i < totalPages; i++) {
    if (!pagesToRemove.has(i + 1)) keepIndices.push(i);
  }

  onProgress(50, 'Copying remaining pages...');
  const pages = await newPdf.copyPages(srcPdf, keepIndices);
  pages.forEach(p => newPdf.addPage(p));

  onProgress(90, 'Saving...');
  const data = await newPdf.save();
  onProgress(100, 'Done!');

  return { data, filename: 'pages_removed.pdf' };
}
