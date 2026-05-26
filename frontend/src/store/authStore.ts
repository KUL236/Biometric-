import { create } from 'zustand';

interface User {
  userId: string;
  mobileNumber: string;
  fullName?: string;
  email?: string;
  isVerified: boolean;
  biometricEnrolled: boolean;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isDarkMode: boolean;
  language: 'en' | 'hi';
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  toggleDarkMode: () => void;
  setLanguage: (lang: 'en' | 'hi') => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  isDarkMode: typeof window !== 'undefined' ? localStorage.getItem('darkMode') === 'true' : true,
  language: typeof window !== 'undefined' ? (localStorage.getItem('language') as 'en' | 'hi') || 'en' : 'en',
  
  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (typeof window !== 'undefined') {
      if (token) localStorage.setItem('token', token);
      else localStorage.removeItem('token');
    }
    set({ token });
  },
  
  toggleDarkMode: () => set((state) => {
    const newDarkMode = !state.isDarkMode;
    if (typeof window !== 'undefined') {
      localStorage.setItem('darkMode', String(newDarkMode));
    }
    return { isDarkMode: newDarkMode };
  }),
  
  setLanguage: (lang) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('language', lang);
    }
    set({ language: lang });
  },
  
  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
    set({ user: null, token: null });
  },
}));

interface Scholarship {
  id: string;
  applicationStatus: string;
  verificationStatus: string;
  faceVerified: boolean;
  documentsVerified: boolean;
  eligibilityScore: number;
}

interface ScholarshipState {
  scholarship: Scholarship | null;
  setScholarship: (scholarship: Scholarship | null) => void;
}

export const useScholarshipStore = create<ScholarshipState>((set) => ({
  scholarship: null,
  setScholarship: (scholarship) => set({ scholarship }),
}));
