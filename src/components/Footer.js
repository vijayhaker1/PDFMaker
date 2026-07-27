// PDFForge — Footer Component
import { CATEGORIES, getToolsByCategory } from '../utils/toolsConfig.js';

export function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <h3>PDF<span class="gradient-text">Forge</span></h3>
          <p>Free online PDF tools that run entirely in your browser. Your files never leave your device — 100% private and secure.</p>
        </div>
        <div class="footer-col" id="footer-tools-1"></div>
        <div class="footer-col" id="footer-tools-2"></div>
        <div class="footer-col">
          <h4>About</h4>
          <a href="#/">Home</a>
          <a href="#/">Privacy — files stay local</a>
          <a href="#/">No sign-up needed</a>
          <a href="#/">100% Free</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} PDFForge. All PDF processing runs locally in your browser.</p>
      </div>
    </div>
  `;

  const col1 = footer.querySelector('#footer-tools-1');
  const col2 = footer.querySelector('#footer-tools-2');
  col1.innerHTML = '<h4>Tools</h4>';
  col2.innerHTML = '<h4>More Tools</h4>';

  const allTools = CATEGORIES.flatMap(c => getToolsByCategory(c.id));
  allTools.forEach((tool, i) => {
    const a = document.createElement('a');
    a.href = `#/tool/${tool.id}`;
    a.textContent = tool.name;
    (i < 7 ? col1 : col2).appendChild(a);
  });

  return footer;
}
