/* ============================================
   PAGES MODULE
   Page Rendering Components
   ============================================ */

import { mockData } from './data.js';

// Navigation Component
export function renderNavigation() {
    return `
        <nav class="navbar">
            <div class="nav-container">
                <a href="/" class="nav-logo">ESTATIQ</a>
                <button class="hamburger" id="hamburger" onclick="toggleMobileMenu()">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <ul class="nav-menu" id="navMenu">
                    <li><a href="/" class="nav-link">Home</a></li>
                    <li><a href="/explore" class="nav-link">Explore</a></li>
                    <li><a href="/smart-home" class="nav-link">Smart Home</a></li>
                    <li><a href="/community" class="nav-link">Community</a></li>
                    <li><a href="/ai-assistant" class="nav-link">AI Assistant</a></li>
                </ul>
                <div class="nav-actions">
                    <button class="btn btn-secondary btn-sm" onclick="document.dispatchEvent(new CustomEvent('theme-toggle'))" title="Toggle dark mode">
                        <span id="theme-icon">🌙</span>
                    </button>
                    <button class="btn btn-primary btn-sm">Sign In</button>
                </div>
            </div>
        </nav>
    `;
}

// Landing Page
export const pages = {
    'landing': {
        render() {
            return `
                ${renderNavigation()}
                <div class="hero-section">
                    <div class="container py-5">
                        <div class="grid grid-2 gap-4 items-center">
                            <div class="slide-in-left">
                                <h1 class="mb-4">The Future of Real Estate Intelligence</h1>
                                <p class="text-lg mb-4">
                                    ESTATIQ combines cutting-edge AI, smart home technology, and community insights to revolutionize how you buy, sell, and manage properties.
                                </p>
                                <div class="flex gap-2">
                                    <a href="/explore" class="btn btn-primary btn-lg">Explore Properties</a>
                                    <a href="/smart-home" class="btn btn-outline btn-lg">Learn More</a>
                                </div>
                            </div>
                            <div class="slide-in-right">
                                <img src="https://images.unsplash.com/photo-1554224312-5641158b80dd?w=500&h=400&fit=crop" 
                                     alt="Modern real estate" class="rounded-lg w-100" />
                            </div>
                        </div>
                    </div>
                </div>

                <div class="container py-5">
                    <h2 class="text-center mb-5">Featured Properties</h2>
                    <div class="grid grid-3">
                        ${mockData.properties.slice(0, 3).map(prop => `
                            <div class="card hover-lift">
                                <img src="${prop.image}" alt="${prop.name}" class="rounded-lg mb-3 w-100" />
                                <h3 class="mb-2">${prop.name}</h3>
                                <p class="text-secondary mb-2">${prop.location}</p>
                                <div class="flex-between mb-3">
                                    <span class="text-lg font-bold text-primary">$${(prop.price / 1000000).toFixed(1)}M</span>
                                    <span class="badge badge-success">${prop.bedrooms} bed</span>
                                </div>
                                <a href="/property/${prop.id}" class="btn btn-primary w-100">View Details</a>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="bg-secondary py-5">
                    <div class="container">
                        <h2 class="text-center mb-5">Why Choose ESTATIQ?</h2>
                        <div class="grid grid-4 gap-4">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🏠</div>
                                <h4>Smart Matching</h4>
                                <p class="text-sm">AI-powered property recommendations</p>
                            </div>
                            <div class="text-center">
                                <div class="text-4xl mb-2">📊</div>
                                <h4>Real Analytics</h4>
                                <p class="text-sm">Data-driven investment insights</p>
                            </div>
                            <div class="text-center">
                                <div class="text-4xl mb-2">🏡</div>
                                <h4>Smart Homes</h4>
                                <p class="text-sm">IoT integration & automation</p>
                            </div>
                            <div class="text-center">
                                <div class="text-4xl mb-2">👥</div>
                                <h4>Community</h4>
                                <p class="text-sm">Connect with other investors</p>
                            </div>
                        </div>
                    </div>
                </div>

                ${renderFooter()}
            `;
        },
        afterRender() {
            updateNavigation('/');
        }
    },

    'explore': {
        render() {
            return `
                ${renderNavigation()}
                <div class="container py-5">
                    <h1 class="mb-4">Explore Properties</h1>
                    
                    <div class="grid grid-2 gap-4 mb-5">
                        <div class="input-group">
                            <label>Location</label>
                            <input type="text" id="filterLocation" placeholder="Enter location..." />
                        </div>
                        <div class="input-group">
                            <label>Type</label>
                            <select id="filterType">
                                <option value="">All Types</option>
                                <option value="apartment">Apartment</option>
                                <option value="house">House</option>
                                <option value="townhouse">Townhouse</option>
                            </select>
                        </div>
                        <div class="input-group">
                            <label>Min Price</label>
                            <input type="number" id="filterMinPrice" placeholder="$" />
                        </div>
                        <div class="input-group">
                            <label>Max Price</label>
                            <input type="number" id="filterMaxPrice" placeholder="$" />
                        </div>
                    </div>

                    <button class="btn btn-primary mb-4" onclick="filterProperties()">Search Properties</button>

                    <div class="grid grid-2 gap-4" id="propertiesGrid">
                        ${mockData.properties.map(prop => `
                            <div class="card hover-lift">
                                <img src="${prop.image}" alt="${prop.name}" class="rounded-lg mb-3 w-100 h-250" />
                                <h3 class="mb-2">${prop.name}</h3>
                                <p class="text-secondary mb-2">${prop.location}</p>
                                <div class="flex-between mb-2">
                                    <span class="text-2xl font-bold text-primary">$${(prop.price / 1000000).toFixed(1)}M</span>
                                    <div class="flex gap-1">
                                        <span class="badge badge-success">${prop.bedrooms} bed</span>
                                        <span class="badge badge-info">${prop.bathrooms} bath</span>
                                    </div>
                                </div>
                                <p class="text-sm text-secondary mb-3">${prop.sqft} sqft | ${prop.type}</p>
                                <div class="flex-between items-center mb-3">
                                    <div class="flex gap-1">
                                        ${'★'.repeat(Math.floor(prop.rating))}<span class="text-tertiary">★</span> ${prop.rating} (${prop.reviews})
                                    </div>
                                </div>
                                <a href="/property/${prop.id}" class="btn btn-primary btn-sm w-100">View Details</a>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ${renderFooter()}
            `;
        },
        afterRender() {
            updateNavigation('/explore');
            window.filterProperties = filterProperties;
        }
    },

    'property-detail': {
        render() {
            const propertyId = window.location.pathname.split('/')[2];
            const property = mockData.properties.find(p => p.id === propertyId);
            
            if (!property) {
                return `<div class="container py-5"><p>Property not found</p></div>`;
            }

            return `
                ${renderNavigation()}
                <div class="container py-5">
                    <a href="/explore" class="btn btn-secondary btn-sm mb-4">← Back to Explore</a>
                    
                    <div class="grid grid-2 gap-5">
                        <div>
                            <img src="${property.image}" alt="${property.name}" class="rounded-lg mb-4 w-100" />
                            
                            <h2 class="mb-2">${property.name}</h2>
                            <p class="text-secondary mb-4">${property.location}</p>
                            
                            <div class="card mb-4">
                                <h3 class="mb-3">Property Details</h3>
                                <div class="grid grid-2 gap-3">
                                    <div>
                                        <p class="text-secondary text-sm">Bedrooms</p>
                                        <p class="text-xl font-bold">${property.bedrooms}</p>
                                    </div>
                                    <div>
                                        <p class="text-secondary text-sm">Bathrooms</p>
                                        <p class="text-xl font-bold">${property.bathrooms}</p>
                                    </div>
                                    <div>
                                        <p class="text-secondary text-sm">Square Feet</p>
                                        <p class="text-xl font-bold">${property.sqft.toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <p class="text-secondary text-sm">Type</p>
                                        <p class="text-xl font-bold capitalize">${property.type}</p>
                                    </div>
                                </div>
                            </div>

                            <div class="card">
                                <h3 class="mb-3">Features</h3>
                                <div class="flex flex-wrap gap-2">
                                    ${property.features.map(f => `
                                        <span class="badge badge-primary">${f}</span>
                                    `).join('')}
                                </div>
                            </div>
                        </div>

                        <div>
                            <div class="card mb-4 sticky top-20">
                                <div class="text-4xl font-bold text-primary mb-2">$${(property.price / 1000000).toFixed(1)}M</div>
                                <p class="text-secondary mb-4">${property.location}</p>
                                <button class="btn btn-primary w-100 mb-2">Request Viewing</button>
                                <button class="btn btn-outline w-100 mb-4">Add to Favorites</button>
                                
                                <div class="border-top pt-4">
                                    <p class="text-secondary text-sm mb-2">Available</p>
                                    <p class="font-bold">${new Date(property.availability).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div class="card mb-4">
                                <h3 class="mb-3">Description</h3>
                                <p class="text-secondary">${property.description}</p>
                            </div>

                            <div class="card">
                                <h3 class="mb-3">Reviews</h3>
                                ${mockData.reviews.filter(r => r.propertyId === propertyId).slice(0, 2).map(r => `
                                    <div class="mb-3 pb-3 border-bottom">
                                        <div class="flex-between mb-1">
                                            <strong>${r.author}</strong>
                                            <span class="text-warning">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
                                        </div>
                                        <p class="text-secondary text-sm">${r.comment}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
                ${renderFooter()}
            `;
        },
        afterRender() {
            updateNavigation('/explore');
        }
    },

    'smart-home': {
        render() {
            return `
                ${renderNavigation()}
                <div class="container py-5">
                    <h1 class="mb-4">Smart Home Dashboard</h1>
                    
                    <div class="grid grid-3 gap-4 mb-5">
                        <div class="card">
                            <div class="flex-between mb-3">
                                <h3>Temperature</h3>
                                <span class="text-2xl">🌡️</span>
                            </div>
                            <div class="text-4xl font-bold text-primary mb-2">72°F</div>
                            <p class="text-secondary">Comfortable</p>
                        </div>

                        <div class="card">
                            <div class="flex-between mb-3">
                                <h3>Humidity</h3>
                                <span class="text-2xl">💧</span>
                            </div>
                            <div class="text-4xl font-bold text-accent mb-2">45%</div>
                            <p class="text-secondary">Optimal</p>
                        </div>

                        <div class="card">
                            <div class="flex-between mb-3">
                                <h3>Security</h3>
                                <span class="text-2xl">🔒</span>
                            </div>
                            <div class="badge badge-success mb-2">ARMED</div>
                            <p class="text-secondary">All systems secure</p>
                        </div>
                    </div>

                    <div class="card">
                        <h2 class="mb-4">Connected Devices</h2>
                        <div class="grid grid-2 gap-3">
                            <div class="border rounded-lg p-3">
                                <div class="flex-between items-center mb-2">
                                    <span>Living Room Light</span>
                                    <div class="toggle-switch">
                                        <input type="checkbox" id="light1" checked />
                                        <label for="light1"></label>
                                    </div>
                                </div>
                                <p class="text-sm text-secondary">On - 80% brightness</p>
                            </div>

                            <div class="border rounded-lg p-3">
                                <div class="flex-between items-center mb-2">
                                    <span>Bedroom Light</span>
                                    <div class="toggle-switch">
                                        <input type="checkbox" id="light2" />
                                        <label for="light2"></label>
                                    </div>
                                </div>
                                <p class="text-sm text-secondary">Off</p>
                            </div>

                            <div class="border rounded-lg p-3">
                                <div class="flex-between items-center mb-2">
                                    <span>Front Door Lock</span>
                                    <div class="toggle-switch">
                                        <input type="checkbox" id="lock1" checked />
                                        <label for="lock1"></label>
                                    </div>
                                </div>
                                <p class="text-sm text-secondary">Locked</p>
                            </div>

                            <div class="border rounded-lg p-3">
                                <div class="flex-between items-center mb-2">
                                    <span>Thermostat</span>
                                    <div class="toggle-switch">
                                        <input type="checkbox" id="thermo1" checked />
                                        <label for="thermo1"></label>
                                    </div>
                                </div>
                                <p class="text-sm text-secondary">On - 72°F</p>
                            </div>
                        </div>
                    </div>

                    <style>
                        .toggle-switch {
                            position: relative;
                            display: inline-block;
                            width: 50px;
                            height: 24px;
                        }
                        
                        .toggle-switch input {
                            opacity: 0;
                            width: 0;
                            height: 0;
                        }
                        
                        .toggle-switch label {
                            position: absolute;
                            cursor: pointer;
                            top: 0;
                            left: 0;
                            right: 0;
                            bottom: 0;
                            background-color: var(--border);
                            transition: 0.3s;
                            border-radius: 24px;
                        }
                        
                        .toggle-switch label::before {
                            content: '';
                            position: absolute;
                            height: 18px;
                            width: 18px;
                            left: 3px;
                            bottom: 3px;
                            background-color: white;
                            transition: 0.3s;
                            border-radius: 50%;
                        }
                        
                        .toggle-switch input:checked + label {
                            background-color: var(--primary);
                        }
                        
                        .toggle-switch input:checked + label::before {
                            transform: translateX(26px);
                        }
                    </style>
                </div>
                ${renderFooter()}
            `;
        },
        afterRender() {
            updateNavigation('/smart-home');
        }
    },

    'tenant-portal': {
        render() {
            const tenant = mockData.tenants[0];
            return `
                ${renderNavigation()}
                <div class="container py-5">
                    <h1 class="mb-4">Tenant Portal</h1>
                    
                    <div class="grid grid-3 gap-4 mb-5">
                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Monthly Rent</p>
                            <div class="text-3xl font-bold text-primary">${'$' + tenant.rentAmount.toLocaleString()}</div>
                            <span class="badge badge-success mt-2">Paid</span>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Lease Ends</p>
                            <div class="text-lg font-bold">${new Date(tenant.leaseEnd).toLocaleDateString()}</div>
                            <p class="text-secondary text-sm mt-2">1 year remaining</p>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Status</p>
                            <div class="text-lg font-bold text-success">Active</div>
                            <p class="text-secondary text-sm mt-2">Good standing</p>
                        </div>
                    </div>

                    <div class="grid grid-2 gap-4">
                        <div class="card">
                            <h3 class="mb-3">Maintenance Requests</h3>
                            <button class="btn btn-primary w-100 mb-3">Submit Request</button>
                            <div class="border-top pt-3">
                                <p class="text-secondary text-sm mb-2">Recent Requests</p>
                                <div class="text-center py-4">
                                    <p class="text-secondary">No active requests</p>
                                </div>
                            </div>
                        </div>

                        <div class="card">
                            <h3 class="mb-3">Documents</h3>
                            <div class="border rounded-lg p-3 mb-2 cursor-pointer hover-darken">
                                <div class="flex-between">
                                    <span>📄 Lease Agreement</span>
                                    <span>↓</span>
                                </div>
                            </div>
                            <div class="border rounded-lg p-3 cursor-pointer hover-darken">
                                <div class="flex-between">
                                    <span>📄 Move-in Inspection</span>
                                    <span>↓</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                ${renderFooter()}
            `;
        },
        afterRender() {
            updateNavigation('/tenant-portal');
        }
    },

    'landlord-analytics': {
        render() {
            return `
                ${renderNavigation()}
                <div class="container py-5">
                    <h1 class="mb-4">Landlord Analytics</h1>
                    
                    <div class="grid grid-4 gap-4 mb-5">
                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Total Properties</p>
                            <div class="text-4xl font-bold text-primary">5</div>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Active Tenants</p>
                            <div class="text-4xl font-bold text-success">8</div>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Monthly Revenue</p>
                            <div class="text-4xl font-bold text-accent">$18.5K</div>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Occupancy Rate</p>
                            <div class="text-4xl font-bold text-warning">94%</div>
                        </div>
                    </div>

                    <div class="card mb-5">
                        <h2 class="mb-4">Properties Overview</h2>
                        <div class="overflow-x-auto">
                            <table class="w-100">
                                <thead>
                                    <tr class="border-bottom">
                                        <th class="text-left p-2">Property</th>
                                        <th class="text-left p-2">Tenants</th>
                                        <th class="text-left p-2">Revenue</th>
                                        <th class="text-left p-2">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${mockData.properties.slice(0, 3).map(prop => `
                                        <tr class="border-bottom">
                                            <td class="p-2">${prop.name}</td>
                                            <td class="p-2">2</td>
                                            <td class="p-2">${'$' + (Math.random() * 10000).toFixed(0)}</td>
                                            <td class="p-2"><span class="badge badge-success">Active</span></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="card">
                        <h2 class="mb-4">Recent Activity</h2>
                        <div class="space-y-3">
                            <div class="border-bottom pb-3">
                                <div class="flex-between mb-1">
                                    <strong>Rent Payment Received</strong>
                                    <span class="text-sm text-secondary">Today</span>
                                </div>
                                <p class="text-secondary text-sm">Property: Modern Downtown Penthouse</p>
                            </div>
                            <div class="border-bottom pb-3">
                                <div class="flex-between mb-1">
                                    <strong>Maintenance Request Submitted</strong>
                                    <span class="text-sm text-secondary">Yesterday</span>
                                </div>
                                <p class="text-secondary text-sm">Property: Coastal Family Home</p>
                            </div>
                            <div>
                                <div class="flex-between mb-1">
                                    <strong>New Tenant Application</strong>
                                    <span class="text-sm text-secondary">2 days ago</span>
                                </div>
                                <p class="text-secondary text-sm">Property: Historic Brownstone</p>
                            </div>
                        </div>
                    </div>
                </div>
                ${renderFooter()}
            `;
        },
        afterRender() {
            updateNavigation('/landlord-analytics');
        }
    },

    'investment-dashboard': {
        render() {
            const totalInvested = mockData.investments.reduce((sum, inv) => sum + inv.amount, 0);
            const totalValue = mockData.investments.reduce((sum, inv) => sum + inv.currentValue, 0);
            const totalGain = totalValue - totalInvested;
            const totalROI = ((totalGain / totalInvested) * 100).toFixed(1);

            return `
                ${renderNavigation()}
                <div class="container py-5">
                    <h1 class="mb-4">Investment Dashboard</h1>
                    
                    <div class="grid grid-4 gap-4 mb-5">
                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Total Invested</p>
                            <div class="text-3xl font-bold text-primary">${'$' + (totalInvested / 1000).toFixed(0)}K</div>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Current Value</p>
                            <div class="text-3xl font-bold text-success">${'$' + (totalValue / 1000).toFixed(0)}K</div>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Total Gain</p>
                            <div class="text-3xl font-bold text-accent">${'$' + (totalGain / 1000).toFixed(0)}K</div>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Total ROI</p>
                            <div class="text-3xl font-bold text-warning">${totalROI}%</div>
                        </div>
                    </div>

                    <div class="card mb-5">
                        <h2 class="mb-4">Investment Portfolio</h2>
                        <div class="overflow-x-auto">
                            <table class="w-100">
                                <thead>
                                    <tr class="border-bottom">
                                        <th class="text-left p-2">Property</th>
                                        <th class="text-left p-2">Invested</th>
                                        <th class="text-left p-2">Current Value</th>
                                        <th class="text-left p-2">Gain</th>
                                        <th class="text-left p-2">ROI</th>
                                        <th class="text-left p-2">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${mockData.investments.map(inv => {
                                        const gain = inv.currentValue - inv.amount;
                                        const roi = ((gain / inv.amount) * 100).toFixed(1);
                                        return `
                                            <tr class="border-bottom">
                                                <td class="p-2">${mockData.properties.find(p => p.id === inv.propertyId)?.name || 'Property ' + inv.id}</td>
                                                <td class="p-2">${'$' + (inv.amount / 1000).toFixed(0)}K</td>
                                                <td class="p-2">${'$' + (inv.currentValue / 1000).toFixed(0)}K</td>
                                                <td class="p-2 text-success">${'$' + (gain / 1000).toFixed(0)}K</td>
                                                <td class="p-2">${roi}%</td>
                                                <td class="p-2"><span class="badge badge-success">${inv.status}</span></td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="card">
                        <h2 class="mb-4">Distribution</h2>
                        <div class="grid grid-2 gap-4">
                            ${mockData.investments.map(inv => {
                                const percentage = ((inv.amount / totalInvested) * 100).toFixed(0);
                                return `
                                    <div class="border rounded-lg p-3">
                                        <div class="flex-between mb-2">
                                            <span>${percentage}%</span>
                                            <span>${mockData.properties.find(p => p.id === inv.propertyId)?.location}</span>
                                        </div>
                                        <div class="bg-tertiary rounded-full h-2">
                                            <div class="bg-primary h-2 rounded-full" style="width: ${percentage}%"></div>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
                ${renderFooter()}
            `;
        },
        afterRender() {
            updateNavigation('/investment-dashboard');
        }
    },

    'community': {
        render() {
            return `
                ${renderNavigation()}
                <div class="container py-5">
                    <h1 class="mb-4">Community Hub</h1>
                    
                    <div class="grid grid-3 gap-4 mb-5">
                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Members</p>
                            <div class="text-4xl font-bold text-primary">2,547</div>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Active Posts</p>
                            <div class="text-4xl font-bold text-accent">1,284</div>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Discussions</p>
                            <div class="text-4xl font-bold text-success">856</div>
                        </div>
                    </div>

                    <div class="card mb-5">
                        <h3 class="mb-3">Share Your Thoughts</h3>
                        <textarea class="w-100" rows="4" placeholder="What&apos;s on your mind..."></textarea>
                        <button class="btn btn-primary mt-2">Post</button>
                    </div>

                    <div class="space-y-3">
                        ${mockData.communityPosts.map(post => `
                            <div class="card hover-lift">
                                <div class="flex gap-3 mb-3">
                                    <img src="${post.author.avatar}" alt="${post.author.name}" class="rounded-full w-50" style="width: 50px; height: 50px; object-fit: cover;" />
                                    <div>
                                        <div class="font-bold">${post.author.name}</div>
                                        <div class="text-secondary text-sm">${new Date(post.createdAt).toLocaleDateString()}</div>
                                    </div>
                                </div>
                                <p class="mb-3">${post.content}</p>
                                <div class="flex gap-4 text-secondary text-sm">
                                    <button class="bg-none border-none p-0 cursor-pointer hover-darken">❤️ ${post.likes}</button>
                                    <button class="bg-none border-none p-0 cursor-pointer hover-darken">💬 ${post.replies}</button>
                                    <button class="bg-none border-none p-0 cursor-pointer hover-darken">↗️ Share</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ${renderFooter()}
            `;
        },
        afterRender() {
            updateNavigation('/community');
        }
    },

    'ai-assistant': {
        render() {
            return `
                ${renderNavigation()}
                <div class="container py-5">
                    <div class="mb-5">
                        <h1 class="mb-2">ESTATIQ AI Assistant</h1>
                        <p class="text-secondary">Powered by advanced real estate intelligence. Ask anything about properties, investments, or smart home technology.</p>
                    </div>
                    
                    <div class="grid grid-2 gap-5">
                        <div class="card" style="height: 600px; display: flex; flex-direction: column;">
                            <h3 class="mb-3">💬 Chat</h3>
                            <div id="chatMessages" class="flex-1 overflow-y-auto mb-3 space-y-3" style="flex: 1; overflow-y: auto; padding-right: 0.5rem;">
                                <div class="ai-message">
                                    <div class="ai-message-content">
                                        <p>Hello! I'm your ESTATIQ AI Assistant. I can help you with:</p>
                                        <ul style="margin-top: 0.5rem; padding-left: 1.2rem;">
                                            <li>Property insights and recommendations</li>
                                            <li>Investment strategy advice</li>
                                            <li>Smart home technology guidance</li>
                                            <li>Market trends and analysis</li>
                                            <li>Tenant management tips</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div class="flex gap-2">
                                <input id="chatInput" type="text" placeholder="Type your question..." class="flex-1" style="margin-bottom: 0;" />
                                <button class="btn btn-primary" onclick="sendMessage()">Send</button>
                            </div>
                        </div>

                        <div class="card">
                            <h3 class="mb-3">Quick Questions</h3>
                            <p class="text-sm text-secondary mb-4">Click any question to get instant AI answers:</p>
                            <div class="space-y-2">
                                <button class="btn btn-secondary w-100 mb-2" onclick="askQuestion('What is the best real estate investment strategy for 2024?')">
                                    📈 Investment Strategy
                                </button>
                                <button class="btn btn-secondary w-100 mb-2" onclick="askQuestion('How do I find the perfect property that matches my budget and lifestyle?')">
                                    🏠 Property Search Tips
                                </button>
                                <button class="btn btn-secondary w-100 mb-2" onclick="askQuestion('What are the top benefits of integrating smart home technology?')">
                                    🏡 Smart Home Benefits
                                </button>
                                <button class="btn btn-secondary w-100 mb-2" onclick="askQuestion('How can I effectively manage rental properties and tenants?')">
                                    👥 Tenant Management
                                </button>
                                <button class="btn btn-secondary w-100 mb-2" onclick="askQuestion('What should I look for in a property for long-term value?')">
                                    📊 Property Analysis
                                </button>
                                <button class="btn btn-secondary w-100" onclick="askQuestion('What are current market trends and predictions for real estate?')">
                                    📉 Market Trends
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                ${renderFooter()}
            `;
        },
        afterRender() {
            updateNavigation('/ai-assistant');
            window.sendMessage = sendMessage;
            window.askQuestion = askQuestion;
            initChatScroll();
        }
    },

    'admin': {
        render() {
            return `
                ${renderNavigation()}
                <div class="container py-5">
                    <h1 class="mb-4">Admin Control Center</h1>
                    
                    <div class="grid grid-4 gap-4 mb-5">
                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Total Users</p>
                            <div class="text-4xl font-bold text-primary">5,284</div>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Total Properties</p>
                            <div class="text-4xl font-bold text-accent">1,842</div>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Active Listings</p>
                            <div class="text-4xl font-bold text-success">1,256</div>
                        </div>

                        <div class="card">
                            <p class="text-secondary text-sm mb-2">Monthly Revenue</p>
                            <div class="text-4xl font-bold text-warning">$284K</div>
                        </div>
                    </div>

                    <div class="grid grid-2 gap-4">
                        <div class="card">
                            <h3 class="mb-3">User Management</h3>
                            <button class="btn btn-primary w-100 mb-2">View All Users</button>
                            <button class="btn btn-secondary w-100 mb-2">Manage Roles</button>
                            <button class="btn btn-secondary w-100">Suspend Users</button>
                        </div>

                        <div class="card">
                            <h3 class="mb-3">Property Management</h3>
                            <button class="btn btn-primary w-100 mb-2">Verify Listings</button>
                            <button class="btn btn-secondary w-100 mb-2">Remove Listings</button>
                            <button class="btn btn-secondary w-100">Featured Properties</button>
                        </div>

                        <div class="card">
                            <h3 class="mb-3">System Settings</h3>
                            <button class="btn btn-secondary w-100 mb-2">Database Backup</button>
                            <button class="btn btn-secondary w-100 mb-2">Server Status</button>
                            <button class="btn btn-secondary w-100">Logs & Reports</button>
                        </div>

                        <div class="card">
                            <h3 class="mb-3">Analytics</h3>
                            <button class="btn btn-primary w-100 mb-2">View Reports</button>
                            <button class="btn btn-secondary w-100 mb-2">User Analytics</button>
                            <button class="btn btn-secondary w-100">Revenue Tracking</button>
                        </div>
                    </div>
                </div>
                ${renderFooter()}
            `;
        },
        afterRender() {
            updateNavigation('/admin');
        }
    }
};

// Footer Component
export function renderFooter() {
    return `
        <footer class="footer bg-secondary mt-5">
            <div class="container py-5">
                <div class="grid grid-4 gap-4 mb-5">
                    <div class="footer-section">
                        <h4 class="footer-title mb-3">About ESTATIQ</h4>
                        <ul class="footer-links">
                            <li><a href="#" class="footer-link">About Us</a></li>
                            <li><a href="#" class="footer-link">Careers</a></li>
                            <li><a href="#" class="footer-link">Blog</a></li>
                            <li><a href="#" class="footer-link">Press</a></li>
                        </ul>
                    </div>
                    <div class="footer-section">
                        <h4 class="footer-title mb-3">Support</h4>
                        <ul class="footer-links">
                            <li><a href="#" class="footer-link">Help Center</a></li>
                            <li><a href="#" class="footer-link">Contact Us</a></li>
                            <li><a href="#" class="footer-link">FAQ</a></li>
                            <li><a href="#" class="footer-link">Community</a></li>
                        </ul>
                    </div>
                    <div class="footer-section">
                        <h4 class="footer-title mb-3">Legal</h4>
                        <ul class="footer-links">
                            <li><a href="#" class="footer-link">Privacy Policy</a></li>
                            <li><a href="#" class="footer-link">Terms of Service</a></li>
                            <li><a href="#" class="footer-link">Cookie Policy</a></li>
                            <li><a href="#" class="footer-link">Security</a></li>
                        </ul>
                    </div>
                    <div class="footer-section">
                        <h4 class="footer-title mb-3">Follow Us</h4>
                        <div class="social-links">
                            <a href="#" class="social-link" title="Twitter">
                                <span>𝕏</span>
                            </a>
                            <a href="#" class="social-link" title="LinkedIn">
                                <span>in</span>
                            </a>
                            <a href="#" class="social-link" title="Facebook">
                                <span>f</span>
                            </a>
                            <a href="#" class="social-link" title="Instagram">
                                <span>📷</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div class="footer-divider mb-4"></div>
                <div class="footer-bottom text-center">
                    <p class="text-secondary text-sm mb-2">© 2024 ESTATIQ Real Estate Intelligence Platform. All rights reserved.</p>
                    <p class="text-tertiary text-sm">Transforming real estate with AI, smart homes, and community insights.</p>
                </div>
            </div>
        </footer>
    `;
}

// Utility functions
function updateNavigation(currentPath) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.href.includes(currentPath) || (currentPath === '/' && link.href.endsWith('/'))) {
            link.classList.add('active');
        }
    });
}

function filterProperties() {
    const location = document.getElementById('filterLocation')?.value;
    const type = document.getElementById('filterType')?.value;
    const minPrice = document.getElementById('filterMinPrice')?.value;
    const maxPrice = document.getElementById('filterMaxPrice')?.value;

    let filtered = mockData.properties;

    if (location) {
        filtered = filtered.filter(p => p.location.toLowerCase().includes(location.toLowerCase()));
    }
    if (type) {
        filtered = filtered.filter(p => p.type === type);
    }
    if (minPrice) {
        filtered = filtered.filter(p => p.price >= parseInt(minPrice));
    }
    if (maxPrice) {
        filtered = filtered.filter(p => p.price <= parseInt(maxPrice));
    }

    EstatiQ.showNotification(`Found ${filtered.length} properties`, 'info');
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const messages = document.getElementById('chatMessages');
    
    if (input.value.trim()) {
        const userMessage = `
            <div class="user-message">
                <div class="user-message-content">
                    <p>${input.value}</p>
                </div>
            </div>
        `;
        messages.innerHTML += userMessage;
        
        const question = input.value;
        input.value = '';
        initChatScroll();
        
        setTimeout(() => {
            const response = getAIResponse(question);
            const aiMessage = `
                <div class="ai-message">
                    <div class="ai-message-content">
                        ${response}
                    </div>
                </div>
            `;
            messages.innerHTML += aiMessage;
            initChatScroll();
        }, 500);
    }
}

function askQuestion(question) {
    const input = document.getElementById('chatInput');
    input.value = question;
    sendMessage();
}

function getAIResponse(question) {
    const q = question.toLowerCase();
    
    // Check for property-specific questions
    const properties = EstatiQ.mockData.properties;
    for (const prop of properties) {
        if (q.includes(prop.name.toLowerCase()) || q.includes(prop.location.toLowerCase().split(',')[0])) {
            const variations = [
                `Let me tell you about ${prop.name} in ${prop.location}. This ${prop.type} offers ${prop.bedrooms} bedrooms and ${prop.bathrooms} bathrooms in ${prop.sqft} square feet. The monthly rent is $${prop.price.toLocaleString()}, and it features ${prop.features.slice(0, 3).join(', ')}. It's rated ${prop.rating} stars with ${prop.reviews} reviews.`,
                `${prop.name} is a fantastic ${prop.type} located in ${prop.location}. Priced at $${prop.price.toLocaleString()} per month, it includes ${prop.bedrooms} bedrooms, ${prop.bathrooms} bathrooms, and spans ${prop.sqft} sqft. Key features include ${prop.features.join(', ')}. This property has a ${prop.rating} rating from ${prop.reviews} reviews.`,
                `Interested in ${prop.name}? This ${prop.type} in ${prop.location} is available for $${prop.price.toLocaleString()} monthly. It has ${prop.bedrooms} bedrooms and ${prop.bathrooms} bathrooms across ${prop.sqft} square feet. Amenities include ${prop.features.slice(0, 2).join(' and ')}, plus more. Rated ${prop.rating}/5 with ${prop.reviews} reviews.`
            ];
            return `<p><strong>🏠 Property Information</strong></p><p>${variations[Math.floor(Math.random() * variations.length)]}</p><p style="margin-top: 0.8rem;">Would you like to know more about this property or see similar options?</p>`;
        }
    }
    
    const responses = {
        'investment': [
            `<p><strong>📈 Investment Strategy for Real Estate</strong></p><p>Here are key investment strategies for 2024:</p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li><strong>Diversification:</strong> Spread investments across residential, commercial, and mixed properties</li><li><strong>Location Focus:</strong> Emerging neighborhoods often offer better ROI than established areas</li><li><strong>Cash Flow Analysis:</strong> Focus on properties that generate positive monthly cash flow</li><li><strong>Market Timing:</strong> Interest rates are stabilizing - a good time for new investors</li><li><strong>Long-term Hold:</strong> Real estate appreciation averages 3-5% annually</li></ul><p style="margin-top: 0.8rem; font-size: 0.9rem; font-style: italic;">Would you like more details on any specific strategy?</p>`,
            `<p><strong>💼 Smart Investment Tips</strong></p><p>Real estate investment success depends on:</p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li><strong>Research:</strong> Analyze market trends and local economies</li><li><strong>Financing:</strong> Leverage loans to maximize returns</li><li><strong>Management:</strong> Consider property management services</li><li><strong>Tax Benefits:</strong> Utilize deductions and depreciation</li><li><strong>Exit Strategy:</strong> Plan for selling or refinancing</li></ul><p style="margin-top: 0.8rem;">📊 Current market shows strong potential in tech hubs and growing suburbs.</p>`
        ],
        'property search': [
            `<p><strong>🏠 How to Find the Perfect Property</strong></p><ol style="margin-top: 0.5rem; padding-left: 1.2rem;"><li><strong>Define Your Criteria:</strong> Budget, location, size, amenities</li><li><strong>Research Neighborhoods:</strong> Schools, safety, future development</li><li><strong>Analyze Comparables:</strong> Similar properties in the area</li><li><strong>Check Market Trends:</strong> Is it a buyer's or seller's market?</li><li><strong>Inspect Thoroughly:</strong> Get a professional home inspection</li><li><strong>Check Financing Options:</strong> FHA, conventional, VA loans</li></ol><p style="margin-top: 0.8rem; font-size: 0.9rem;">💡 Tip: Use ESTATIQ's smart matching algorithm to find properties tailored to your needs!</p>`,
            `<p><strong>🔍 Property Hunting Made Easy</strong></p><p>Follow these steps for successful property search:</p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li><strong>Set Priorities:</strong> Must-haves vs nice-to-haves</li><li><strong>Use Multiple Sources:</strong> Online listings, agents, direct owners</li><li><strong>Visit Properties:</strong> See at least 5-10 options</li><li><strong>Consider Future Needs:</strong> Room for growth or changes</li><li><strong>Get Pre-Approved:</strong> Financing ready before offers</li></ul><p style="margin-top: 0.8rem;">🏡 Our AI can help match you with properties based on your preferences!</p>`
        ],
        'smart home': [
            `<p><strong>🏡 Smart Home Technology Benefits</strong></p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li><strong>Energy Efficiency:</strong> Save 10-23% on electricity costs with smart heating/cooling</li><li><strong>Enhanced Security:</strong> Remote monitoring, smart locks, and automated alerts</li><li><strong>Convenience:</strong> Control lights, temperature, and appliances from anywhere</li><li><strong>Property Value:</strong> Smart homes sell for 3-5% more on average</li><li><strong>Automation:</strong> Scheduled routines for daily tasks</li><li><strong>Insurance Discounts:</strong> Many insurers offer 5-15% discounts for smart homes</li></ul><p style="margin-top: 0.8rem; font-size: 0.9rem;">🔌 Popular devices: Smart thermostats, video doorbells, automated lighting systems</p>`,
            `<p><strong>🤖 The Future of Living</strong></p><p>Smart home technology transforms daily life:</p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li><strong>Voice Control:</strong> Manage your home with simple commands</li><li><strong>Energy Monitoring:</strong> Track and optimize consumption</li><li><strong>Security Integration:</strong> Cameras, sensors, and alarms</li><li><strong>Health & Wellness:</strong> Air quality monitoring and smart fitness</li><li><strong>Entertainment:</strong> Whole-home audio and automated lighting</li></ul><p style="margin-top: 0.8rem;">💡 ESTATIQ properties feature the latest smart home integrations!</p>`
        ],
        'property management': [
            `<p><strong>👥 Effective Property Management Guide</strong></p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li><strong>Tenant Screening:</strong> Credit checks, employment verification, references</li><li><strong>Fair Pricing:</strong> Research market rates in your area</li><li><strong>Legal Compliance:</strong> Follow fair housing and local rental laws</li><li><strong>Maintenance:</strong> Regular inspections and timely repairs</li><li><strong>Communication:</strong> Clear, professional communication with tenants</li><li><strong>Record Keeping:</strong> Document everything (repairs, incidents, payments)</li><li><strong>Emergency Plan:</strong> Have processes for urgent maintenance issues</li></ul><p style="margin-top: 0.8rem; font-size: 0.9rem;">📱 Consider using property management software to automate rent collection and maintenance requests</p>`,
            `<p><strong>🏢 Professional Property Management</strong></p><p>Key aspects of successful property management:</p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li><strong>Marketing:</strong> Effective listing and tenant attraction</li><li><strong>Lease Administration:</strong> Proper documentation and enforcement</li><li><strong>Financial Management:</strong> Rent collection and expense tracking</li><li><strong>Property Maintenance:</strong> Proactive upkeep and repairs</li><li><strong>Tenant Relations:</strong> Building positive relationships</li><li><strong>Legal Knowledge:</strong> Understanding landlord-tenant laws</li></ul><p style="margin-top: 0.8rem;">🔧 Regular maintenance prevents costly repairs and keeps tenants happy.</p>`
        ],
        'property value': [
            `<p><strong>📊 Long-Term Property Value Factors</strong></p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li><strong>Location Development:</strong> Planned infrastructure, schools, businesses</li><li><strong>Market Demographics:</strong> Growing population and income levels</li><li><strong>Property Condition:</strong> Regular maintenance preserves and increases value</li><li><strong>Comparable Properties:</strong> What similar homes sell for</li><li><strong>Economic Growth:</strong> Job market and unemployment rates</li><li><strong>Interest Rates:</strong> Lower rates increase buyer demand</li></ul><p style="margin-top: 0.8rem; font-size: 0.9rem;">📈 Properties in areas with 3-5% annual population growth see better appreciation</p>`,
            `<p><strong>💰 Maximizing Property Value</strong></p><p>Factors that influence long-term property appreciation:</p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li><strong>Neighborhood Quality:</strong> Schools, amenities, crime rates</li><li><strong>Economic Indicators:</strong> Employment growth and income trends</li><li><strong>Supply & Demand:</strong> Limited inventory drives prices up</li><li><strong>Property Improvements:</strong> Strategic renovations add value</li><li><strong>Market Timing:</strong> Buy low, sell high cycles</li><li><strong>Global Events:</strong> Economic shifts and policy changes</li></ul><p style="margin-top: 0.8rem;">🏆 Well-maintained properties in growing areas typically appreciate 4-6% annually.</p>`
        ],
        'market trend': [
            `<p><strong>📉 Current Real Estate Market Trends</strong></p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li><strong>Interest Rates:</strong> Stabilizing around 6.5-7%, creating opportunities</li><li><strong>Buyer's Market Emerging:</strong> Inventory increasing in many regions</li><li><strong>Urban Shift:</strong> Return to city living post-pandemic</li><li><strong>Remote Work Impact:</strong> Secondary markets gaining popularity</li><li><strong>Affordable Housing Demand:</strong> Growing shortage and investment opportunity</li><li><strong>Technology Integration:</strong> Smart homes becoming standard expectation</li></ul><p style="margin-top: 0.8rem; font-size: 0.9rem;">💼 Best opportunities: Emerging neighborhoods, multi-family properties, short-term rentals</p>`,
            `<p><strong>📊 Market Analysis & Predictions</strong></p><p>Current real estate landscape shows:</p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li><strong>Regional Variations:</strong> Some markets cooling while others heat up</li><li><strong>Inventory Levels:</strong> More choices for buyers in select areas</li><li><strong>Price Stability:</strong> Moderating growth in most major markets</li><li><strong>Investment Shifts:</strong> Focus on value-add and income properties</li><li><strong>Demographic Changes:</strong> Millennial and Gen Z buying patterns</li><li><strong>Technology Adoption:</strong> Smart features becoming deal-breakers</li></ul><p style="margin-top: 0.8rem;">🎯 Focus on properties with strong fundamentals for long-term success.</p>`
        ]
    };
    
    for (const [key, responseArray] of Object.entries(responses)) {
        if (q.includes(key)) {
            return responseArray[Math.floor(Math.random() * responseArray.length)];
        }
    }
    
    // Default response for unknown questions
    const defaultResponses = [
        `<p><strong>🤖 ESTATIQ AI Assistant</strong></p><p>I understand you're asking about: "<em>${question}</em>"</p><p>I can help you with:</p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li>📈 Real estate investment strategies</li><li>🏠 Property search and selection tips</li><li>🏡 Smart home technology benefits</li><li>👥 Property and tenant management</li><li>📊 Property value analysis</li><li>📉 Current market trends</li><li>🏢 Specific property information</li></ul><p style="margin-top: 0.8rem;">Try asking about a specific property or one of my quick questions for instant detailed answers!</p>`,
        `<p><strong>💡 AI-Powered Real Estate Insights</strong></p><p>Your question about "<em>${question}</em>" is noted. As your ESTATIQ assistant, I specialize in:</p><ul style="margin-top: 0.5rem; padding-left: 1.2rem;"><li>🏠 Detailed property information and comparisons</li><li>💰 Investment analysis and market predictions</li><li>🏡 Smart home technology and automation</li><li>📋 Property management best practices</li><li>🔍 Finding properties that match your criteria</li><li>📈 Understanding market trends and opportunities</li></ul><p style="margin-top: 0.8rem;">Ask me about any property by name or let me know what type of real estate guidance you need!</p>`
    ];
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

function initChatScroll() {
    const messages = document.getElementById('chatMessages');
    if (messages) {
        setTimeout(() => {
            messages.scrollTop = messages.scrollHeight;
        }, 100);
    }
}

function toggleMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Close menu when a link is clicked
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Export for router
export class PageManager {}
