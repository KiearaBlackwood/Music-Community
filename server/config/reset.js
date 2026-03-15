import { pool } from './database.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import eventData from '../data/event.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

// Locations Table
const createLocationsTable = async () => {
    const createTableQuery = `
        DROP TABLE IF EXISTS locations CASCADE;
        CREATE TABLE IF NOT EXISTS locations (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            address VARCHAR(255) NOT NULL,
            city VARCHAR(255) NOT NULL,
            state VARCHAR(255) NOT NULL,
            zip VARCHAR(10) NOT NULL,
            image TEXT NOT NULL
        );
    `;
    try {
        await pool.query(createTableQuery);
        console.log('Successfully created locations table.');
    } catch (err) {
        console.error('Error creating locations table', err);
    }
};

// Events Table
const createEventsTable = async () => {
    const createTableQuery = `
        DROP TABLE IF EXISTS events CASCADE;
        CREATE TABLE IF NOT EXISTS events (
            id SERIAL PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            date VARCHAR(255) NOT NULL,
            time VARCHAR(255) NOT NULL,      
            location VARCHAR(255) NOT NULL,
            image TEXT,                     
            description TEXT
        );
    `;
    try {
        await pool.query(createTableQuery);
        console.log('Successfully created events table.');
    } catch (err) {
        console.error('Error creating events table', err);
    }
};

// Seed both tables
const seedDatabase = async () => {
    await createLocationsTable();
    await createEventsTable();

    // Seed Locations 
    const locationData = [
        { name: 'Coachella Valley', address: '81800 51st Ave', city: 'Indio', state: 'CA', zip: '92201', image: 'https://tinyurl.com/coachella-venue' },
        { name: 'Corona Park, New York', address: 'Flushing Meadows', city: 'Queens', state: 'NY', zip: '11368', image: 'https://tinyurl.com/corona-park' },
        { name: 'Grant Park, Chicago', address: '337 E Randolph St', city: 'Chicago', state: 'IL', zip: '60601', image: 'https://tinyurl.com/grant-park-venue' },
        { name: 'Colorado Desert', address: 'Empire Polo Club', city: 'Indio', state: 'CA', zip: '92201', image: 'https://tinyurl.com/colorado-desert' }
    ];

    for (const loc of locationData) {
        const query = 'INSERT INTO locations (name, address, city, state, zip, image) VALUES ($1, $2, $3, $4, $5, $6)';
        await pool.query(query, [loc.name, loc.address, loc.city, loc.state, loc.zip, loc.image]);
    }
    console.log('✅ Locations seeded successfully');

    // Seed Events
    for (const event of eventData) {
        const query = 'INSERT INTO events (title, date, time, location, image) VALUES ($1, $2, $3, $4, $5)';
        const values = [event.title, event.date, event.time, event.location, event.image];
        await pool.query(query, values);
        console.log(`✅ Event: ${event.title} added successfully`);
    }
};

seedDatabase();