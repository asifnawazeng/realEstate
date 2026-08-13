// Miscellaneous frontend utilities
export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const retry = async (fn, options = {}) => {
  const { maxRetries = 3, delay: retryDelay = 1000 } = options;
  let lastError;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (i < maxRetries - 1) {
        await delay(retryDelay * Math.pow(2, i)); // Exponential backoff
      }
    }
  }

  throw lastError;
};

export const debounce = (func, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const throttle = (func, limit) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

export const removeTrailingSlash = (str) => {
  return str.replace(/\/$/, "");
};

export const addTrailingSlash = (str) => {
  return str.endsWith("/") ? str : `${str}/`;
};
