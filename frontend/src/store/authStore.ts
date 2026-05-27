import { create } from 'zustand';
import { persist, PersistStorage } from 'zustand/middleware';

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

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isDarkMode: true,
      language: 'en',
      
      setUser: (user) => set({ user }),
      setToken: (token) => {
        set({ token });
      },
      
      toggleDarkMode: () => set((state) => ({
        isDarkMode: !state.isDarkMode,
      })),
      
      setLanguage: (lang) => set({ language: lang }),
      
      logout: () => set({ user: null, token: null }),
    }),
    {
      name: 'auth-storage',
    }
  )
);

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
