// models/Event.js
const db = require("../config/db");

const Event = {
  getAll: async () => {
    const [rows] = await db.query("SELECT * FROM events ORDER BY date DESC");
    return rows;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM events WHERE id = ?", [id]);
    return rows[0];
  },

  create: async (eventData) => {
    const {
      title,
      description,
      date,
      startTime,
      endTime,
      location,
      createdBy,
    } = eventData;
    const [result] = await db.query(
      "INSERT INTO events (title, description, date, startTime, endTime, location, createdBy) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [title, description, date, startTime, endTime, location, createdBy]
    );
    return result.insertId;
  },

  update: async (id, eventData) => {
    const { title, description, date, startTime, endTime, location } =
      eventData;
    await db.query(
      "UPDATE events SET title=?, description=?, date=?, startTime=?, endTime=?, location=? WHERE id=?",
      [title, description, date, startTime, endTime, location, id]
    );
  },

  delete: async (id) => {
    await db.query("DELETE FROM events WHERE id=?", [id]);
  },
};

module.exports = Event;
