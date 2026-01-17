// ========================================
// API Service Functions
// Centralized API calls for all components
// ========================================

import { API_BASE_URL, API_ENDPOINTS, getFullUrl, getImageUrl } from './apiConfig';

// ========================================
// Generic API Call Handler
// ========================================

export const apiCall = async (url, options = {}) => {
    try {
        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error(`API call to ${url} failed:`, error.message);
        throw error;
    }
};

// ========================================
// Hero Section API
// ========================================

export const heroAPI = {
    create: async (formData) => {
        return apiCall(getFullUrl(API_ENDPOINTS.HERO.CREATE), {
            method: 'POST',
            body: formData, // FormData handles multipart/form-data
        });
    },

    getAll: async () => {
        return apiCall(getFullUrl(API_ENDPOINTS.HERO.GET_ALL));
    },

    getOne: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.HERO.GET_ONE(id)));
    },

    delete: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.HERO.DELETE(id)), {
            method: 'DELETE',
        });
    },
};

// ========================================
// About Section API
// ========================================

export const aboutAPI = {
    create: async (formData) => {
        return apiCall(getFullUrl(API_ENDPOINTS.ABOUT.CREATE), {
            method: 'POST',
            body: formData,
        });
    },

    getAll: async () => {
        return apiCall(getFullUrl(API_ENDPOINTS.ABOUT.GET_ALL));
    },

    getOne: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.ABOUT.GET_ONE(id)));
    },

    delete: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.ABOUT.DELETE(id)), {
            method: 'DELETE',
        });
    },
};

// ========================================
// Portfolio API
// ========================================

export const portfolioAPI = {
    create: async (formData) => {
        return apiCall(getFullUrl(API_ENDPOINTS.PORTFOLIO.CREATE), {
            method: 'POST',
            body: formData,
        });
    },

    getAll: async () => {
        return apiCall(getFullUrl(API_ENDPOINTS.PORTFOLIO.GET_ALL));
    },

    getOne: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.PORTFOLIO.GET_ONE(id)));
    },

    delete: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.PORTFOLIO.DELETE(id)), {
            method: 'DELETE',
        });
    },
};

// ========================================
// Ideas Section API
// ========================================

export const ideasAPI = {
    create: async (formData) => {
        return apiCall(getFullUrl(API_ENDPOINTS.IDEAS.CREATE), {
            method: 'POST',
            body: formData,
        });
    },

    getAll: async () => {
        return apiCall(getFullUrl(API_ENDPOINTS.IDEAS.GET_ALL));
    },

    getOne: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.IDEAS.GET_ONE(id)));
    },

    delete: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.IDEAS.DELETE(id)), {
            method: 'DELETE',
        });
    },
};

// ========================================
// Service API
// ========================================

export const serviceAPI = {
    create: async (formData) => {
        return apiCall(getFullUrl(API_ENDPOINTS.SERVICE.CREATE), {
            method: 'POST',
            body: formData,
        });
    },

    getAll: async () => {
        return apiCall(getFullUrl(API_ENDPOINTS.SERVICE.GET_ALL));
    },

    getOne: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.SERVICE.GET_ONE(id)));
    },

    delete: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.SERVICE.DELETE(id)), {
            method: 'DELETE',
        });
    },
};

// ========================================
// Contact API
// ========================================

export const contactAPI = {
    create: async (data) => {
        return apiCall(getFullUrl(API_ENDPOINTS.CONTACT.CREATE), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
    },

    getAll: async () => {
        return apiCall(getFullUrl(API_ENDPOINTS.CONTACT.GET_ALL));
    },

    getOne: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.CONTACT.GET_ONE(id)));
    },

    delete: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.CONTACT.DELETE(id)), {
            method: 'DELETE',
        });
    },
};

// ========================================
// Footer API
// ========================================

export const footerAPI = {
    create: async (data) => {
        return apiCall(getFullUrl(API_ENDPOINTS.FOOTER.CREATE), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
    },

    getAll: async () => {
        return apiCall(getFullUrl(API_ENDPOINTS.FOOTER.GET_ALL));
    },

    getOne: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.FOOTER.GET_ONE(id)));
    },

    delete: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.FOOTER.DELETE(id)), {
            method: 'DELETE',
        });
    },
};

// ========================================
// Message API
// ========================================

export const messageAPI = {
    create: async (data) => {
        return apiCall(getFullUrl(API_ENDPOINTS.MESSAGE.CREATE), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
    },

    getAll: async () => {
        return apiCall(getFullUrl(API_ENDPOINTS.MESSAGE.GET_ALL));
    },

    getOne: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.MESSAGE.GET_ONE(id)));
    },

    delete: async (id) => {
        return apiCall(getFullUrl(API_ENDPOINTS.MESSAGE.DELETE(id)), {
            method: 'DELETE',
        });
    },
};

// ========================================
// Users API
// ========================================

export const usersAPI = {
    create: async (email) => {
        return apiCall(getFullUrl(API_ENDPOINTS.USERS.CREATE), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email }),
        });
    },

    getAll: async () => {
        return apiCall(getFullUrl(API_ENDPOINTS.USERS.GET_ALL));
    },
};

// ========================================
// Image API (helper function)
// ========================================

export const imageAPI = {
    getUrl: getImageUrl, // Returns full image URL
};

// ========================================
// Export all APIs as a single object
// ========================================

export const API = {
    hero: heroAPI,
    about: aboutAPI,
    portfolio: portfolioAPI,
    ideas: ideasAPI,
    service: serviceAPI,
    contact: contactAPI,
    footer: footerAPI,
    message: messageAPI,
    users: usersAPI,
    image: imageAPI,
};

export default API;
