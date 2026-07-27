// PDFForge — Add Watermark Tool
import { PDFDocument, rgb, StandardFonts, degrees } from 'pdf-lib';
import { readFileAsArrayBuffer } from '../utils/fileUtils.js';

export async function addWatermark(files, options, onProgress) {
  const text = options.text || 'WATERMARK';
  if (!text.trim()) throw new Error('Please enter watermark text.');

  const bytes = await readFileAsArrayBuffer(files[0]);
  const pdf = await PDFDocument.load(bytes);
  const totalPages = pdf.getPageCount();
  const font = await pdf.embedFont(StandardFonts.HelveticaBold);
  const fontSize = parseInt(options.fontSize || '48');
  const opacity = (parseInt(options.opacity || '30')) / 100;
  const rotation = parseInt(options.rotation || '45');

  onProgress(20, 'Adding watermark...');

  for (let i = 0; i < totalPages; i++) {
    const page = pdf.getPage(i);
    const { width, height } = page.getSize();
    const textWidth = font.widthOfTextAtSize(text, fontSize);

    page.drawText(text, {
      x: (width - textWidth) / 2,
      y: height / 2,
      size: fontSize,
      font,
      color: rgb(0.6, 0.6, 0.6),
      opacity,
      rotate: degrees(rotation),
    });

    onProgress(20 + (70 * (i + 1) / totalPages), `Page ${i + 1} of ${totalPages}...`);
  }

  onProgress(90, 'Saving...');
  const data = await pdf.save();
  onProgress(100, 'Done!');

  return { data, filename: 'watermarked.pdf' };
}
