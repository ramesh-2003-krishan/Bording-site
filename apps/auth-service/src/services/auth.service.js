import { ApiError } from '@boarding-finder/shared';
import { User } from '../models/User.model.js';
import { hashPassword, comparePassword } from '../utils/hash.js';
import { signAccessToken } from '../utils/jwt.js';

/**
 * Register a new user with hashed password and role.
 */
export async function registerUser({ email, password, role }) {
  const existing = await User.findOne({ email });

  if (existing) {
    throw ApiError.conflict('Email is already registered');
  }

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    email,
    password: hashedPassword,
    role,
  });

  const token = signAccessToken({
    id: user._id.toString(),
    email: user.email,
    role: user.role,
  });

  return {
    user: user.toJSON(),
    token,
  };
}

/**
 * Authenticate a user and return a JWT access token.
 */
export async function loginUser({ email, password }) {
  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  if (!user.isActive) {
    throw ApiError.forbidden('Account is deactivated');
  }

  const isMatch = await comparePassword(password, user.password);

  if (!isMatch) {
    throw ApiError.unauthorized('Invalid email or password');
  }

  const token = signAccessToken({
    id: user._id.toString(),
    email: user.email,
    role: user.role,
  });

  return {
    user: user.toJSON(),
    token,
  };
}

/**
 * Retrieve a user by ID (for internal/service use).
 */
export async function getUserById(userId) {
  const user = await User.findById(userId);

  if (!user) {
    throw ApiError.notFound('User not found');
  }

  return user.toJSON();
}
