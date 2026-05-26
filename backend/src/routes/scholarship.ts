import express from 'express';
import * as scholarshipController from '../controllers/scholarshipController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/create', scholarshipController.createScholarshipApplication);
router.post('/upload-documents', scholarshipController.uploadScholarshipDocuments);
router.get('/status', scholarshipController.getScholarshipStatus);
router.post('/submit', scholarshipController.submitScholarshipApplication);
router.post('/link-bank', scholarshipController.linkBankAccount);

export default router;
