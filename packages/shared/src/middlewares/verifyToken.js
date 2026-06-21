import jwt from 'jsonwebtoken';
import { ApiError } from '../errors/ApiError.js';

/**
 * Express middleware that verifies a Bearer JWT and attaches the decoded payload to req.user.
 */
export function verifyToken(options = {}) {
  const { optional = false } = options;

  return (req, _res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      if (optional) {
        return next();
      }
      return next(ApiError.unauthorized('Access token is required'));
    }

    const token = authHeader.slice(7);
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      return next(ApiError.internal('JWT_SECRET is not configured'));
    }

    try {
      const decoded = jwt.verify(token, secret);
      req.user = decoded;
      return next();
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return next(ApiError.unauthorized('Access token has expired'));
      }
      return next(ApiError.unauthorized('Invalid access token'));
    }
  };
}

/**
 * Restrict route access to one or more roles.
 * Must be used after verifyToken.
 *
 * @param {...string} allowedRoles
 */
export function authorize(...allowedRoles) {
  return (req, _res, next) => {
    if (!req.user) {
      return next(ApiError.unauthorized('Authentication required'));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(ApiError.forbidden('Insufficient permissions'));
    }

    return next();
  };
}
