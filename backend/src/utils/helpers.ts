export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function calculateFaceConfidence(faceDetections: any[]): number {
  if (faceDetections.length === 0) return 0;
  if (faceDetections.length > 1) return 0; // Multiple faces not allowed

  const detection = faceDetections[0];
  const score = (detection.detection?.score || 0) * 100;
  const landmarks = detection.landmarks?.length || 0;

  // Confidence based on detection score and number of landmarks
  const landmarkBonus = (landmarks / 68) * 10; // 68 is typical number of face landmarks
  return Math.min(100, score + landmarkBonus);
}

export function calculateEligibilityScore(data: any): number {
  let score = 0;

  if (data.annualIncome < 300000) score += 30; // Income-based
  else if (data.annualIncome < 600000) score += 20;
  else score += 10;

  if (data.documentVerified) score += 25; // Document verification
  if (data.faceVerified) score += 25; // Face verification
  if (data.educationLevel === 'graduate') score += 10;
  if (data.educationLevel === 'postgraduate') score += 15;

  return Math.min(100, score);
}

export function generateDeviceFingerprint(deviceInfo: any): string {
  const fingerprint = `${deviceInfo.userAgent}-${deviceInfo.platform}-${deviceInfo.hardwareConcurrency}`;
  return Buffer.from(fingerprint).toString('base64');
}

export function detectFraud(userActivity: any): { isFraud: boolean; confidence: number; reason: string } {
  const checks = [];

  // Multiple locations in short time
  if (userActivity.locationChanges > 2 && userActivity.timeSpan < 3600) {
    checks.push({ isFraud: true, confidence: 0.8, reason: 'Multiple locations in short time' });
  }

  // Unusual device
  if (userActivity.newDevice) {
    checks.push({ isFraud: true, confidence: 0.5, reason: 'New device detected' });
  }

  // Failed verification attempts
  if (userActivity.failedAttempts > 3) {
    checks.push({ isFraud: true, confidence: 0.7, reason: 'Multiple failed attempts' });
  }

  // Low face confidence
  if (userActivity.faceConfidence < 70) {
    checks.push({ isFraud: true, confidence: 0.6, reason: 'Low face confidence score' });
  }

  if (checks.length === 0) {
    return { isFraud: false, confidence: 0, reason: 'No fraud indicators' };
  }

  const avgConfidence = checks.reduce((sum, c) => sum + c.confidence, 0) / checks.length;
  return { isFraud: true, confidence: Math.min(1, avgConfidence), reason: checks[0].reason };
}

export function generateQRData(userId: string, citizenId: string): string {
  const data = {
    userId,
    citizenId,
    timestamp: Date.now(),
    version: '1.0',
  };
  return Buffer.from(JSON.stringify(data)).toString('base64');
}
