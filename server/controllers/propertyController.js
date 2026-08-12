const {
    cloudinary,
    uploadToCloudinary,
} = require("../config/cloudinary");
const Property = require("../models/Property");

const getProperties = async (req, res) => {
    try {
        const {
            location,
            type,
            purpose,
            minPrice,
            maxPrice,
            bedrooms,
            sort,
            page = 1,
            limit = 6,
        } = req.query;

        const filter = {};

        // Location
        if (location) {
            filter.location = {
                $regex: location,
                $options: "i",
            };
        }

        // Property type
        if (type) {
            filter.type = type;
        }

        // Purpose
        if (purpose) {
            filter.purpose = purpose;
        }

        // Price range
        if (minPrice || maxPrice) {
            filter.price = {};

            if (minPrice) {
                filter.price.$gte = Number(minPrice);
            }

            if (maxPrice) {
                filter.price.$lte = Number(maxPrice);
            }
        }

        // Bedrooms
        if (bedrooms) {
            filter.bedrooms = {
                $gte: Number(bedrooms),
            };
        }

        // Sorting
        let sortOption = { createdAt: -1 };

        if (sort === "price-low") {
            sortOption = { price: 1 };
        }

        if (sort === "price-high") {
            sortOption = { price: -1 };
        }

        if (sort === "newest") {
            sortOption = { createdAt: -1 };
        }

        if (sort === "oldest") {
            sortOption = { createdAt: 1 };
        }

        // Pagination
        const currentPage = Math.max(Number(page), 1);
        const itemsPerPage = Math.min(
            Math.max(Number(limit), 1),
            50
        );

        const skip =
            (currentPage - 1) * itemsPerPage;

        const totalProperties =
            await Property.countDocuments(filter);

        const properties = await Property.find(filter)
            .populate("owner", "name email")
            .sort(sortOption)
            .skip(skip)
            .limit(itemsPerPage);

        const totalPages = Math.max(
            Math.ceil(totalProperties / itemsPerPage),
            1
        );
        res.json({
            properties,
            pagination: {
                currentPage,
                totalPages,
                totalProperties,
                itemsPerPage,
                hasNextPage: currentPage < totalPages,
                hasPreviousPage: currentPage > 1,
            },
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch properties",
            error: error.message,
        });
    }
};

const getAllPropertiesAdmin = async (req, res) => {
    try {
        const properties = await Property.find()
            .populate("owner", "name email role")
            .sort({ createdAt: -1 });

        res.json({
            properties,
        });
    } catch (error) {
        console.error("Admin properties error:", error);

        res.status(500).json({
            message: "Failed to fetch all properties",
            error: error.message,
        });
    }
};

const getPropertyById = async (req, res) => {
    try {
        const property = await Property.findById(
            req.params.id
        ).populate("owner", "name email");

        if (!property) {
            return res.status(404).json({
                message: "Property not found",
            });
        }

        res.json({ property });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch property",
            error: error.message,
        });
    }
};

const createProperty = async (req, res) => {
    try {
        const uploadedImages = [];

        if (req.files && req.files.length > 0) {
            for (const file of req.files) {
                const result = await uploadToCloudinary(
                    file.buffer,
                    "realestate-properties"
                );

                uploadedImages.push({
                    url: result.secure_url,
                    public_id: result.public_id,
                });
            }
        }

        const property = await Property.create({
            ...req.body,
            owner: req.user.id,
            images: uploadedImages,
        });

        res.status(201).json({
            message: "Property created successfully",
            property,
        });
    } catch (error) {
        console.error("Create property error:", error);

        res.status(500).json({
            message: "Failed to create property",
            error: error.message,
        });
    }
};

const updateProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                message: "Property not found",
            });
        }

        // Check ownership
        if (property.owner.toString() !== req.user.id.toString()) {
            return res.status(403).json({
                message: "You are not authorized to update this property",
            });
        }

        // Update normal fields
        property.title = req.body.title;
        property.description = req.body.description;
        property.price = Number(req.body.price);
        property.location = req.body.location;
        property.type = req.body.type;
        property.purpose = req.body.purpose;
        property.bedrooms = Number(req.body.bedrooms);
        property.bathrooms = Number(req.body.bathrooms);
        property.area = Number(req.body.area);

        // --------------------------------
        // DELETE OLD IMAGES
        // --------------------------------

        let imagesToDelete = [];

        if (req.body.imagesToDelete) {
            try {
                imagesToDelete = JSON.parse(req.body.imagesToDelete);

                if (!Array.isArray(imagesToDelete)) {
                    return res.status(400).json({
                        message: "imagesToDelete must be an array",
                    });
                }
            } catch (error) {
                return res.status(400).json({
                    message: "Invalid imagesToDelete format",
                });
            }
        }

        if (imagesToDelete.length > 0) {
            // Delete from Cloudinary
            for (const publicId of imagesToDelete) {
                try {
                    await cloudinary.uploader.destroy(publicId);
                } catch (cloudinaryError) {
                    console.error(
                        "Cloudinary delete error:",
                        cloudinaryError
                    );
                }
            }

            // Remove from MongoDB
            property.images = property.images.filter(
                (image) =>
                    !imagesToDelete.includes(image.public_id)
            );
        }

        // --------------------------------
        // UPLOAD NEW IMAGES
        // --------------------------------

        if (req.files && req.files.length > 0) {
            for (const file of req.files) {
                const result = await uploadToCloudinary(
                    file.buffer,
                    "realestate-properties"
                );

                property.images.push({
                    url: result.secure_url,
                    public_id: result.public_id,
                });
            }
        }

        // --------------------------------
        // SAVE
        // --------------------------------

        await property.save();

        res.status(200).json({
            message: "Property updated successfully",
            property,
        });

    } catch (error) {
        console.error("Update property error:", error);

        res.status(500).json({
            message: "Failed to update property",
            error: error.message,
        });
    }
};

const deleteProperty = async (req, res) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({
                message: "Property not found",
            });
        }

        // Check ownership
        if (property.owner.toString() !== req.user.id.toString()) {
            return res.status(403).json({
                message: "You can only delete your own properties",
            });
        }

        // Delete all property images from Cloudinary
        if (property.images && property.images.length > 0) {
            for (const image of property.images) {
                if (image.public_id) {
                    await cloudinary.uploader.destroy(
                        image.public_id
                    );
                }
            }
        }

        // Delete property from MongoDB
        await Property.findByIdAndDelete(req.params.id);

        res.json({
            message: "Property and its images deleted successfully",
        });
    } catch (error) {
        console.error("Delete property error:", error);

        res.status(500).json({
            message: "Failed to delete property",
            error: error.message,
        });
    }
};

const getMyProperties = async (req, res) => {
    try {
        const properties = await Property.find({
            owner: req.user.id,
        }).sort({ createdAt: -1 });

        res.json({
            properties,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch your properties",
            error: error.message,
        });
    }
};

module.exports = {
    getProperties,
    getPropertyById,
    createProperty,
    updateProperty,
    deleteProperty,
    getMyProperties,
    getAllPropertiesAdmin,
};