'use client';

import React from 'react';
import { useAuthStore } from '@/store/authStore';
import { useHydration } from '@/hooks/useHydration';
import { t } from '@/lib/translations';
import { FiMoon, FiSun, FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';

export function Header() {
  const { isDarkMode, toggleDarkMode, language, setLanguage, logout, user } = useAuthStore();
  const isHydrated = useHydration();
  const [menuOpen, setMenuOpen] = useState(false);

  const bgColor = isHydrated && isDarkMode ? 'bg-dark-900' : 'bg-white-100';
  const borderColor = isHydrated && isDarkMode ? 'border-dark-700' : 'border-silver-200';
  const textColor = isHydrated && isDarkMode ? 'text-white-100' : 'text-dark-900';
  const secondaryText = isHydrated && isDarkMode ? 'text-silver-400' : 'text-silver-500';
  const bgSecondary = isHydrated && isDarkMode ? 'bg-dark-700' : 'bg-silver-200';

  return (
    <header className={`${bgColor} border-b ${borderColor} transition-all duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className={`text-2xl font-bold ${textColor}`}>
            🔐
          </div>
          <div>
            <h1 className={`text-lg font-bold ${textColor}`}>
              {t('app.title', language)}
            </h1>
            <p className={`text-xs ${secondaryText}`}>
              {t('app.subtitle', language)}
            </p>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden sm:flex items-center space-x-6">
          {user && (
            <span className={`text-sm ${secondaryText}`}>
              {user.mobileNumber}
            </span>
          )}
          
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'en' | 'hi')}
            className={`px-3 py-1 rounded ${bgSecondary} ${textColor} text-sm`}
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
          </select>

          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-lg ${bgSecondary} ${textColor}`}
          >
            {isDarkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>

          {user && (
            <button
              onClick={logout}
              className={`p-2 rounded-lg ${isDarkMode ? 'bg-dark-700 text-white-100' : 'bg-silver-200 text-dark-900'}`}
            >
              <FiLogOut size={20} />
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`sm:hidden p-2 rounded-lg ${isDarkMode ? 'bg-dark-700 text-white-100' : 'bg-silver-200 text-dark-900'}`}
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={`sm:hidden border-t ${isDarkMode ? 'border-dark-700 bg-dark-800' : 'border-silver-200 bg-silver-200'} px-4 py-4 space-y-4`}>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'en' | 'hi')}
            className={`w-full px-3 py-2 rounded ${isDarkMode ? 'bg-dark-700 text-white-100' : 'bg-white-100 text-dark-900'}`}
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
          </select>
          
          <button
            onClick={toggleDarkMode}
            className={`w-full px-3 py-2 rounded flex items-center justify-center space-x-2 ${isDarkMode ? 'bg-dark-700 text-white-100' : 'bg-white-100 text-dark-900'}`}
          >
            {isDarkMode ? <FiSun size={20} /> : <FiMoon size={20} />}
            <span>{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          {user && (
            <button
              onClick={logout}
              className={`w-full px-3 py-2 rounded flex items-center justify-center space-x-2 ${isDarkMode ? 'bg-dark-700 text-white-100' : 'bg-white-100 text-dark-900'}`}
            >
              <FiLogOut size={20} />
              <span>{t('common.logout', language)}</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
}
