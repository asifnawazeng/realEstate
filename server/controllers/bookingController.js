const Booking = require("../models/Booking");
const Property = require("../models/Property");

// Create booking request
const createBooking = async (req, res) => {
    try {
        const { property, date, guests, message } = req.body;

        if (!property || !date || !guests) {
            return res.status(400).json({
                message: "Property, date and guests are required",
            });
        }

        const propertyExists = await Property.findById(property);

        if (!propertyExists) {
            return res.status(404).json({
                message: "Property not found",
            });
        }

        // Prevent owner from booking their own property
        if (
            propertyExists.owner.toString() ===
            req.user.id.toString()
        ) {
            return res.status(400).json({
                message: "You cannot book your own property",
            });
        }

        // Check if the date is valid
        const bookingDate = new Date(date);

        if (Number.isNaN(bookingDate.getTime())) {
            return res.status(400).json({
                message: "Invalid booking date",
            });
        }

        // Prevent booking in the past
        if (bookingDate < new Date()) {
            return res.status(400).json({
                message: "Booking date cannot be in the past",
            });
        }

        // Prevent double booking
        const existingBooking = await Booking.findOne({
            property,
            date: bookingDate,
            status: {
                $in: ["pending", "confirmed"],
            },
        });

        if (existingBooking) {
            return res.status(400).json({
                message:
                    "This property is already booked or has a pending booking for this date.",
            });
        }

        // Create booking
        const booking = await Booking.create({
            user: req.user.id,
            property,
            date: bookingDate,
            guests,
            message,
        });

        const populatedBooking = await Booking.findById(
            booking._id
        )
            .populate(
                "property",
                "title location price images"
            )
            .populate("user", "name email");

        res.status(201).json({
            message: "Booking request submitted successfully",
            booking: populatedBooking,
        });
    } catch (error) {
        console.error("Create booking error:", error);

        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
};


// Get current user's bookings
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            user: req.user.id,
        })
            .populate(
                "property",
                "title location price type images"
            )
            .sort({ createdAt: -1 });

        res.json({
            bookings,
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
};


// Get bookings for owner's property
const getPropertyBookings = async (req, res) => {
    try {
        const { propertyId } = req.params;

        const property = await Property.findById(propertyId);

        if (!property) {
            return res.status(404).json({
                message: "Property not found",
            });
        }

        if (property.owner.toString() !== req.user.id.toString()) {
            return res.status(403).json({
                message: "You are not authorized to view these bookings",
            });
        }

        const bookings = await Booking.find({
            property: propertyId,
        })
            .populate("user", "name email")
            .populate("property", "title location price images")
            .sort({ createdAt: -1 });

        res.json({
            bookings,
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
};



// Get all bookings for properties owned by the logged-in agent
const getAgentBookings = async (req, res) => {
    try {
        // Find all properties owned by this agent
        const properties = await Property.find({
            owner: req.user.id,
        }).select("_id");

        const propertyIds = properties.map(
            (property) => property._id
        );

        // Find all bookings for those properties
        const bookings = await Booking.find({
            property: { $in: propertyIds },
        })
            .populate("user", "name email")
            .populate(
                "property",
                "title location price type images"
            )
            .sort({ createdAt: -1 });

        res.json({
            bookings,
        });
    } catch (error) {
        console.error(
            "Get agent bookings error:",
            error
        );

        res.status(500).json({
            message: "Failed to fetch agent bookings",
            error: error.message,
        });
    }
};

// Confirm booking
const confirmBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate("property");

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found",
            });
        }

        if (
            booking.property.owner.toString() !==
            req.user.id.toString()
        ) {
            return res.status(403).json({
                message: "You are not authorized to confirm this booking",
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
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
};


// Reject booking
const rejectBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate("property");

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found",
            });
        }

        if (
            booking.property.owner.toString() !==
            req.user.id.toString()
        ) {
            return res.status(403).json({
                message: "You are not authorized to reject this booking",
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
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
};


// Cancel booking
const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found",
            });
        }

        if (
            booking.user.toString() !==
            req.user.id.toString()
        ) {
            return res.status(403).json({
                message: "You are not authorized to cancel this booking",
            });
        }

        if (booking.status !== "pending") {
            return res.status(400).json({
                message: "Only pending bookings can be cancelled",
            });
        }

        booking.status = "cancelled";

        await booking.save();

        res.json({
            message: "Booking cancelled successfully",
            booking,
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
};


module.exports = {
    createBooking,
    getMyBookings,
    getPropertyBookings,
    getAgentBookings,
    confirmBooking,
    rejectBooking,
    cancelBooking,

};