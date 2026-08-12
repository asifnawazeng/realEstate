const express = require("express");
const upload = require("../middleware/upload");

const {
    getProperties,
    getPropertyById,
    createProperty,
    updateProperty,
    deleteProperty,
    getMyProperties,
} = require("../controllers/propertyController");

const protect = require("../middleware/authMiddleware");
const agentMiddleware = require("../middleware/agentMiddleware");

const router = express.Router();

router.get("/", getProperties);

router.get(
    "/my",
    protect,
    agentMiddleware,
    getMyProperties
);

router.get("/:id", getPropertyById);

router.post(
    "/",
    protect,
    agentMiddleware,
    upload.array("images", 10),
    createProperty
);

router.put(
    "/:id",
    protect,
    agentMiddleware,
    upload.array("images", 10),
    updateProperty
);

router.delete(
    "/:id",
    protect,
    agentMiddleware,
    deleteProperty
);

module.exports = router;