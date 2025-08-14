const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/authMiddleware");

const {
  createOrUpdateRSVP,
  getUserRSVPs,
  getEventRSVPSummary,
} = require("../controllers/rsvpController");

/**
 * @route   POST /api/rsvps
 * @desc    Create or update RSVP for an event
 * @access  Private
 */
router.post("/", protect, createOrUpdateRSVP);

/**
 * @route   GET /api/rsvps/user
 * @desc    Get all RSVPs for the logged-in user
 * @access  Private
 */
router.get("/user", protect, getUserRSVPs);

/**
 * @route   GET /api/rsvps/event/:eventId
 * @desc    Get RSVP summary for a specific event
 * @access  Private (Admin or event owner)
 */
router.get("/event/:eventId", protect, getEventRSVPSummary);

module.exports = router;
