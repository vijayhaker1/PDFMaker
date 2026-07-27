// PDFForge — ProgressBar Component

export function renderProgressBar(percent = 0, statusText = 'Processing...') {
  const container = document.createElement('div');
  container.className = 'progress-container animate-fade-in';
  container.innerHTML = `
    <div class="progress-bar-track">
      <div class="progress-bar-fill" style="width:${percent}%"></div>
    </div>
    <div class="progress-text">
      <span>${statusText}</span>
      <span>${Math.round(percent)}%</span>
    </div>
  `;
  return container;
}

export function updateProgressBar(container, percent, statusText) {
  const fill = container.querySelector('.progress-bar-fill');
  const texts = container.querySelectorAll('.progress-text span');
  if (fill) fill.style.width = percent + '%';
  if (texts[0] && statusText) texts[0].textContent = statusText;
  if (texts[1]) texts[1].textContent = Math.round(percent) + '%';
}
