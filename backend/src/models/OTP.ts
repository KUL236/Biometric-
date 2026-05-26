import pool from '../db.js';

export interface OTP {
  id: string;
  user_id?: string;
  mobile_number: string;
  otp_code: string;
  purpose: string;
  expires_at: Date;
  is_used: boolean;
  created_at: Date;
}

export async function createOTP(mobileNumber: string, otpCode: string, purpose: string): Promise<OTP> {
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
  const result = await pool.query(
    `INSERT INTO otps (mobile_number, otp_code, purpose, expires_at)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [mobileNumber, otpCode, purpose, expiresAt]
  );
  return result.rows[0];
}

export async function verifyOTP(mobileNumber: string, otpCode: string): Promise<OTP | null> {
  const result = await pool.query(
    `SELECT * FROM otps 
     WHERE mobile_number = $1 AND otp_code = $2 AND is_used = FALSE AND expires_at > NOW()
     ORDER BY created_at DESC
     LIMIT 1`,
    [mobileNumber, otpCode]
  );
  
  if (result.rows.length === 0) return null;
  
  // Mark as used
  await pool.query(
    `UPDATE otps SET is_used = TRUE WHERE id = $1`,
    [result.rows[0].id]
  );
  
  return result.rows[0];
}

export async function getLatestOTP(mobileNumber: string): Promise<OTP | null> {
  const result = await pool.query(
    `SELECT * FROM otps 
     WHERE mobile_number = $1 AND is_used = FALSE AND expires_at > NOW()
     ORDER BY created_at DESC
     LIMIT 1`,
    [mobileNumber]
  );
  return result.rows[0] || null;
}
