const API_URL = '/api/locations';

const getAllLocations = async () => {
    try {
        const response = await fetch('/api/locations');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("❌ Error fetching all locations:", error);
        return [];
    }
};

const getLocationById = async (id) => {
    try {
        const response = await fetch(`/api/locations/${id}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(`❌ Error fetching location with ID ${id}:`, error);
    }
};

export default {
    getAllLocations,
    getLocationById
};