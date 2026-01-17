// ========================================
// USAGE EXAMPLES FOR API INTEGRATION
// Copy these patterns into your components
// ========================================

// ========================================
// Example 1: Upload Hero Section with Image
// ========================================

import { API } from '../utils/apiService';

export const uploadHeroExample = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', 'Full Stack Developer');
    formData.append('name', 'John Doe');
    formData.append('description', 'I build amazing apps');
    formData.append('buttonOne', 'View Work');
    formData.append('buttonTwo', 'Contact Me');
    formData.append('photo', e.target.photo.files[0]); // REQUIRED

    try {
        const result = await API.hero.create(formData);
        console.log('Created:', result.insertedId);
        alert('Hero section created!');
    } catch (error) {
        alert('Error uploading hero: ' + error.message);
    }
};

// ========================================
// Example 2: Fetch and Display Hero
// ========================================

import { useEffect, useState } from 'react';
import { API, getImageUrl } from '../utils/apiService';

function HeroDisplay() {
    const [heroes, setHeroes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHeroes = async () => {
            try {
                const data = await API.hero.getAll();
                setHeroes(data);
            } catch (error) {
                console.error('Error fetching heroes:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchHeroes();
    }, []);

    if (loading) return <p>Loading...</p>;

    return (
        <div>
            {heroes.map((hero) => (
                <div key={hero._id}>
                    <h2>{hero.heroName}</h2>
                    <p>{hero.heroDescription}</p>
                    {hero.heroPhoto && (
                        <img
                            src={API.image.getUrl(hero.heroPhoto)}
                            alt={hero.heroName}
                            style={{ maxWidth: '400px' }}
                        />
                    )}
                </div>
            ))}
        </div>
    );
}

// ========================================
// Example 3: Upload About Section
// ========================================

export const uploadAboutExample = async (formData) => {
    try {
        const result = await API.about.create(formData);
        return result;
    } catch (error) {
        console.error('About upload failed:', error);
        throw error;
    }
};

// ========================================
// Example 4: Upload Portfolio Item
// ========================================

export const uploadPortfolioExample = async (formData) => {
    try {
        const result = await API.portfolio.create(formData);
        return result;
    } catch (error) {
        console.error('Portfolio upload failed:', error);
        throw error;
    }
};

// ========================================
// Example 5: Upload Service with Icon
// ========================================

export const uploadServiceExample = async (title, description, iconFile) => {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('icon', iconFile); // REQUIRED

    try {
        const result = await API.service.create(formData);
        return result;
    } catch (error) {
        console.error('Service upload failed:', error);
        throw error;
    }
};

// ========================================
// Example 6: Upload Ideas with Multiple Icons
// ========================================

export const uploadIdeasExample = async (formData) => {
    // formData should contain:
    // - title, description, photo (REQUIRED)
    // - ideaOneTitle, ideaOneDescription, iconOne (optional)
    // - ideaTwoTitle, ideaTwoDescription, iconTwo (optional)
    // - ideaThreeTitle, ideaThreeDescription, iconThree (optional)
    // - ideaFourTitle, ideaFourDescription, iconFour (optional)

    try {
        const result = await API.ideas.create(formData);
        return result;
    } catch (error) {
        console.error('Ideas upload failed:', error);
        throw error;
    }
};

// ========================================
// Example 7: Delete Any Item
// ========================================

export const deleteItemExample = async (type, id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
        return;
    }

    try {
        const result = await API[type].delete(id);
        console.log('Deleted:', result);
        alert('Item deleted successfully!');
    } catch (error) {
        alert('Error deleting item: ' + error.message);
    }
};

// ========================================
// Example 8: Display Services with Icons
// ========================================

function ServiceDisplay() {
    const [services, setServices] = useState([]);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const data = await API.service.getAll();
                setServices(data);
            } catch (error) {
                console.error('Error fetching services:', error);
            }
        };

        fetchServices();
    }, []);

    return (
        <div className="services-grid">
            {services.map((service) => (
                <div key={service._id} className="service-card">
                    {service.serviceIcon && (
                        <img
                            src={API.image.getUrl(service.serviceIcon)}
                            alt={service.serviceTitle}
                            style={{ width: '50px', height: '50px' }}
                        />
                    )}
                    <h3>{service.serviceTitle}</h3>
                    <p>{service.serviceDescription}</p>
                    <button onClick={() => deleteItemExample('service', service._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

// ========================================
// Example 9: Display Ideas with Multiple Icons
// ========================================

function IdeasDisplay() {
    const [ideas, setIdeas] = useState([]);

    useEffect(() => {
        const fetchIdeas = async () => {
            try {
                const data = await API.ideas.getAll();
                setIdeas(data);
            } catch (error) {
                console.error('Error fetching ideas:', error);
            }
        };

        fetchIdeas();
    }, []);

    return (
        <div>
            {ideas.map((idea) => (
                <div key={idea._id} className="ideas-section">
                    <h2>{idea.ideaTitle}</h2>
                    <p>{idea.ideaDescription}</p>

                    {idea.ideaPhoto && (
                        <img
                            src={API.image.getUrl(idea.ideaPhoto)}
                            alt="Ideas"
                            style={{ maxWidth: '100%' }}
                        />
                    )}

                    <div className="ideas-grid">
                        {idea.ideaOneIcon && (
                            <div className="idea-item">
                                <img src={API.image.getUrl(idea.ideaOneIcon)} alt="Idea 1" />
                                <h4>{idea.ideaOneTitle}</h4>
                                <p>{idea.ideaOneDescription}</p>
                            </div>
                        )}

                        {idea.ideaTwoIcon && (
                            <div className="idea-item">
                                <img src={API.image.getUrl(idea.ideaTwoIcon)} alt="Idea 2" />
                                <h4>{idea.ideaTwoTitle}</h4>
                                <p>{idea.ideaTwoDescription}</p>
                            </div>
                        )}

                        {idea.ideaThreeIcon && (
                            <div className="idea-item">
                                <img src={API.image.getUrl(idea.ideaThreeIcon)} alt="Idea 3" />
                                <h4>{idea.ideaThreeTitle}</h4>
                                <p>{idea.ideaThreeDescription}</p>
                            </div>
                        )}

                        {idea.ideaFourIcon && (
                            <div className="idea-item">
                                <img src={API.image.getUrl(idea.ideaFourIcon)} alt="Idea 4" />
                                <h4>{idea.ideaFourTitle}</h4>
                                <p>{idea.ideaFourDescription}</p>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}

// ========================================
// Example 10: Add Contact (No Image)
// ========================================

export const addContactExample = async (contactData) => {
    // contactData should contain: numbers, emails, address, mapLink
    try {
        const result = await API.contact.create(contactData);
        return result;
    } catch (error) {
        console.error('Contact creation failed:', error);
        throw error;
    }
};

// ========================================
// Example 11: Add Message (No Image)
// ========================================

export const addMessageExample = async (messageData) => {
    try {
        const result = await API.message.create(messageData);
        return result;
    } catch (error) {
        console.error('Message creation failed:', error);
        throw error;
    }
};

// ========================================
// Example 12: Add User
// ========================================

export const addUserExample = async (email) => {
    try {
        const result = await API.users.create(email);
        return result;
    } catch (error) {
        console.error('User creation failed:', error);
        throw error;
    }
};

// ========================================
// IMPORTANT: To change the API Base URL
// ========================================
// Go to: src/utils/apiConfig.js
// Change the API_BASE_URL constant
// All API calls will automatically use the new URL!
//
// Example:
// export const API_BASE_URL = 'http://localhost:3112';  // Change this line
