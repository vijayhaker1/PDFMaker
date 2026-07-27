// PDFForge — Simple Hash Router

const routes = {};
let currentCleanup = null;

export function route(path, handler) {
  routes[path] = handler;
}

export function navigate(path) {
  window.location.hash = path;
}

export function getCurrentRoute() {
  return window.location.hash.slice(1) || '/';
}

export function startRouter() {
  const handleRoute = async () => {
    if (currentCleanup) {
      currentCleanup();
      currentCleanup = null;
    }
    const path = getCurrentRoute();
    const app = document.getElementById('app');

    // Try exact match first
    if (routes[path]) {
      currentCleanup = await routes[path](app) || null;
      return;
    }

    // Try pattern match (e.g. /tool/:id)
    for (const [pattern, handler] of Object.entries(routes)) {
      if (pattern.includes(':')) {
        const regex = new RegExp('^' + pattern.replace(/:([^/]+)/g, '([^/]+)') + '$');
        const match = path.match(regex);
        if (match) {
          currentCleanup = await handler(app, ...match.slice(1)) || null;
          return;
        }
      }
    }

    // 404 fallback
    if (routes['/']) {
      currentCleanup = await routes['/'](app) || null;
    }
  };

  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}
