'use client';

import { Layout } from '@/components/Layout/Layout';
import { FaceVerificationComponent } from '@/components/Biometric/FaceVerification';
import { ScholarshipApplicationComponent } from '@/components/Scholarship/ApplicationComponent';
import { useAuthStore } from '@/store/authStore';
import { useHydration } from '@/hooks/useHydration';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FiHome, FiShield, FiAward, FiUser } from 'react-icons/fi';

export default function DashboardPage() {
  const { user, isDarkMode } = useAuthStore();
  const isHydrated = useHydration();
  const router = useRouter();
  const [tab, setTab] = useState('home');

  useEffect(() => {
    if (isHydrated && !user) {
      router.push('/login');
    }
  }, [user, router, isHydrated]);

  if (!isHydrated || !user) {
    return null;
  }

  return (
    <Layout>
      <div className={`min-h-screen ${isDarkMode ? 'bg-dark-900' : 'bg-white-100'}`}>
        {/* Mobile Navigation */}
        <div className={`sm:hidden fixed bottom-0 left-0 right-0 border-t ${isDarkMode ? 'bg-dark-800 border-dark-700' : 'bg-white-100 border-silver-200'}`}>
          <div className="flex justify-around">
            {[
              { id: 'home', icon: FiHome, label: 'Home' },
              { id: 'biometric', icon: FiShield, label: 'Verify' },
              { id: 'scholarship', icon: FiAward, label: 'Scholarship' },
              { id: 'profile', icon: FiUser, label: 'Profile' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex-1 py-3 flex flex-col items-center space-y-1 ${
                  tab === item.id
                    ? isDarkMode
                      ? 'text-silver-500 bg-dark-700'
                      : 'text-dark-900 bg-silver-200'
                    : isDarkMode
                      ? 'text-silver-400'
                      : 'text-silver-500'
                }`}
              >
                <item.icon size={24} />
                <span className="text-xs">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className={`hidden sm:block sticky top-20 ${isDarkMode ? 'bg-dark-800 border-b border-dark-700' : 'bg-white-100 border-b border-silver-200'}`}>
          <div className="max-w-6xl mx-auto px-6 flex space-x-6">
            {[
              { id: 'home', label: 'Dashboard' },
              { id: 'biometric', label: 'Biometric' },
              { id: 'scholarship', label: 'Scholarship' },
              { id: 'profile', label: 'Profile' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`py-4 font-semibold border-b-2 transition-all ${
                  tab === item.id
                    ? isDarkMode
                      ? 'border-silver-500 text-white-100'
                      : 'border-dark-900 text-dark-900'
                    : isDarkMode
                      ? 'border-transparent text-silver-400 hover:border-dark-600'
                      : 'border-transparent text-silver-500 hover:border-silver-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-4 py-8 pb-24 sm:pb-8">
          {tab === 'home' && (
            <div className={`p-6 rounded-lg ${isDarkMode ? 'bg-dark-800 border border-dark-700' : 'bg-silver-200 border border-silver-400'}`}>
              <h2 className="text-3xl font-bold mb-4">Welcome, {user.mobileNumber}</h2>
              <p className={isDarkMode ? 'text-silver-400' : 'text-silver-500'}>
                Use the navigation to explore biometric verification and scholarship applications
              </p>
            </div>
          )}

          {tab === 'biometric' && <FaceVerificationComponent />}

          {tab === 'scholarship' && <ScholarshipApplicationComponent />}

          {tab === 'profile' && (
            <div className={`p-6 rounded-lg ${isDarkMode ? 'bg-dark-800 border border-dark-700' : 'bg-silver-200 border border-silver-400'}`}>
              <h2 className="text-2xl font-bold mb-4">User Profile</h2>
              <div className="space-y-3">
                <p><strong>Mobile:</strong> {user.mobileNumber}</p>
                <p><strong>Status:</strong> {user.isVerified ? '✓ Verified' : 'Pending Verification'}</p>
                <p><strong>Biometric:</strong> {user.biometricEnrolled ? '✓ Enrolled' : 'Not Enrolled'}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
