const connection = require("../config/bullmq");

function createRateLimiter({ limit, windowSeconds }) {
  return async function rateLimiter(req, res, next) {
    try {
      const ip = req.ip;
      const key = `rate_limit:${ip}`;

      const count = await connection.incr(key);

      if (count === 1) {
        await connection.expire(key, windowSeconds);
      }

      const ttl = await connection.ttl(key);

      if (count > limit) {
        req.log?.warn(
          {
            ip,
            limit,
            count,
            retryAfter: ttl,
          },
          "Rate limit exceeded",
        );

        return res.status(429).json({
          message: "Too many requests. Please try again later.",
          retryAfter: ttl,
        });
      }

      // Optional headers
      res.setHeader("X-RateLimit-Limit", limit);
      res.setHeader("X-RateLimit-Remaining", Math.max(0, limit - count));
      res.setHeader("X-RateLimit-Reset", ttl);

      next();
    } catch (err) {
      req.log?.error(err, "Rate limiter failed");

      next();
    }
  };
}

module.exports = createRateLimiter;
