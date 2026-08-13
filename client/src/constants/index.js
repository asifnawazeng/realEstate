// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/users/register",
    LOGIN: "/users/login",
    PROFILE: "/users/profile",
    UPDATE_PROFILE: "/users/profile",
    CHANGE_PASSWORD: "/users/profile/password",
  },
  PROPERTIES: {
    GET_ALL: "/properties",
    GET_ONE: "/properties/:id",
    CREATE: "/properties",
    UPDATE: "/properties/:id",
    DELETE: "/properties/:id",
    GET_MY: "/properties/my",
  },
  BOOKINGS: {
    GET_ALL: "/bookings",
    GET_ONE: "/bookings/:id",
    CREATE: "/bookings",
    CONFIRM: "/bookings/:id/confirm",
    REJECT: "/bookings/:id/reject",
  },
  FAVORITES: {
    GET_ALL: "/favorites",
    ADD: "/favorites/:id",
    REMOVE: "/favorites/:id",
  },
  ADMIN: {
    DASHBOARD: "/admin/dashboard",
    GET_USERS: "/admin/users",
    UPDATE_USER: "/admin/users/:id/role",
    GET_PROPERTIES: "/admin/properties",
    DELETE_PROPERTY: "/admin/properties/:id",
    GET_BOOKINGS: "/admin/bookings",
    CONFIRM_BOOKING: "/admin/bookings/:id/confirm",
    REJECT_BOOKING: "/admin/bookings/:id/reject",
  },
};

// User roles
export const USER_ROLES = {
  USER: "user",
  AGENT: "agent",
  ADMIN: "admin",
};

// Booking status
export const BOOKING_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  REJECTED: "rejected",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

// Property status
export const PROPERTY_STATUS = {
  AVAILABLE: "available",
  SOLD: "sold",
  RENTED: "rented",
};

// Local storage keys
export const STORAGE_KEYS = {
  USER: "user",
  TOKEN: "token",
  FAVORITES: "favorites",
  RECENT_SEARCHES: "recentSearches",
};

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Network error. Please check your connection.",
  UNAUTHORIZED: "You are not authorized to perform this action.",
  NOT_FOUND: "Resource not found.",
  VALIDATION_ERROR: "Please check your input and try again.",
  SERVER_ERROR: "Server error. Please try again later.",
};

// Success messages
export const SUCCESS_MESSAGES = {
  PROFILE_UPDATED: "Profile updated successfully",
  PASSWORD_CHANGED: "Password changed successfully",
  PROPERTY_CREATED: "Property created successfully",
  BOOKING_CONFIRMED: "Booking confirmed successfully",
  FAVORITE_ADDED: "Added to favorites",
  FAVORITE_REMOVED: "Removed from favorites",
};
