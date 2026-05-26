import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  requestOTP: (mobileNumber: string) =>
    api.post('/auth/request-otp', { mobileNumber }),
  
  verifyOTP: (mobileNumber: string, otpCode: string, deviceInfo?: any) =>
    api.post('/auth/verify-otp', { mobileNumber, otpCode, deviceInfo }),
  
  resendOTP: (mobileNumber: string) =>
    api.post('/auth/resend-otp', { mobileNumber }),
  
  getProfile: () =>
    api.get('/auth/profile'),
  
  updateProfile: (data: any) =>
    api.put('/auth/profile', data),
};

// Biometric API
export const biometricAPI = {
  uploadBiometrics: (faceEmbedding: any, fingerprintData?: string, deviceInfo?: any, locationInfo?: any) =>
    api.post('/biometric/upload', { faceEmbedding, fingerprintData, deviceInfo, locationInfo }),
  
  verifyFace: (liveCapture: any, deviceInfo?: any, locationInfo?: any) =>
    api.post('/biometric/verify-face', { liveCapture, deviceInfo, locationInfo }),
  
  verifyWebAuthn: (credentialId: string, clientData: any, authenticatorData: any) =>
    api.post('/biometric/verify-webauthn', { credentialId, clientData, authenticatorData }),
  
  getVerificationLogs: () =>
    api.get('/biometric/logs'),
};

// Scholarship API
export const scholarshipAPI = {
  createApplication: () =>
    api.post('/scholarship/create'),
  
  uploadDocuments: (documents: any, bankDetails: any, panNumber: string, annualIncome: number) =>
    api.post('/scholarship/upload-documents', { documents, bankDetails, panNumber, annualIncome }),
  
  getStatus: () =>
    api.get('/scholarship/status'),
  
  submitApplication: () =>
    api.post('/scholarship/submit'),
  
  linkBankAccount: (accountNumber: string, ifscCode: string, accountHolder?: string) =>
    api.post('/scholarship/link-bank', { accountNumber, ifscCode, accountHolder }),
};

export default api;
