'use client';

import React, { useState, useMemo } from 'react';
const useAuthStore = () => ({
  isDarkMode: true,
  language: 'en' as 'en' | 'hi',
});
const t = (key: string) => key;

export function AdminDashboard() {
  const { isDarkMode, language } = useAuthStore();
  const [stats] = useState({
    totalUsers: 1245,
    verifiedUsers: 892,
    scholarshipApplications: 340,
    fraudDetected: 23,
  });

  return (
    <div className={`p-6 space-y-6 ${isDarkMode ? 'bg-dark-900' : 'bg-white-100'}`}>
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.entries(stats).map(([key, value]) => (
          <div
            key={key}
            className={`p-4 rounded-lg ${isDarkMode ? 'bg-dark-800 border border-dark-700' : 'bg-silver-200 border border-silver-400'}`}
          >
            <p className={`text-sm ${isDarkMode ? 'text-silver-400' : 'text-silver-500'}`}>
              {key.replace(/([A-Z])/g, ' $1').toUpperCase()}
            </p>
            <p className="text-2xl font-bold mt-2">{value}</p>
          </div>
        ))}
      </div>

      {/* Activity Feed */}
      <div className={`p-6 rounded-lg ${isDarkMode ? 'bg-dark-800 border border-dark-700' : 'bg-silver-200 border border-silver-400'}`}>
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        <div className="space-y-2">
          <p className={isDarkMode ? 'text-silver-400' : 'text-silver-500'}>
            User verification logs would appear here
          </p>
        </div>
      </div>
    </div>
  );
}
