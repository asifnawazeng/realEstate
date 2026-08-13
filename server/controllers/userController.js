const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { uploadToCloudinary, cloudinary } = require("../config/cloudinary");
const { successResponse, errorResponse } = require("../utils/responseFormatter");

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return errorResponse(res, "Name, email and password are required", 400);
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return errorResponse(res, "User already exists", 400);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        return successResponse(res, {
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        }, "User registered successfully", 201);
    } catch (error) {
        return errorResponse(res, "Server error", 500, error);
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return errorResponse(res, "Email and password are required", 400);
        }

        const user = await User.findOne({ email });

        if (!user) {
            return errorResponse(res, "Invalid email or password", 401);
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return errorResponse(res, "Invalid email or password", 401);
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );

        return successResponse(res, {
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        }, "Login successful");
    } catch (error) {
        return errorResponse(res, "Server error", 500, error);
    }
};

const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return errorResponse(res, "User not found", 404);
        }

        return successResponse(res, { user }, "Profile retrieved successfully");
    } catch (error) {
        return errorResponse(res, "Server error", 500, error);
    }
};

// change password
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return errorResponse(res, "Current password and new password are required", 400);
        }

        if (newPassword.length < 6) {
            return errorResponse(res, "New password must be at least 6 characters", 400);
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return errorResponse(res, "User not found", 404);
        }

        const isPasswordCorrect = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isPasswordCorrect) {
            return errorResponse(res, "Current password is incorrect", 400);
        }

        const isSamePassword = await bcrypt.compare(
            newPassword,
            user.password
        );

        if (isSamePassword) {
            return errorResponse(res, "New password must be different from current password", 400);
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;

        await user.save();

        return successResponse(res, {}, "Password changed successfully");
    } catch (error) {
        return errorResponse(res, "Server error", 500, error);
    }
};

// Update Profile
const updateProfile = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email) {
            return errorResponse(res, "Name and email are required", 400);
        }

        // Check if another user already uses this email
        const existingUser = await User.findOne({
            email: email.trim().toLowerCase(),
            _id: { $ne: req.user.id },
        });

        if (existingUser) {
            return errorResponse(res, "Email is already in use", 400);
        }

        // Find current user
        const user = await User.findById(req.user.id);

        if (!user) {
            return errorResponse(res, "User not found", 404);
        }

        // ==============================
        // Update basic information
        // ==============================

        user.name = name.trim();
        user.email = email.trim().toLowerCase();
        user.phone = phone?.trim() || "";

        // ==============================
        // Remove existing profile image
        // ==============================

        if (req.body.removeProfileImage === "true") {
            if (user.profileImage?.public_id) {
                try {
                    await cloudinary.uploader.destroy(
                        user.profileImage.public_id
                    );

                    console.log(
                        "Old profile image deleted from Cloudinary."
                    );
                } catch (deleteError) {
                    console.error(
                        "Failed to delete profile image:",
                        deleteError.message
                    );
                }
            }

            user.profileImage = {
                url: "",
                public_id: "",
            };
        }

        // ==============================
        // Upload new profile image
        // ==============================

        if (req.file) {
            try {
                const uploadedImage = await uploadToCloudinary(
                    req.file.buffer,
                    "realestate/profiles"
                );

                // Delete old image if it still exists
                if (user.profileImage?.public_id) {
                    try {
                        await cloudinary.uploader.destroy(
                            user.profileImage.public_id
                        );

                        console.log(
                            "Old profile image replaced successfully."
                        );
                    } catch (deleteError) {
                        console.error(
                            "Failed to delete old profile image:",
                            deleteError.message
                        );
                    }
                }

                user.profileImage = {
                    url: uploadedImage.secure_url,
                    public_id: uploadedImage.public_id,
                };

            } catch (uploadError) {
                console.error(
                    "Profile image upload error:",
                    uploadError.message
                );

                return errorResponse(res, "Failed to upload profile image", 500);
            }
        }

        // ==============================
        // Save user
        // ==============================

        await user.save();

        // ==============================
        // Response
        // ==============================

        return successResponse(res, {
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                profileImage: user.profileImage,
            },
        }, "Profile updated successfully");

    } catch (error) {
        console.error(
            "Update profile error:",
            error
        );

        return errorResponse(res, "Server error", 500, error);
    }
};

module.exports = {
    registerUser,
    loginUser,
    getProfile,
    updateProfile,
    changePassword,
};