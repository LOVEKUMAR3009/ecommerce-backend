const AppError = require("./app.error");

class ServiceUnavailableError extends AppError {
  constructor(message = "Service temporarily unavailable") {
    super(message, 503, "SERVICE_UNAVAILABLE");
  }
}

module.exports = ServiceUnavailableError;
