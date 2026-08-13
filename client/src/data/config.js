export const searchParams = {
  DEFAULT_LIMIT: 10,
  DEFAULT_PAGE: 1,
  SORT_OPTIONS: ["newest", "oldest", "price-low", "price-high"],
};

export const pagination = {
  pageSize: 10,
  maxPages: 100,
};

export const imageConfig = {
  maxSize: 5 * 1024 * 1024, // 5MB
  supportedFormats: ["jpeg", "jpg", "png", "webp"],
};

export const validationRules = {
  password: {
    minLength: 6,
    message: "Password must be at least 6 characters",
  },
  phone: {
    pattern: /^(\+\d{1,3}[- ]?)?\d{10}$/,
    message: "Invalid phone number format",
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Invalid email format",
  },
};
