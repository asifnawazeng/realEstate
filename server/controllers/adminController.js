const User = require("../models/User");
const Property = require("../models/Property");
const Booking = require("../models/Booking");
const { cloudinary } = require("../config/cloudinary");

// Admin dashboard statistics
const getAdminDashboard = async (req, res) => {
    try {
        const [
            totalUsers,
            totalAgents,
            totalAdmins,
            totalProperties,
            totalBookings,
            pendingBookings,
            confirmedBookings,
            recentUsers,
            recentProperties,
            recentBookings,
        ] = await Promise.all([
            User.countDocuments({ role: "user" }),
            User.countDocuments({ role: "agent" }),
            User.countDocuments({ role: "admin" }),
            Property.countDocuments(),
            Booking.countDocuments(),
            Booking.countDocuments({ status: "pending" }),
            Booking.countDocuments({ status: "confirmed" }),

            // Recent users
            User.find()
                .select("-password")
                .sort({ createdAt: -1 })
                .limit(5),

            // Recent properties
            Property.find()
                .populate("owner", "name email role")
                .sort({ createdAt: -1 })
                .limit(5),

            // Recent bookings
            Booking.find()
                .populate("user", "name email")
                .populate("property", "title location")
                .sort({ createdAt: -1 })
                .limit(5),
        ]);

        res.json({
            statistics: {
                totalUsers,
                totalAgents,
                totalAdmins,
                totalProperties,
                totalBookings,
                pendingBookings,
                confirmedBookings,
            },

            recentUsers,
            recentProperties,
            recentBookings,
        });
    } catch (error) {
        console.error("Admin dashboard error:", error);

        res.status(500).json({
            message: "Failed to load admin dashboard",
            error: error.message,
        });
    }
};

// Get all users (for admin)
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        res.json({
            users,
        });
    } catch (error) {
        console.error("Get all users error:", error);

        res.status(500).json({
            message: "Failed to fetch users",
            error: error.message,
        });
    }
};
// Update user role (for admin)
const updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;

        const allowedRoles = ["user", "agent"];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                message: "Invalid role. Choose user or agent.",
            });
        }

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        // Prevent admin from changing their own role
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(403).json({
                message: "You cannot change your own role.",
            });
        }

        // Prevent changing another admin's role
        if (user.role === "admin") {
            return res.status(403).json({
                message: "Admin role cannot be changed.",
            });
        }

        user.role = role;

        await user.save(); // ⭐ THIS updates MongoDB

        const updatedUser = await User.findById(user._id)
            .select("-password");

        res.json({
            message: "User role updated successfully",
            user: updatedUser,
        });
    } catch (error) {
        console.error("Update user role error:", error);

        res.status(500).json({
            message: "Failed to update user role",
            error: error.message,
        });
    }
};

// Get all properties (for admin)
const getAllProperties = async (req, res) => {
    try {
        const properties = await Property.find()
            .populate("owner", "name email role")
            .sort({ createdAt: -1 });

        res.json({
            properties,
        });
    } catch (error) {
        console.error("Get all properties error:", error);

        res.status(500).json({
            message: "Failed to fetch properties",
            error: error.message,
        });
    }
};


// Delete property (for admin)
const deletePropertyAdmin = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                message: "Property not found",
            });
        }

        // Check for active bookings
        const activeBookings = await Booking.countDocuments({
            property: req.params.id,
            status: {
                $in: ["pending", "confirmed"],
            },
        });

        if (activeBookings > 0) {
            return res.status(400).json({
                message:
                    "This property cannot be deleted because it has pending or confirmed bookings.",
            });
        }

        // Delete property images from Cloudinary
        if (property.images && property.images.length > 0) {
            for (const image of property.images) {
                if (image.public_id) {
                    try {
                        await cloudinary.uploader.destroy(
                            image.public_id
                        );
                    } catch (cloudinaryError) {
                        console.error(
                            "Admin Cloudinary delete error:",
                            cloudinaryError
                        );
                    }
                }
            }
        }

        // Delete property from MongoDB
        await Property.findByIdAndDelete(req.params.id);

        res.json({
            message:
                "Property and its images deleted successfully",
        });
    } catch (error) {
        console.error(
            "Admin delete property error:",
            error
        );

        res.status(500).json({
            message: "Failed to delete property",
            error: error.message,
        });
    }
};


// Get all bookings (for admin)
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("user", "name email role")
            .populate(
                "property",
                "title location price owner"
            )
            .sort({ createdAt: -1 });

        res.json({
            bookings,
        });
    } catch (error) {
        console.error("Get all bookings error:", error);

        res.status(500).json({
            message: "Failed to fetch bookings",
            error: error.message,
        });
    }
};

// Confirm booking (admin)
const confirmBookingAdmin = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found",
            });
        }

        if (booking.status !== "pending") {
            return res.status(400).json({
                message: "Only pending bookings can be confirmed",
            });
        }

        booking.status = "confirmed";

        await booking.save();

        res.json({
            message: "Booking confirmed successfully",
            booking,
        });
    } catch (error) {
        console.error(
            "Admin confirm booking error:",
            error
        );

        res.status(500).json({
            message: "Failed to confirm booking",
            error: error.message,
        });
    }
};


// Reject booking (admin)
const rejectBookingAdmin = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found",
            });
        }

        if (booking.status !== "pending") {
            return res.status(400).json({
                message: "Only pending bookings can be rejected",
            });
        }

        booking.status = "rejected";

        await booking.save();

        res.json({
            message: "Booking rejected successfully",
            booking,
        });
    } catch (error) {
        console.error(
            "Admin reject booking error:",
            error
        );

        res.status(500).json({
            message: "Failed to reject booking",
            error: error.message,
        });
    }
};

module.exports = {
    getAdminDashboard,
    getAllUsers,
    updateUserRole,
    confirmBookingAdmin,
    rejectBookingAdmin,
    getAllProperties,
    deletePropertyAdmin,
    getAllBookings,
};