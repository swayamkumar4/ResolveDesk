const isValidErrorStatus = (status) =>
  Number.isInteger(status) && status >= 400 && status <= 599;

const getErrorStatus = (error) => {
  if (isValidErrorStatus(error.statusCode)) {
    return error.statusCode;
  }

  if (isValidErrorStatus(error.status)) {
    return error.status;
  }

  if (error.name === "ValidationError" && error.errors) {
    return 400;
  }

  if (error.name === "CastError" || error.type === "entity.parse.failed") {
    return 400;
  }

  if (error.code === 11000) {
    return 409;
  }

  return 500;
};

const getErrorMessage = (error, statusCode) => {
  if (statusCode >= 500) {
    return "Internal server error";
  }

  if (error.name === "ValidationError" && error.errors) {
    return Object.values(error.errors)
      .map((validationError) => validationError.message)
      .join(", ");
  }

  if (error.name === "CastError") {
    return "Invalid value provided";
  }

  if (error.code === 11000) {
    return "A record with the provided value already exists";
  }

  if (error.type === "entity.parse.failed") {
    return "Malformed JSON request";
  }

  return error.message || "Request failed";
};

export const notFound = (req, res, next) => {
  const error = new Error(`Not found: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  const statusCode = getErrorStatus(error);
  const message = getErrorMessage(error, statusCode);

  return res.status(statusCode).json({
    success: false,
    message,
  });
};
