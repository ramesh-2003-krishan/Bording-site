/**
 * Standardized JSON response helpers for consistent API output.
 */

export function success(res, data = null, message = 'Success', statusCode = 200) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
}

export function created(res, data = null, message = 'Created successfully') {
  return success(res, data, message, 201);
}

export function paginated(res, data, pagination, message = 'Success') {
  return res.status(200).json({
    success: true,
    message,
    data,
    pagination,
  });
}

export function error(res, message = 'An error occurred', statusCode = 500, details = null) {
  const body = {
    success: false,
    message,
  };

  if (details !== null) {
    body.details = details;
  }

  return res.status(statusCode).json(body);
}
