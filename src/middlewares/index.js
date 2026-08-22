const authenticate = require("./auth.middleware");
const errorHandler = require("./error.middleware");
const authorize = require("./authorize.middleware")
const {
  authLimiter,
  productLimiter,
} = require("./limiters");
const requestLogger = require("./requestLogger")


module.exports = {
  authenticate,
  authorize,
  authLimiter,
  productLimiter,

  requestLogger,
  errorHandler,
};