'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { biometricAPI } from '@/lib/api';
import { t } from '@/lib/translations';
import toast from 'react-hot-toast';
import { useCamera, useGeolocation, useDeviceInfo } from '@/hooks/useDeviceFeatures';
import { FiCamera, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

export function FaceVerificationComponent() {
  const { language, isDarkMode, user } = useAuthStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [verifying, setVerifying] = useState(false);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [verified, setVerified] = useState(false);
  const { stream, requestCamera, stopCamera, error: cameraError } = useCamera();
  const { location, requestLocation } = useGeolocation();
  const deviceInfo = useDeviceInfo();

  useEffect(() => {
    requestCamera();
    requestLocation();
    return () => stopCamera();
  }, []);

  useEffect(() => {
    if (stream && videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const handleCapture = async () => {
    if (!canvasRef.current || !videoRef.current) return;

    setVerifying(true);
    try {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height);
        
        // Simulate face detection
        const faceEmbedding = {
          detections: [
            {
              detection: { score: 0.95 },
              landmarks: Array(68).fill({ x: 0, y: 0 }),
            },
          ],
        };

        const response = await biometricAPI.verifyFace(faceEmbedding, deviceInfo, location);
        
        if (response.data.success) {
          setConfidence(response.data.confidence);
          setVerified(true);
          toast.success(t('biometric.success', language));
        } else {
          toast.error(t('biometric.failed', language));
        }
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error || t('common.error', language));
    } finally {
      setVerifying(false);
    }
  };

  if (cameraError) {
    return (
      <div className={`p-6 rounded-lg ${isDarkMode ? 'bg-dark-800 border border-dark-700' : 'bg-silver-200 border border-silver-400'}`}>
        <div className="flex items-center space-x-3 text-red-500">
          <FiAlertCircle size={24} />
          <span>{t('biometric.cameraPermission', language)}</span>
        </div>
        <button
          onClick={requestCamera}
          className={`mt-4 px-6 py-2 rounded-lg font-semibold ${isDarkMode ? 'bg-silver-500 text-dark-900' : 'bg-dark-900 text-white-100'}`}
        >
          {t('biometric.allowCamera', language)}
        </button>
      </div>
    );
  }

  return (
    <div className={`p-6 rounded-lg space-y-4 ${isDarkMode ? 'bg-dark-800 border border-dark-700' : 'bg-silver-200 border border-silver-400'}`}>
      <h3 className="text-xl font-bold">{t('biometric.verifyFace', language)}</h3>

      <div className="relative bg-dark-900 rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full h-96 object-cover"
        />
        <canvas ref={canvasRef} className="hidden" width={640} height={480} />
        
        {verified && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <div className="text-center">
              <FiCheckCircle size={64} className="text-green-500 mx-auto mb-4" />
              <p className="text-white-100 text-xl font-bold">{t('biometric.success', language)}</p>
              {confidence !== null && (
                <p className="text-silver-400 text-sm mt-2">
                  {t('biometric.confidence', language)}: {(confidence * 100).toFixed(1)}%
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {!verified && (
        <button
          onClick={handleCapture}
          disabled={verifying}
          className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all ${
            isDarkMode
              ? 'bg-silver-500 hover:bg-silver-400 text-dark-900'
              : 'bg-dark-900 hover:bg-dark-800 text-white-100'
          } disabled:opacity-50`}
        >
          <FiCamera size={20} />
          <span>{verifying ? t('common.loading', language) : t('biometric.verifyFace', language)}</span>
        </button>
      )}
    </div>
  );
}
