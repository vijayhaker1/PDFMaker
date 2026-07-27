// PDFForge — DownloadResult Component

export function renderDownloadResult(filename, onDownload, onStartOver) {
  const container = document.createElement('div');
  container.className = 'download-result animate-fade-in-up';
  container.innerHTML = `
    <div class="success-icon">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    </div>
    <h3>Your file is ready!</h3>
    <p>${filename}</p>
    <div style="display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap">
      <button class="btn-success" id="download-btn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        Download
      </button>
      <button class="btn-secondary" id="start-over-btn">Start Over</button>
    </div>
  `;

  container.querySelector('#download-btn').addEventListener('click', onDownload);
  container.querySelector('#start-over-btn').addEventListener('click', onStartOver);
  return container;
}
