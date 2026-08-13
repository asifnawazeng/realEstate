// Validation helper for form inputs
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validatePhone = (phone) => {
  const phoneRegex = /^(\+\d{1,3}[- ]?)?\d{10}$/;
  return phoneRegex.test(phone);
};

export const validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Form error messages
export const getValidationError = (field, value) => {
  switch (field) {
    case "email":
      return validateEmail(value) ? "" : "Invalid email format";
    case "password":
      return validatePassword(value) ? "" : "Password must be at least 6 characters";
    case "phone":
      return validatePhone(value) ? "" : "Invalid phone number format";
    case "name":
      return value && value.length >= 2 ? "" : "Name must be at least 2 characters";
    default:
      return "";
  }
};
