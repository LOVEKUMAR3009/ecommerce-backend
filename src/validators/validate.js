const logger = require("../logger/logger");
function validate(schema,property = 'body') {
    return (req, res, next) => {
    const result = schema.safeParse(req[property]);
    if (!result.success) {  
      return res.status(400).json({
        errors: result.error.issues,
      });
    }
    if (property === "query") {
      req.validatedQuery = result.data;
    } else {
      req[property] = result.data;
    }
    next();
  };
}

module.exports = validate;
