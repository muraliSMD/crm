'use client';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/store/useAuthStore';

export default function Header({ toggleSidebar, isSidebarOpen, isMobile }) {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <header 
        className={`
            fixed top-0 right-0 h-16 bg-white/80 backdrop-blur-md shadow-sm z-30 flex items-center justify-between px-6 transition-all duration-300
            ${isMobile ? 'left-0' : (isSidebarOpen ? 'left-64' : 'left-20')}
        `}
    >
      <div className="flex items-center">
        <button 
            onClick={toggleSidebar} 
            className="text-gray-600 focus:outline-none mr-4"
        >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
        </button>
        <h1 className="text-lg font-bold bg-gradient-to-r from-lime-500 via-green-500 to-emerald-600 text-transparent bg-clip-text">
            Alameen CCTV
        </h1>
      </div>

      <div className="flex items-center gap-4">
         {user && (
            <div className="flex flex-col text-right">
                <span className="text-sm font-semibold text-gray-800">{user.name}</span>
                <span className="text-xs text-gray-500 uppercase">{user.role}</span>
            </div>
         )}
         <button 
            onClick={handleLogout} 
            className="text-sm px-4 py-2 rounded-full border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
         >
            Logout
         </button>
      </div>
    </header>
  );
}
