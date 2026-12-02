
const errorHandler = (err, req, res, next) => {

  console.error(err.message);

  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Duplicate email error
  if (err.code === 11000) {
    statusCode = 409;
    message = "Email already exists";
  }

  // Invalid MongoDB ID
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID format";
  }

  // Mongoose validation error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map(item => item.message)
      .join(", ");
  }

  res.status(statusCode).json({
    success: false,
    message: message
  });
};

export default errorHandler;
