// PDFForge — Generic Tool Page
import { getToolById } from '../utils/toolsConfig.js';
import { renderFileUploader } from '../components/FileUploader.js';
import { renderProgressBar, updateProgressBar } from '../components/ProgressBar.js';
import { renderDownloadResult } from '../components/DownloadResult.js';
import { downloadUint8Array, downloadBlob } from '../utils/fileUtils.js';
import { getToolOptions, runTool } from './toolDispatcher.js';

export function renderToolPage(app, toolId) {
  const tool = getToolById(toolId);
  if (!tool) { window.location.hash = '/'; return; }

  let files = [];
  let resultData = null;
  let resultFilename = '';
  let resultMime = 'application/pdf';

  const content = app.querySelector('#page-content');
  content.innerHTML = '';

  const page = document.createElement('div');
  page.className = 'tool-page animate-fade-in';
  page.innerHTML = `
    <div class="container">
      <div class="tool-page-header">
        <a href="#/" class="back-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
          Back to all tools
        </a>
        <h1>${tool.icon} ${tool.name}</h1>
        <p>${tool.desc}</p>
      </div>
      <div class="tool-page-content" id="tool-content"></div>
    </div>
  `;
  content.appendChild(page);

  const toolContent = page.querySelector('#tool-content');
  showUploadState();

  function showUploadState() {
    toolContent.innerHTML = '';
    files = [];
    resultData = null;

    // HTML to PDF has no file upload
    if (tool.id === 'html-to-pdf') {
      showHtmlToPdfInput();
      return;
    }

    const uploader = renderFileUploader(tool.accept, tool.multiple, (f) => { files = f; });
    toolContent.appendChild(uploader);

    // Options panel
    const optionsHtml = getToolOptions(tool.id);
    if (optionsHtml) {
      const panel = document.createElement('div');
      panel.className = 'options-panel';
      panel.innerHTML = `<h3>Options</h3>${optionsHtml}`;
      toolContent.appendChild(panel);
    }

    // Action button
    const actions = document.createElement('div');
    actions.className = 'tool-actions';
    const btn = document.createElement('button');
    btn.className = 'btn-primary';
    btn.id = 'process-btn';
    btn.innerHTML = `${tool.icon} ${tool.name}`;
    btn.addEventListener('click', () => processFiles());
    actions.appendChild(btn);
    toolContent.appendChild(actions);
  }

  function showHtmlToPdfInput() {
    toolContent.innerHTML = `
      <div class="options-panel">
        <h3>Enter HTML Content</h3>
        <div class="option-group">
          <label>Paste your HTML code below</label>
          <textarea class="option-input" id="html-input" rows="12" placeholder="<html>&#10;<body>&#10;  <h1>Hello World</h1>&#10;  <p>Your content here...</p>&#10;</body>&#10;</html>" style="resize:vertical;font-family:monospace;font-size:0.85rem"></textarea>
        </div>
      </div>
      <div class="tool-actions">
        <button class="btn-primary" id="process-btn">🌐 Convert to PDF</button>
      </div>
    `;
    toolContent.querySelector('#process-btn').addEventListener('click', () => processFiles());
  }

  async function processFiles() {
    // Validate
    if (tool.id !== 'html-to-pdf' && files.length === 0) {
      alert('Please select a file first.');
      return;
    }

    // Show progress
    toolContent.innerHTML = '';
    const progress = renderProgressBar(0, 'Processing...');
    toolContent.appendChild(progress);

    try {
      const options = collectOptions();
      const result = await runTool(tool.id, files, options, (pct, msg) => {
        updateProgressBar(progress, pct, msg);
      });

      resultData = result.data;
      resultFilename = result.filename;
      resultMime = result.mime || 'application/pdf';

      // Show result
      toolContent.innerHTML = '';
      toolContent.appendChild(renderDownloadResult(
        resultFilename,
        () => {
          if (resultData instanceof Blob) {
            downloadBlob(resultData, resultFilename);
          } else {
            downloadUint8Array(resultData, resultFilename, resultMime);
          }
        },
        () => showUploadState()
      ));
    } catch (err) {
      console.error(err);
      toolContent.innerHTML = `
        <div class="download-result animate-fade-in">
          <div class="success-icon" style="background:rgba(239,68,68,0.12)">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--accent-red)" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
          </div>
          <h3>Something went wrong</h3>
          <p>${err.message || 'An error occurred while processing your file.'}</p>
          <button class="btn-secondary" id="retry-btn">Try Again</button>
        </div>
      `;
      toolContent.querySelector('#retry-btn').addEventListener('click', () => showUploadState());
    }
  }

  function collectOptions() {
    const opts = {};
    toolContent.querySelectorAll('[data-option]').forEach(el => {
      const key = el.dataset.option;
      if (el.type === 'checkbox') opts[key] = el.checked;
      else opts[key] = el.value;
    });
    // For html-to-pdf, grab the textarea
    const htmlInput = toolContent.querySelector('#html-input');
    if (htmlInput) opts.htmlContent = htmlInput.value;
    return opts;
  }
}
