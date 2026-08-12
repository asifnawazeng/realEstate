const express = require("express");

const {
    createBooking,
    getMyBookings,
    getPropertyBookings,
    getAgentBookings,

    confirmBooking,
    rejectBooking,
    cancelBooking,
} = require("../controllers/bookingController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Create booking request
router.post("/", protect, createBooking);

// Get logged-in user's bookings
router.get("/my", protect, getMyBookings);

// Get all bookings for properties owned by logged-in agent
router.get(
    "/agent",
    protect,
    getAgentBookings
);

// Get bookings for a property owned by the logged-in user
router.get(
    "/property/:propertyId",
    protect,
    getPropertyBookings
);

// Confirm booking
router.put("/:id/confirm", protect, confirmBooking);

// Reject booking
router.put("/:id/reject", protect, rejectBooking);

// Cancel booking
router.put("/:id/cancel", protect, cancelBooking);

module.exports = router;