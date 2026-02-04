'use client';
import { useState, useEffect } from 'react';
import { PageLoader } from '@/components/Loader';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // Default open/expanded
  const [isMobile, setIsMobile] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Detect mobile
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
            if (window.innerWidth < 768) {
                setIsSidebarOpen(false); // Default closed on mobile
            } else {
                setIsSidebarOpen(true); // Default open on desktop
            }
        };
        
        handleResize(); // Init
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get('/api/auth/me');
        if (!res.data.user) {
           router.push('/login');
        } else {
           setUser(res.data.user);
        }
      } catch (err) {
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [router]);

  if (loading) return <PageLoader />;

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
            user={user}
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
