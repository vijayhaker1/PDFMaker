// PDFForge — Main Entry Point
import { route, startRouter } from './router.js';
import { renderNavbar } from './components/Navbar.js';
import { renderFooter } from './components/Footer.js';
import { renderHome } from './pages/Home.js';
import { renderToolPage } from './pages/ToolPage.js';
import { initializeTheme } from './utils/theme.js';

// Setup app shell
const app = document.getElementById('app');
initializeTheme();

// Navbar
app.appendChild(renderNavbar());

// Page content container
const pageContent = document.createElement('div');
pageContent.id = 'page-content';
pageContent.style.flex = '1';
app.appendChild(pageContent);

// Footer
app.appendChild(renderFooter());

// Register routes
route('/', (appEl) => {
  renderHome(appEl);
});

route('/tool/:id', (appEl, toolId) => {
  renderToolPage(appEl, toolId);
});

// Start
startRouter();
