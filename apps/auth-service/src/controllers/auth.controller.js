import { success, created } from '@boarding-finder/shared';
import * as authService from '../services/auth.service.js';

export async function register(req, res, next) {
  try {
    const { email, password, role } = req.body;
    const result = await authService.registerUser({ email, password, role });
    return created(res, result, 'Registration successful');
  } catch (error) {
    return next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser({ email, password });
    return success(res, result, 'Login successful');
  } catch (error) {
    return next(error);
  }
}

export async function getMe(req, res, next) {
  try {
    const user = await authService.getUserById(req.user.id);
    return success(res, { user }, 'User retrieved');
  } catch (error) {
    return next(error);
  }
}

export async function health(_req, res) {
  return success(res, { status: 'ok', service: 'auth-service' });
}
