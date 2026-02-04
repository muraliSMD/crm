'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Loader from '@/components/Loader';
// ...
export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        location: '',
        landmark: '',
        password: '' 
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get('/api/auth/me');
                if (res.data.user) {
                    const u = res.data.user;
                    setUser(u);
                    setFormData({
                        name: u.name || '',
                        email: u.email || '',
                        phone: u.phone || '',
                        address: u.address || '',
                        location: u.location || '',
                        landmark: u.landmark || '',
                        password: ''
                    });
                } else {
                    router.push('/login');
                }
            } catch (err) {
               console.error(err);
               router.push('/login');
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, [router]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const payload = { ...formData };
            if (!payload.password) delete payload.password; 

            const res = await axios.patch(`/api/users/${user._id}`, payload);
            alert('Profile updated successfully');
            setUser(res.data.user);
        } catch (err) {
            console.error(err);
            alert('Failed to update profile: ' + (err.response?.data?.message || err.message));
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-8"><Loader /></div>;

    return (
        <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
            <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-8">
                <h1 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-4">My Profile</h1>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-black"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email (Cannot Change Role)</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-black bg-gray-50"
                                required
                                // Should we allow email change? Usually yes, if unique. API handles unique check.
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-black"
                            />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Location / City</label>
                            <input
                                type="text"
                                name="location"
                                placeholder="e.g. Downtown"
                                value={formData.location}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-black"
                            />
                        </div>
                        <div className="md:col-span-2">
                             <label className="block text-sm font-medium text-gray-700">Address</label>
                            <textarea
                                name="address"
                                rows="3"
                                value={formData.address}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-black"
                            />
                        </div>
                         <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Landmark</label>
                            <input
                                type="text"
                                name="landmark"
                                placeholder="e.g. Near Big Park"
                                value={formData.landmark}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-black"
                            />
                        </div>
                        <div className="md:col-span-2 border-t pt-4 mt-2">
                             <label className="block text-sm font-medium text-gray-700">Change Password (Optional)</label>
                             <input
                                type="password"
                                name="password"
                                placeholder="Leave blank to keep current password"
                                value={formData.password}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-black"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={saving}
                            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
