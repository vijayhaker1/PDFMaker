// PDFForge — PDF to JPG Tool
import * as pdfjsLib from 'pdfjs-dist';
import JSZip from 'jszip';
import { readFileAsArrayBuffer } from '../utils/fileUtils.js';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.mjs',
  import.meta.url
).toString();

const QUALITY_MAP = { high: 2.5, medium: 1.5, low: 0.75 };

export async function pdfToJpg(files, options, onProgress) {
  const bytes = await readFileAsArrayBuffer(files[0]);
  const loadingTask = pdfjsLib.getDocument({ data: bytes });
  const pdf = await loadingTask.promise;
  const totalPages = pdf.numPages;
  const scale = QUALITY_MAP[options.quality || 'high'];

  onProgress(10, 'Converting pages to images...');

  const zip = new JSZip();

  for (let i = 1; i <= totalPages; i++) {
    onProgress(10 + (80 * i / totalPages), `Converting page ${i} of ${totalPages}...`);

    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext('2d');
    await page.render({ canvasContext: ctx, viewport }).promise;

    // Convert canvas to JPEG blob
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.92));
    const arrayBuf = await blob.arrayBuffer();
    zip.file(`page_${i}.jpg`, arrayBuf);
  }

  onProgress(90, 'Creating ZIP archive...');
  const zipBlob = await zip.generateAsync({ type: 'blob' });
  onProgress(100, 'Done!');

  return { data: zipBlob, filename: 'pdf_images.zip', mime: 'application/zip' };
}
