import { validationResult } from 'express-validator';
import { ApiError } from '@boarding-finder/shared';

/**
 * Express middleware that validates request input using express-validator rules.
 */
export function validate(req, _res, next) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const details = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));
    return next(ApiError.badRequest('Validation failed', details));
  }

  return next();
}
