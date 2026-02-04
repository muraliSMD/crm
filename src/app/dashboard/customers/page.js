'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';

import Loader from '@/components/Loader';

export default function CustomersPage() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const res = await axios.get('/api/users?role=customer');
                setCustomers(res.data.users);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchCustomers();
    }, []);

     if (loading) return <div className="p-8"><Loader /></div>;

     return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Customers</h1>
            </div>

            <div className="bg-white p-6 rounded shadow overflow-hidden overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Requests</th> 
                             {/* Note: Total Requests is not yet aggregted in user API, keeping placeholders or skipping for now */}
                        </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                        {customers.map((cust) => (
                            <tr key={cust._id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{cust.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{cust.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{cust.phone}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">-</td> 
                            </tr>
                        ))}
                        </tbody>
                </table>
            </div>
        </div>
     );
}
