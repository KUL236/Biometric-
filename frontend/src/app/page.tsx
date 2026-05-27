'use client';

import { BiometricSphere } from '@/components/3D/BiometricSphere';
import { LoginPage } from '@/components/Auth/LoginPage';
import { useAuthStore } from '@/store/authStore';
import { useHydration } from '@/hooks/useHydration';
import { FiArrowRight, FiShield, FiSmartphone, FiZap } from 'react-icons/fi';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const { user, isDarkMode } = useAuthStore();
  const isHydrated = useHydration();
  const router = useRouter();

  if (!isHydrated) {
    return <div className="bg-dark-900" />;
  }

  if (user) {
    router.push('/dashboard');
    return null;
  }

  return (
    <div className={`${isDarkMode ? 'bg-gradient-dark text-white-100' : 'bg-white-100 text-dark-900'}`}>
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <BiometricSphere />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8">
          <h1 className="text-5xl sm:text-6xl font-bold leading-tight">
            Next Generation<br />
            <span className={`${isDarkMode ? 'text-silver-400' : 'text-silver-500'}`}>
              National Digital Identity
            </span>
          </h1>

          <p className={`text-xl ${isDarkMode ? 'text-silver-400' : 'text-silver-500'}`}>
            Secure biometric verification platform powered by AI and advanced encryption
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push('/login')}
              className={`px-8 py-4 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all ${
                isDarkMode
                  ? 'bg-silver-500 hover:bg-silver-400 text-dark-900'
                  : 'bg-dark-900 hover:bg-dark-800 text-white-100'
              }`}
            >
              <span>Verify Identity</span>
              <FiArrowRight size={20} />
            </button>

            <button
              className={`px-8 py-4 rounded-lg font-bold border-2 transition-all ${
                isDarkMode
                  ? 'border-silver-500 text-silver-400 hover:border-silver-400'
                  : 'border-dark-900 text-dark-900 hover:border-dark-800'
              }`}
            >
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-20 px-6 ${isDarkMode ? 'bg-dark-800' : 'bg-silver-200'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Advanced Capabilities</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: FiShield, title: 'Military-Grade Security', desc: 'AES encryption, JWT tokens, secure biometric storage' },
              { icon: FiSmartphone, title: 'Mobile First', desc: 'Optimized for Android and iOS with touch-first design' },
              { icon: FiZap, title: 'Real-Time Verification', desc: 'Instant face recognition and biometric matching' },
            ].map((feature, i) => (
              <div
                key={i}
                className={`p-6 rounded-lg ${isDarkMode ? 'bg-dark-700 border border-dark-600' : 'bg-white-100 border border-silver-400'}`}
              >
                <feature.icon className="mb-4" size={32} />
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className={isDarkMode ? 'text-silver-400' : 'text-silver-500'}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 px-6 text-center ${isDarkMode ? 'bg-gradient-dark' : 'bg-white-100'}`}>
        <h2 className="text-3xl font-bold mb-6">Ready to Verify Your Identity?</h2>
        <button
          onClick={() => router.push('/login')}
          className={`px-8 py-4 rounded-lg font-bold transition-all ${
            isDarkMode
              ? 'bg-silver-500 hover:bg-silver-400 text-dark-900'
              : 'bg-dark-900 hover:bg-dark-800 text-white-100'
          }`}
        >
          Start Now
        </button>
      </section>
    </div>
  );
}
