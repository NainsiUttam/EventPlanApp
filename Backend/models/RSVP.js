const pool = require('../config/db');

class RSVP {
  static async createOrUpdate({ userId, eventId, status }) {
    const [existing] = await pool.query(
      'SELECT id FROM rsvps WHERE user_id = ? AND event_id = ?',
      [userId, eventId]
    );

    if (existing.length > 0) {
      await pool.query(
        'UPDATE rsvps SET status = ? WHERE id = ?',
        [status, existing[0].id]
      );
      return existing[0].id;
    } else {
      const [result] = await pool.query(
        'INSERT INTO rsvps (user_id, event_id, status) VALUES (?, ?, ?)',
        [userId, eventId, status]
      );
      return result.insertId;
    }
  }

  static async getByUser(userId) {
    const [rows] = await pool.query(
      `SELECT rsvps.id, rsvps.status, events.id AS event_id, events.title, 
      events.date, events.start_time AS startTime, events.location 
      FROM rsvps 
      JOIN events ON rsvps.event_id = events.id 
      WHERE rsvps.user_id = ? AND events.date >= CURDATE()`,
      [userId]
    );
    return rows;
  }

  static async getSummaryForEvent(eventId) {
    const [rows] = await pool.query(
      `SELECT 
        SUM(CASE WHEN status = 'going' THEN 1 ELSE 0 END) AS going,
        SUM(CASE WHEN status = 'maybe' THEN 1 ELSE 0 END) AS maybe,
        SUM(CASE WHEN status = 'declined' THEN 1 ELSE 0 END) AS declined
      FROM rsvps 
      WHERE event_id = ?`,
      [eventId]
    );
    return rows[0];
  }
}

module.exports = RSVP;