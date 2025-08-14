const db = require("../config/db");

// Create or update RSVP
exports.createOrUpdateRSVP = async (req, res) => {
  try {
    const { event_id, status } = req.body;
    const user_id = req.user.id; // from protect middleware

    if (!event_id || !status) {
      return res
        .status(400)
        .json({ message: "Event ID and status are required" });
    }

    // Check if RSVP already exists for this user & event
    const [existing] = await db.query(
      "SELECT * FROM rsvps WHERE event_id = ? AND user_id = ?",
      [event_id, user_id]
    );

    if (existing.length > 0) {
      // Update
      await db.query(
        "UPDATE rsvps SET status = ? WHERE event_id = ? AND user_id = ?",
        [status, event_id, user_id]
      );
      return res.json({ message: "RSVP updated successfully" });
    } else {
      // Insert new
      await db.query(
        "INSERT INTO rsvps (event_id, user_id, status) VALUES (?, ?, ?)",
        [event_id, user_id, status]
      );
      return res.status(201).json({ message: "RSVP added successfully" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all RSVPs for the logged-in user
exports.getUserRSVPs = async (req, res) => {
  try {
    const user_id = req.user.id;
    const [rows] = await db.query("SELECT * FROM rsvps WHERE user_id = ?", [
      user_id,
    ]);
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get RSVP summary for an event
exports.getEventRSVPSummary = async (req, res) => {
  try {
    const eventId = req.params.eventId;
    const [summary] = await db.query(
      `SELECT status, COUNT(*) as count 
             FROM rsvps 
             WHERE event_id = ?
             GROUP BY status`,
      [eventId]
    );
    res.json(summary);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
