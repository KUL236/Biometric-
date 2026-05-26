import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { generateToken } from '../middleware/auth.js';
import * as UserModel from '../models/User.js';
import * as OTPModel from '../models/OTP.js';
import { generateOTP } from '../utils/helpers.js';

// Simulated Twilio/SMS service
async function sendSMS(mobileNumber: string, message: string): Promise<boolean> {
  try {
    // In production, use Twilio:
    // const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    // await twilioClient.messages.create({
    //   body: message,
    //   from: process.env.TWILIO_PHONE_NUMBER,
    //   to: mobileNumber,
    // });
    
    console.log(`📱 SMS sent to ${mobileNumber}: ${message}`);
    return true;
  } catch (error) {
    console.error('SMS sending failed:', error);
    return false;
  }
}

export async function requestOTP(req: AuthRequest, res: Response) {
  try {
    const { mobileNumber } = req.body;

    if (!mobileNumber || !/^\d{10}$/.test(mobileNumber.replace(/[^\d]/g, ''))) {
      return res.status(400).json({ error: 'Invalid mobile number' });
    }

    // Check if user exists or create
    let user = await UserModel.getUserByMobile(mobileNumber);
    if (!user) {
      user = await UserModel.createUser({ mobile_number: mobileNumber });
    }

    // Generate and store OTP
    const otp = generateOTP();
    await OTPModel.createOTP(mobileNumber, otp, 'login');

    // Send SMS
    await sendSMS(mobileNumber, `Your verification code is: ${otp}. Valid for 10 minutes.`);

    res.json({
      success: true,
      message: 'OTP sent successfully',
      userId: user.id,
    });
  } catch (error) {
    console.error('Request OTP error:', error);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
}

export async function verifyOTPAndLogin(req: AuthRequest, res: Response) {
  try {
    const { mobileNumber, otpCode, deviceInfo } = req.body;

    if (!mobileNumber || !otpCode) {
      return res.status(400).json({ error: 'Mobile number and OTP required' });
    }

    // Verify OTP
    const otp = await OTPModel.verifyOTP(mobileNumber, otpCode);
    if (!otp) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    // Get or create user
    let user = await UserModel.getUserByMobile(mobileNumber);
    if (!user) {
      user = await UserModel.createUser({ 
        mobile_number: mobileNumber,
        device_id: deviceInfo?.deviceId,
      });
    }

    // Update user device info
    if (deviceInfo?.deviceId) {
      await UserModel.updateUserBiometric(
        user.id,
        user.face_embedding,
        deviceInfo.fingerprint || ''
      );
    }

    // Generate JWT token
    const token = generateToken(user.id, mobileNumber);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        userId: user.id,
        mobileNumber: user.mobile_number,
        isVerified: user.is_verified,
        biometricEnrolled: user.biometric_enrolled,
      },
    });
  } catch (error) {
    console.error('Verify OTP error:', error);
    res.status(500).json({ error: 'Failed to verify OTP' });
  }
}

export async function resendOTP(req: AuthRequest, res: Response) {
  try {
    const { mobileNumber } = req.body;

    const otp = await OTPModel.getLatestOTP(mobileNumber);
    if (!otp) {
      return res.status(400).json({ error: 'No previous OTP found' });
    }

    // Send SMS
    await sendSMS(mobileNumber, `Your verification code is: ${otp.otp_code}. Valid for 10 minutes.`);

    res.json({
      success: true,
      message: 'OTP resent successfully',
    });
  } catch (error) {
    console.error('Resend OTP error:', error);
    res.status(500).json({ error: 'Failed to resend OTP' });
  }
}

export async function getUserProfile(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const user = await UserModel.getUserById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        mobileNumber: user.mobile_number,
        fullName: user.full_name,
        email: user.email,
        aadhaarId: user.aadhaar_id,
        isVerified: user.is_verified,
        biometricEnrolled: user.biometric_enrolled,
        location: {
          lat: user.location_lat,
          lng: user.location_lng,
        },
        createdAt: user.created_at,
      },
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to get profile' });
  }
}

export async function updateUserProfile(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { fullName, email, aadhaarId } = req.body;
    const userId = req.user.userId;

    // In production, update the database
    const user = await UserModel.getUserById(userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user.id,
        mobileNumber: user.mobile_number,
        fullName: fullName || user.full_name,
        email: email || user.email,
        aadhaarId: aadhaarId || user.aadhaar_id,
      },
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
}
