/* ============================================
   MAIN APPLICATION FILE
   Entry Point for ESTATIQ
   ============================================ */

import { Storage } from './storage.js';
import { mockData } from './data.js';

class EstatiQ {
    constructor() {
        this.storage = new Storage();
        this.mockData = mockData;
        this.currentUser = this.storage.getUser();
        this.init();
        // Optional: prevent duplicate style injection
        this.notificationStyleAdded = false;
    }

    init() {
        console.log('[ESTATIQ] Initializing application...');

        this.initTheme();
        this.setupEventListeners();
        this.initAuthStatus();
        this.initPageFeatures();

        console.log('[ESTATIQ] Application initialized successfully');
    }

    initTheme() {
        const savedTheme = this.storage.get('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const shouldBeDark = savedTheme === 'dark' || (!savedTheme && prefersDark);

        if (shouldBeDark) {
            document.documentElement.classList.add('dark-mode');
        }
    }

    showNotification(message, type = 'success') {

        // Inject styles once
        if (!this.notificationStyleAdded) {
            const style = document.createElement('style');

            style.innerHTML = `
                .floating-notification-container{
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    z-index: 9999;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                .floating-notification{
                    min-width: 280px;
                    max-width: 350px;
                    padding: 14px 18px;
                    border-radius: 10px;
                    color: #fff;
                    font-family: Arial, sans-serif;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
                    transform: translateX(120%);
                    opacity: 0;
                    transition: all 0.4s ease;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }

                .floating-notification.show{
                    transform: translateX(0);
                    opacity: 1;
                }

                .floating-notification.success{
                    background: #198754;
                }

                .floating-notification.error{
                    background: #dc3545;
                }

                .floating-notification.warning{
                    background: #ffc107;
                    color: #000;
                }

                .floating-notification.info{
                    background: #0dcaf0;
                    color: #000;
                }
            `;

            document.head.appendChild(style);
            this.notificationStyleAdded = true;
        }

        // Create notification container if it doesn't exist
        let container = document.querySelector('.floating-notification-container');

        if (!container) {
            container = document.createElement('div');
            container.className = 'floating-notification-container';
            document.body.appendChild(container);
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `floating-notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
        `;

        container.appendChild(notification);

        // Small delay for animation trigger
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        // Auto remove after 4 seconds
        setTimeout(() => {

            notification.classList.remove('show');

            // Wait for slide-out animation
            setTimeout(() => {
                notification.remove();
            }, 400);

        }, 4000);
    }

    showModal(content, title = '') {
        // Remove existing modal
        this.closeModal();

        const modalHTML = `
            <div class="modal-overlay" id="modalOverlay">
                <div class="modal">
                    ${title ? `<div class="modal-header">
                        <h2>${title}</h2>
                        <button class="modal-close" onclick="app.closeModal()">&times;</button>
                    </div>` : ''}
                    <div class="modal-body">
                        ${content}
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        const modal = document.getElementById('modalOverlay');
        if (modal) {
            modal.remove();
            document.body.style.overflow = '';
        }
    }

    setupEventListeners() {
        document.addEventListener('theme-toggle', () => {
            this.toggleTheme();
        });

        this.updateThemeIcon();
        this.bindAuthButton();

        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!this.storage.get('theme')) {
                if (e.matches) {
                    document.documentElement.classList.add('dark-mode');
                } else {
                    document.documentElement.classList.remove('dark-mode');
                }
            }
            this.updateThemeIcon();
        });
    }

    bindAuthButton() {
        const authButton = document.querySelector('.nav-actions .btn-primary.btn-sm');
        if (authButton) {
            authButton.removeEventListener('click', this.authBoundListener);
            this.authBoundListener = () => this.authAction();
            authButton.addEventListener('click', this.authBoundListener);
        }
    }

    toggleTheme() {
        const isDark = document.documentElement.classList.toggle('dark-mode');
        this.storage.set('theme', isDark ? 'dark' : 'light');
        this.updateThemeIcon();
    }

    updateThemeIcon() {
        const icon = document.getElementById('theme-icon');
        if (icon) {
            const isDark = document.documentElement.classList.contains('dark-mode');
            icon.textContent = isDark ? '☀️' : '🌙';
        }
    }

    initAuthStatus() {
        this.currentUser = this.storage.getUser();
        this.updateAuthNav();
    }

    updateMarketingNav() {
        const navActions = document.querySelector('.nav-actions');
        if (!navActions) return;

        const existingDashboard = navActions.querySelector('.dashboard-link');

        if (this.currentUser && !existingDashboard) {
            const dashboardLink = document.createElement('a');
            dashboardLink.href = 'tenant-portal.html';
            dashboardLink.className = 'btn btn-outline btn-sm dashboard-link';
            dashboardLink.textContent = 'Dashboard';
            navActions.insertBefore(dashboardLink, navActions.firstChild);
        } else if (!this.currentUser && existingDashboard) {
            existingDashboard.remove();
        }
    }

    updateAuthNav() {
        const authButton = document.querySelector('.nav-actions .btn-primary.btn-sm');
        if (authButton) {
            authButton.textContent = this.currentUser ? 'Sign Out' : 'Sign In';
            authButton.title = this.currentUser ? 'Sign out of ESTATIQ' : 'Sign in to ESTATIQ';
        }
        this.updateMarketingNav();
    }

    authAction() {
        if (this.currentUser) {
            this.logout();
        } else {
            const redirect = window.location.pathname + window.location.search;
            window.location.href = `login.html?redirect=${encodeURIComponent(redirect)}`;
        }
    }

    ensureAuthenticated(redirectPage = 'login.html') {
        if (!this.currentUser) {
            const redirect = window.location.pathname + window.location.search;
            window.location.href = `${redirectPage}?redirect=${encodeURIComponent(redirect)}`;
            return false;
        }
        return true;
    }

    initPageFeatures() {
        const path = window.location.pathname.split('/').pop();

        if (document.querySelector('.ai-assistant-chat')) {
            this.initAIAssistant();
        }

        if (path === 'login.html') {
            this.initLoginPage();
        }

        if (path === 'explore.html') {
            this.initExplorePage();
            this.updateMarketingNav();
        }

        if (path === 'smart-home.html') {
            this.updateMarketingNav();
        }

        if (path === 'community.html') {
            this.updateMarketingNav();
        }

        if (path === 'ai-assistant.html') {
            this.updateMarketingNav();
        }

        if (path === 'property.html') {
            this.initPropertyPage();
        }

        if (path === 'saved-properties.html') {
            this.initSavedPropertiesPage();
        }

        if (path === 'watchlist.html') {
            this.initWatchlistPage();
        }

        if (path === 'buy-now.html') {
            this.initBuyNowPage();
        }

        if (path === 'investment-dashboard.html') {
            this.initInvestmentDashboard();
        }

        if (path === 'tenant-portal.html') {
            this.initTenantPortal();
        }

        if (path === 'tenant-properties.html') {
            this.initTenantPropertiesPage();
        }

        if (path === 'tenant-renewals.html') {
            this.initTenantRenewalsPage();
        }

        if (path === 'tenant-maintenance.html') {
            this.initTenantMaintenancePage();
        }

        if (path === 'tenant-payments.html') {
            this.initTenantPaymentsPage();
        }

        if (path === 'tenant-lease.html') {
            this.initTenantLeasePage();
        }

        if (path === 'tenant-contact.html') {
            this.initTenantContactPage();
        }

        if (path === 'tenant-rentals.html') {
            this.initTenantRentalsPage();
        }

        if (path === 'admin.html') {
            this.initAdminPage();
        }

        if (path === 'landlord-analytics.html') {
            this.initLandlordAnalytics();
        }
    }

    initLoginPage() {
        const loginForm = document.getElementById('loginForm');
        const loginEmail = document.getElementById('loginEmail');
        const loginRole = document.getElementById('loginRole');
        const loginError = document.getElementById('loginError');
        const password = document.getElementById("loginPassword");

        if (!loginForm || !loginEmail || !loginRole ){
            this.showNotification('provide your email and role','error')
            return;
        } 
        if (!password || password.length < 5 ){
            this.showNotification('wrong credentials','error')
            return;
        }

        if (this.currentUser) {
            this.redirectAfterLogin(this.currentUser.role);
            return;
        }

        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const email = loginEmail.value.trim();
            const role = loginRole.value;

            if (!email || !email.includes('@')) {
                if (loginError) {
                    loginError.textContent = 'Please enter a valid email address.';
                    loginError.style.display = 'block';
                }
                return;
            }

            const user = this.loginUser(email, role);
            this.storage.saveUser(user);
            this.currentUser = user;
            this.updateAuthNav();
            this.showNotification(`Welcome back, ${user.name}!`, 'success');
            this.redirectAfterLogin(user.role);
        });
    }

    redirectAfterLogin(role) {
        const params = new URLSearchParams(window.location.search);
        const redirect = params.get('redirect');

        if (redirect) {
            window.location.href = redirect;
            return;
        }

        switch (role) {
            case 'landlord':
                window.location.href = 'landlord-analytics.html';
                break;
            case 'tenant':
                window.location.href = 'tenant-portal.html';
                break;
            case 'admin':
                window.location.href = 'admin.html';
                break;
            default:
                window.location.href = 'investment-dashboard.html';
        }
    }

    loginUser(email, role) {
        const existing = this.mockData.users.find((user) => user.email.toLowerCase() === email.toLowerCase());
        if (existing) {
            existing.role = role;
            return existing;
        }

        const cleanName = email.split('@')[0].replace(/[^a-zA-Z]/g, ' ').trim() || 'Investor';
        const user = {
            id: `user-${Date.now()}`,
            name: cleanName.charAt(0).toUpperCase() + cleanName.slice(1),
            email,
            role,
            joinDate: new Date().toISOString().split('T')[0],
            properties: 0,
            investments: 0,
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`
        };

        this.mockData.users.push(user);
        return user;
    }

    initExplorePage() {
        const filterButton = document.querySelector('button[onclick="filterProperties()"]');
        if (filterButton) {
            filterButton.addEventListener('click', () => this.filterProperties());
        }
        this.renderPropertyCards(this.mockData.properties);
    }

    renderPropertyCards(properties) {
        const propertiesGrid = document.getElementById('propertiesGrid');
        if (!propertiesGrid) return;

        propertiesGrid.innerHTML = properties.map((property) => {
            const isFavorite = this.getFavorites().includes(property.id);
            const isInWatchlist = this.getWatchlist().includes(property.id);

            return `
                <div class="card hover-lift">
                    <img src="${property.image}" alt="${property.name}" class="rounded-lg mb-3 w-100 h-250" />
                    <h3 class="mb-2">${property.name}</h3>
                    <p class="text-secondary mb-2">${property.location}</p>
                    <div class="flex-between mb-3">
                        <span class="text-lg font-bold text-primary">$${property.price.toLocaleString()}</span>
                        <span class="badge badge-success">${property.bedrooms} bed</span>
                    </div>
                    <div class="flex gap-2 mb-3">
                        <button class="btn btn-secondary btn-sm" onclick="app.toggleFavorite('${property.id}')">
                            ${isFavorite ? 'Saved' : 'Save'}
                        </button>
                        <button class="btn btn-secondary btn-sm" onclick="app.toggleWatchlist('${property.id}')">
                            ${isInWatchlist ? 'Watching' : 'Watch'}
                        </button>
                    </div>
                    <a href="property.html?id=${property.id}" class="btn btn-primary w-100">View Details</a>
                </div>
            `;
        }).join('');
    }

    filterProperties() {
        const location = document.getElementById('filterLocation')?.value.toLowerCase() || '';
        const type = document.getElementById('filterType')?.value || '';
        const minPrice = parseInt(document.getElementById('filterMinPrice')?.value || '0', 10);
        const maxPrice = parseInt(document.getElementById('filterMaxPrice')?.value || '0', 10);

        const filtered = this.mockData.properties.filter((property) => {
            const matchesLocation = !location || property.location.toLowerCase().includes(location);
            const matchesType = !type || property.type === type;
            const matchesMin = !minPrice || property.price >= minPrice;
            const matchesMax = !maxPrice || property.price <= maxPrice;
            return matchesLocation && matchesType && matchesMin && matchesMax;
        });

        this.renderPropertyCards(filtered);
    }

    initPropertyPage() {
        const propertyId = this.getUrlParam('id');
        const property = this.getPropertyById(propertyId);
        if (!property) return;

        const propertyDetails = document.getElementById('propertyDetails');
        if (!propertyDetails) return;

        propertyDetails.innerHTML = `
            <div class="property-header mb-5">
                <div class="grid grid-2 gap-5">
                    <div>
                        <h1 class="mb-2">${property.name}</h1>
                        <p class="text-secondary mb-3">${property.location}</p>
                        <div class="property-price mb-3">$${property.price.toLocaleString()}</div>
                        <div class="property-stats">
                            <span>🏠 ${property.bedrooms} Beds</span>
                            <span>🛁 ${property.bathrooms} Baths</span>
                            <span>📐 ${property.sqft} sq ft</span>
                            <span>⭐ ${property.rating}</span>
                        </div>
                    </div>
                    <div class="text-right">
                        <button class="btn btn-primary mb-2" id="purchaseButton" onclick="window.location.href='buy-now.html?id=${property.id}'">Buy Now</button>
                        <button class="btn btn-secondary" id="favoriteButton" onclick="app.toggleFavorite('${property.id}')">Save Property</button>
                        <button class="btn btn-secondary" id="watchlistButton" onclick="app.toggleWatchlist('${property.id}')">Add to Watchlist</button>
                    </div>
                </div>
            </div>

            <div class="property-gallery mb-5">
                <div class="gallery-main mb-4">
                    <img src="${property.image}" alt="${property.name}" class="gallery-image rounded-lg w-50" style="margin-left:25%;" />
                </div>
                <div class="grid grid-3 gap-3" style="margin-top:3rem;">
                    ${property.features.map((feature) => `<div class="card p-3 text-center">${feature}</div>`).join('')}
                </div>
            </div>

            <div class="grid grid-3 gap-5" style="margin-top:3rem;">
                <div class="card">
                    <h3 class="mb-4">Property Details</h3>
                    <div class="space-y-3">
                        <div class="detail-row"><span class="detail-label">Type:</span><span class="detail-value">${property.type}</span></div>
                        <div class="detail-row"><span class="detail-label">Availability:</span><span class="detail-value">${property.availability}</span></div>
                        <div class="detail-row"><span class="detail-label">Rating:</span><span class="detail-value">${property.rating} / 5</span></div>
                        <div class="detail-row"><span class="detail-label">Reviews:</span><span class="detail-value">${property.reviews}</span></div>
                    </div>
                </div>
                <div class="card">
                    <h3 class="mb-4">Investment Snapshot</h3>
                    <div class="space-y-3">
                        <div class="analysis-row"><span class="analysis-label">Projected ROI:</span><span class="analysis-value">${(Math.random() * 8 + 5).toFixed(1)}%</span></div>
                        <div class="analysis-row"><span class="analysis-label">Cash Flow:</span><span class="analysis-value">$${(property.bedrooms * 800).toLocaleString()}</span></div>
                        <div class="analysis-row"><span class="analysis-label">Cap Rate:</span><span class="analysis-value">${(Math.random() * 3 + 5).toFixed(1)}%</span></div>
                        <div class="analysis-row"><span class="analysis-label">Market Trend:</span><span class="analysis-value">📈 Rising</span></div>
                    </div>
                </div>
                <div class="card">
                    <h3 class="mb-4">Description</h3>
                    <p class="text-secondary">${property.description}</p>
                </div>
            </div>
        `;

        this.updatePropertyActionButtons(property.id);
    }

    updatePropertyActionButtons(propertyId) {
        const favoriteButton = document.getElementById('favoriteButton');
        const watchlistButton = document.getElementById('watchlistButton');
        const isFavorite = this.getFavorites().includes(propertyId);
        const isInWatchlist = this.getWatchlist().includes(propertyId);

        if (favoriteButton) {
            favoriteButton.textContent = isFavorite ? 'Saved' : 'Save Property';
        }
        if (watchlistButton) {
            watchlistButton.textContent = isInWatchlist ? 'Watching' : 'Add to Watchlist';
        }
    }

    getFavorites() {
        return this.storage.getFavorites();
    }

    getWatchlist() {
        return this.storage.getWatchlist();
    }

    toggleFavorite(propertyId) {
        const favorites = new Set(this.getFavorites());
        if (favorites.has(propertyId)) {
            favorites.delete(propertyId);
            this.showNotification('Removed from favorites', 'info');
        } else {
            favorites.add(propertyId);
            this.showNotification('Added to favorites', 'success');
        }
        this.storage.saveFavorites([...favorites]);
        this.renderPropertyCards(this.mockData.properties);
        this.updatePropertyActionButtons(propertyId);
    }

    toggleWatchlist(propertyId) {
        const watchlist = new Set(this.getWatchlist());
        if (watchlist.has(propertyId)) {
            watchlist.delete(propertyId);
            this.showNotification('Removed from watchlist', 'info');
        } else {
            watchlist.add(propertyId);
            this.showNotification('Added to watchlist', 'success');
        }
        this.storage.saveWatchlist([...watchlist]);
        this.renderPropertyCards(this.mockData.properties);
        this.updatePropertyActionButtons(propertyId);
    }

    purchaseProperty(propertyId) {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }

        const property = this.getPropertyById(propertyId);
        if (!property) {
            this.showNotification('Unable to locate property.', 'error');
            return;
        }

        const purchases = this.storage.get('purchases') || [];
        const existing = purchases.find((item) => item.propertyId === propertyId && item.userEmail === this.currentUser.email);
        if (existing) {
            this.showNotification('You already purchased this property.', 'info');
            return;
        }

        purchases.push({
            propertyId,
            userEmail: this.currentUser.email,
            amount: property.price,
            date: new Date().toISOString().split('T')[0],
            status: 'Purchased'
        });
        this.storage.set('purchases', purchases);

        this.showNotification(`Purchase completed for ${property.name}!`, 'success');
        this.updatePropertyActionButtons(propertyId);
    }

