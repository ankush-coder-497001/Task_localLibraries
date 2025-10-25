// Helper function to handle async operations
exports.asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Helper function to create custom errors
exports.createError = (status, message) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

// Helper function to format validation errors
exports.formatValidationErrors = (errors) => {
  return errors.array().reduce((acc, error) => {
    acc[error.param] = error.msg;
    return acc;
  }, {});
};