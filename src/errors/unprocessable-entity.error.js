const AppError = require("./app.error");

class UnprocessableEntityError extends AppError {
  constructor(message = "Unable to process the request") {
    super(message, 422, "UNPROCESSABLE_ENTITY");
  }
}

module.exports = UnprocessableEntityError;
