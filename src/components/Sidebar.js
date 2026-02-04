'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar({ isOpen, user, isMobile, onClose }) {
  const pathname = usePathname();

  const links = [
    { 
        name: 'Dashboard', 
        href: '/dashboard', 
        roles: ['owner', 'admin', 'customer'],
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        )
    },
    { 
        name: 'Profile', 
        href: '/dashboard/profile', 
        roles: ['owner', 'admin', 'customer'],
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
        ) 
    },
    { 
        name: 'Service Requests', 
        href: '/dashboard/requests', 
        roles: ['owner', 'admin', 'customer'],
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
        ) 
    },
    { 
        name: 'Create Request', 
        href: '/dashboard/requests/new', 
        roles: ['customer'],
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
        )
    },
    { 
        name: 'Customers', 
        href: '/dashboard/customers', 
        roles: ['owner', 'admin'],
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
        )
    },
    { 
        name: 'Admins', 
        href: '/dashboard/admins', 
        roles: ['owner'],
        icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
        )
    },
  ];

  // Filter links based on user role
  const filteredLinks = links.filter(link => !user || link.roles.includes(user.role));

  return (
    <aside 
        className={`
            fixed top-0 left-0 h-full z-40 transition-all duration-300 ease-in-out
            bg-gradient-to-b from-gray-900 to-gray-800 text-white
            ${isOpen ? 'translate-x-0' : '-translate-x-full'}
            md:translate-x-0
            ${isOpen ? 'w-64' : 'w-20'} 
            border-r border-gray-700
        `}
    >
      <div className={`flex items-center h-16 border-b border-gray-700 bg-gray-900/50 ${isOpen ? 'justify-center' : 'justify-center px-0'}`}>
        {isOpen ? (
            <span className="text-xl font-bold bg-gradient-to-r from-lime-400 to-green-500 text-transparent bg-clip-text whitespace-nowrap">
                Alameen CCTV
            </span>
        ) : (
             <span className="text-xl font-bold bg-gradient-to-r from-lime-400 to-green-500 text-transparent bg-clip-text">
                A
            </span>
        )}
      </div>

      <nav className="mt-6 px-4 space-y-2">
        {filteredLinks.map((link) => {
             const isActive = pathname === link.href;
             return (
                <Link 
                    key={link.name} 
                    href={link.href}
                    onClick={() => isMobile && onClose()} 
                    title={link.name}
                    className={`flex items-center px-4 py-3 rounded-md transition-all duration-200 
                        ${isActive 
                            ? 'bg-gradient-to-r from-lime-600 to-green-600 shadow-lg text-white' 
                            : 'hover:bg-gray-700 text-gray-300 hover:text-white'}
                        ${!isOpen && 'justify-center'}
                    `}
                >
                    <span className="flex-shrink-0">{link.icon}</span>
                    {isOpen && <span className="ml-3 whitespace-nowrap">{link.name}</span>}
                </Link>
             );
        })}
      </nav>
      
      {isOpen && (
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-700 bg-gray-900/50">
            <div className="text-xs text-gray-500 text-center">
                &copy; 2026 Alameen
            </div>
        </div>
      )}
    </aside>
  );
}
