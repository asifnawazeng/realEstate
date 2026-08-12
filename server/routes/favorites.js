const express = require("express");
const router = express.Router();

const {
    addFavorite,
    removeFavorite,
    getFavorites,
} = require("../controllers/favoriteController");

const protect = require("../middleware/authMiddleware");

// Get all favorites
router.get("/", protect, getFavorites);

// Add favorite
router.post("/:propertyId", protect, addFavorite);

// Remove favorite
router.delete("/:propertyId", protect, removeFavorite);

module.exports = router;