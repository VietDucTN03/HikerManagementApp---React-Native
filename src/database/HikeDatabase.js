// database/HikeDatabase.js
import * as SQLite from 'expo-sqlite';

let db = null;

export const openDatabase = async () => {
    if (db) return db;
    db = await SQLite.openDatabaseAsync('mhike.db');
    return db;
};

export const initDatabase = async () => {
    const db = await openDatabase();
    await db.execAsync(`
    CREATE TABLE IF NOT EXISTS hikes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      location TEXT,
      date TEXT,
      parking TEXT,
      length TEXT,
      difficulty TEXT,
      description TEXT
    );
  `);
    await db.execAsync(`
    CREATE TABLE IF NOT EXISTS observations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      hike_id INTEGER,
      observation TEXT,
      time TEXT,
      comment TEXT
    );
  `);
};

// ------------------- HIKES CRUD -------------------

export const addHike = async (hike) => {
    const db = await openDatabase();
    const result = await db.runAsync(
        `INSERT INTO hikes (name, location, date, parking, length, difficulty, description)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            hike.name,
            hike.location,
            hike.date,
            hike.parking,
            hike.length,
            hike.difficulty,
            hike.description,
        ]
    );
    return result.insertId;
};

export const getAllHikes = async () => {
    const db = await openDatabase();
    const rows = await db.getAllAsync(`SELECT * FROM hikes ORDER BY date DESC`);
    return rows;
};

export const getHikeById = async (id) => {
    const db = await openDatabase();
    const rows = await db.getAllAsync(`SELECT * FROM hikes WHERE id = ?`, [id]);
    return rows.length ? rows[0] : null;
};

export const updateHike = async (hike) => {
    const db = await openDatabase();
    const result = await db.runAsync(
        `UPDATE hikes SET name=?, location=?, date=?, parking=?, length=?, difficulty=?, description=? WHERE id=?`,
        [
            hike.name,
            hike.location,
            hike.date,
            hike.parking,
            hike.length,
            hike.difficulty,
            hike.description,
            hike.id,
        ]
    );
    return result.rowsAffected > 0;
};

export const deleteHike = async (id) => {
    const db = await openDatabase();
    await db.runAsync(`DELETE FROM observations WHERE hike_id = ?`, [id]);
    const result = await db.runAsync(`DELETE FROM hikes WHERE id = ?`, [id]);
    return result.rowsAffected > 0;
};

export const getHikesFiltered = async (search = '', sortOption = 'newest', difficulty = 'All') => {
    const db = await openDatabase();
    let query = 'SELECT * FROM hikes';
    const params = [];

    // Filter theo search
    if (search) {
        query += ' WHERE name LIKE ? OR location LIKE ?';
        params.push(`%${search}%`, `%${search}%`);
    }

    // Filter theo difficulty
    if (difficulty !== 'All') {
        if (search) query += ' AND difficulty = ?';
        else query += ' WHERE difficulty = ?';
        params.push(difficulty);
    }

    // Sort
    if (sortOption === 'newest') query += ' ORDER BY date DESC';
    else query += ' ORDER BY date ASC';

    const rows = await db.getAllAsync(query, params);
    return rows;
};

// ------------------- OBSERVATIONS CRUD -------------------

export const addObservation = async (hikeId, observation, time, comment) => {
    const db = await openDatabase();
    const result = await db.runAsync(
        `INSERT INTO observations (hike_id, observation, time, comment) VALUES (?, ?, ?, ?)`,
        [hikeId, observation, time, comment]
    );
    return result.insertId;
};

export const getObservationsForHike = async (hikeId) => {
    const db = await openDatabase();
    const rows = await db.getAllAsync(
        `SELECT * FROM observations WHERE hike_id=? ORDER BY time DESC`,
        [hikeId]
    );
    return rows;
};

export const getObservationById = async (obsId) => {
    const db = await openDatabase();
    const rows = await db.getAllAsync(`SELECT * FROM observations WHERE id = ?`, [obsId]);
    return rows.length ? rows[0] : null;
};

export const updateObservation = async (obsId, observation, comment) => {
    const db = await openDatabase();
    try {
        await db.runAsync(
            `UPDATE observations SET observation=?, comment=? WHERE id=?`,
            [observation, comment, obsId]
        );
        return true;
    } catch (error) {
        console.error('SQLite update observation error:', error);
        return false;
    }
};

export const deleteObservation = async (obsId) => {
    const db = await openDatabase();
    try {
        await db.runAsync(`DELETE FROM observations WHERE id = ?`, [obsId]);
        return true;
    } catch (error) {
        console.error('SQLite delete observation error:', error);
        return false;
    }
};

export const getObservationsFiltered = async (hikeId, search = '', sortOption = 'newest') => {
    const db = await openDatabase();
    let query = 'SELECT * FROM observations WHERE hike_id = ?';
    const params = [hikeId];

    // Search
    if (search) {
        query += ' AND observation LIKE ?';
        params.push(`%${search}%`);
    }

    // Sort
    if (sortOption === 'newest') query += ' ORDER BY time DESC';
    else query += ' ORDER BY time ASC';

    const rows = await db.getAllAsync(query, params);
    return rows;
};