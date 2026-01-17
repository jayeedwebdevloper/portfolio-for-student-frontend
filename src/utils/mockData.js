// Mock API data for development when backend is not available
export const mockData = {
    about: [
        {
            _id: "1",
            aboutTitle: "About Me",
            aboutDescription: "I am a passionate developer with experience in React, Node.js, and MongoDB. I love building beautiful and functional web applications.",
            aboutPhoto: "https://via.placeholder.com/400x300",
            aboutEmail: "contact@example.com"
        }
    ],
    services: [
        {
            _id: "1",
            serviceName: "Web Development",
            serviceDescription: "Building responsive and modern web applications"
        },
        {
            _id: "2",
            serviceName: "UI/UX Design",
            serviceDescription: "Creating beautiful user interfaces and experiences"
        },
        {
            _id: "3",
            serviceName: "Mobile App Development",
            serviceDescription: "Developing cross-platform mobile applications"
        }
    ],
    ideas: [
        {
            _id: "1",
            ideaTitle: "Project Management Tool",
            ideaDescription: "A collaborative tool for managing projects"
        },
        {
            _id: "2",
            ideaTitle: "Portfolio Platform",
            ideaDescription: "A platform for showcasing portfolios"
        }
    ],
    portfolio: [
        {
            _id: "1",
            portfolioTitle: "E-commerce Platform",
            portfolioDescription: "Full-stack e-commerce solution",
            portfolioImage: "https://via.placeholder.com/300x200",
            portfolioLink: "#"
        }
    ],
    contact: [],
    message: []
};

// API helper function - connects directly to your backend API
export const apiCall = async (url, options = {}) => {
    try {
        const response = await fetch(url, options);

        // Check if response is ok
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error(`API call to ${url} failed:`, error.message);
        throw error; // Re-throw to let calling code handle it
    }
};

const getMockDataForEndpoint = (url) => {
    if (url.includes("/about")) return mockData.about;
    if (url.includes("/service")) return mockData.services;
    if (url.includes("/ideas")) return mockData.ideas;
    if (url.includes("/contact")) return mockData.contact;
    if (url.includes("/message")) return mockData.message;
    if (url.includes("/portfolio")) return mockData.portfolio;
    if (url.includes("/users")) return [];
    return [];
};
