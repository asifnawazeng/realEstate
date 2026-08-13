// Rate limiting helper
const rateLimit = new Map();

exports.checkRateLimit = (identifier, maxRequests = 100, timeWindow = 60000) => {
  const now = Date.now();
  const userLimit = rateLimit.get(identifier) || { requests: [], resetTime: now + timeWindow };

  // Clean old requests
  userLimit.requests = userLimit.requests.filter((time) => now - time < timeWindow);

  if (userLimit.requests.length >= maxRequests) {
    return false;
  }

  userLimit.requests.push(now);
  rateLimit.set(identifier, userLimit);
  return true;
};

// Request ID generator
exports.generateRequestId = () => {
  return `req-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Sleep utility for async operations
exports.sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
