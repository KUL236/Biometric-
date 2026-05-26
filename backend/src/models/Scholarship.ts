import pool from '../db.js';

export interface Scholarship {
  id: string;
  student_id: string;
  application_status: string;
  verification_status: string;
  face_verified: boolean;
  documents_verified: boolean;
  eligibility_score: number;
  bank_account: string;
  ifsc_code: string;
  pan_number: string;
  annual_income: number;
  documents_data: any;
  approved_amount?: number;
  created_at: Date;
  updated_at: Date;
}

export async function createScholarship(studentId: string): Promise<Scholarship> {
  const result = await pool.query(
    `INSERT INTO scholarships (student_id)
     VALUES ($1)
     RETURNING *`,
    [studentId]
  );
  return result.rows[0];
}

export async function getScholarshipByStudent(studentId: string): Promise<Scholarship | null> {
  const result = await pool.query(
    `SELECT * FROM scholarships WHERE student_id = $1 ORDER BY created_at DESC LIMIT 1`,
    [studentId]
  );
  return result.rows[0] || null;
}

export async function updateScholarshipVerification(scholarshipId: string, updates: Partial<Scholarship>): Promise<Scholarship> {
  const fields = [];
  const values = [];
  let paramCount = 1;

  if (updates.face_verified !== undefined) {
    fields.push(`face_verified = $${paramCount++}`);
    values.push(updates.face_verified);
  }
  if (updates.documents_verified !== undefined) {
    fields.push(`documents_verified = $${paramCount++}`);
    values.push(updates.documents_verified);
  }
  if (updates.verification_status) {
    fields.push(`verification_status = $${paramCount++}`);
    values.push(updates.verification_status);
  }
  if (updates.eligibility_score !== undefined) {
    fields.push(`eligibility_score = $${paramCount++}`);
    values.push(updates.eligibility_score);
  }
  if (updates.application_status) {
    fields.push(`application_status = $${paramCount++}`);
    values.push(updates.application_status);
  }
  if (updates.bank_account) {
    fields.push(`bank_account = $${paramCount++}`);
    values.push(updates.bank_account);
  }
  if (updates.annual_income !== undefined) {
    fields.push(`annual_income = $${paramCount++}`);
    values.push(updates.annual_income);
  }

  fields.push(`updated_at = NOW()`);
  values.push(scholarshipId);

  const query = `UPDATE scholarships SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
  
  const result = await pool.query(query, values);
  return result.rows[0];
}

export async function getAllPendingScholarships(): Promise<Scholarship[]> {
  const result = await pool.query(
    `SELECT * FROM scholarships WHERE verification_status = 'pending' ORDER BY created_at ASC`
  );
  return result.rows;
}
