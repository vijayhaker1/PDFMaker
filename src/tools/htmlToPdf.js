// PDFForge — HTML to PDF Tool
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export async function htmlToPdf(files, options, onProgress) {
  const htmlContent = options.htmlContent || '';
  if (!htmlContent.trim()) throw new Error('Please enter some HTML content.');

  onProgress(20, 'Parsing HTML...');

  // Create a PDF from the HTML text content
  // We strip HTML tags and render the text content as a simple PDF
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = htmlContent;
  const textContent = tempDiv.textContent || tempDiv.innerText || '';

  onProgress(40, 'Generating PDF...');

  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontSize = 12;
  const lineHeight = fontSize * 1.5;
  const margin = 50;
  const pageW = 595.28;
  const pageH = 841.89;
  const maxLineWidth = pageW - 2 * margin;

  // Split text into lines that fit the page width
  const words = textContent.split(/\s+/);
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? currentLine + ' ' + word : word;
    const width = font.widthOfTextAtSize(testLine, fontSize);
    if (width > maxLineWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);

  // Render lines to pages
  let page = pdfDoc.addPage([pageW, pageH]);
  let y = pageH - margin;
  let pageCount = 1;

  for (let i = 0; i < lines.length; i++) {
    if (y < margin + lineHeight) {
      page = pdfDoc.addPage([pageW, pageH]);
      y = pageH - margin;
      pageCount++;
    }

    page.drawText(lines[i], {
      x: margin,
      y,
      size: fontSize,
      font,
      color: rgb(0, 0, 0),
    });
    y -= lineHeight;

    onProgress(40 + (50 * i / lines.length), `Rendering page ${pageCount}...`);
  }

  onProgress(95, 'Saving...');
  const data = await pdfDoc.save();
  onProgress(100, 'Done!');

  return { data, filename: 'html_document.pdf' };
}
