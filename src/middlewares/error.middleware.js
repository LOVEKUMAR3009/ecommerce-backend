function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
   req.log.error(
     {
       method: req.method,
       url: req.originalUrl,
       statusCode: err.statusCode || 500,
       err,
     },
     "Unhandled Error",
   );
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
}

module.exports = errorHandler;
