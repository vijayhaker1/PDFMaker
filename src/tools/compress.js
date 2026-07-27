// PDFForge — Compress PDF Tool
import { PDFDocument } from 'pdf-lib';
import { readFileAsArrayBuffer } from '../utils/fileUtils.js';

export async function compressPdf(files, options, onProgress) {
  const bytes = await readFileAsArrayBuffer(files[0]);
  const originalSize = bytes.byteLength;

  onProgress(15, 'Loading PDF...');
  const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });

  onProgress(40, 'Compressing...');

  // pdf-lib doesn't have a direct compress API, but re-saving with
  // object stream optimization reduces size. For images, we'd need
  // more complex processing with Canvas API.
  // We re-create to strip unused objects and optimize structure.

  const newPdf = await PDFDocument.create();
  const pages = await newPdf.copyPages(pdf, pdf.getPageIndices());
  pages.forEach(p => newPdf.addPage(p));

  onProgress(75, 'Optimizing...');

  // Copy metadata
  newPdf.setTitle(pdf.getTitle() || '');
  newPdf.setAuthor(pdf.getAuthor() || '');

  const data = await newPdf.save({
    useObjectStreams: true,
    addDefaultPage: false,
  });

  const newSize = data.byteLength;
  const savings = Math.round((1 - newSize / originalSize) * 100);

  onProgress(100, `Done! Reduced by ${Math.max(savings, 0)}%`);

  return {
    data,
    filename: 'compressed.pdf',
  };
}
