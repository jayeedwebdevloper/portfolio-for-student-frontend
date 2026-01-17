// ========================================
// Centralized API Configuration
// Change BASE_URL here and it updates everywhere!
// ========================================

export const API_BASE_URL = 'https://portfolio-for-student-backend.vercel.app';

// ========================================
// API Endpoints Constants
// ========================================

export const API_ENDPOINTS = {
    // Hero Endpoints
    HERO: {
        CREATE: '/hero',
        GET_ALL: '/hero',
        GET_ONE: (id) => `/hero/${id}`,
        DELETE: (id) => `/hero/${id}`,
    },

    // About Endpoints
    ABOUT: {
        CREATE: '/about',
        GET_ALL: '/about',
        GET_ONE: (id) => `/about/${id}`,
        DELETE: (id) => `/about/${id}`,
    },

    // Portfolio Endpoints
    PORTFOLIO: {
        CREATE: '/portfolio',
        GET_ALL: '/portfolio',
        GET_ONE: (id) => `/portfolio/${id}`,
        DELETE: (id) => `/portfolio/${id}`,
    },

    // Ideas Endpoints
    IDEAS: {
        CREATE: '/ideas',
        GET_ALL: '/ideas',
        GET_ONE: (id) => `/ideas/${id}`,
        DELETE: (id) => `/ideas/${id}`,
    },

    // Service Endpoints
    SERVICE: {
        CREATE: '/service',
        GET_ALL: '/service',
        GET_ONE: (id) => `/service/${id}`,
        DELETE: (id) => `/service/${id}`,
    },

    // Contact Endpoints
    CONTACT: {
        CREATE: '/contact',
        GET_ALL: '/contact',
        GET_ONE: (id) => `/contact/${id}`,
        DELETE: (id) => `/contact/${id}`,
    },

    // Footer Endpoints
    FOOTER: {
        CREATE: '/footer',
        GET_ALL: '/footer',
        GET_ONE: (id) => `/footer/${id}`,
        DELETE: (id) => `/footer/${id}`,
    },

    // Message Endpoints
    MESSAGE: {
        CREATE: '/message',
        GET_ALL: '/message',
        GET_ONE: (id) => `/message/${id}`,
        DELETE: (id) => `/message/${id}`,
    },

    // User Endpoints
    USERS: {
        CREATE: '/add-user',
        GET_ALL: '/users',
    },

    // Image Endpoints
    IMAGE: {
        GET: (id) => `/image/${id}`,
    },
};

// ========================================
// Helper Function to Build Full URLs
// ========================================

export const getFullUrl = (endpoint) => {
    return `${API_BASE_URL}${endpoint}`;
};

export const getImageUrl = (imageId) => {
    return `${API_BASE_URL}${API_ENDPOINTS.IMAGE.GET(imageId)}`;
};
