import React, { useState, useEffect } from 'react'
import LocationsAPI from '../services/LocationsAPI'
import unitygrid from '../assets/unitygrid.jpg'
import '../css/Locations.css'

const Locations = () => {

    const [locations, setLocations] = useState([])

    useEffect(() => {
        (async () => {
            try {
                const locationsData = await LocationsAPI.getAllLocations()
                setLocations(locationsData)

            }
            catch (error) {
                //throw error
                console.error(error)
            }
        }) ()
    }, [])

    return (
        <div className='available-locations'>
            <div className='map-container'>
                <img src={unitygrid} alt="UnityGrid Plaza" />
                <svg viewBox="0 0 1000 600">
                    <a href='/location/1'><polygon id="venue1" points="0,0 200,0 200,400 0,400" /></a>
                    <a href='/location/2'><polygon id="venue2" points="350,350 450,16 570,16 670,350" /></a>
                    <a href='/location/3'><polygon id="venue3" points="700,0 1000,0 1000,400 700,400" /></a>
                    <a href='/location/4'><polygon id="venue4" points="250,450 750,450 750,600 250,600" /></a>
                </svg>
            </div>
        </div>
    ) 
}

export default Locations