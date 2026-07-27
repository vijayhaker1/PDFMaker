// PDFForge — Home Page
import { CATEGORIES, getToolsByCategory } from '../utils/toolsConfig.js';
import { renderToolCard } from '../components/ToolCard.js';

export function renderHome(app) {
  const main = document.createElement('main');

  // Hero
  const hero = document.createElement('section');
  hero.className = 'hero';
  hero.innerHTML = `
    <div class="container">
      <div class="hero-badge animate-fade-in">🔒 100% Private — Files never leave your browser</div>
      <h1 class="animate-fade-in-up">Every PDF tool you need,<br><span class="gradient-text">right in your browser</span></h1>
      <p class="subtitle animate-fade-in-up stagger-2">Merge, split, compress, convert, and edit PDF files with ease. All processing happens locally — your documents stay private and secure.</p>
      <div class="hero-cta animate-fade-in-up stagger-3">
        <a href="#/tool/merge" class="btn-primary">Start with Merge PDF</a>
        <a href="#tools-grid" class="btn-secondary">Browse All Tools</a>
      </div>
    </div>
  `;
  main.appendChild(hero);

  // Tools Grid
  const toolsSection = document.createElement('section');
  toolsSection.className = 'tools-section';
  toolsSection.id = 'tools-grid';
  toolsSection.innerHTML = `
    <div class="container">
      <div class="tools-section-header">
        <h2>All PDF Tools</h2>
        <p>Select a tool to get started — it's free and requires no sign-up</p>
      </div>
      <div id="tools-container"></div>
    </div>
  `;

  const toolsContainer = toolsSection.querySelector('#tools-container');
  let cardIndex = 0;
  CATEGORIES.forEach(cat => {
    const tools = getToolsByCategory(cat.id);
    if (tools.length === 0) return;
    const label = document.createElement('div');
    label.className = 'category-label';
    label.textContent = cat.label;
    toolsContainer.appendChild(label);
    const grid = document.createElement('div');
    grid.className = 'tools-grid';
    tools.forEach(tool => {
      grid.appendChild(renderToolCard(tool, cardIndex++));
    });
    toolsContainer.appendChild(grid);
  });
  main.appendChild(toolsSection);

  // Features
  const features = document.createElement('section');
  features.className = 'features-section';
  features.innerHTML = `
    <div class="container">
      <div class="features-grid">
        <div class="feature-card animate-fade-in-up">
          <div class="feature-icon" style="background:rgba(139,92,246,0.12)">🔒</div>
          <h3>100% Private</h3>
          <p>All processing happens in your browser. Your files never get uploaded to any server.</p>
        </div>
        <div class="feature-card animate-fade-in-up stagger-2">
          <div class="feature-icon" style="background:rgba(6,182,212,0.12)">⚡</div>
          <h3>Lightning Fast</h3>
          <p>No waiting for uploads or downloads. Everything processes instantly on your device.</p>
        </div>
        <div class="feature-card animate-fade-in-up stagger-4">
          <div class="feature-icon" style="background:rgba(16,185,129,0.12)">🆓</div>
          <h3>Completely Free</h3>
          <p>No sign-up, no limits, no watermarks. Use all tools as much as you want.</p>
        </div>
      </div>
    </div>
  `;
  main.appendChild(features);

  // Inject into content area (between navbar and footer)
  const content = app.querySelector('#page-content');
  content.innerHTML = '';
  content.appendChild(main);
}
