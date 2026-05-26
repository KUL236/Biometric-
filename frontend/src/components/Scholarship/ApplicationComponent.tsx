'use client';

import React, { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useScholarshipStore } from '@/store/authStore';
import { scholarshipAPI } from '@/lib/api';
import { t } from '@/lib/translations';
import toast from 'react-hot-toast';
import { FiFileText, FiCreditCard, FiCheck } from 'react-icons/fi';

export function ScholarshipApplicationComponent() {
  const { language, isDarkMode, user } = useAuthStore();
  const { scholarship, setScholarship } = useScholarshipStore();
  const [step, setStep] = useState<'start' | 'upload' | 'bank' | 'review'>('start');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    panNumber: '',
    annualIncome: '',
    accountNumber: '',
    ifscCode: '',
    accountHolder: '',
  });

  const handleCreateApplication = async () => {
    setLoading(true);
    try {
      const response = await scholarshipAPI.createApplication();
      setScholarship(response.data);
      setStep('upload');
      toast.success(t('scholarship.apply', language));
    } catch (error: any) {
      toast.error(error.response?.data?.error || t('common.error', language));
    } finally {
      setLoading(false);
    }
  };

  const handleLinkBank = async () => {
    if (!formData.accountNumber || !formData.ifscCode) {
      toast.error('Account and IFSC details required');
      return;
    }

    setLoading(true);
    try {
      await scholarshipAPI.linkBankAccount(
        formData.accountNumber,
        formData.ifscCode,
        formData.accountHolder
      );
      toast.success('Bank account linked successfully');
      setStep('review');
    } catch (error: any) {
      toast.error(error.response?.data?.error || t('common.error', language));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await scholarshipAPI.submitApplication();
      toast.success(t('scholarship.submitted', language));
      setStep('review');
    } catch (error: any) {
      toast.error(error.response?.data?.error || t('common.error', language));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`p-6 rounded-lg space-y-6 ${isDarkMode ? 'bg-dark-800 border border-dark-700' : 'bg-silver-200 border border-silver-400'}`}>
      <h2 className="text-2xl font-bold">{t('scholarship.apply', language)}</h2>

      {step === 'start' && (
        <div className="space-y-4">
          <p className={`text-sm ${isDarkMode ? 'text-silver-400' : 'text-silver-500'}`}>
            Complete all steps to apply for the government scholarship
          </p>
          <button
            onClick={handleCreateApplication}
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold ${isDarkMode ? 'bg-silver-500 text-dark-900' : 'bg-dark-900 text-white-100'}`}
          >
            {loading ? t('common.loading', language) : 'Start Application'}
          </button>
        </div>
      )}

      {step === 'upload' && (
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gradient-metallic">
            <div className="flex items-center space-x-3 mb-4">
              <FiFileText size={24} />
              <h3 className="font-bold">{t('scholarship.upload', language)}</h3>
            </div>
            <div className={`mt-4 p-4 border-2 border-dashed rounded-lg text-center ${isDarkMode ? 'border-dark-700' : 'border-silver-400'}`}>
              <p className={isDarkMode ? 'text-silver-400' : 'text-silver-500'}>
                Document upload would go here
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              placeholder={t('scholarship.panNumber', language)}
              value={formData.panNumber}
              onChange={(e) => setFormData({ ...formData, panNumber: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg ${isDarkMode ? 'bg-dark-700 text-white-100' : 'bg-white-100 text-dark-900'}`}
            />
            <input
              type="number"
              placeholder={t('scholarship.annualIncome', language)}
              value={formData.annualIncome}
              onChange={(e) => setFormData({ ...formData, annualIncome: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg ${isDarkMode ? 'bg-dark-700 text-white-100' : 'bg-white-100 text-dark-900'}`}
            />
          </div>

          <button
            onClick={() => setStep('bank')}
            className={`w-full py-2 rounded-lg font-semibold ${isDarkMode ? 'bg-silver-500 text-dark-900' : 'bg-dark-900 text-white-100'}`}
          >
            {t('common.next', language)}
          </button>
        </div>
      )}

      {step === 'bank' && (
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-gradient-metallic">
            <div className="flex items-center space-x-3 mb-4">
              <FiCreditCard size={24} />
              <h3 className="font-bold">{t('scholarship.bankDetails', language)}</h3>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                placeholder={t('scholarship.accountNumber', language)}
                value={formData.accountNumber}
                onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg ${isDarkMode ? 'bg-dark-700 text-white-100' : 'bg-white-100 text-dark-900'}`}
              />
              <input
                type="text"
                placeholder={t('scholarship.ifscCode', language)}
                value={formData.ifscCode}
                onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg ${isDarkMode ? 'bg-dark-700 text-white-100' : 'bg-white-100 text-dark-900'}`}
              />
              <input
                type="text"
                placeholder="Account Holder Name"
                value={formData.accountHolder}
                onChange={(e) => setFormData({ ...formData, accountHolder: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg ${isDarkMode ? 'bg-dark-700 text-white-100' : 'bg-white-100 text-dark-900'}`}
              />
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={() => setStep('upload')}
              className={`flex-1 py-2 rounded-lg ${isDarkMode ? 'bg-dark-700 text-white-100' : 'bg-silver-200 text-dark-900'}`}
            >
              {t('common.back', language)}
            </button>
            <button
              onClick={handleLinkBank}
              disabled={loading}
              className={`flex-1 py-2 rounded-lg font-semibold ${isDarkMode ? 'bg-silver-500 text-dark-900' : 'bg-dark-900 text-white-100'}`}
            >
              {loading ? t('common.loading', language) : t('common.next', language)}
            </button>
          </div>
        </div>
      )}

      {step === 'review' && (
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-green-900/20 border border-green-500/30">
            <div className="flex items-center space-x-3">
              <FiCheck className="text-green-500" size={24} />
              <div>
                <p className="font-bold text-green-400">{t('scholarship.submitted', language)}</p>
                <p className={`text-sm ${isDarkMode ? 'text-silver-400' : 'text-silver-500'}`}>
                  Your application is under review
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
