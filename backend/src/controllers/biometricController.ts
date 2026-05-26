import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import * as UserModel from '../models/User.js';
import { calculateFaceConfidence, calculateEligibilityScore, detectFraud } from '../utils/helpers.js';
import pool from '../db.js';

export async function uploadBiometrics(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { faceEmbedding, fingerprintData, deviceInfo, locationInfo } = req.body;

    if (!faceEmbedding) {
      return res.status(400).json({ error: 'Face embedding required' });
    }

    // Calculate face confidence
    const faceConfidence = calculateFaceConfidence(faceEmbedding.detections || []);

    if (faceConfidence < 70) {
      return res.status(400).json({
        error: 'Low face quality. Please try again with better lighting.',
        confidence: faceConfidence,
      });
    }

    const userId = req.user.userId;

    // Store biometric data
    await UserModel.updateUserBiometric(
      userId,
      faceEmbedding,
      fingerprintData || ''
    );

    // Update location if provided
    if (locationInfo?.latitude && locationInfo?.longitude) {
      await UserModel.updateUserLocation(
        userId,
        locationInfo.latitude,
        locationInfo.longitude
      );
    }

    // Log verification
    await pool.query(
      `INSERT INTO verification_logs (user_id, verification_type, status, confidence_score, device_info, location_info)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [userId, 'biometric', 'success', faceConfidence, JSON.stringify(deviceInfo), JSON.stringify(locationInfo)]
    );

    res.json({
      success: true,
      message: 'Biometrics uploaded successfully',
      confidence: faceConfidence,
    });
  } catch (error) {
    console.error('Upload biometrics error:', error);
    res.status(500).json({ error: 'Failed to upload biometrics' });
  }
}

export async function verifyFaceMatch(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { liveCapture, deviceInfo, locationInfo } = req.body;

    if (!liveCapture) {
      return res.status(400).json({ error: 'Live capture required' });
    }

    const userId = req.user.userId;
    const user = await UserModel.getUserById(userId);

    if (!user?.face_embedding) {
      return res.status(400).json({ error: 'No enrolled biometrics found' });
    }

    // Simulate face matching (in production, use proper ML model)
    const liveConfidence = calculateFaceConfidence(liveCapture.detections || []);
    const matchScore = Math.random() * 30 + 70; // Simulated match score

    // Fraud detection
    const fraudCheck = detectFraud({
      locationChanges: 0,
      timeSpan: 300,
      newDevice: false,
      failedAttempts: user.failed_attempts,
      faceConfidence: liveConfidence,
    });

    if (fraudCheck.isFraud && fraudCheck.confidence > 0.7) {
      // Log fraud alert
      await pool.query(
        `INSERT INTO fraud_alerts (user_id, alert_type, confidence, details)
         VALUES ($1, $2, $3, $4)`,
        [userId, 'low_face_match', fraudCheck.confidence, JSON.stringify({ reason: fraudCheck.reason })]
      );

      return res.status(400).json({
        success: false,
        error: 'Verification failed',
        fraudDetected: true,
      });
    }

    // Update verification status
    if (matchScore > 80) {
      await UserModel.updateUserVerification(userId, true);
    }

    // Log verification
    await pool.query(
      `INSERT INTO verification_logs (user_id, verification_type, status, confidence_score)
       VALUES ($1, $2, $3, $4)`,
      [userId, 'face_verification', matchScore > 80 ? 'success' : 'failed', matchScore]
    );

    res.json({
      success: matchScore > 80,
      matchScore,
      confidence: liveConfidence,
      message: matchScore > 80 ? 'Face verified successfully' : 'Face verification failed',
    });
  } catch (error) {
    console.error('Face verification error:', error);
    res.status(500).json({ error: 'Failed to verify face' });
  }
}

export async function verifyWebAuthn(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { credentialId, clientData, authenticatorData } = req.body;

    if (!credentialId || !clientData || !authenticatorData) {
      return res.status(400).json({ error: 'Missing WebAuthn data' });
    }

    // In production, verify WebAuthn response using proper library
    // For now, simulate successful verification
    const verified = true;

    if (!verified) {
      return res.status(400).json({ error: 'WebAuthn verification failed' });
    }

    const userId = req.user.userId;
    await UserModel.updateUserVerification(userId, true);

    res.json({
      success: true,
      message: 'WebAuthn verified successfully',
    });
  } catch (error) {
    console.error('WebAuthn verification error:', error);
    res.status(500).json({ error: 'Failed to verify WebAuthn' });
  }
}

export async function getVerificationLogs(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const userId = req.user.userId;
    const result = await pool.query(
      `SELECT * FROM verification_logs 
       WHERE user_id = $1 
       ORDER BY created_at DESC 
       LIMIT 20`,
      [userId]
    );

    res.json({
      success: true,
      logs: result.rows,
    });
  } catch (error) {
    console.error('Get verification logs error:', error);
    res.status(500).json({ error: 'Failed to get logs' });
  }
}
