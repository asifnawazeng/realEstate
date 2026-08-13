// User roles
exports.USER_ROLES = {
  USER: "user",
  AGENT: "agent",
  ADMIN: "admin",
};

// Booking status
exports.BOOKING_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  REJECTED: "rejected",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

// Property status
exports.PROPERTY_STATUS = {
  AVAILABLE: "available",
  SOLD: "sold",
  RENTED: "rented",
};

// Error messages
exports.ERROR_MESSAGES = {
  NOT_FOUND: "Resource not found",
  UNAUTHORIZED: "You are not authorized to perform this action",
  FORBIDDEN: "Access forbidden",
  VALIDATION_ERROR: "Validation error",
  DUPLICATE_EMAIL: "Email already exists",
  INVALID_CREDENTIALS: "Invalid email or password",
  INVALID_TOKEN: "Invalid or expired token",
  SERVER_ERROR: "Internal server error",
};

// Success messages
exports.SUCCESS_MESSAGES = {
  USER_REGISTERED: "User registered successfully",
  USER_LOGGED_IN: "Logged in successfully",
  PROFILE_UPDATED: "Profile updated successfully",
  PASSWORD_CHANGED: "Password changed successfully",
  PROPERTY_CREATED: "Property created successfully",
  PROPERTY_UPDATED: "Property updated successfully",
  PROPERTY_DELETED: "Property deleted successfully",
  BOOKING_CREATED: "Booking created successfully",
  BOOKING_CONFIRMED: "Booking confirmed successfully",
  BOOKING_REJECTED: "Booking rejected successfully",
};

// File upload limits
exports.FILE_UPLOAD_LIMITS = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/jfif"],
};

// Pagination
exports.PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};
