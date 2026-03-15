const API_URL = '/api/events';

// Fetches a single event by its ID
export const getEventById = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) throw new Error('Event not found');
        return await response.json();
    } catch (error) {
        console.error(`Error fetching event ${id}:`, error);
    }
};

// Fetches every event in the database
export const getAllEvents = async () => {
    try {
        const response = await fetch(API_URL);
        return await response.json();
    } catch (error) {
        console.error("Error fetching all events:", error);
        return [];
    }
};

// Fetches events filtered by a specific location name
export const getEventsByLocation = async (locationName) => {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        return data.filter(event => event.location === locationName);
    } catch (error) {
        console.error(`Error fetching events for ${locationName}:`, error);
        return [];
    }
};

const EventsAPI = {
    getAllEvents,
    getEventsByLocation,
    getEventById 
};

export default EventsAPI;