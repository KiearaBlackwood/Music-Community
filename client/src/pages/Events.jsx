import React, { useState, useEffect } from 'react';
import EventsAPI from '../services/EventsAPI';
import '../css/Events.css'; 

const Events = () => {
    const [events, setEvents] = useState([]);
    
    useEffect(() => {
    const fetchAll = async () => {
        const data = await EventsAPI.getAllEvents()
        // Sort by date before setting state
        const sorted = data.sort((a, b) => new Date(a.date) - new Date(b.date))
        setEvents(sorted)
    }
    fetchAll()
}, [])

    return (
        <div className="events-page">
            <main className="events-grid">
                {events && events.length > 0 ? (
                    events.map((event) => (
                        <div key={event.id} className="event-card" style={{ backgroundImage: `url(${event.image})` }}>
                            <div className="event-info">
                                <h3>{event.title}</h3>
                                <p>{event.date} • {event.time}</p>
                                <p className="event-location">{event.location}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <h2>No Events Found</h2>
                )}
            </main>
        </div>
    );
};

export default Events;