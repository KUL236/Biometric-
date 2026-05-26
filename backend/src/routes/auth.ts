import express from 'express';
import * as authController from '../controllers/authController.js';
import { loginLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.post('/request-otp', loginLimiter, authController.requestOTP);
router.post('/verify-otp', authController.verifyOTPAndLogin);
router.post('/resend-otp', authController.resendOTP);
router.get('/profile', authController.getUserProfile);
router.put('/profile', authController.updateUserProfile);

export default router;
