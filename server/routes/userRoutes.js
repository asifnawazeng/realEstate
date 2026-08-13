const express = require("express");
const upload = require("../middleware/upload");

const {
    registerUser,
    loginUser,
    getProfile,
    updateProfile,
    changePassword,
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/profile", protect, getProfile);

router.put(
    "/profile",
    protect,
    upload.single("profileImage"),
    updateProfile
);

router.put(
    "/profile/password",
    protect,
    changePassword
);

module.exports = router;