const User = require("../models/User");
const Property = require("../models/Property");

// Add property to favorites
const addFavorite = async (req, res) => {
    try {
        const { propertyId } = req.params;

        const property = await Property.findById(propertyId);

        if (!property) {
            return res.status(404).json({
                message: "Property not found",
            });
        }

        const user = await User.findById(req.user.id);

        if (user.favorites.includes(propertyId)) {
            return res.status(400).json({
                message: "Property is already in favorites",
            });
        }

        user.favorites.push(propertyId);

        await user.save();

        res.status(200).json({
            message: "Property added to favorites",
            favorites: user.favorites,
        });
    } catch (error) {
        console.error("Add favorite error:", error);

        res.status(500).json({
            message: "Failed to add favorite",
            error: error.message,
        });
    }
};

// Remove property from favorites
const removeFavorite = async (req, res) => {
    try {
        const { propertyId } = req.params;

        const user = await User.findById(req.user.id);

        user.favorites = user.favorites.filter(
            (id) => id.toString() !== propertyId
        );

        await user.save();

        res.status(200).json({
            message: "Property removed from favorites",
            favorites: user.favorites,
        });
    } catch (error) {
        console.error("Remove favorite error:", error);

        res.status(500).json({
            message: "Failed to remove favorite",
            error: error.message,
        });
    }
};

// Get user's favorites
const getFavorites = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .populate("favorites");

        res.status(200).json({
            favorites: user.favorites,
        });
    } catch (error) {
        console.error("Get favorites error:", error);

        res.status(500).json({
            message: "Failed to fetch favorites",
            error: error.message,
        });
    }
};

module.exports = {
    addFavorite,
    removeFavorite,
    getFavorites,
};