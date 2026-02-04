'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';

// Sub-components for dashboards

function OwnerDashboard({ user }) {
    return (
        <div className="animate-fade-in-up">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Owner Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-lime-500 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">Manage Admins</h3>
                    <p className="mb-4 text-gray-500 text-sm">Create and view system administrators.</p>
                    <Link href="/dashboard/admins" className="inline-block bg-gradient-to-r from-lime-500 to-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">Go to Admins</Link>
                </div>
                 <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-green-500 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">All Service Requests</h3>
                    <p className="mb-4 text-gray-500 text-sm">Oversee all requests in the system.</p>
                    <Link href="/dashboard/requests" className="inline-block bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">View Requests</Link>
                </div>
                 <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-emerald-500 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">Customers Database</h3>
                    <p className="mb-4 text-gray-500 text-sm">View all registered customers.</p>
                    <Link href="/dashboard/customers" className="inline-block bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">View Customers</Link>
                </div>
            </div>
        </div>
    );
}

function AdminDashboard({ user }) {
     return (
        <div className="animate-fade-in-up">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Admin Workspace</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-lime-600 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">Service Requests</h3>
                    <p className="mb-4 text-gray-500 text-sm">Accept and manage tasks.</p>
                    <Link href="/dashboard/requests" className="inline-block bg-gradient-to-r from-lime-600 to-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">Manage Requests</Link>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-green-500 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">Customers</h3>
                    <p className="mb-4 text-gray-500 text-sm">Access customer profiles.</p>
                    <Link href="/dashboard/customers" className="inline-block bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">View Customers</Link>
                </div>
            </div>
        </div>
    );
}

function CustomerDashboard({ user }) {
     return (
        <div className="animate-fade-in-up">
             <div className="bg-gradient-to-r from-lime-600 to-green-600 rounded-xl p-8 text-white mb-8 shadow-lg">
                <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h2>
                <p className="opacity-90">We are here to help you with your security needs.</p>
                <Link href="/dashboard/requests/new" className="mt-6 inline-block bg-white text-green-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors shadow">
                    + Raise New Service Request
                 </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-lime-500">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">My Requests</h3>
                    <p className="mb-4 text-gray-500 text-sm">Track status and history.</p>
                    <Link href="/dashboard/requests" className="text-lime-600 hover:underline font-medium">View My Requests &rarr;</Link>
                </div>
                 <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500">
                    <h3 className="text-xl font-bold mb-2 text-gray-800">Support</h3>
                    <p className="mb-4 text-gray-500 text-sm">Need urgent help? Contact support.</p>
                    <span className="text-green-600 font-medium">+1 234 567 890</span>
                </div>
            </div>
        </div>
    );
}

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get('/api/auth/me');
        if (res.data.user) {
          setUser(res.data.user);
        }
      } catch (err) {
         // handled by layout primarily
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) return null; // Layout handles loading state too
  if (!user) return null;

  return (
        <>
            {user.role === 'owner' && <OwnerDashboard user={user} />}
            {user.role === 'admin' && <AdminDashboard user={user} />}
            {user.role === 'customer' && <CustomerDashboard user={user} />}
        </>
  );
}
