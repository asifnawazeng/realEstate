const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            required: true,
        },

        price: {
            type: Number,
            required: true,
        },

        location: {
            type: String,
            required: true,
            trim: true,
        },

        type: {
            type: String,
            enum: [
                "House",
                "Apartment",
                "Villa",
                "Commercial",
            ],
            required: true,
        },

        purpose: {
            type: String,
            enum: ["For Sale", "For Rent"],
            required: true,
        },

        bedrooms: {
            type: Number,
            default: 0,
        },

        bathrooms: {
            type: Number,
            default: 0,
        },

        area: {
            type: Number,
            required: true,
        },

        images: [
            {
                url: {
                    type: String,
                    required: true,
                },
                public_id: {
                    type: String,
                    required: true,
                },
            },
        ],

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model(
    "Property",
    propertySchema
);