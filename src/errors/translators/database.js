const ConflictError = require("../conflict.error");
const BadRequestError = require("../bad-request.error");

const constraintMap = {
  products_sku_key: {
    ErrorClass: ConflictError,
    message: "SKU already exists",
  },
  categories_name_parent_unique: {
    ErrorClass: ConflictError,
    message: "Category already exists under this parent",
  }
};

function translateDatabaseError(error) {
  const mappedError = constraintMap[error.constraint];

  if (mappedError) {
    return new mappedError.ErrorClass(mappedError.message);
  }

  switch (error.code) {
    case "23505":
      return new ConflictError("Resource already exists");

    case "23503":
      return new BadRequestError("Referenced resource does not exist");

    case "23502":
      return new BadRequestError("Required field is missing");

    case "23514":
      return new BadRequestError("Invalid value provided");

    default:
      return error;
  }
}

module.exports = translateDatabaseError;
