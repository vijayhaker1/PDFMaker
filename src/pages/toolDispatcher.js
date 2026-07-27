// PDFForge — Tool Dispatcher
// Maps tool IDs to their options panels and processing functions

import { mergePdf } from '../tools/merge.js';
import { splitPdf } from '../tools/split.js';
import { removePages } from '../tools/removePages.js';
import { rotatePdf } from '../tools/rotate.js';
import { organizePdf } from '../tools/organize.js';
import { compressPdf } from '../tools/compress.js';
import { jpgToPdf } from '../tools/jpgToPdf.js';
import { pdfToJpg } from '../tools/pdfToJpg.js';
import { htmlToPdf } from '../tools/htmlToPdf.js';
import { addPageNumbers } from '../tools/addPageNumbers.js';
import { addWatermark } from '../tools/addWatermark.js';
import { protectPdf } from '../tools/protect.js';
import { unlockPdf } from '../tools/unlock.js';

export function getToolOptions(toolId) {
  switch (toolId) {
    case 'merge':
      return null; // No extra options needed

    case 'split':
      return `
        <div class="option-group">
          <label>Split mode</label>
          <select class="option-select" data-option="mode">
            <option value="all">Extract every page as separate PDF</option>
            <option value="ranges">Split by page ranges</option>
          </select>
        </div>
        <div class="option-group">
          <label>Page ranges (e.g. 1-3, 5, 7-10)</label>
          <input class="option-input" data-option="ranges" placeholder="1-3, 5, 7-10" />
        </div>`;

    case 'remove-pages':
      return `
        <div class="option-group">
          <label>Pages to remove (e.g. 1, 3, 5-7)</label>
          <input class="option-input" data-option="pages" placeholder="1, 3, 5-7" />
        </div>`;

    case 'rotate':
      return `
        <div class="option-row">
          <div class="option-group">
            <label>Rotation angle</label>
            <select class="option-select" data-option="angle">
              <option value="90">90° clockwise</option>
              <option value="180">180°</option>
              <option value="270">270° clockwise (90° counter-clockwise)</option>
            </select>
          </div>
          <div class="option-group">
            <label>Apply to pages</label>
            <input class="option-input" data-option="pages" placeholder="All pages (or e.g. 1, 3-5)" />
          </div>
        </div>`;

    case 'organize':
      return null;

    case 'compress':
      return `
        <div class="option-group">
          <label>Compression level</label>
          <select class="option-select" data-option="level">
            <option value="recommended">Recommended (balanced)</option>
            <option value="less">Less compression (higher quality)</option>
            <option value="extreme">Extreme compression (smallest size)</option>
          </select>
        </div>`;

    case 'jpg-to-pdf':
      return `
        <div class="option-row">
          <div class="option-group">
            <label>Page orientation</label>
            <select class="option-select" data-option="orientation">
              <option value="portrait">Portrait</option>
              <option value="landscape">Landscape</option>
              <option value="auto">Auto (fit image)</option>
            </select>
          </div>
          <div class="option-group">
            <label>Page size</label>
            <select class="option-select" data-option="pageSize">
              <option value="a4">A4</option>
              <option value="letter">US Letter</option>
              <option value="fit">Fit to image</option>
            </select>
          </div>
        </div>`;

    case 'pdf-to-jpg':
      return `
        <div class="option-group">
          <label>Image quality</label>
          <select class="option-select" data-option="quality">
            <option value="high">High (300 DPI)</option>
            <option value="medium">Medium (150 DPI)</option>
            <option value="low">Low (72 DPI)</option>
          </select>
        </div>`;

    case 'page-numbers':
      return `
        <div class="option-row">
          <div class="option-group">
            <label>Position</label>
            <select class="option-select" data-option="position">
              <option value="bottom-center">Bottom Center</option>
              <option value="bottom-left">Bottom Left</option>
              <option value="bottom-right">Bottom Right</option>
              <option value="top-center">Top Center</option>
              <option value="top-left">Top Left</option>
              <option value="top-right">Top Right</option>
            </select>
          </div>
          <div class="option-group">
            <label>Starting number</label>
            <input class="option-input" data-option="startNum" type="number" value="1" min="1" />
          </div>
        </div>
        <div class="option-group">
          <label>Format</label>
          <select class="option-select" data-option="format">
            <option value="number">1, 2, 3...</option>
            <option value="dash">- 1 -, - 2 -...</option>
            <option value="page-of">Page 1 of N</option>
          </select>
        </div>`;

    case 'watermark':
      return `
        <div class="option-group">
          <label>Watermark text</label>
          <input class="option-input" data-option="text" placeholder="CONFIDENTIAL" />
        </div>
        <div class="option-row">
          <div class="option-group">
            <label>Font size</label>
            <input class="option-input" data-option="fontSize" type="number" value="48" min="8" max="200" />
          </div>
          <div class="option-group">
            <label>Opacity (%)</label>
            <input class="option-input" data-option="opacity" type="number" value="30" min="5" max="100" />
          </div>
          <div class="option-group">
            <label>Rotation (degrees)</label>
            <input class="option-input" data-option="rotation" type="number" value="45" min="0" max="360" />
          </div>
        </div>`;

    case 'protect':
      return `
        <div class="option-group">
          <label>Password</label>
          <input class="option-input" data-option="password" type="password" placeholder="Enter password" />
        </div>
        <div class="option-group">
          <label>Confirm password</label>
          <input class="option-input" data-option="confirmPassword" type="password" placeholder="Confirm password" />
        </div>`;

    case 'unlock':
      return `
        <div class="option-group">
          <label>Password</label>
          <input class="option-input" data-option="password" type="password" placeholder="Enter the PDF password" />
        </div>`;

    default:
      return null;
  }
}

export async function runTool(toolId, files, options, onProgress) {
  switch (toolId) {
    case 'merge': return await mergePdf(files, options, onProgress);
    case 'split': return await splitPdf(files, options, onProgress);
    case 'remove-pages': return await removePages(files, options, onProgress);
    case 'rotate': return await rotatePdf(files, options, onProgress);
    case 'organize': return await organizePdf(files, options, onProgress);
    case 'compress': return await compressPdf(files, options, onProgress);
    case 'jpg-to-pdf': return await jpgToPdf(files, options, onProgress);
    case 'pdf-to-jpg': return await pdfToJpg(files, options, onProgress);
    case 'html-to-pdf': return await htmlToPdf(files, options, onProgress);
    case 'page-numbers': return await addPageNumbers(files, options, onProgress);
    case 'watermark': return await addWatermark(files, options, onProgress);
    case 'protect': return await protectPdf(files, options, onProgress);
    case 'unlock': return await unlockPdf(files, options, onProgress);
    default: throw new Error('Unknown tool: ' + toolId);
  }
}
