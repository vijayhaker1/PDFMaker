// PDFForge — Tools Configuration
// Each tool: id, name, description, icon (emoji), category, color, route

export const CATEGORIES = [
  { id: 'organize', label: 'Organize PDF' },
  { id: 'optimize', label: 'Optimize PDF' },
  { id: 'convert', label: 'Convert' },
  { id: 'edit', label: 'Edit PDF' },
  { id: 'security', label: 'PDF Security' },
];

export const TOOLS = [
  // Organize
  { id: 'merge', name: 'Merge PDF', desc: 'Combine multiple PDF files into a single document', icon: '📎', category: 'organize', color: '#8b5cf6', accept: '.pdf', multiple: true },
  { id: 'split', name: 'Split PDF', desc: 'Separate a PDF into individual pages or custom ranges', icon: '✂️', category: 'organize', color: '#6366f1', accept: '.pdf', multiple: false },
  { id: 'remove-pages', name: 'Remove Pages', desc: 'Delete specific pages from your PDF document', icon: '🗑️', category: 'organize', color: '#a78bfa', accept: '.pdf', multiple: false },
  { id: 'rotate', name: 'Rotate PDF', desc: 'Rotate all or specific pages in any direction', icon: '🔄', category: 'organize', color: '#7c3aed', accept: '.pdf', multiple: false },
  { id: 'organize', name: 'Organize PDF', desc: 'Drag and drop to reorder pages in your PDF', icon: '📄', category: 'organize', color: '#818cf8', accept: '.pdf', multiple: false },

  // Optimize
  { id: 'compress', name: 'Compress PDF', desc: 'Reduce file size while preserving visual quality', icon: '🗜️', category: 'optimize', color: '#06b6d4', accept: '.pdf', multiple: false },

  // Convert
  { id: 'jpg-to-pdf', name: 'JPG to PDF', desc: 'Convert JPG or PNG images into a PDF document', icon: '🖼️', category: 'convert', color: '#f59e0b', accept: 'image/*', multiple: true },
  { id: 'pdf-to-jpg', name: 'PDF to JPG', desc: 'Extract each page of your PDF as a JPG image', icon: '📸', category: 'convert', color: '#f97316', accept: '.pdf', multiple: false },
  { id: 'html-to-pdf', name: 'HTML to PDF', desc: 'Convert any webpage URL or HTML code to PDF', icon: '🌐', category: 'convert', color: '#eab308', accept: null, multiple: false },

  // Edit
  { id: 'page-numbers', name: 'Add Page Numbers', desc: 'Insert page numbers with custom position and style', icon: '#️⃣', category: 'edit', color: '#10b981', accept: '.pdf', multiple: false },
  { id: 'watermark', name: 'Add Watermark', desc: 'Stamp text or image watermark on every page', icon: '💧', category: 'edit', color: '#14b8a6', accept: '.pdf', multiple: false },

  // Security
  { id: 'protect', name: 'Protect PDF', desc: 'Encrypt your PDF with a password for security', icon: '🔒', category: 'security', color: '#ec4899', accept: '.pdf', multiple: false },
  { id: 'unlock', name: 'Unlock PDF', desc: 'Remove password protection from a PDF file', icon: '🔓', category: 'security', color: '#f472b6', accept: '.pdf', multiple: false },
];

export function getToolById(id) {
  return TOOLS.find(t => t.id === id);
}

export function getToolsByCategory(catId) {
  return TOOLS.filter(t => t.category === catId);
}
