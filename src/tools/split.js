// PDFForge — Split PDF Tool
import { PDFDocument } from 'pdf-lib';
import { readFileAsArrayBuffer } from '../utils/fileUtils.js';
import JSZip from 'jszip';

function parseRanges(rangeStr, maxPage) {
  const ranges = [];
  const parts = rangeStr.split(',').map(s => s.trim()).filter(Boolean);
  for (const part of parts) {
    if (part.includes('-')) {
      const [start, end] = part.split('-').map(Number);
      if (start >= 1 && end <= maxPage && start <= end) {
        ranges.push([start, end]);
      }
    } else {
      const n = Number(part);
      if (n >= 1 && n <= maxPage) ranges.push([n, n]);
    }
  }
  return ranges;
}

export async function splitPdf(files, options, onProgress) {
  const bytes = await readFileAsArrayBuffer(files[0]);
  const srcPdf = await PDFDocument.load(bytes);
  const totalPages = srcPdf.getPageCount();

  onProgress(10, 'Analyzing PDF...');

  const zip = new JSZip();
  const mode = options.mode || 'all';

  if (mode === 'all') {
    for (let i = 0; i < totalPages; i++) {
      onProgress(10 + (80 * i / totalPages), `Extracting page ${i + 1} of ${totalPages}...`);
      const newPdf = await PDFDocument.create();
      const [page] = await newPdf.copyPages(srcPdf, [i]);
      newPdf.addPage(page);
      const pdfBytes = await newPdf.save();
      zip.file(`page_${i + 1}.pdf`, pdfBytes);
    }
  } else {
    const ranges = parseRanges(options.ranges || '', totalPages);
    if (ranges.length === 0) throw new Error('Please enter valid page ranges.');
    for (let r = 0; r < ranges.length; r++) {
      const [start, end] = ranges[r];
      onProgress(10 + (80 * r / ranges.length), `Extracting pages ${start}-${end}...`);
      const newPdf = await PDFDocument.create();
      const indices = [];
      for (let i = start - 1; i < end; i++) indices.push(i);
      const pages = await newPdf.copyPages(srcPdf, indices);
      pages.forEach(p => newPdf.addPage(p));
      const pdfBytes = await newPdf.save();
      zip.file(`pages_${start}-${end}.pdf`, pdfBytes);
    }
  }

  onProgress(90, 'Creating ZIP archive...');
  const blob = await zip.generateAsync({ type: 'blob' });
  onProgress(100, 'Done!');

  return { data: blob, filename: 'split_pages.zip', mime: 'application/zip' };
}
