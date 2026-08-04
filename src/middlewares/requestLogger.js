const crypto = require("crypto");
const logger = require("../logger/logger");

function requestLogger(req, res, next) {
  const startTime = Date.now();

  req.requestId = crypto.randomUUID();

  req.log = logger.child({
    requestId: req.requestId,
  });

  req.log.info(
    {
      method: req.method,
      url: req.originalUrl,
      ip: req.ip,
    },
    "Incoming Request",
  );

  res.on("finish", () => {
    req.log.info(
      {
        method: req.method,
        url: req.originalUrl,
        statusCode: res.statusCode,
        responseTime: `${Date.now() - startTime}ms`,
        userId: req.user?.id,
      },
      "Request Completed",
    );
  });

  next();
}

module.exports = requestLogger;
