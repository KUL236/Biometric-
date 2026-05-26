'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { authAPI } from '@/lib/api';
import { t } from '@/lib/translations';
import toast from 'react-hot-toast';
import { useGeolocation, useDeviceInfo } from '@/hooks/useDeviceFeatures';

export function LoginPage() {
  const { setToken, setUser, language, isDarkMode } = useAuthStore();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState('');
  const { location, requestLocation } = useGeolocation();
  const deviceInfo = useDeviceInfo();

  const handleRequestOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Request location
      requestLocation();

      const response = await authAPI.requestOTP(phone);
      setUserId(response.data.userId);
      setStep('otp');
      toast.success(t('common.success', language));
    } catch (error: any) {
      toast.error(error.response?.data?.error || t('common.error', language));
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authAPI.verifyOTP(phone, otp, { deviceInfo, location });
      setToken(response.data.token);
      setUser(response.data.user);
      toast.success(t('auth.success', language) || 'Login successful');
    } catch (error: any) {
      toast.error(error.response?.data?.error || t('common.error', language));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 ${isDarkMode ? 'bg-gradient-dark' : 'bg-white-100'}`}>
      <div className={`w-full max-w-md p-8 rounded-lg ${isDarkMode ? 'bg-dark-800 border border-dark-700' : 'bg-silver-200 border border-silver-400'}`}>
        <h2 className={`text-3xl font-bold mb-6 text-center ${isDarkMode ? 'text-white-100' : 'text-dark-900'}`}>
          {step === 'phone' ? t('auth.enterPhone', language) : t('auth.enterOTP', language)}
        </h2>

        {step === 'phone' ? (
          <form onSubmit={handleRequestOTP} className="space-y-4">
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              className={`w-full px-4 py-3 rounded-lg ${isDarkMode ? 'bg-dark-700 text-white-100 border border-dark-600' : 'bg-white-100 text-dark-900 border border-silver-400'} focus:outline-none`}
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || phone.length < 10}
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                isDarkMode
                  ? 'bg-silver-500 hover:bg-silver-400 text-dark-900'
                  : 'bg-dark-900 hover:bg-dark-800 text-white-100'
              } disabled:opacity-50`}
            >
              {loading ? t('common.loading', language) : t('auth.requestOTP', language)}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP} className="space-y-4">
            <p className={`text-sm text-center ${isDarkMode ? 'text-silver-400' : 'text-silver-500'}`}>
              {t('auth.validFor', language)}
            </p>
            <input
              type="text"
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value.slice(0, 6))}
              maxLength={6}
              className={`w-full px-4 py-3 rounded-lg text-center text-2xl tracking-widest ${isDarkMode ? 'bg-dark-700 text-white-100 border border-dark-600' : 'bg-white-100 text-dark-900 border border-silver-400'} focus:outline-none`}
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || otp.length < 6}
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                isDarkMode
                  ? 'bg-silver-500 hover:bg-silver-400 text-dark-900'
                  : 'bg-dark-900 hover:bg-dark-800 text-white-100'
              } disabled:opacity-50`}
            >
              {loading ? t('common.loading', language) : t('auth.verify', language)}
            </button>
            <button
              type="button"
              onClick={() => setStep('phone')}
              className={`w-full py-2 text-sm rounded-lg ${isDarkMode ? 'text-silver-400 hover:text-white-100' : 'text-silver-500 hover:text-dark-900'}`}
            >
              {t('auth.resend', language)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
