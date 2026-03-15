import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Event from '../components/Event'
import LocationsAPI from '../services/LocationsAPI'
import EventsAPI from '../services/EventsAPI'
import '../css/LocationEvents.css'

const LocationEvents = () => {
    const { id } = useParams()
    const [location, setLocation] = useState(null)
    const [events, setEvents] = useState([])

    useEffect(() => {
        const fetchPageData = async () => {
            try {
                // Get venue details using the ID
                const locationData = await LocationsAPI.getLocationById(id)
                setLocation(locationData)

                // Get events that match the specific venue name
                const allEvents = await EventsAPI.getAllEvents()
                const filteredEvents = allEvents.filter(event => event.location === locationData.name)
                setEvents(filteredEvents)
            } catch (error) {
                console.error("Error fetching data:", error)
            }
        }
        fetchPageData()
    }, [id])

    if (!location) return <div className="loading"><h2>Loading Venue...</h2></div>

    return (
        <div className='location-events'>
            <header className="location-header" style={{ backgroundImage: `url(${location.image})`, backgroundSize: 'cover' }}>
                <div className='location-info-overlay'>
                    <h2>{location.name}</h2>
                    <p>{location.address}, {location.city}, {location.state} {location.zip}</p>
                </div>
            </header>

            <main>
                {events && events.length > 0 ? (
                    events.map((event) => (
                        <Event
                            key={event.id}
                            id={event.id}
                            title={event.title}
                            date={event.date}
                            time={event.time}
                            image={event.image}
                        />
                    ))
                ) : (
                    <div className="no-events">
                        <h2><i className="fa-regular fa-calendar-xmark fa-shake"></i> No events scheduled here yet!</h2>
                    </div>
                )}
            </main>
        </div>
    )
}

export default LocationEvents