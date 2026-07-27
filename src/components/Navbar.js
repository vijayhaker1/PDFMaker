// PDFForge — Navbar Component
import { CATEGORIES, getToolsByCategory } from '../utils/toolsConfig.js';
import { toggleTheme } from '../utils/theme.js';

export function renderNavbar() {
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.innerHTML = `
    <div class="container">
      <a href="#/" class="navbar-brand" id="navbar-brand">
        <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
          <defs><linearGradient id="logo-g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#8b5cf6"/><stop offset="100%" stop-color="#06b6d4"/></linearGradient></defs>
          <rect width="64" height="64" rx="14" fill="url(#logo-g)"/>
          <text x="32" y="44" text-anchor="middle" font-family="Inter,sans-serif" font-weight="800" font-size="28" fill="white">PF</text>
        </svg>
        <span>PDF<span class="gradient-text">Forge</span></span>
      </a>
      <div class="navbar-links">
        <div class="navbar-tools-dropdown" id="tools-dropdown">
          <button class="navbar-tools-btn" id="tools-dropdown-btn">
            All Tools
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="dropdown-menu" id="dropdown-menu"></div>
        </div>
        <a href="#/" id="nav-home">Home</a>
      </div>
      <div class="navbar-actions">
        <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Toggle dark mode">
          <span class="theme-toggle-icon">🌙</span>
        </button>
        <button class="navbar-cta" id="nav-cta" onclick="location.hash='/'">Get Started</button>
      </div>
      <button class="mobile-menu-btn" id="mobile-menu-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
    </div>
    <div class="mobile-nav" id="mobile-nav"></div>
  `;

  // Build dropdown
  const dropdownMenu = nav.querySelector('#dropdown-menu');
  CATEGORIES.forEach(cat => {
    const tools = getToolsByCategory(cat.id);
    const catDiv = document.createElement('div');
    catDiv.className = 'dropdown-category';
    catDiv.innerHTML = `<h4>${cat.label}</h4>`;
    tools.forEach(tool => {
      const item = document.createElement('a');
      item.className = 'dropdown-item';
      item.href = `#/tool/${tool.id}`;
      item.innerHTML = `<span class="tool-icon" style="background:${tool.color}22;color:${tool.color}">${tool.icon}</span><span>${tool.name}</span>`;
      item.addEventListener('click', () => {
        nav.querySelector('#tools-dropdown').classList.remove('open');
      });
      catDiv.appendChild(item);
    });
    dropdownMenu.appendChild(catDiv);
  });

  // Build mobile nav
  const mobileNav = nav.querySelector('#mobile-nav');
  CATEGORIES.forEach(cat => {
    const tools = getToolsByCategory(cat.id);
    tools.forEach(tool => {
      const a = document.createElement('a');
      a.href = `#/tool/${tool.id}`;
      a.textContent = tool.name;
      a.addEventListener('click', () => mobileNav.classList.remove('open'));
      mobileNav.appendChild(a);
    });
  });

  // Dropdown toggle
  nav.querySelector('#tools-dropdown-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    nav.querySelector('#tools-dropdown').classList.toggle('open');
  });
  document.addEventListener('click', () => {
    nav.querySelector('#tools-dropdown')?.classList.remove('open');
  });

  // Mobile menu toggle
  nav.querySelector('#mobile-menu-btn').addEventListener('click', () => {
    mobileNav.classList.toggle('open');
  });

  const themeToggle = nav.querySelector('#theme-toggle');
  themeToggle.addEventListener('click', () => {
    const nextTheme = toggleTheme();
    themeToggle.querySelector('.theme-toggle-icon').textContent = nextTheme === 'dark' ? '🌙' : '☀️';
    themeToggle.setAttribute('aria-label', nextTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  });

  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  themeToggle.querySelector('.theme-toggle-icon').textContent = currentTheme === 'dark' ? '🌙' : '☀️';
  themeToggle.setAttribute('aria-label', currentTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');

  return nav;
}
