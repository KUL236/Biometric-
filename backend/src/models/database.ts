import pool from '../db.js';

export async function initializeDatabase() {
  try {
    // Users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        mobile_number VARCHAR(20) UNIQUE NOT NULL,
        full_name VARCHAR(255),
        aadhaar_id VARCHAR(12),
        email VARCHAR(255),
        face_embedding JSONB,
        fingerprint_token VARCHAR(500),
        biometric_enrolled BOOLEAN DEFAULT FALSE,
        device_id VARCHAR(255),
        device_fingerprint VARCHAR(500),
        location_lat DECIMAL(10, 8),
        location_lng DECIMAL(11, 8),
        is_verified BOOLEAN DEFAULT FALSE,
        is_active BOOLEAN DEFAULT TRUE,
        failed_attempts INT DEFAULT 0,
        last_login TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // OTP table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS otps (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        mobile_number VARCHAR(20),
        otp_code VARCHAR(6),
        purpose VARCHAR(50),
        expires_at TIMESTAMP,
        is_used BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Verification sessions
    await pool.query(`
      CREATE TABLE IF NOT EXISTS verification_sessions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        session_token VARCHAR(500),
        verification_type VARCHAR(50),
        face_confidence DECIMAL(5, 2),
        biometric_confidence DECIMAL(5, 2),
        is_verified BOOLEAN DEFAULT FALSE,
        device_info JSONB,
        location_info JSONB,
        ip_address VARCHAR(45),
        expires_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Scholarships
    await pool.query(`
      CREATE TABLE IF NOT EXISTS scholarships (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        student_id UUID REFERENCES users(id) ON DELETE CASCADE,
        application_status VARCHAR(50) DEFAULT 'pending',
        verification_status VARCHAR(50) DEFAULT 'pending',
        face_verified BOOLEAN DEFAULT FALSE,
        documents_verified BOOLEAN DEFAULT FALSE,
        eligibility_score DECIMAL(5, 2),
        bank_account VARCHAR(50),
        ifsc_code VARCHAR(11),
        pan_number VARCHAR(10),
        annual_income DECIMAL(12, 2),
        documents_data JSONB,
        verification_notes TEXT,
        approved_amount DECIMAL(12, 2),
        admin_id UUID,
        verified_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Document uploads
    await pool.query(`
      CREATE TABLE IF NOT EXISTS documents (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        scholarship_id UUID REFERENCES scholarships(id) ON DELETE CASCADE,
        document_type VARCHAR(100),
        document_url VARCHAR(500),
        cloudinary_public_id VARCHAR(255),
        is_verified BOOLEAN DEFAULT FALSE,
        verification_status VARCHAR(50),
        uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Admin logs
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_logs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        admin_id UUID,
        action VARCHAR(100),
        target_user_id UUID,
        target_scholarship_id UUID,
        details JSONB,
        ip_address VARCHAR(45),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Verification logs
    await pool.query(`
      CREATE TABLE IF NOT EXISTS verification_logs (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        verification_type VARCHAR(50),
        status VARCHAR(50),
        confidence_score DECIMAL(5, 2),
        device_info JSONB,
        location_info JSONB,
        ip_address VARCHAR(45),
        error_message TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Fraud alerts
    await pool.query(`
      CREATE TABLE IF NOT EXISTS fraud_alerts (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        alert_type VARCHAR(100),
        confidence DECIMAL(5, 2),
        details JSONB,
        is_reviewed BOOLEAN DEFAULT FALSE,
        reviewed_by UUID,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Admin users
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        username VARCHAR(255) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255),
        role VARCHAR(50) DEFAULT 'admin',
        permissions JSONB,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('✓ Database tables initialized successfully');
  } catch (error) {
    console.error('✗ Database initialization error:', error);
    process.exit(1);
  }
}

export default initializeDatabase;
