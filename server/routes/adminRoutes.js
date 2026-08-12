const express = require("express");

const {
    getAdminDashboard,
    getAllUsers,
    updateUserRole,
    getAllProperties,
    deletePropertyAdmin,
    getAllBookings,
    confirmBookingAdmin,
    rejectBookingAdmin,
} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// Admin dashboard
router.get(
    "/dashboard",
    protect,
    adminMiddleware,
    getAdminDashboard
);

// Get all users
router.get(
    "/users",
    protect,
    adminMiddleware,
    getAllUsers
);

// Update user role
router.put(
    "/users/:id/role",
    protect,
    adminMiddleware,
    updateUserRole
);

// Get all properties
router.get(
    "/properties",
    protect,
    adminMiddleware,
    getAllProperties
);

router.delete(
    "/properties/:id",
    protect,
    adminMiddleware,
    deletePropertyAdmin
);

// Get all bookings
router.get(
    "/bookings",
    protect,
    adminMiddleware,
    getAllBookings
);

// Confirm booking
router.put(
    "/bookings/:id/confirm",
    protect,
    adminMiddleware,
    confirmBookingAdmin
);

// Reject booking
router.put(
    "/bookings/:id/reject",
    protect,
    adminMiddleware,
    rejectBookingAdmin
);

module.exports = router;