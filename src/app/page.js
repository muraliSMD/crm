'use client';
import Link from 'next/link';
import { useState } from 'react';
import AuthModal from '@/components/AuthModal';

export default function LandingPage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  const openAuth = (mode) => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        initialMode={authMode} 
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center">
               <span className="text-2xl font-extrabold bg-gradient-to-r from-lime-500 to-green-600 text-transparent bg-clip-text">
                  Alameen CCTV
              </span>
            </div>
            <div className="flex space-x-4">
              <button 
                onClick={() => openAuth('login')}
                className="text-gray-600 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Login
              </button>
              <button 
                onClick={() => openAuth('register')}
                className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-700 shadow-md hover:shadow-lg transition-all"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 tracking-tight mb-6">
                Secure Your World <br />
                <span className="bg-gradient-to-r from-lime-500 to-green-600 text-transparent bg-clip-text">
                    With Confidence
                </span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                Professional CCTV installation, maintenance, and 24/7 support. We ensure safety for your home and business with cutting-edge technology.
            </p>
            <div className="mt-10 flex justify-center gap-4">
                <button 
                    onClick={() => openAuth('register')}
                    className="px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 md:text-lg md:px-10 shadow-xl transition-transform hover:-translate-y-1"
                >
                    Get Started
                </button>
                <button 
                    onClick={() => openAuth('login')}
                    className="px-8 py-3 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 md:text-lg md:px-10 shadow-sm transition-colors"
                >
                    Customer Login
                </button>
            </div>
        </div>
        
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden -z-10 pointer-events-none opacity-40">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-lime-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-base text-green-600 font-semibold tracking-wide uppercase">Our Services</h2>
                <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                    Everything you need for security
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Feature 1 */}
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                    <div className="w-12 h-12 bg-lime-100 rounded-lg flex items-center justify-center mb-4">
                        <svg className="w-6 h-6 text-lime-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">HD Installation</h3>
                    <p className="text-gray-500">
                        Expert installation of high-definition cameras with night vision and motion detection capabilities.
                    </p>
                </div>

                {/* Feature 2 */}
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                         <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Maintenance & Repair</h3>
                    <p className="text-gray-500">
                        Regular check-ups and quick repairs to ensure your security system never goes offline.
                    </p>
                </div>

                {/* Feature 3 */}
                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                    <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                        <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Integration</h3>
                    <p className="text-gray-500">
                        Connect your cameras to your smartphone and monitor your property from anywhere in the world.
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
                <span className="text-xl font-bold text-white">Alameen CCTV</span>
                <p className="text-sm mt-2 text-gray-400">Protecting what matters most.</p>
            </div>
            
            <div className="flex space-x-6 text-sm">
                <a href="#" className="hover:text-green-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-green-400 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-green-400 transition-colors">Contact Us</a>
            </div>
        </div>
      </footer>
    </div>
  );
}
