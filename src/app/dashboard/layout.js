'use client';
import { useState, useEffect } from 'react';
import { PageLoader } from '@/components/Loader';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/store/useAuthStore';

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();
  
  const { user, loading, fetchUser } = useAuthStore();

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  useEffect(() => {
    if (!loading && !user) {
       router.push('/login');
    }
  }, [loading, user, router]);

  useEffect(() => {
    const handleResize = () => {
        setIsMobile(window.innerWidth < 768);
        if (window.innerWidth < 768) {
            setIsSidebarOpen(false); 
        } else {
            setIsSidebarOpen(true); 
        }
    };
    
    handleResize(); 
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (loading) return <PageLoader />;

  // Prevent rendering if not authenticated
  if (!user) return null;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      <Sidebar 
        isOpen={isSidebarOpen} 
        user={user} 
        isMobile={isMobile}
        onClose={() => setIsMobile(true) && setIsSidebarOpen(false)}
      />

      <div className={`flex-1 flex flex-col transition-all duration-300 ${isMobile ? 'ml-0' : (isSidebarOpen ? 'ml-64' : 'ml-20')}`}>
        
        <Header 
            toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
            isSidebarOpen={isSidebarOpen}
            isMobile={isMobile}
        />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6 mt-16 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
             {children}
        </main>
      </div>

      {isMobile && isSidebarOpen && (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-20"
            onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}
