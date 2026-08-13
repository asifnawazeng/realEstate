// Server configuration
const config = {
  development: {
    port: process.env.PORT || 5000,
    mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/real-estate",
    jwtSecret: process.env.JWT_SECRET || "dev-secret-key",
    nodeEnv: "development",
    logLevel: "debug",
    corsOrigin: "http://localhost:5173",
  },
  production: {
    port: process.env.PORT || 5000,
    mongoUri: process.env.MONGO_URI,
    jwtSecret: process.env.JWT_SECRET,
    nodeEnv: "production",
    logLevel: "warn",
    corsOrigin: process.env.CLIENT_URL || "https://example.com",
  },
  test: {
    port: 5001,
    mongoUri: "mongodb://localhost:27017/real-estate-test",
    jwtSecret: "test-secret-key",
    nodeEnv: "test",
    logLevel: "error",
    corsOrigin: "http://localhost:5173",
  },
};

const currentEnv = process.env.NODE_ENV || "development";
module.exports = config[currentEnv];
