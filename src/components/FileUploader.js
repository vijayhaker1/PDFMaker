// PDFForge — FileUploader Component
import { formatFileSize } from '../utils/fileUtils.js';

export function renderFileUploader(accept, multiple, onFilesChanged) {
  let files = [];
  const wrapper = document.createElement('div');

  function render() {
    wrapper.innerHTML = '';
    const uploader = document.createElement('div');
    uploader.className = 'file-uploader';
    uploader.id = 'file-uploader';
    uploader.innerHTML = `
      <div class="file-uploader-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="17 8 12 3 7 8"/>
          <line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
      </div>
      <h3>Drop your file${multiple ? 's' : ''} here</h3>
      <p>or click to browse • ${accept === '.pdf' ? 'PDF files' : accept === 'image/*' ? 'JPG, PNG images' : 'Any files'}</p>
      <input type="file" id="file-input" ${accept ? `accept="${accept}"` : ''} ${multiple ? 'multiple' : ''} />
    `;

    const input = uploader.querySelector('#file-input');
    input.addEventListener('change', (e) => {
      addFiles(Array.from(e.target.files));
    });

    uploader.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploader.classList.add('dragover');
    });
    uploader.addEventListener('dragleave', () => {
      uploader.classList.remove('dragover');
    });
    uploader.addEventListener('drop', (e) => {
      e.preventDefault();
      uploader.classList.remove('dragover');
      addFiles(Array.from(e.dataTransfer.files));
    });

    wrapper.appendChild(uploader);

    if (files.length > 0) {
      const list = document.createElement('div');
      list.className = 'file-list';
      files.forEach((file, i) => {
        const item = document.createElement('div');
        item.className = 'file-item animate-fade-in';
        item.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
          </svg>
          <span class="file-item-name">${file.name}</span>
          <span class="file-item-size">${formatFileSize(file.size)}</span>
        `;
        const removeBtn = document.createElement('button');
        removeBtn.className = 'file-item-remove';
        removeBtn.innerHTML = '✕';
        removeBtn.addEventListener('click', () => {
          files.splice(i, 1);
          onFilesChanged(files);
          render();
        });
        item.appendChild(removeBtn);
        list.appendChild(item);
      });
      wrapper.appendChild(list);
    }
  }

  function addFiles(newFiles) {
    if (multiple) {
      files = [...files, ...newFiles];
    } else {
      files = newFiles.slice(0, 1);
    }
    onFilesChanged(files);
    render();
  }

  render();
  return wrapper;
}
