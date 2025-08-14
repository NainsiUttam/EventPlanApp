// controllers/eventController.js
const Event = require("../models/Event");

// ✅ Get all events
const getEvents = async (req, res) => {
  try {
    const events = await Event.getAll();
    res.json(events);
  } catch (error) {
    console.error("Error fetching events:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get event by ID
const getEventById = async (req, res) => {
  try {
    const event = await Event.getById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.json(event);
  } catch (error) {
    console.error("Error fetching event:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Create event (Admin only)
const createEvent = async (req, res) => {
  try {
    const { title, description, date, startTime, endTime, location } = req.body;

    if (
      !title ||
      !description ||
      !date ||
      !startTime ||
      !endTime ||
      !location
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const eventId = await Event.create({
      title,
      description,
      date,
      startTime,
      endTime,
      location,
      createdBy: req.user.id, // ✅ From JWT token
    });

    const newEvent = await Event.getById(eventId);
    res.status(201).json(newEvent);
  } catch (error) {
    console.error("Error creating event:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Update event
const updateEvent = async (req, res) => {
  try {
    const { title, description, date, startTime, endTime, location } = req.body;

    if (
      !title ||
      !description ||
      !date ||
      !startTime ||
      !endTime ||
      !location
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const event = await Event.getById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.createdBy !== req.user.id && req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Not authorized to update this event" });
    }

    await Event.update(req.params.id, {
      title,
      description,
      date,
      startTime,
      endTime,
      location,
    });
    const updatedEvent = await Event.getById(req.params.id);
    res.json(updatedEvent);
  } catch (error) {
    console.error("Error updating event:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Delete event
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.getById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event.createdBy !== req.user.id && req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this event" });
    }

    await Event.delete(req.params.id);
    res.json({ message: "Event deleted successfully" });
  } catch (error) {
    console.error("Error deleting event:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};
