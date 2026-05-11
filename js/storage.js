/* ============================================
   STORAGE MODULE
   Local Data Persistence
   ============================================ */

export class Storage {
    constructor() {
        this.prefix = 'estatiq_';
    }

    set(key, value) {
        try {
            const fullKey = this.prefix + key;
            const serialized = JSON.stringify(value);
            localStorage.setItem(fullKey, serialized);
            return true;
        } catch (error) {
            console.error('[Storage] Error setting value:', error);
            return false;
        }
    }

    get(key) {
        try {
            const fullKey = this.prefix + key;
            const value = localStorage.getItem(fullKey);
            return value ? JSON.parse(value) : null;
        } catch (error) {
            console.error('[Storage] Error getting value:', error);
            return null;
        }
    }

    remove(key) {
        try {
            const fullKey = this.prefix + key;
            localStorage.removeItem(fullKey);
            return true;
        } catch (error) {
            console.error('[Storage] Error removing value:', error);
            return false;
        }
    }

    clear() {
        try {
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
                if (key.startsWith(this.prefix)) {
                    localStorage.removeItem(key);
                }
            });
            return true;
        } catch (error) {
            console.error('[Storage] Error clearing storage:', error);
            return false;
        }
    }

    getAll() {
        try {
            const result = {};
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
                if (key.startsWith(this.prefix)) {
                    const cleanKey = key.replace(this.prefix, '');
                    result[cleanKey] = this.get(cleanKey);
                }
            });
            return result;
        } catch (error) {
            console.error('[Storage] Error getting all values:', error);
            return {};
        }
    }

    // Specific storage methods
    saveUser(user) {
        return this.set('user', user);
    }

    getUser() {
        return this.get('user');
    }

    saveWatchlist(properties) {
        return this.set('watchlist', properties);
    }

    getWatchlist() {
        return this.get('watchlist') || [];
    }

    saveFavorites(properties) {
        return this.set('favorites', properties);
    }

    getFavorites() {
        return this.get('favorites') || [];
    }

    saveFilters(filters) {
        return this.set('filters', filters);
    }

    getFilters() {
        return this.get('filters') || {};
    }

    saveDashboardLayout(layout) {
        return this.set('dashboardLayout', layout);
    }

    getDashboardLayout() {
        return this.get('dashboardLayout') || {};
    }

    savePurchases(purchases) {
        return this.set('purchases', purchases);
    }

    getPurchases() {
        return this.get('purchases') || [];
    }

    saveTenantProperties(properties) {
        return this.set('tenantProperties', properties);
    }

    getTenantProperties() {
        return this.get('tenantProperties') || [];
    }

    saveMaintenanceRequests(requests) {
        return this.set('maintenanceRequests', requests);
    }

    getMaintenanceRequests() {
        return this.get('maintenanceRequests') || [];
    }

    saveRentPayments(payments) {
        return this.set('rentPayments', payments);
    }

    getRentPayments() {
        return this.get('rentPayments') || [];
    }

    saveLeases(leases) {
        return this.set('leases', leases);
    }

    getLeases() {
        return this.get('leases') || [];
    }
}
