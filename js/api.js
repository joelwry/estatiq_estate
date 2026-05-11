/* ============================================
   API CLIENT MODULE
   Mock API Calls with Realistic Delays
   ============================================ */

import { mockData } from './data.js';

export class APIClient {
    constructor() {
        this.baseDelay = 300;
    }

    async delay(ms = this.baseDelay) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Property endpoints
    async getProperties(filters = {}) {
        await this.delay();
        
        let properties = [...mockData.properties];
        
        if (filters.type) {
            properties = properties.filter(p => p.type === filters.type);
        }
        
        if (filters.location) {
            properties = properties.filter(p => 
                p.location.toLowerCase().includes(filters.location.toLowerCase())
            );
        }
        
        if (filters.minPrice) {
            properties = properties.filter(p => p.price >= filters.minPrice);
        }
        
        if (filters.maxPrice) {
            properties = properties.filter(p => p.price <= filters.maxPrice);
        }
        
        if (filters.bedrooms) {
            properties = properties.filter(p => p.bedrooms >= filters.bedrooms);
        }
        
        return {
            success: true,
            data: properties,
            total: properties.length
        };
    }

    async getProperty(id) {
        await this.delay();
        
        const property = mockData.properties.find(p => p.id === id);
        
        if (!property) {
            return {
                success: false,
                error: 'Property not found'
            };
        }
        
        return {
            success: true,
            data: property
        };
    }

    async searchProperties(query) {
        await this.delay(500);
        
        const results = mockData.properties.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.location.toLowerCase().includes(query.toLowerCase()) ||
            p.description.toLowerCase().includes(query.toLowerCase())
        );
        
        return {
            success: true,
            data: results
        };
    }

    // User endpoints
    async getUser(id) {
        await this.delay();
        
        const user = mockData.users.find(u => u.id === id);
        
        return {
            success: true,
            data: user || null
        };
    }

    async loginUser(email, password) {
        await this.delay(800);
        
        // Mock authentication
        const user = mockData.users.find(u => u.email === email);
        
        if (user && password === 'password') {
            return {
                success: true,
                data: {
                    ...user,
                    token: 'mock_jwt_token_' + Math.random()
                }
            };
        }
        
        return {
            success: false,
            error: 'Invalid credentials'
        };
    }

    async registerUser(userData) {
        await this.delay(800);
        
        const newUser = {
            id: Math.random().toString(36).substr(2, 9),
            ...userData,
            createdAt: new Date().toISOString()
        };
        
        return {
            success: true,
            data: newUser
        };
    }

    // Analytics endpoints
    async getAnalytics(userId) {
        await this.delay(500);
        
        return {
            success: true,
            data: {
                views: Math.floor(Math.random() * 10000),
                inquiries: Math.floor(Math.random() * 500),
                conversions: Math.floor(Math.random() * 100),
                revenue: Math.floor(Math.random() * 1000000)
            }
        };
    }

    async getInvestmentMetrics() {
        await this.delay(500);
        
        return {
            success: true,
            data: {
                totalInvested: mockData.investments.reduce((sum, inv) => sum + inv.amount, 0),
                currentValue: mockData.investments.reduce((sum, inv) => sum + inv.currentValue, 0),
                roi: 12.5,
                properties: mockData.investments.length
            }
        };
    }

    // Tenant endpoints
    async getTenantInfo(id) {
        await this.delay();
        
        const tenant = mockData.tenants.find(t => t.id === id);
        
        return {
            success: true,
            data: tenant || null
        };
    }

    async submitMaintenance(propertyId, issue) {
        await this.delay(600);
        
        return {
            success: true,
            data: {
                id: Math.random().toString(36).substr(2, 9),
                propertyId,
                issue,
                status: 'pending',
                createdAt: new Date().toISOString()
            }
        };
    }

    // Community endpoints
    async getPosts(page = 1) {
        await this.delay();
        
        const allPosts = mockData.communityPosts || [];
        const postsPerPage = 10;
        const start = (page - 1) * postsPerPage;
        const end = start + postsPerPage;
        
        return {
            success: true,
            data: allPosts.slice(start, end),
            total: allPosts.length,
            page,
            pages: Math.ceil(allPosts.length / postsPerPage)
        };
    }

    async createPost(content, authorId) {
        await this.delay(800);
        
        const newPost = {
            id: Math.random().toString(36).substr(2, 9),
            content,
            authorId,
            author: mockData.users.find(u => u.id === authorId),
            likes: 0,
            replies: 0,
            createdAt: new Date().toISOString()
        };
        
        return {
            success: true,
            data: newPost
        };
    }

    // Chat/AI endpoints
    async sendMessage(message) {
        await this.delay(1500);
        
        // Simple mock AI response
        const responses = [
            'That&apos;s a great question! Let me help you with that.',
            'I&apos;d be happy to assist. Can you provide more details?',
            'Based on your inquiry, here are some recommendations.',
            'Thank you for reaching out. I&apos;m processing your request.'
        ];
        
        const response = responses[Math.floor(Math.random() * responses.length)];
        
        return {
            success: true,
            data: {
                id: Math.random().toString(36).substr(2, 9),
                message: response,
                timestamp: new Date().toISOString()
            }
        };
    }

    // Widget endpoints
    async getWeather(location) {
        await this.delay(400);
        
        const temps = [65, 70, 75, 80, 85];
        const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'];
        
        return {
            success: true,
            data: {
                location,
                temp: temps[Math.floor(Math.random() * temps.length)],
                condition: conditions[Math.floor(Math.random() * conditions.length)],
                humidity: Math.floor(Math.random() * 100)
            }
        };
    }

    async getSmartHomeStatus() {
        await this.delay(300);
        
        return {
            success: true,
            data: {
                temperature: 72,
                humidity: 45,
                lights: 'on',
                security: 'armed',
                devices: [
                    { name: 'Living Room Light', status: 'on' },
                    { name: 'Bedroom Light', status: 'off' },
                    { name: 'Front Door Lock', status: 'locked' },
                    { name: 'Thermostat', status: 'on' }
                ]
            }
        };
    }
}
