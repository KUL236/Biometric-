'use client';

import React from 'react';
import { useAuthStore } from '@/store/authStore';
import { useHydration } from '@/hooks/useHydration';
import { Header } from './Header';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { isDarkMode } = useAuthStore();
  const isHydrated = useHydration();

  return (
    <div className={`min-h-screen ${isHydrated && isDarkMode ? 'bg-dark-900 text-white-100' : 'bg-white-100 text-dark-900'}`}>
      <Header />
      <main>
        {children}
      </main>
    </div>
  );
}
