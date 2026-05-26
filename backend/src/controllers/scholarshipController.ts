import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import * as ScholarshipModel from '../models/Scholarship.js';
import { calculateEligibilityScore } from '../utils/helpers.js';
import pool from '../db.js';

export async function createScholarshipApplication(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = req.user.userId;

    // Check if application already exists
    const existing = await ScholarshipModel.getScholarshipByStudent(userId);
    if (existing) {
      return res.status(400).json({ error: 'Scholarship application already exists' });
    }

    // Create new scholarship application
    const scholarship = await ScholarshipModel.createScholarship(userId);

    res.json({
      success: true,
      message: 'Scholarship application created',
      scholarshipId: scholarship.id,
    });
  } catch (error) {
    console.error('Create scholarship error:', error);
    res.status(500).json({ error: 'Failed to create scholarship application' });
  }
}

export async function uploadScholarshipDocuments(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { documents, bankDetails, panNumber, annualIncome } = req.body;
    const userId = req.user.userId;

    // Get scholarship
    const scholarship = await ScholarshipModel.getScholarshipByStudent(userId);
    if (!scholarship) {
      return res.status(404).json({ error: 'Scholarship not found' });
    }

    // In production, upload to Cloudinary/AWS S3
    // For now, store document references

    // Update scholarship with information
    const updates = {
      bank_account: bankDetails?.accountNumber,
      ifsc_code: bankDetails?.ifscCode,
      pan_number: panNumber,
      annual_income: annualIncome,
      documents_data: documents,
      documents_verified: true,
      verification_status: 'under_review',
    };

    await ScholarshipModel.updateScholarshipVerification(scholarship.id, updates as any);

    res.json({
      success: true,
      message: 'Documents uploaded successfully',
      status: 'under_review',
    });
  } catch (error) {
    console.error('Upload documents error:', error);
    res.status(500).json({ error: 'Failed to upload documents' });
  }
}

export async function getScholarshipStatus(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = req.user.userId;
    const scholarship = await ScholarshipModel.getScholarshipByStudent(userId);

    if (!scholarship) {
      return res.status(404).json({ error: 'Scholarship not found' });
    }

    res.json({
      success: true,
      scholarship: {
        id: scholarship.id,
        applicationStatus: scholarship.application_status,
        verificationStatus: scholarship.verification_status,
        faceVerified: scholarship.face_verified,
        documentsVerified: scholarship.documents_verified,
        eligibilityScore: scholarship.eligibility_score,
        approvedAmount: scholarship.approved_amount,
        createdAt: scholarship.created_at,
        updatedAt: scholarship.updated_at,
      },
    });
  } catch (error) {
    console.error('Get scholarship status error:', error);
    res.status(500).json({ error: 'Failed to get scholarship status' });
  }
}

export async function submitScholarshipApplication(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = req.user.userId;
    const scholarship = await ScholarshipModel.getScholarshipByStudent(userId);

    if (!scholarship) {
      return res.status(404).json({ error: 'Scholarship not found' });
    }

    if (!scholarship.documents_verified || !scholarship.face_verified) {
      return res.status(400).json({ error: 'All verifications required before submission' });
    }

    // Calculate eligibility score
    const eligibilityScore = calculateEligibilityScore({
      annualIncome: scholarship.annual_income,
      documentVerified: scholarship.documents_verified,
      faceVerified: scholarship.face_verified,
    });

    // Update status
    const updates = {
      application_status: 'submitted',
      verification_status: 'pending_admin_review',
      eligibility_score: eligibilityScore,
    };

    await ScholarshipModel.updateScholarshipVerification(scholarship.id, updates as any);

    res.json({
      success: true,
      message: 'Scholarship application submitted successfully',
      eligibilityScore,
    });
  } catch (error) {
    console.error('Submit scholarship error:', error);
    res.status(500).json({ error: 'Failed to submit scholarship' });
  }
}

export async function linkBankAccount(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { accountNumber, ifscCode, accountHolder } = req.body;
    const userId = req.user.userId;

    if (!accountNumber || !ifscCode) {
      return res.status(400).json({ error: 'Account number and IFSC code required' });
    }

    // Validate IFSC code format
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscCode)) {
      return res.status(400).json({ error: 'Invalid IFSC code format' });
    }

    const scholarship = await ScholarshipModel.getScholarshipByStudent(userId);
    if (!scholarship) {
      return res.status(404).json({ error: 'Scholarship not found' });
    }

    const updates = {
      bank_account: accountNumber,
      ifsc_code: ifscCode,
    };

    await ScholarshipModel.updateScholarshipVerification(scholarship.id, updates as any);

    res.json({
      success: true,
      message: 'Bank account linked successfully',
    });
  } catch (error) {
    console.error('Link bank account error:', error);
    res.status(500).json({ error: 'Failed to link bank account' });
  }
}
