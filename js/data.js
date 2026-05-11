/* ============================================
   MOCK DATA
   Sample Data for ESTATIQ
   ============================================ */

export const mockData = {
    properties: [
        {
            id: '1',
            name: 'Modern Downtown Penthouse',
            location: 'New York, NY',
            price: 2500000,
            bedrooms: 3,
            bathrooms: 2.5,
            sqft: 2500,
            type: 'apartment',
            image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D',
            rating: 4.8,
            reviews: 124,
            description: 'Luxury penthouse with panoramic city views, high-end finishes, and smart home technology.',
            features: ['Smart Home', 'Gym', 'Pool', 'Concierge', 'Rooftop Terrace'],
            availability: '2024-02-15'
        },
        {
            id: '2',
            name: 'Coastal Family Home',
            location: 'Santa Monica, CA',
            price: 1800000,
            bedrooms: 4,
            bathrooms: 3,
            sqft: 3200,
            type: 'house',
            image: 'https://images.unsplash.com/photo-1634344656611-0773d8dbbe2c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cmVhbCUyMGVzdGF0ZXxlbnwwfHwwfHx8MA%3D%3D',
            rating: 4.9,
            reviews: 89,
            description: 'Beautiful beachfront property with ocean views, large backyard, and modern amenities.',
            features: ['Ocean View', 'Private Beach Access', 'Gourmet Kitchen', 'Home Theater'],
            availability: '2024-03-01'
        },
        {
            id: '3',
            name: 'Historic Brownstone',
            location: 'Brooklyn, NY',
            price: 1400000,
            bedrooms: 3,
            bathrooms: 2,
            sqft: 2000,
            type: 'townhouse',
            image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D',
            rating: 4.7,
            reviews: 56,
            description: 'Charming brownstone in prime Brooklyn location with restored original features.',
            features: ['Original Hardwood', 'Fireplace', 'Garden', 'Outdoor Space'],
            availability: '2024-02-28'
        },
        {
            id: '4',
            name: 'Luxury Condo Tower',
            location: 'Miami, FL',
            price: 950000,
            bedrooms: 2,
            bathrooms: 2,
            sqft: 1500,
            type: 'apartment',
            image: 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D',
            rating: 4.6,
            reviews: 102,
            description: 'Modern luxury condo with resort-style amenities and stunning water views.',
            features: ['Water View', 'Fitness Center', 'Spa', 'Valet Parking'],
            availability: '2024-02-10'
        },
        {
            id: '5',
            name: 'Contemporary Estate',
            location: 'Los Angeles, CA',
            price: 3200000,
            bedrooms: 5,
            bathrooms: 4.5,
            sqft: 4500,
            type: 'house',
            image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D',
            rating: 4.9,
            reviews: 78,
            description: 'Stunning contemporary mansion with infinity pool, cinema, and guest house.',
            features: ['Infinity Pool', 'Home Cinema', 'Guest House', 'Wine Cellar', 'Smart Automation'],
            availability: '2024-03-15'
        },
        {
            id: '6',
            name: 'Urban Studio Loft',
            location: 'San Francisco, CA',
            price: 650000,
            bedrooms: 1,
            bathrooms: 1,
            sqft: 800,
            type: 'apartment',
            image: 'https://media.istockphoto.com/id/2234177242/photo/new-north-carolina-water-front-neighborhood-homes-sunset-night-wide-shot.webp?a=1&b=1&s=612x612&w=0&k=20&c=VXz2RH-YvQqgsugwXWNJcSsQNucYVhjMfth2lkxdiLI=',
            rating: 4.5,
            reviews: 45,
            description: 'Trendy loft in hip neighborhood with exposed brick and industrial charm.',
            features: ['High Ceilings', 'Industrial Design', 'Downtown Location', 'Walkable Area'],
            availability: '2024-02-20'
        },
        {
            id: '7',
            name: 'Green Valley Townhouse',
            location: 'Denver, CO',
            price: 950000,
            bedrooms: 4,
            bathrooms: 3,
            sqft: 2800,
            type: 'townhouse',
            image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D',
            rating: 4.7,
            reviews: 58,
            description: 'Comfortable family townhouse with garden patio and a quiet neighborhood.',
            features: ['Private Garden', 'Two-Car Garage', 'Open Layout', 'Smart Thermostat'],
            availability: '2024-03-10'
        },
        {
            id: '8',
            name: 'Midtown Studio Loft',
            location: 'Chicago, IL',
            price: 650000,
            bedrooms: 1,
            bathrooms: 1,
            sqft: 900,
            type: 'apartment',
            image: 'https://media.istockphoto.com/id/2234177242/photo/new-north-carolina-water-front-neighborhood-homes-sunset-night-wide-shot.webp?a=1&b=1&s=612x612&w=0&k=20&c=VXz2RH-YvQqgsugwXWNJcSsQNucYVhjMfth2lkxdiLI=',
            rating: 4.6,
            reviews: 31,
            description: 'Stylish studio loft near the city center, perfect for busy professionals.',
            features: ['Transit Access', 'Open Kitchen', 'Gym Nearby', 'Pet Friendly'],
            availability: '2024-04-05'
        },
        {
            id: '9',
            name: 'Sunset Beach Villa',
            location: 'Malibu, CA',
            price: 4200000,
            bedrooms: 5,
            bathrooms: 4,
            sqft: 4200,
            type: 'house',
            image: 'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D',
            rating: 4.9,
            reviews: 95,
            description: 'Exclusive beachfront villa with sunset views and luxury finishes.',
            features: ['Ocean View', 'Private Beach', 'Infinity Pool', 'Wine Cellar'],
            availability: '2024-05-01'
        },
        {
            id: '10',
            name: 'Tech Hub Apartment',
            location: 'Seattle, WA',
            price: 1200000,
            bedrooms: 2,
            bathrooms: 2,
            sqft: 1400,
            type: 'apartment',
            image: 'https://images.unsplash.com/photo-1593696140826-c58b021acf8b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D',
            rating: 4.7,
            reviews: 42,
            description: 'Modern apartment in the heart of tech district with co-working spaces.',
            features: ['Smart Home', 'Co-working Lounge', 'Rooftop Deck', 'Gym'],
            availability: '2024-03-20'
        },
        {
            id: '11',
            name: 'Mountain Retreat Cabin',
            location: 'Aspen, CO',
            price: 1600000,
            bedrooms: 3,
            bathrooms: 2.5,
            sqft: 2200,
            type: 'house',
            image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmVhbCUyMGVzdGF0ZXxlbnwwfHwwfHx8MA%3D%3D',
            rating: 4.8,
            reviews: 67,
            description: 'Cozy mountain cabin with fireplace and ski access nearby.',
            features: ['Fireplace', 'Ski Access', 'Hot Tub', 'Mountain View'],
            availability: '2024-04-15'
        },
        {
            id: '12',
            name: 'Downtown Austin Loft',
            location: 'Austin, TX',
            price: 750000,
            bedrooms: 2,
            bathrooms: 1.5,
            sqft: 1100,
            type: 'apartment',
            image: 'https://plus.unsplash.com/premium_photo-1689609950112-d66095626efb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cmVhbCUyMGVzdGF0ZXxlbnwwfHwwfHx8MA%3D%3D',
            rating: 4.6,
            reviews: 38,
            description: 'Trendy loft in the vibrant downtown. Walk to restaurants and bars.',
            features: ['City View', 'Rooftop Patio', 'Walkable Area', 'Pet Friendly'],
            availability: '2024-02-28'
        },
        {
            id: '13',
            name: 'Suburban Family Home',
            location: 'Portland, OR',
            price: 850000,
            bedrooms: 4,
            bathrooms: 2.5,
            sqft: 3000,
            type: 'house',
            image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmVhbCUyMGVzdGF0ZXxlbnwwfHwwfHx8MA%3D%3D',
            rating: 4.7,
            reviews: 54,
            description: 'Spacious family home with large yard and good schools nearby.',
            features: ['Large Yard', 'Good Schools', 'Safe Neighborhood', 'Deck'],
            availability: '2024-03-05'
        },
        {
            id: '14',
            name: 'Historic Mansion',
            location: 'Boston, MA',
            price: 2200000,
            bedrooms: 6,
            bathrooms: 4,
            sqft: 5500,
            type: 'house',
            image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D',
            rating: 4.8,
            reviews: 73,
            description: 'Beautifully restored historic mansion with original details and character.',
            features: ['Original Details', 'Library', 'Wine Cellar', 'Gardens'],
            availability: '2024-04-10'
        },
        {
            id: '15',
            name: 'Waterfront Condo',
            location: 'San Diego, CA',
            price: 1500000,
            bedrooms: 3,
            bathrooms: 2.5,
            sqft: 1800,
            type: 'apartment',
            image: 'https://media.istockphoto.com/id/2234177242/photo/new-north-carolina-water-front-neighborhood-homes-sunset-night-wide-shot.webp?a=1&b=1&s=612x612&w=0&k=20&c=VXz2RH-YvQqgsugwXWNJcSsQNucYVhjMfth2lkxdiLI=',
            rating: 4.7,
            reviews: 51,
            description: 'Elegant waterfront condo with bay views and resort-style amenities.',
            features: ['Bay View', 'Pool', 'Concierge', 'Marina Access'],
            availability: '2024-03-25'
        },
        {
            id: '16',
            name: 'Modern Glass House',
            location: 'Phoenix, AZ',
            price: 1100000,
            bedrooms: 3,
            bathrooms: 3,
            sqft: 2600,
            type: 'house',
            image: 'https://images.unsplash.com/photo-1448630360428-65456885c650?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHJlYWwlMjBlc3RhdGV8ZW58MHx8MHx8fDA%3D',
            rating: 4.6,
            reviews: 46,
            description: 'Contemporary home featuring floor-to-ceiling glass and modern design.',
            features: ['Modern Design', 'Glass Features', 'Solar Panels', 'Smart Home'],
            availability: '2024-02-20'
        }
    ],

    users: [
        {
            id: 'user1',
            name: 'John Investor',
            email: 'john@example.com',
            role: 'investor',
            joinDate: '2023-01-15',
            properties: 3,
            investments: 500000,
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
        },
        {
            id: 'user2',
            name: 'Sarah Landlord',
            email: 'sarah@example.com',
            role: 'landlord',
            joinDate: '2022-06-20',
            properties: 5,
            tenants: 8,
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
        },
        {
            id: 'user3',
            name: 'Michael Tenant',
            email: 'michael@example.com',
            role: 'tenant',
            joinDate: '2023-09-10',
            leaseEnd: '2025-09-09',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael'
        }
    ],

    tenants: [
        {
            id: 'tenant1',
            name: 'Alice Johnson',
            email: 'alice@example.com',
            phone: '555-0101',
            leaseStart: '2023-01-01',
            leaseEnd: '2025-12-31',
            rentAmount: 2500,
            paymentStatus: 'current',
            emergencyContact: 'Bob Johnson',
            emergencyPhone: '555-0102'
        },
        {
            id: 'tenant2',
            name: 'David Chen',
            email: 'david@example.com',
            phone: '555-0201',
            leaseStart: '2022-06-01',
            leaseEnd: '2025-05-31',
            rentAmount: 3000,
            paymentStatus: 'current',
            emergencyContact: 'Lisa Chen',
            emergencyPhone: '555-0202'
        }
    ],

    tenantProperties: [
        {
            id: 'rental1',
            propertyId: '2',
            tenantName: 'Michael Tenant',
            monthlyRent: 2800,
            leaseStart: '2024-02-01',
            leaseEnd: '2025-02-01',
            nextPayment: '2024-05-01',
            status: 'Active',
            propertyType: 'House'
        },
        {
            id: 'rental2',
            propertyId: '4',
            tenantName: 'Sarah Landlord',
            monthlyRent: 2400,
            leaseStart: '2024-01-01',
            leaseEnd: '2024-12-31',
            nextPayment: '2024-05-01',
            status: 'Active',
            propertyType: 'Condo'
        }
    ],

    maintenanceRequests: [
        {
            id: 'maint1',
            propertyId: '2',
            title: 'Leaky kitchen faucet',
            status: 'In Progress',
            date: '2024-04-18',
            priority: 'Medium',
            notes: 'Plumber scheduled for next Tuesday.'
        },
        {
            id: 'maint2',
            propertyId: '4',
            title: 'Heating unit check',
            status: 'Pending',
            date: '2024-04-12',
            priority: 'Low',
            notes: 'Needs inspection before winter.'
        }
    ],

    rentPayments: [
        {
            id: 'payment1',
            propertyId: '2',
            amount: 2800,
            date: '2024-04-01',
            status: 'Paid'
        },
        {
            id: 'payment2',
            propertyId: '4',
            amount: 2400,
            date: '2024-04-01',
            status: 'Paid'
        }
    ],

    leases: [
        {
            id: 'lease1',
            propertyId: '2',
            title: 'Downtown Family Home Lease',
            leaseStart: '2024-02-01',
            leaseEnd: '2025-02-01',
            monthlyRent: 2800,
            file: 'Lease-Agreement-2.pdf'
        },
        {
            id: 'lease2',
            propertyId: '4',
            title: 'Luxury Condo Lease',
            leaseStart: '2024-01-01',
            leaseEnd: '2024-12-31',
            monthlyRent: 2400,
            file: 'Lease-Agreement-4.pdf'
        }
    ],

    investments: [
        {
            id: 'inv1',
            propertyId: 'prop1',
            amount: 150000,
            roi: 8.5,
            currentValue: 162750,
            purchaseDate: '2022-03-15',
            status: 'active'
        },
        {
            id: 'inv2',
            propertyId: 'prop2',
            amount: 200000,
            roi: 12.3,
            currentValue: 224600,
            purchaseDate: '2021-11-20',
            status: 'active'
        },
        {
            id: 'inv3',
            propertyId: 'prop3',
            amount: 150000,
            roi: 10.0,
            currentValue: 165000,
            purchaseDate: '2023-02-01',
            status: 'active'
        }
    ],

    communityPosts: [
        {
            id: 'post1',
            authorId: 'user1',
            author: { name: 'John Investor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
            content: 'Just closed on my 3rd property in the downtown area! Excited about the market potential here.',
            likes: 42,
            replies: 8,
            createdAt: '2024-01-15T10:30:00Z'
        },
        {
            id: 'post2',
            authorId: 'user2',
            author: { name: 'Sarah Landlord', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
            content: 'Tips for managing multiple properties: stay organized with a good system. ESTATIQ has been a game-changer!',
            likes: 67,
            replies: 15,
            createdAt: '2024-01-14T15:45:00Z'
        },
        {
            id: 'post3',
            authorId: 'user3',
            author: { name: 'Michael Tenant', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael' },
            content: 'Love my new apartment! The smart home features make daily life so convenient.',
            likes: 23,
            replies: 5,
            createdAt: '2024-01-13T12:20:00Z'
        }
    ],

    reviews: [
        {
            id: 'rev1',
            propertyId: '1',
            author: 'Sarah M.',
            rating: 5,
            comment: 'Amazing property! The views are incredible and the service is top-notch.',
            date: '2024-01-10'
        },
        {
            id: 'rev2',
            propertyId: '1',
            author: 'James K.',
            rating: 4,
            comment: 'Great location and modern amenities. Only minor issue with parking.',
            date: '2024-01-05'
        }
    ],

    articles: [
        {
            id: 'art1',
            title: 'The Future of Smart Homes in Real Estate',
            excerpt: 'Exploring how IoT and automation are transforming residential properties...',
            author: 'Expert Analyst',
            date: '2024-01-15',
            readTime: 5
        },
        {
            id: 'art2',
            title: '5 Investment Strategies for 2024',
            excerpt: 'A comprehensive guide to maximizing returns in the current market...',
            author: 'Investment Pro',
            date: '2024-01-12',
            readTime: 8
        }
    ]
};
