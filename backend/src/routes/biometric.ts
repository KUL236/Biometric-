import express from 'express';
import * as biometricController from '../controllers/biometricController.js';
import { authMiddleware } from '../middleware/auth.js';
import { verificationLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/upload', verificationLimiter, biometricController.uploadBiometrics);
router.post('/verify-face', verificationLimiter, biometricController.verifyFaceMatch);
router.post('/verify-webauthn', biometricController.verifyWebAuthn);
router.get('/logs', biometricController.getVerificationLogs);

export default router;
