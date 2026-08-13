// Frontend API service calls for different features
import api from "./api";

// User API calls
export const userAPI = {
  register: (data) => api.post("/users/register", data),
  login: (data) => api.post("/users/login", data),
  getProfile: () => api.get("/users/profile"),
  updateProfile: (data) => api.put("/users/profile", data),
  changePassword: (data) => api.put("/users/profile/password", data),
};

// Property API calls
export const propertyAPI = {
  getAll: (params) => api.get("/properties", { params }),
  getById: (id) => api.get(`/properties/${id}`),
  create: (data) => api.post("/properties", data),
  update: (id, data) => api.put(`/properties/${id}`, data),
  delete: (id) => api.delete(`/properties/${id}`),
  getMyProperties: () => api.get("/properties/my"),
};

// Booking API calls
export const bookingAPI = {
  getAll: (params) => api.get("/bookings", { params }),
  getById: (id) => api.get(`/bookings/${id}`),
  create: (data) => api.post("/bookings", data),
  confirm: (id) => api.put(`/bookings/${id}/confirm`),
  reject: (id) => api.put(`/bookings/${id}/reject`),
};

// Favorite API calls
export const favoriteAPI = {
  getAll: () => api.get("/favorites"),
  add: (propertyId) => api.post(`/favorites/${propertyId}`),
  remove: (propertyId) => api.delete(`/favorites/${propertyId}`),
};

// Admin API calls
export const adminAPI = {
  getDashboard: () => api.get("/admin/dashboard"),
  getAllUsers: (params) => api.get("/admin/users", { params }),
  updateUserRole: (userId, roleData) => api.put(`/admin/users/${userId}/role`, roleData),
  getAllProperties: (params) => api.get("/admin/properties", { params }),
  deleteProperty: (propertyId) => api.delete(`/admin/properties/${propertyId}`),
  getAllBookings: (params) => api.get("/admin/bookings", { params }),
  confirmBooking: (bookingId) => api.put(`/admin/bookings/${bookingId}/confirm`),
  rejectBooking: (bookingId) => api.put(`/admin/bookings/${bookingId}/reject`),
};
