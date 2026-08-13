// Email validation regex
exports.emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone number regex (basic format)
exports.phoneRegex = /^(\+\d{1,3}[- ]?)?\d{10}$/;

// URL regex
exports.urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;

// Password regex (min 8 chars, 1 uppercase, 1 lowercase, 1 number)
exports.passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;

// MongoDB ObjectId regex
exports.objectIdRegex = /^[0-9a-fA-F]{24}$/;
