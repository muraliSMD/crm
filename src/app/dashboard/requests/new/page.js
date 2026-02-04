'use client';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NewRequestPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    mainCategory: '',
    subCategory: '',
    issueDescription: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/requests', formData);
      router.push('/dashboard/requests');
    } catch (error) {
      console.error('Error submitting request:', error);
      alert('Failed to submit request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      <div className="w-full max-w-2xl bg-white p-8 rounded-lg shadow">
         <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800">New Service Request</h1>
            <Link href="/dashboard" className="text-lime-600 hover:underline">Cancel</Link>
         </div>

        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700">Main Category</label>
                <input
                    type="text"
                    name="mainCategory"
                     placeholder="e.g. Camera, DVR, Wiring"
                    value={formData.mainCategory}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-lime-500 focus:border-lime-500 text-black"
                    required
                />
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700">Sub Category</label>
                <input
                    type="text"
                    name="subCategory"
                    placeholder="e.g. No Signal, Blurry, Broken"
                    value={formData.subCategory}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-lime-500 focus:border-lime-500 text-black"
                    required
                />
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700">Issue Description</label>
                <textarea
                    name="issueDescription"
                    rows="4"
                     placeholder="Describe the problem in detail..."
                    value={formData.issueDescription}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-lime-500 focus:border-lime-500 text-black"
                    required
                />
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700">Address (if different from profile)</label>
                 <textarea
                    name="address"
                    rows="2"
                    value={formData.address}
                    onChange={handleChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-lime-500 focus:border-lime-500 text-black"
                />
            </div>
            
            <button
                type="submit"
                disabled={loading}
                className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none ${loading ? 'opacity-50' : ''}`}
            >
                {loading ? 'Submitting...' : 'Submit Request'}
            </button>
        </form>
      </div>
    </div>
  );
}
