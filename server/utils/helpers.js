// Pagination helper
exports.getPagination = (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  return { skip, limit };
};

// Sort helper
exports.getSortOptions = (sortBy = "createdAt", order = "desc") => {
  return { [sortBy]: order === "desc" ? -1 : 1 };
};

// Filter helper for empty values
exports.filterEmptyValues = (obj) => {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => value !== null && value !== undefined && value !== "")
  );
};

// Calculate average rating
exports.calculateAverageRating = (ratings) => {
  if (ratings.length === 0) return 0;
  const sum = ratings.reduce((acc, rating) => acc + rating, 0);
  return (sum / ratings.length).toFixed(1);
};

// Generate unique ID
exports.generateUniqueId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
