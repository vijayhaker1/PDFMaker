// PDFForge — Merge PDF Tool
import { PDFDocument } from 'pdf-lib';
import { readFileAsArrayBuffer } from '../utils/fileUtils.js';

export async function mergePdf(files, options, onProgress) {
  if (files.length < 2) throw new Error('Please select at least 2 PDF files to merge.');

  onProgress(10, 'Creating merged document...');
  const mergedPdf = await PDFDocument.create();

  for (let i = 0; i < files.length; i++) {
    onProgress(10 + (80 * i / files.length), `Processing file ${i + 1} of ${files.length}...`);
    const bytes = await readFileAsArrayBuffer(files[i]);
    const pdf = await PDFDocument.load(bytes);
    const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    pages.forEach(page => mergedPdf.addPage(page));
  }

  onProgress(90, 'Saving merged PDF...');
  const data = await mergedPdf.save();
  onProgress(100, 'Done!');

  return { data, filename: 'merged.pdf' };
}
