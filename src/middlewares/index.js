const authenticate = require("./auth.middleware");
const errorHandler = require("./error.middleware");
const {
  authLimiter,
  productLimiter,
} = require("./limiters");
const requestLogger = require("./requestLogger")


module.exports = {
  authenticate,
  authLimiter,
  productLimiter,

  requestLogger,
  errorHandler,
};