'use client';

import React, { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';

export function EnhancedDashboard() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    {
      label: 'Identity Status',
      value: 'Verified',
      icon: '✓',
      color: 'green-india',
      bgColor: 'bg-green-india/10',
    },
    {
      label: 'Biometric Status',
      value: 'Enrolled',
      icon: '👤',
      color: 'saffron',
      bgColor: 'bg-saffron/10',
    },
    {
      label: 'Security Level',
      value: 'Maximum',
      icon: '🔒',
      color: 'ashoka',
      bgColor: 'bg-ashoka/10',
    },
    {
      label: 'Trust Score',
      value: '98%',
      icon: '⭐',
      color: 'saffron-light',
      bgColor: 'bg-saffron/5',
    },
  ];

  const features = [
    {
      title: 'Scholarship Application',
      description: 'Apply for government scholarships with instant verification',
      icon: '🎓',
      color: 'saffron',
      action: () => router.push('/scholarship'),
    },
    {
      title: 'Government Services',
      description: 'Access digital government services with one click',
      icon: '🏛️',
      color: 'green-india',
      action: () => router.push('/services'),
    },
    {
      title: 'Document Verification',
      description: 'Verify and store your digital documents securely',
      icon: '📄',
      color: 'ashoka',
      action: () => router.push('/documents'),
    },
    {
      title: 'Biometric Update',
      description: 'Update or enroll new biometric data',
      icon: '🔐',
      color: 'saffron-light',
      action: () => router.push('/biometric'),
    },
  ];

  const recentActivities = [
    { action: 'Login', time: '2 hours ago', status: 'success', icon: '🔓' },
    { action: 'Biometric Verified', time: '2 hours ago', status: 'success', icon: '✓' },
    { action: 'Profile Updated', time: '1 day ago', status: 'success', icon: '✏️' },
    { action: 'Password Changed', time: '3 days ago', status: 'success', icon: '🔑' },
  ];

  return (
    <div className="min-h-screen bg-5d py-8">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* Welcome Section */}
        <div className="glass-india rounded-3xl p-8 border-2 overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-india opacity-5 group-hover:opacity-10 transition-opacity"></div>
          <div className="relative z-10 space-y-4">
            <h1 className="holographic-text text-4xl font-bold">
              Welcome back, {user?.fullName || 'User'}! 👋
            </h1>
            <p className="text-lg text-gray-300">
              Your secure digital identity portal is ready. Access government services with confidence.
            </p>
            <div className="flex gap-4 flex-wrap">
              <button className="px-6 py-3 bg-gradient-india rounded-xl font-semibold text-white-100 hover:shadow-lg hover:shadow-saffron/50 transition-all hover:scale-105">
                📋 Quick Actions
              </button>
              <button className="px-6 py-3 border-2 border-ashoka text-ashoka rounded-xl font-semibold hover:bg-ashoka/10 transition-all">
                📚 Learn More
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div>
          <h2 className="text-2xl font-bold text-white-100 mb-4 holographic-text">Your Status</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={`glass-india rounded-2xl p-6 border-2 hover:shadow-xl transition-all cursor-pointer group hover:scale-105 ${stat.bgColor}`}
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
                    <p className={`text-2xl font-bold text-${stat.color}`}>{stat.value}</p>
                  </div>
                  <div className={`text-3xl group-hover:scale-125 transition-transform`}>
                    {stat.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features Section */}
        <div>
          <h2 className="text-2xl font-bold text-white-100 mb-4 holographic-text">Available Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, idx) => (
              <button
                key={idx}
                onClick={feature.action}
                className="glass-india rounded-2xl p-6 border-2 hover:border-saffron transition-all group text-left hover:shadow-2xl hover:shadow-saffron/30"
              >
                <div className="text-4xl mb-4 group-hover:scale-125 transition-transform">
                  {feature.icon}
                </div>
                <h3 className={`font-bold text-white-100 group-hover:text-${feature.color} transition-colors`}>
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400 mt-2">{feature.description}</p>
                <div className="mt-4 flex items-center text-saffron text-sm font-semibold group-hover:gap-2 gap-0 transition-all">
                  Access →
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Security Overview */}
        <div className="glass-india rounded-3xl p-8 border-2">
          <h3 className="text-xl font-bold text-white-100 mb-6 holographic-text">Security Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Security Score */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-200">Your Security Score</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Overall</span>
                  <span className="text-xl font-bold text-green-india">98/100</span>
                </div>
                <div className="w-full h-3 rounded-full bg-dark-800 overflow-hidden border border-gray-600">
                  <div className="h-full w-[98%] bg-gradient-india rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Recent Activities */}
            <div className="space-y-4">
              <h4 className="font-semibold text-gray-200">Recent Activities</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {recentActivities.map((activity, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-lg hover:bg-dark-700/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{activity.icon}</span>
                      <div>
                        <p className="text-sm font-medium text-gray-200">{activity.action}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                    <span className="text-xs text-green-india">✓</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Profile', icon: '👤', action: () => router.push('/profile') },
            { label: 'Security', icon: '🔒', action: () => router.push('/security') },
            { label: 'Activity', icon: '📊', action: () => router.push('/activity') },
            { label: 'Settings', icon: '⚙️', action: () => router.push('/settings') },
          ].map((link, idx) => (
            <button
              key={idx}
              onClick={link.action}
              className="glass-india rounded-2xl p-4 border-2 hover:border-saffron transition-all group text-center hover:shadow-lg"
            >
              <div className="text-3xl mb-2 group-hover:scale-125 transition-transform">
                {link.icon}
              </div>
              <p className="text-sm font-semibold text-gray-200 group-hover:text-saffron transition-colors">
                {link.label}
              </p>
            </button>
          ))}
        </div>

        {/* Footer Banner */}
        <div className="glass-india rounded-2xl p-6 border-2 border-dashed border-saffron/50">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-white-100">🛡️ Your data is protected</p>
              <p className="text-sm text-gray-400">
                Military-grade encryption • Zero biometric storage • GDPR & DPDA compliant
              </p>
            </div>
            <button className="px-4 py-2 bg-saffron/10 border border-saffron rounded-lg text-saffron font-semibold hover:bg-saffron hover:text-dark-900 transition-all">
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
