/* ============================================
   ROUTER MODULE
   Client-Side Routing System
   ============================================ */

import { pages } from './pages.js';

export class Router {
    constructor() {
        this.currentRoute = '/';
        this.routes = this.initializeRoutes();
    }

    initializeRoutes() {
        return {
            '/': 'landing',
            '/explore': 'explore',
            '/property/:id': 'property-detail',
            '/smart-home': 'smart-home',
            '/tenant-portal': 'tenant-portal',
            '/landlord-analytics': 'landlord-analytics',
            '/investment-dashboard': 'investment-dashboard',
            '/community': 'community',
            '/ai-assistant': 'ai-assistant',
            '/admin': 'admin'
        };
    }

    init() {
        // Handle popstate for back/forward buttons
        window.addEventListener('popstate', (e) => {
            this.handleRouteChange(e.state?.route || '/');
        });

        // Handle internal link clicks (with event delegation)
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href]');
            if (link && !link.target && link.hostname === window.location.hostname) {
                e.preventDefault();
                
                // Handle /index.html redirects
                let href = link.href.replace(window.location.origin, '');
                if (href === '/index.html' || href.endsWith('/index.html')) {
                    href = '/';
                }
                
                this.navigate(href);
            }
        });
    }

    navigate(path) {
        // Remove base URL if present
        path = path.replace(window.location.origin, '');
        alert(path)
        if (path === this.currentRoute) return;

        this.currentRoute = path;
        this.handleRouteChange(path);
        
        // Update browser history
        window.history.pushState({ route: path }, '', path);
    }

    handleRouteChange(path) {
        console.log(`[Router] Navigating to ${path}`);
        
        const root = document.getElementById('root');
        if (!root) return;

        // Find matching route
        const route = this.matchRoute(path);
        
        if (!route) {
            root.innerHTML = this.renderNotFound();
            return;
        }

        // Render the page
        const pageModule = pages[route];
        if (pageModule && typeof pageModule.render === 'function') {
            const content = pageModule.render();
            root.innerHTML = content;
            
            // Call post-render hook if exists
            if (pageModule.afterRender && typeof pageModule.afterRender === 'function') {
                pageModule.afterRender();
            }
        } else {
            root.innerHTML = this.renderNotFound();
        }

        // Smooth scroll to top
        window.scrollTo(0, 0);
    }

    matchRoute(path) {
        // Exact match
        if (this.routes[path]) {
            return this.routes[path];
        }

        // Parameter match
        for (const [routePattern, pageName] of Object.entries(this.routes)) {
            if (routePattern.includes(':')) {
                const regex = this.patternToRegex(routePattern);
                if (regex.test(path)) {
                    return pageName;
                }
            }
        }

        return null;
    }

    patternToRegex(pattern) {
        const regexPattern = pattern
            .replace(/\//g, '\\/')
            .replace(/:[^\\/]+/g, '[^\\/]+');
        return new RegExp(`^${regexPattern}$`);
    }

    getRouteParams(path) {
        for (const [routePattern, _] of Object.entries(this.routes)) {
            if (routePattern.includes(':')) {
                const keys = (routePattern.match(/:[^\\/]+/g) || []).map(k => k.slice(1));
                const regex = this.patternToRegex(routePattern);
                const matches = path.match(regex);
                
                if (matches) {
                    const params = {};
                    keys.forEach((key, index) => {
                        params[key] = matches[index + 1];
                    });
                    return params;
                }
            }
        }
        return {};
    }

    renderNotFound() {
        return `
            <div class="container py-5">
                <div class="text-center mt-5 pt-5">
                    <h1 class="mb-3">404</h1>
                    <h2 class="mb-3">Page Not Found</h2>
                    <p class="mb-4">The page you&apos;re looking for doesn&apos;t exist.</p>
                    <a href="/" class="btn btn-primary">Go Home</a>
                </div>
            </div>
        `;
    }
}
