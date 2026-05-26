import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    mobileNumber: string;
    iat: number;
    exp: number;
  };
}

export function generateToken(userId: string, mobileNumber: string): string {
  return jwt.sign(
    { userId, mobileNumber },
    process.env.JWT_SECRET || 'default_secret_key_min_32_chars_long',
    { expiresIn: process.env.JWT_EXPIRE || '7d' } as any
  );
}

export function verifyToken(token: string): any {
  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'default_secret_key_min_32_chars_long');
  } catch (error) {
    return null;
  }
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  req.user = decoded;
  next();
}

export default { generateToken, verifyToken, authMiddleware };
