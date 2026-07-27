// PDFForge — Organize (Reorder) PDF Tool
import { PDFDocument } from 'pdf-lib';
import { readFileAsArrayBuffer } from '../utils/fileUtils.js';

export async function organizePdf(files, options, onProgress) {
  // For now, this simply re-saves the PDF (the drag-and-drop reorder UI
  // would pass a custom page order via options.pageOrder).
  const bytes = await readFileAsArrayBuffer(files[0]);
  const srcPdf = await PDFDocument.load(bytes);
  const totalPages = srcPdf.getPageCount();

  onProgress(20, 'Organizing pages...');

  // Default order = original order
  let order = [];
  if (options.pageOrder && options.pageOrder.length === totalPages) {
    order = options.pageOrder;
  } else {
    for (let i = 0; i < totalPages; i++) order.push(i);
  }

  const newPdf = await PDFDocument.create();
  for (let i = 0; i < order.length; i++) {
    onProgress(20 + (70 * i / order.length), `Reordering page ${i + 1}...`);
    const [page] = await newPdf.copyPages(srcPdf, [order[i]]);
    newPdf.addPage(page);
  }

  onProgress(90, 'Saving...');
  const data = await newPdf.save();
  onProgress(100, 'Done!');

  return { data, filename: 'organized.pdf' };
}
