const AppError = require("./app.error");

class ForbiddenError extends AppError {
  constructor(message = "You do not have permission to perform this action") {
    super(message, 403, "FORBIDDEN");
  }
}

module.exports = ForbiddenError;