    getPropertyById(id) {
        return this.mockData.properties.find((property) => property.id === id) || null;
    }

    getUrlParam(name) {
        return new URLSearchParams(window.location.search).get(name);
    }

    getPropertiesData() {
        return this.mockData.properties || [];
    }

    initAIAssistant() {
        const chatInput = document.getElementById('chatInput');
        const chatMessages = document.getElementById('chatMessages');
        if (!chatInput || !chatMessages) {
            return;
        }

        chatInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                this.handleAIAssistantMessage();
            }
        });

        window.askQuestion = (question) => {
            if (!question) return;
            this.postAIMessage(question, 'user');
            setTimeout(() => {
                const response = this.generateAIResponse(question);
                this.postAIMessage(response, 'ai');
            }, 700);
        };

        window.sendMessage = () => this.handleAIAssistantMessage();
    }

    handleAIAssistantMessage() {
        const chatInput = document.getElementById('chatInput');
        const text = chatInput?.value.trim();
        if (!text) {
            return;
        }

        this.postAIMessage(text, 'user');
        chatInput.value = '';

        setTimeout(() => {
            this.postAIMessage(this.generateAIResponse(text), 'ai');
        }, 700);
    }

    postAIMessage(text, role = 'ai') {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) {
            return;
        }

        const messageEl = document.createElement('div');
        messageEl.className = role === 'user' ? 'user-message' : 'ai-message';
        messageEl.innerHTML = `
            <div class="${role === 'user' ? 'user-message-content' : 'ai-message-content'}">
                <p>${text}</p>
            </div>
        `;
        chatMessages.appendChild(messageEl);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    generateAIResponse(question) {
        const text = (question || '').toLowerCase();
        const properties = this.getPropertiesData();
        const randomFrom = (items) => items[Math.floor(Math.random() * items.length)];

        const findByName = properties.find((property) => text.includes(property.name.toLowerCase()));
        if (findByName) {
            const features = findByName.features.join(', ');
            return `Here’s what I found about ${findByName.name}: located in ${findByName.location}, priced at $${findByName.price.toLocaleString()}. It offers ${features} and is available from ${findByName.availability}. It’s a strong fit for buyers who want ${findByName.type === 'apartment' ? 'urban living with premium amenities' : 'spacious, premium living arrangements'}.`;
        }

        const smartHomes = properties.filter((property) => property.features.some((feature) => feature.toLowerCase().includes('smart')));
        const topRated = [...properties].sort((a, b) => b.rating - a.rating).slice(0, 3);
        const affordable = properties.filter((property) => property.price <= 1000000);
        const familyHomes = properties.filter((property) => /family|house|townhouse/i.test(property.name + property.description));

        if (/best|top|recommend|ideal|suitable/.test(text)) {
            const chosen = randomFrom(topRated);
            return `Based on our current property list, I recommend ${chosen.name} in ${chosen.location}. It is one of our top-rated options with ${chosen.bedrooms} bedrooms, ${chosen.bathrooms} bathrooms, and strong tenant appeal thanks to ${chosen.features.slice(0, 3).join(', ')}.`;
        }

        if (/smart home|smart technology|automated|iot/.test(text)) {
            if (smartHomes.length) {
                const pick = randomFrom(smartHomes);
                return `Our smart home properties are a great fit for modern living. For example, ${pick.name} in ${pick.location} includes features like ${pick.features.filter((feature) => feature.toLowerCase().includes('smart')).join(', ')}. It’s designed to simplify daily life and boost energy efficiency.`;
            }
            return 'We have several modern properties with smart-home capabilities, and they are perfect for tech-savvy buyers and renters who want convenience and efficiency.';
        }

        if (/(budget|affordable|cheap|under|below|max)/.test(text)) {
            const budgetMatch = text.match(/\$?([0-9]{2,3}(?:,[0-9]{3})?)(k|m)?/);
            if (budgetMatch) {
                let amount = parseInt(budgetMatch[1].replace(/,/g, ''), 10);
                if (budgetMatch[2] === 'k') amount *= 1000;
                if (budgetMatch[2] === 'm') amount *= 1000000;
                const matchList = properties.filter((property) => property.price <= amount);
                if (matchList.length) {
                    const pick = randomFrom(matchList);
                    return `For a budget under $${amount.toLocaleString()}, ${pick.name} in ${pick.location} is a standout option. It includes ${pick.bedrooms} bedrooms, ${pick.bathrooms} baths, and current availability from ${pick.availability}.`;
                }
            }
            if (affordable.length) {
                const pick = randomFrom(affordable);
                return `Our more budget-friendly options include ${pick.name} in ${pick.location}. It offers great value with ${pick.bedrooms} beds and ${pick.bathrooms} baths, while still providing premium amenities.`;
            }
            return 'We have affordable options available. Share your target budget and I’ll recommend the best property match.';
        }

        if (/rent|lease|monthly/.test(text) && !/buy|purchase/.test(text)) {
            const pick = randomFrom(properties);
            return `If you’re looking to rent, ${pick.name} in ${pick.location} is a strong rental candidate at $${pick.price.toLocaleString()} per month in our simulated marketplace. It includes ${pick.bedrooms} bedrooms and ${pick.features.slice(0, 2).join(', ')}.`;
        }

        if (/buy|purchase|investment|invest/.test(text)) {
            const pick = randomFrom(topRated);
            return `For purchase and investment, I would highlight ${pick.name} in ${pick.location}. It has a strong rating of ${pick.rating} and features like ${pick.features.slice(0, 3).join(', ')}. We estimate it is a solid long-term hold in today’s market.`;
        }

        if (/location|where|city|area/.test(text)) {
            const locationMatches = properties.filter((property) => text.includes(property.location.toLowerCase().split(',')[0]) || text.includes(property.location.toLowerCase()));
            if (locationMatches.length) {
                const city = locationMatches[0].location;
                return `We have several properties in ${city}. ${locationMatches.map((property) => `${property.name} at $${property.price.toLocaleString()}`).join('; ')}. Each option is well-suited for buyers seeking ${locationMatches[0].type === 'apartment' ? 'city living' : 'spacious comfort'}.`;
            }
            return `Our current portfolio spans premium markets such as New York, Miami, Los Angeles and more. Tell me which city or area you want to explore, and I’ll give you the best options.`;
        }

        if (/family|kids|school|suburban/.test(text)) {
            if (familyHomes.length) {
                const pick = randomFrom(familyHomes);
                return `For family-friendly living, ${pick.name} in ${pick.location} is a great recommendation. It offers spacious rooms, family-oriented amenities, and ${pick.features.slice(0, 3).join(', ')}.`;
            }
            return 'We can match you with family-friendly homes that offer extra space, good neighborhood amenities, and easy access to schools.';
        }

        if (/features|amenities|details/.test(text)) {
            const pick = randomFrom(properties);
            return `One property worth noting is ${pick.name} in ${pick.location}. It includes ${pick.features.join(', ')} and is listed at $${pick.price.toLocaleString()}. Let me know if you want more detail on any specific property.`;
        }

        if (/trends|market|prediction|forecast/.test(text)) {
            return `Current property demand is strongest for smart, turnkey listings in high-demand markets. In our portfolio, premium urban apartments and coastal homes are capturing the most interest, and properties with upgraded smart features are especially attractive to buyers.`;
        }

        return `I’m happy to help with your property search. Ask me about a location, budget, rental options, or any specific property type and I’ll recommend matching ESTATIQ properties from our portfolio.`;
    }

    getMaintenanceRequestsData() {
        const stored = this.storage.getMaintenanceRequests();
        return stored.length ? stored : this.mockData.maintenanceRequests;
    }

    getRentPaymentsData() {
        const stored = this.storage.getRentPayments();
        return stored.length ? stored : this.mockData.rentPayments;
    }

    getLeaseData() {
        const stored = this.storage.getLeases();
        return stored.length ? stored : this.mockData.leases;
    }

    getPurchaseData() {
        return this.storage.getPurchases();
    }

    initSavedPropertiesPage() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }

        const saved = this.getFavorites().map((id) => this.getPropertyById(id)).filter(Boolean);
        const grid = document.getElementById('savedPropertiesGrid');
        if (!grid) return;

        if (!saved.length) {
            grid.innerHTML = '<div class="card text-center"><p class="text-secondary">You have no saved properties yet. Browse the marketplace to save properties for later.</p></div>';
            return;
        }

        grid.innerHTML = saved.map((property) => `
            <div class="card hover-lift">
                <img src="${property.image}" alt="${property.name}" class="rounded-lg mb-3 w-100 h-250" />
                <h3 class="mb-2">${property.name}</h3>
                <p class="text-secondary mb-2">${property.location}</p>
                <div class="flex-between mb-3">
                    <span class="text-lg font-bold money-value">$${property.price.toLocaleString()}</span>
                    <span class="badge badge-success">${property.bedrooms} bed</span>
                </div>
                <div class="flex gap-2 mb-3">
                    <button class="btn btn-secondary btn-sm" onclick="app.toggleFavorite('${property.id}')">Remove</button>
                    <a href="buy-now.html?id=${property.id}" class="btn btn-primary btn-sm">Buy Now</a>
                </div>
            </div>
        `).join('');
    }

    initWatchlistPage() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }

        const watchlist = this.getWatchlist().map((id) => this.getPropertyById(id)).filter(Boolean);
        const grid = document.getElementById('watchlistGrid');
        if (!grid) return;

        if (!watchlist.length) {
            grid.innerHTML = '<div class="card text-center"><p class="text-secondary">Your watchlist is empty. Add properties from explore or property pages to follow them closely.</p></div>';
            return;
        }

        grid.innerHTML = watchlist.map((property) => `
            <div class="card hover-lift">
                <img src="${property.image}" alt="${property.name}" class="rounded-lg mb-3 w-100 h-250" />
                <h3 class="mb-2">${property.name}</h3>
                <p class="text-secondary mb-2">${property.location}</p>
                <div class="flex-between mb-3">
                    <span class="text-lg font-bold money-value">$${property.price.toLocaleString()}</span>
                    <span class="badge badge-success">${property.bedrooms} bed</span>
                </div>
                <div class="flex gap-2 mb-3">
                    <button class="btn btn-secondary btn-sm" onclick="app.toggleWatchlist('${property.id}')">Remove</button>
                    <a href="property.html?id=${property.id}" class="btn btn-primary btn-sm">View</a>
                </div>
            </div>
        `).join('');
    }

    initBuyNowPage() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }

        const propertyId = this.getUrlParam('id');
        const property = this.getPropertyById(propertyId);
        const summary = document.getElementById('buyNowSummary');
        const form = document.getElementById('buyNowForm');

        if (!property || !summary || !form) return;

        summary.innerHTML = `
            <div class="space-y-3">
                <h2>${property.name}</h2>
                <p class="text-secondary">${property.location}</p>
                <div class="detail-row"><span class="detail-label">Price</span><span class="detail-value money-value">$${property.price.toLocaleString()}</span></div>
                <div class="detail-row"><span class="detail-label">Bedrooms</span><span class="detail-value">${property.bedrooms}</span></div>
                <div class="detail-row"><span class="detail-label">Bathrooms</span><span class="detail-value">${property.bathrooms}</span></div>
                <div class="detail-row"><span class="detail-label">Square Footage</span><span class="detail-value">${property.sqft} sqft</span></div>
            </div>
        `;

        form.addEventListener('submit', (event) => this.submitBuyNowForm(event, propertyId));
    }

    submitBuyNowForm(event, propertyId) {
        event.preventDefault();
        const cardName = document.getElementById('cardName')?.value.trim();
        const cardNumber = document.getElementById('cardNumber')?.value.trim();
        const cardExpiry = document.getElementById('cardExpiry')?.value.trim();
        const cardCVC = document.getElementById('cardCVC')?.value.trim();
        const errorBox = document.getElementById('paymentError');

        if (!cardName || !cardNumber || !cardExpiry || !cardCVC) {
            if (errorBox) {
                errorBox.textContent = 'Please fill in all payment fields to continue.';
                errorBox.style.display = 'block';
            }
            return;
        }

        if (errorBox) {
            errorBox.style.display = 'none';
        }

        const loader = EstatiQ.showLoader();
        setTimeout(() => {
            EstatiQ.hideLoader(loader);
            this.purchaseProperty(propertyId);
            this.showNotification('Your payment was successful. Your purchase is complete.', 'success');
            window.location.href = 'tenant-payments.html';
        }, 1200);
    }

    initTenantPropertiesPage() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }

        const rentals = this.getTenantPropertiesData();
        const container = document.getElementById('tenantPropertiesContainer');
        if (!container) return;

        if (!rentals.length) {
            container.innerHTML = '<div class="card text-center"><p class="text-secondary">No active rentals yet. Visit explore to find properties and start renting.</p></div>';
            return;
        }

        container.innerHTML = rentals.map((rental) => {
            const property = this.getPropertyById(rental.propertyId);
            return `
                <div class="card">
                    <div class="grid grid-2 gap-4 items-center">
                        <div>
                            <h3 class="mb-2">${property?.name || 'Rented Property'}</h3>
                            <p class="text-secondary mb-3">${property?.location || 'Unknown location'}</p>
                            <div class="detail-row"><span class="detail-label">Rent</span><span class="detail-value money-value">$${rental.monthlyRent.toLocaleString()}</span></div>
                            <div class="detail-row"><span class="detail-label">Lease Ends</span><span class="detail-value">${rental.leaseEnd}</span></div>
                            <div class="detail-row"><span class="detail-label">Next Payment</span><span class="detail-value">${rental.nextPayment}</span></div>
                        </div>
                        <div class="text-right">
                            <button class="btn btn-primary btn-sm mb-2" onclick="app.contactPropertyManager('${rental.propertyId}')">Contact Manager</button>
                            <a class="btn btn-secondary btn-sm" href="tenant-payments.html">Pay Rent</a>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    initTenantRenewalsPage() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }

        const leases = this.getLeaseData();
        const container = document.getElementById('tenantRenewalsContainer');
        if (!container) return;

        if (!leases.length) {
            container.innerHTML = '<div class="card text-center"><p class="text-secondary">No renewals available at the moment. Enjoy your current lease.</p></div>';
            return;
        }

        container.innerHTML = leases.map((lease) => {
            const property = this.getPropertyById(lease.propertyId);
            const isExtended = this.getExtendedLeases().includes(lease.id);
            return `
                <div class="card">
                    <div class="grid grid-2 gap-4 items-center">
                        <div>
                            <h3 class="mb-2">${lease.title}</h3>
                            <p class="text-secondary mb-3">${property?.location || 'Unknown location'}</p>
                            <div class="detail-row"><span class="detail-label">Current End</span><span class="detail-value">${lease.leaseEnd}</span></div>
                            <div class="detail-row"><span class="detail-label">Monthly Rent</span><span class="detail-value money-value">$${lease.monthlyRent.toLocaleString()}</span></div>
                        </div>
                        <div class="text-right">
                            <button class="btn btn-primary btn-sm ${isExtended ? 'disabled' : ''}" onclick="app.extendLease('${lease.id}')" ${isExtended ? 'disabled' : ''}>${isExtended ? 'Extended' : 'Extend 12 Months'}</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    initTenantMaintenancePage() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }

        const requests = this.getMaintenanceRequestsData();
        const rentals = this.getTenantPropertiesData();
        const container = document.getElementById('tenantMaintenanceContainer');
        const propertySelect = document.getElementById('maintenanceProperty');
        const form = document.getElementById('maintenanceRequestForm');

        if (!container || !propertySelect || !form) return;

        propertySelect.innerHTML = rentals.map((rental) => {
            const property = this.getPropertyById(rental.propertyId);
            return `<option value="${rental.propertyId}">${property?.name || 'Unknown property'}</option>`;
        }).join('');

        container.innerHTML = requests.map((request) => {
            const property = this.getPropertyById(request.propertyId);
            return `
                <div class="card">
                    <div class="flex-between mb-3">
                        <div>
                            <h4>${request.title}</h4>
                            <p class="text-secondary mb-1">${property?.name || 'Rented property'}</p>
                        </div>
                        <span class="badge badge-${request.status === 'Pending' ? 'warning' : request.status === 'Completed' ? 'success' : 'primary'}">${request.status}</span>
                    </div>
                    <p class="text-secondary mb-2">${request.notes}</p>
                    <div class="detail-row"><span class="detail-label">Priority</span><span class="detail-value">${request.priority}</span></div>
                    <div class="detail-row"><span class="detail-label">Submitted</span><span class="detail-value">${request.date}</span></div>
                </div>
            `;
        }).join('');

        form.addEventListener('submit', (event) => this.submitMaintenanceRequest(event));
    }

    submitMaintenanceRequest(event) {
        event.preventDefault();
        const title = document.getElementById('maintenanceTitle')?.value.trim();
        const propertyId = document.getElementById('maintenanceProperty')?.value;
        const description = document.getElementById('maintenanceDescription')?.value.trim();

        if (!title || !propertyId || !description) {
            this.showNotification('Please provide all maintenance request details.', 'error');
            return;
        }


        const requests = this.getMaintenanceRequestsData();
        requests.push({
            id: `maint-${Date.now()}`,
            propertyId,
            title,
            status: 'Pending',
            date: new Date().toISOString().split('T')[0],
            priority: 'Medium',
            notes: description
        });

        this.storage.saveMaintenanceRequests(requests);
        document.getElementById('maintenanceRequestForm')?.reset();
        this.showNotification('Maintenance request submitted successfully.', 'success');
        this.initTenantMaintenancePage();
    }

    initTenantPaymentsPage() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }

        const payments = this.getRentPaymentsData();
        const rentals = this.getTenantPropertiesData();
        const container = document.getElementById('tenantPaymentsContainer');
        if (!container) return;

        if (!payments.length) {
            container.innerHTML = '<div class="card text-center"><p class="text-secondary">No payment history yet. Once you pay rent, it will appear here.</p></div>';
            return;
        }

        container.innerHTML = `
            <div class="card mb-4">
                <h3 class="mb-4">Upcoming Payments</h3>
                ${rentals.length ? rentals.map((rental) => {
                    const nextDue = new Date(rental.nextPayment);
                    const today = new Date();
                    const isPaid = nextDue > today;
                    return `<div class="card mb-3 p-3">
                        <div class="flex-between">
                            <div>
                                <h4 class="mb-1">${this.getPropertyById(rental.propertyId)?.name || 'Rented Property'}</h4>
                                <p class="text-secondary mb-1">Next payment due ${rental.nextPayment}</p>
                                ${isPaid ? `<p class="text-success mb-1">✓ Paid until ${rental.nextPayment}</p>` : `<p class="text-warning mb-1">Payment due now or overdue.</p>`}
                            </div>
                            <div class="text-right">
                                <p class="money-value font-bold">$${rental.monthlyRent.toLocaleString()}</p>
                                <button class="btn ${isPaid ? 'btn-success' : 'btn-primary'} btn-sm" ${isPaid ? 'disabled' : `onclick="app.payRent('${rental.propertyId}')"`}>${isPaid ? 'Paid' : 'Pay Now'}</button>
                            </div>
                        </div>
                    </div>`;
                }).join('') : '<div class="text-center py-4"><p class="text-secondary">All your upcoming payments have been cleared. Great job staying current!</p></div>'}
            </div>
            <div class="card">
                <h3 class="mb-4">Payment History</h3>
                ${payments.map((payment) => `
                    <div class="card mb-3 p-3">
                        <div class="flex-between">
                            <div>
                                <p class="font-semibold">${this.getPropertyById(payment.propertyId)?.name || 'Rental Payment'}</p>
                                <p class="text-secondary">${payment.date}</p>
                            </div>
                            <div class="money-value">$${payment.amount.toLocaleString()}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    payRent(propertyId) {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }

        const rental = this.getTenantPropertiesData().find((item) => item.propertyId === propertyId);
        if (!rental) {
            this.showNotification('Unable to find the rent details for this property.', 'error');
            return;
        }

        const property = this.getPropertyById(propertyId);
        const modalContent = `
            <div class="mb-4">
                <h3 class="mb-2">${property?.name || 'Property Payment'}</h3>
                <p class="text-secondary mb-4">Confirm your payment details</p>
                <div class="detail-row mb-3"><span class="detail-label">Amount Due</span><span class="detail-value money-value">$${rental.monthlyRent.toLocaleString()}</span></div>
                <div class="detail-row mb-4"><span class="detail-label">Due Date</span><span class="detail-value">${rental.nextPayment}</span></div>
            </div>
            <div class="mb-4">
                <label class="form-label">Select Payment Method</label>
                <div class="radio-group">
                    <label class="radio-option">
                        <input type="radio" name="paymentMethod" value="card1" checked>
                        <span class="radio-label">**** **** **** 1234 (Visa)</span>
                    </label>
                    <label class="radio-option">
                        <input type="radio" name="paymentMethod" value="card2">
                        <span class="radio-label">**** **** **** 5678 (Mastercard)</span>
                    </label>
                    <label class="radio-option">
                        <input type="radio" name="paymentMethod" value="bank">
                        <span class="radio-label">Bank Account ****1234</span>
                    </label>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                <button class="btn btn-primary" onclick="app.confirmPayment('${propertyId}')">Confirm Payment</button>
            </div>
        `;

        this.showModal(modalContent, 'Confirm Payment');
    }

    confirmPayment(propertyId) {
        const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked');
        if (!selectedMethod) {
            this.showNotification('Please select a payment method.', 'error');
            return;
        }

        // Close modal
        this.closeModal();

        // Show processing animation
        this.showNotification('Processing payment...', 'info');

        // Simulate payment processing
        setTimeout(() => {
            const rental = this.getTenantPropertiesData().find((item) => item.propertyId === propertyId);
            if (!rental) {
                this.showNotification('Payment failed: Unable to find rental details.', 'error');
                return;
            }

            const payments = this.getRentPaymentsData();
            payments.push({
                id: `payment-${Date.now()}`,
                propertyId,
                amount: rental.monthlyRent,
                date: new Date().toISOString().split('T')[0],
                status: 'Paid'
            });

            this.storage.saveRentPayments(payments);

            // Update next payment date and last payment date
            const nextPayment = new Date(rental.nextPayment);
            nextPayment.setMonth(nextPayment.getMonth() + 1);
            rental.lastPaid = new Date().toISOString().split('T')[0];
            rental.nextPayment = nextPayment.toISOString().split('T')[0];
            this.storage.saveTenantProperties(this.getTenantPropertiesData());

            this.showNotification(`Payment of $${rental.monthlyRent.toLocaleString()} processed successfully.`, 'success');
            this.initTenantPaymentsPage();
        }, 3000); // 3 second processing time
    }

    initTenantLeasePage() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }

        const leases = this.getLeaseData();
        const container = document.getElementById('tenantLeaseContainer');
        if (!container) return;

        if (!leases.length) {
            container.innerHTML = '<div class="card text-center"><p class="text-secondary">No lease documents are available yet.</p></div>';
            return;
        }

        container.innerHTML = leases.map((lease) => {
            const property = this.getPropertyById(lease.propertyId);
            const isRenewed = this.getRenewedLeases().includes(lease.id);
            return `
                <div class="card">
                    <div class="grid grid-2 gap-4 items-center">
                        <div>
                            <h3 class="mb-2">${lease.title}</h3>
                            <p class="text-secondary mb-2">${property?.location || 'Lease details'}</p>
                            <div class="detail-row"><span class="detail-label">Lease Start</span><span class="detail-value">${lease.leaseStart}</span></div>
                            <div class="detail-row"><span class="detail-label">Lease End</span><span class="detail-value">${lease.leaseEnd}</span></div>
                        </div>
                        <div class="text-right">
                            <button class="btn btn-secondary btn-sm" onclick="app.downloadLease('${lease.id}')">Download Lease</button>
                            <button class="btn btn-primary btn-sm ${isRenewed ? 'disabled' : ''}" onclick="app.renewLease('${lease.id}')" ${isRenewed ? 'disabled' : ''}>${isRenewed ? 'Lease Renewed' : 'Renew Lease'}</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    renewLease(leaseId) {
        const leases = this.getLeaseData();
        const lease = leases.find((item) => item.id === leaseId);
        if (!lease) {
            this.showNotification('Lease not found.', 'error');
            return;
        }

        // Check if already renewed
        const renewedLeases = this.getRenewedLeases();
        if (renewedLeases.includes(leaseId)) {
            this.showNotification('Lease has already been renewed.', 'info');
            return;
        }

        // Add loading animation
        const button = event.target;
        const originalText = button.textContent;
        button.textContent = 'Processing...';
        button.disabled = true;
        button.classList.add('loading');

        // Simulate processing time
        setTimeout(() => {
            const endDate = new Date(lease.leaseEnd);
            endDate.setFullYear(endDate.getFullYear() + 1);
            lease.leaseEnd = endDate.toISOString().split('T')[0];
            this.storage.saveLeases(leases);

            // Track renewed lease
            renewedLeases.push(leaseId);
            sessionStorage.setItem('renewedLeases', JSON.stringify(renewedLeases));

            this.showNotification('Lease renewed for another 12 months.', 'success');

            // Reset button
            button.textContent = 'Lease Renewed';
            button.disabled = true;
            button.classList.remove('loading');
            button.classList.add('disabled');

            const path = window.location.pathname.split('/').pop();
            if (path === 'tenant-renewals.html') {
                this.initTenantRenewalsPage();
            }
            if (path === 'tenant-properties.html') {
                this.initTenantPropertiesPage();
            }
            if (path === 'tenant-lease.html') {
                this.initTenantLeasePage();
            }
        }, 2000); // 2 second delay for animation
    }

    getRenewedLeases() {
        return JSON.parse(sessionStorage.getItem('renewedLeases') || '[]');
    }

    extendLease(leaseId) {
        const lease = this.getLeaseData().find((item) => item.id === leaseId);
        if (!lease) {
            this.showNotification('Lease not found.', 'error');
            return;
        }

        const property = this.getPropertyById(lease.propertyId);
        const modalContent = `
            <div class="mb-4">
                <h3 class="mb-2">Extend Lease: ${lease.title}</h3>
                <p class="text-secondary mb-4">Confirm lease extension for 12 months</p>
                <div class="detail-row mb-3"><span class="detail-label">Current End Date</span><span class="detail-value">${lease.leaseEnd}</span></div>
                <div class="detail-row mb-3"><span class="detail-label">New End Date</span><span class="detail-value">${new Date(new Date(lease.leaseEnd).getTime() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}</span></div>
                <div class="detail-row mb-4"><span class="detail-label">Monthly Rent</span><span class="detail-value money-value">$${lease.monthlyRent.toLocaleString()}</span></div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                <button class="btn btn-primary" onclick="app.confirmLeaseExtension('${leaseId}')">Confirm Extension</button>
            </div>
        `;

        this.showModal(modalContent, 'Extend Lease');
    }

    confirmLeaseExtension(leaseId) {
        this.closeModal();

        // Check if already extended
        const extendedLeases = this.getExtendedLeases();
        if (extendedLeases.includes(leaseId)) {
            this.showNotification('Lease has already been extended.', 'info');
            return;
        }

        // Show processing
        this.showNotification('Processing lease extension...', 'info');

        setTimeout(() => {
            const leases = this.getLeaseData();
            const lease = leases.find((item) => item.id === leaseId);
            if (!lease) {
                this.showNotification('Lease extension failed: Lease not found.', 'error');
                return;
            }

            const endDate = new Date(lease.leaseEnd);
            endDate.setFullYear(endDate.getFullYear() + 1);
            lease.leaseEnd = endDate.toISOString().split('T')[0];
            this.storage.saveLeases(leases);

            // Track extended lease
            extendedLeases.push(leaseId);
            sessionStorage.setItem('extendedLeases', JSON.stringify(extendedLeases));

            this.showNotification('Lease extended for another 12 months.', 'success');
            this.initTenantRenewalsPage();
        }, 3000);
    }

    getExtendedLeases() {
        return JSON.parse(sessionStorage.getItem('extendedLeases') || '[]');
    }

    contactPropertyManager(propertyId) {
        // Navigate to contact page with propertyId
        window.location.href = `tenant-contact.html?property=${propertyId}`;
    }

    downloadLease(leaseId) {
        const leases = this.getLeaseData();
        const lease = leases.find((item) => item.id === leaseId);
        if (!lease) {
            this.showNotification('Lease not found.', 'error');
            return;
        }

        const property = this.getPropertyById(lease.propertyId);
        const content = `
LEASE AGREEMENT

Title: ${lease.title}
Property: ${property?.name || 'Unknown Property'}
Location: ${property?.location || 'Unknown Location'}
Lease Start: ${lease.leaseStart}
Lease End: ${lease.leaseEnd}
Monthly Rent: $${lease.monthlyRent.toLocaleString()}

This is a dummy lease agreement for demonstration purposes.
Generated on ${new Date().toLocaleDateString()}
        `.trim();

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${lease.title.replace(/\s+/g, '_')}_Lease_Agreement.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification('Lease agreement downloaded successfully.', 'success');
    }

    initTenantContactPage() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }

        const urlParams = new URLSearchParams(window.location.search);
        const propertyId = urlParams.get('property');
        const property = this.getPropertyById(propertyId);
        const container = document.getElementById('contactManagerContainer');

        if (!container) return;

        if (!property) {
            container.innerHTML = '<div class="card text-center"><p class="text-secondary">Property not found.</p></div>';
            return;
        }

        container.innerHTML = `
            <div class="card mb-4">
                <h3 class="mb-4">Contact Property Manager</h3>
                <div class="mb-4">
                    <div class="detail-row mb-3"><span class="detail-label">Property</span><span class="detail-value">${property.name}</span></div>
                    <div class="detail-row mb-4"><span class="detail-label">Location</span><span class="detail-value">${property.location}</span></div>
                </div>
                <form id="contactForm" onsubmit="app.sendContactMessage(event)">
                    <input type="hidden" name="propertyId" value="${propertyId}">
                    <div class="form-group mb-3">
                        <label class="form-label">Subject</label>
                        <select name="subject" class="form-input" required>
                            <option value="">Select a subject</option>
                            <option value="maintenance">Maintenance Request</option>
                            <option value="lease">Lease Inquiry</option>
                            <option value="payment">Payment Question</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div class="form-group mb-4">
                        <label class="form-label">Message</label>
                        <textarea name="message" class="form-input" rows="5" placeholder="Describe your inquiry..." required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Send Message</button>
                </form>
            </div>
        `;
    }

    sendContactMessage(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData);

        // Simulate sending message
        this.showNotification('Sending message...', 'info');

        setTimeout(() => {
            this.showNotification('Message sent successfully! The property manager will respond within 24 hours.', 'success');
            event.target.reset();
        }, 2000);
    }

    initTenantRentalsPage() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }

        const properties = this.getPropertiesData();
        const rentedPropertyIds = this.getTenantPropertiesData().map(r => r.propertyId);
        const availableProperties = properties.filter(p => !rentedPropertyIds.includes(p.id));
        const container = document.getElementById('tenantRentalsContainer');

        if (!container) return;

        if (!availableProperties.length) {
            container.innerHTML = '<div class="card text-center"><p class="text-secondary">No new properties available for rent at the moment.</p></div>';
            return;
        }

        container.innerHTML = availableProperties.map((property) => `
            <div class="card shadow-lg hover-lift">
                <img src="${property.image}" alt="${property.name}" class="card-img mb-3 rounded-lg" />
                <h3 class="mb-2">${property.name}</h3>
                <p class="text-secondary mb-2">${property.location}</p>
                <p class="text-secondary mb-3">${property.description}</p>
                <div class="detail-row mb-2"><span class="detail-label">Rent Estimate</span><span class="detail-value money-value">$${property.price.toLocaleString()}</span></div>
                <div class="detail-row mb-2"><span class="detail-label">Bedrooms</span><span class="detail-value">${property.bedrooms}</span></div>
                <div class="detail-row mb-2"><span class="detail-label">Bathrooms</span><span class="detail-value">${property.bathrooms}</span></div>
                <div class="detail-row mb-3"><span class="detail-label">Sqft</span><span class="detail-value">${property.sqft}</span></div>
                <div class="flex flex-wrap gap-1 mb-3">
                    ${property.features.map((feature) => `<span class="badge badge-secondary">${feature}</span>`).join('')}
                </div>
                <div class="flex gap-2">
                    <button class="btn btn-outline btn-sm" onclick="app.viewPropertyDetails('${property.id}')">View Details</button>
                    <button class="btn btn-primary btn-sm" onclick="app.rentProperty('${property.id}')">Rent Now</button>
                </div>
            </div>
        `).join('');
    }

    rentProperty(propertyId) {
        const property = this.getPropertyById(propertyId);
        if (!property) {
            this.showNotification('Property not found.', 'error');
            return;
        }

        const modalContent = `
            <div class="mb-4">
                <h3 class="mb-2">Rent Property: ${property.name}</h3>
                <p class="text-secondary mb-4">Confirm rental application and payment</p>
                <div class="detail-row mb-3"><span class="detail-label">Monthly Rent</span><span class="detail-value money-value">$${property.price.toLocaleString()}</span></div>
                <div class="detail-row mb-3"><span class="detail-label">Location</span><span class="detail-value">${property.location}</span></div>
                <div class="detail-row mb-4"><span class="detail-label">Lease Term</span><span class="detail-value">12 Months</span></div>
                <div class="mb-4">
                    <label class="form-label">Select Payment Method</label>
                    <div class="radio-group">
                        <label class="radio-option">
                            <input type="radio" name="rentalPaymentMethod" value="card1" checked>
                            <span class="radio-label">**** **** **** 1234 (Visa)</span>
                        </label>
                        <label class="radio-option">
                            <input type="radio" name="rentalPaymentMethod" value="card2">
                            <span class="radio-label">**** **** **** 5678 (Mastercard)</span>
                        </label>
                        <label class="radio-option">
                            <input type="radio" name="rentalPaymentMethod" value="bank">
                            <span class="radio-label">Bank Account ****1234</span>
                        </label>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="app.closeModal()">Cancel</button>
                <button class="btn btn-primary" onclick="app.confirmRentProperty('${propertyId}')">Confirm & Pay</button>
            </div>
        `;

        this.showModal(modalContent, 'Rent Property');
    }

    viewPropertyDetails(propertyId) {
        const property = this.getPropertyById(propertyId);
        if (!property) {
            this.showNotification('Property not found.', 'error');
            return;
        }

        const modalContent = `
            <div class="mb-4">
                <img src="${property.image}" alt="${property.name}" class="w-100 rounded-lg mb-3">
                <h3 class="mb-2">${property.name}</h3>
                <p class="text-secondary mb-3">${property.description}</p>
                <div class="grid grid-2 gap-3 mb-3">
                    <div class="detail-row"><span class="detail-label">Location</span><span class="detail-value">${property.location}</span></div>
                    <div class="detail-row"><span class="detail-label">Bedrooms</span><span class="detail-value">${property.bedrooms}</span></div>
                    <div class="detail-row"><span class="detail-label">Bathrooms</span><span class="detail-value">${property.bathrooms}</span></div>
                    <div class="detail-row"><span class="detail-label">Sqft</span><span class="detail-value">${property.sqft}</span></div>
                    <div class="detail-row"><span class="detail-label">Monthly Rent</span><span class="detail-value money-value">$${property.price.toLocaleString()}</span></div>
                    <div class="detail-row"><span class="detail-label">Rating</span><span class="detail-value">${property.rating} (${property.reviews} reviews)</span></div>
                </div>
                <div class="mb-3">
                    <strong>Features:</strong>
                    <div class="flex flex-wrap gap-1 mt-2">
                        ${property.features.map(feature => `<span class="badge badge-secondary">${feature}</span>`).join('')}
                    </div>
                </div>
                <div class="detail-row"><span class="detail-label">Available</span><span class="detail-value">${property.availability}</span></div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="app.closeModal()">Close</button>
                <button class="btn btn-primary" onclick="app.rentProperty('${propertyId}')">Rent Now</button>
            </div>
        `;

        this.showModal(modalContent, 'Property Details');
    }

    confirmRentProperty(propertyId) {
        const selectedMethod = document.querySelector('input[name="rentalPaymentMethod"]:checked');
        if (!selectedMethod) {
            this.showNotification('Please select a payment method.', 'error');
            return;
        }

        this.closeModal();

        // Show processing
        this.showNotification('Processing rental application and payment...', 'info');

        setTimeout(() => {
            const tenantProperties = this.getTenantPropertiesData();
            const property = this.getPropertyById(propertyId);
            const payments = this.getRentPaymentsData();

            const newRental = {
                id: `rental-${Date.now()}`,
                propertyId,
                tenantName: this.currentUser?.name || 'Current Tenant',
                monthlyRent: property.price,
                leaseStart: new Date().toISOString().split('T')[0],
                leaseEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                nextPayment: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                lastPaid: new Date().toISOString().split('T')[0],
                status: 'Active',
                propertyType: property.type
            };

            tenantProperties.push(newRental);
            this.storage.saveTenantProperties(tenantProperties);

            // Record the initial payment
            payments.push({
                id: `payment-${Date.now()}`,
                propertyId,
                amount: property.price,
                date: new Date().toISOString().split('T')[0],
                status: 'Paid'
            });
            this.storage.saveRentPayments(payments);

            this.showNotification('Rental application approved and first month paid! Property added to your portfolio.', 'success');
            this.initTenantRentalsPage();
        }, 3000);
    }

    initInvestmentDashboard() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }
    }

    initTenantPortal() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }
    }

    initAdminPage() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }
    }

    initLandlordAnalytics() {
        if (!this.ensureAuthenticated('login.html')) {
            return;
        }
    }

    logout() {
        this.storage.remove('user');
        this.currentUser = null;
        this.updateAuthNav();
        this.showNotification('Signed out successfully.', 'success');
        window.location.href = 'login.html';
    }

    static showNotification(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type} slide-in-up`;
        notification.innerHTML = `
            <div class="notification-content">${message}</div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('fade-out');
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }

    static showLoader() {
        const loader = document.createElement('div');
        loader.className = 'loader-overlay';
        loader.innerHTML = '<div class="loader"></div>';
        document.body.appendChild(loader);
        return loader;
    }

    static hideLoader(loader) {
        if (loader) {
            loader.remove();
        }
    }
}

window.toggleTheme = function() {
    if (window.app) {
        window.app.toggleTheme();
    }
};

window.toggleMobileMenu = function() {
    const menu = document.getElementById('navMenu');
    if (menu) {
        menu.classList.toggle('active');
    }
};

window.authAction = function() {
    if (window.app) {
        window.app.authAction();
    }
};

window.filterProperties = function() {
    if (window.app) {
        window.app.filterProperties();
    }
};

window.toggleFavorite = function(propertyId) {
    if (window.app) {
        window.app.toggleFavorite(propertyId);
    }
};

window.toggleWatchlist = function(propertyId) {
    if (window.app) {
        window.app.toggleWatchlist(propertyId);
    }
};

window.purchaseProperty = function(propertyId) {
    if (window.app) {
        window.app.purchaseProperty(propertyId);
    }
};

const app = new EstatiQ();
window.EstatiQ = EstatiQ;
window.app = app;
