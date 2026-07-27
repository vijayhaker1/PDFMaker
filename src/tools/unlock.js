// PDFForge — Unlock PDF Tool
import { PDFDocument } from 'pdf-lib';
import { readFileAsArrayBuffer } from '../utils/fileUtils.js';

export async function unlockPdf(files, options, onProgress) {
  const password = options.password || '';

  onProgress(20, 'Loading PDF...');
  const bytes = await readFileAsArrayBuffer(files[0]);

  onProgress(50, 'Attempting to unlock...');

  try {
    // pdf-lib can load some password-protected PDFs with ignoreEncryption
    const pdf = await PDFDocument.load(bytes, {
      ignoreEncryption: true,
    });

    onProgress(70, 'Re-saving without encryption...');

    // Re-create PDF without encryption
    const newPdf = await PDFDocument.create();
    const pages = await newPdf.copyPages(pdf, pdf.getPageIndices());
    pages.forEach(p => newPdf.addPage(p));

    // Copy metadata
    newPdf.setTitle(pdf.getTitle() || '');
    newPdf.setAuthor(pdf.getAuthor() || '');

    onProgress(90, 'Saving...');
    const data = await newPdf.save();
    onProgress(100, 'Done!');

    return { data, filename: 'unlocked.pdf' };
  } catch (err) {
    throw new Error('Could not unlock this PDF. The password may be incorrect or the encryption format is not supported.');
  }
}
