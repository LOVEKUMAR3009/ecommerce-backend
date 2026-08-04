
const createRateLimiter = require("./rateLimiter");

const authLimiter = createRateLimiter({
  limit: 1,
  windowSeconds: 60,
});

const productLimiter = createRateLimiter({
  limit: 200,
  windowSeconds: 60,
});

module.exports = {
  authLimiter,
  productLimiter,
};
