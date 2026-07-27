// PDFForge — JPG to PDF Tool
import { PDFDocument } from 'pdf-lib';
import { readFileAsArrayBuffer } from '../utils/fileUtils.js';

const PAGE_SIZES = {
  a4: { width: 595.28, height: 841.89 },
  letter: { width: 612, height: 792 },
};

export async function jpgToPdf(files, options, onProgress) {
  if (files.length === 0) throw new Error('Please select at least one image.');

  const pdfDoc = await PDFDocument.create();
  const orientation = options.orientation || 'portrait';
  const pageSize = options.pageSize || 'a4';

  for (let i = 0; i < files.length; i++) {
    onProgress(10 + (80 * i / files.length), `Processing image ${i + 1} of ${files.length}...`);

    const imgBytes = await readFileAsArrayBuffer(files[i]);
    const uint8 = new Uint8Array(imgBytes);

    let image;
    const type = files[i].type;
    if (type === 'image/png') {
      image = await pdfDoc.embedPng(uint8);
    } else {
      image = await pdfDoc.embedJpg(uint8);
    }

    let pageW, pageH;
    if (pageSize === 'fit') {
      pageW = image.width;
      pageH = image.height;
    } else {
      const size = PAGE_SIZES[pageSize] || PAGE_SIZES.a4;
      if (orientation === 'landscape') {
        pageW = size.height;
        pageH = size.width;
      } else if (orientation === 'auto') {
        if (image.width > image.height) {
          pageW = size.height;
          pageH = size.width;
        } else {
          pageW = size.width;
          pageH = size.height;
        }
      } else {
        pageW = size.width;
        pageH = size.height;
      }
    }

    const page = pdfDoc.addPage([pageW, pageH]);

    // Scale image to fit page with padding
    const padding = pageSize === 'fit' ? 0 : 20;
    const availW = pageW - 2 * padding;
    const availH = pageH - 2 * padding;
    const scale = Math.min(availW / image.width, availH / image.height);
    const drawW = image.width * scale;
    const drawH = image.height * scale;

    page.drawImage(image, {
      x: (pageW - drawW) / 2,
      y: (pageH - drawH) / 2,
      width: drawW,
      height: drawH,
    });
  }

  onProgress(90, 'Saving PDF...');
  const data = await pdfDoc.save();
  onProgress(100, 'Done!');

  return { data, filename: 'images.pdf' };
}
