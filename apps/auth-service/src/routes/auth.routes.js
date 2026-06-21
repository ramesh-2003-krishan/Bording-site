import { Router } from 'express';
import { verifyToken } from '@boarding-finder/shared';
import * as authController from '../controllers/auth.controller.js';
import { registerValidator, loginValidator } from '../validators/auth.validator.js';
import { validate } from '../middlewares/validate.js';

const router = Router();

router.get('/health', authController.health);
router.post('/register', registerValidator, validate, authController.register);
router.post('/login', loginValidator, validate, authController.login);
router.get('/me', verifyToken(), authController.getMe);

export default router;
