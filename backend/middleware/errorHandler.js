const AppError = require("../utils/AppError");

module.exports = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
  } else if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Invalid application data";
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid application data";
  } else if (err.code === 11000) {
    statusCode = 409;
    message = "Application already exists";
  } else {
    statusCode = 500;
    message = "Internal server error";
  }

  res.status(statusCode).json({ message });
};
