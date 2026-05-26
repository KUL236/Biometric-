import pool from '../db.js';

export interface User {
  id: string;
  mobile_number: string;
  full_name?: string;
  aadhaar_id?: string;
  email?: string;
  face_embedding?: any;
  fingerprint_token?: string;
  biometric_enrolled: boolean;
  device_id?: string;
  location_lat?: number;
  location_lng?: number;
  is_verified: boolean;
  is_active: boolean;
  failed_attempts: number;
  last_login?: Date;
  created_at: Date;
  updated_at: Date;
}

export async function createUser(data: Partial<User>): Promise<User> {
  const result = await pool.query(
    `INSERT INTO users (mobile_number, full_name, email, device_id)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [data.mobile_number, data.full_name, data.email, data.device_id]
  );
  return result.rows[0];
}

export async function getUserByMobile(mobileNumber: string): Promise<User | null> {
  const result = await pool.query(
    'SELECT * FROM users WHERE mobile_number = $1',
    [mobileNumber]
  );
  return result.rows[0] || null;
}

export async function getUserById(userId: string): Promise<User | null> {
  const result = await pool.query(
    'SELECT * FROM users WHERE id = $1',
    [userId]
  );
  return result.rows[0] || null;
}

export async function updateUserBiometric(userId: string, faceEmbedding: any, fingerprintToken: string) {
  const result = await pool.query(
    `UPDATE users 
     SET face_embedding = $1, fingerprint_token = $2, biometric_enrolled = TRUE, updated_at = NOW()
     WHERE id = $3
     RETURNING *`,
    [JSON.stringify(faceEmbedding), fingerprintToken, userId]
  );
  return result.rows[0];
}

export async function updateUserLocation(userId: string, lat: number, lng: number) {
  const result = await pool.query(
    `UPDATE users 
     SET location_lat = $1, location_lng = $2, updated_at = NOW()
     WHERE id = $3
     RETURNING *`,
    [lat, lng, userId]
  );
  return result.rows[0];
}

export async function updateUserVerification(userId: string, isVerified: boolean) {
  const result = await pool.query(
    `UPDATE users 
     SET is_verified = $1, last_login = NOW(), failed_attempts = 0, updated_at = NOW()
     WHERE id = $2
     RETURNING *`,
    [isVerified, userId]
  );
  return result.rows[0];
}

export async function incrementFailedAttempts(userId: string) {
  const result = await pool.query(
    `UPDATE users 
     SET failed_attempts = failed_attempts + 1
     WHERE id = $1
     RETURNING *`,
    [userId]
  );
  return result.rows[0];
}
