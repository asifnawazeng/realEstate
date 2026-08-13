const { errorResponse } = require("../utils/responseFormatter");

// Global error handling middleware
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error";

  // Log error in development
  if (process.env.NODE_ENV === "development") {
    console.error("Error:", {
      message,
      statusCode,
      stack: err.stack,
    });
  }

  return errorResponse(res, message, statusCode, err);
};

module.exports = errorHandler;
