'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminsPage() {
    const router = useRouter();
    const [admins, setAdmins] = useState([]);
    const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });
    const [loading, setLoading] = useState(false);

    // Edit Modal State
    const [editAdmin, setEditAdmin] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);

    useEffect(() => {
        const fetchAdmins = async () => {
            try {
                const res = await axios.get('/api/users?role=admin');
                setAdmins(res.data.users);
            } catch (err) {
                console.error(err);
                // if unauthorized, maybe redirect
            }
        };
        fetchAdmins();
    }, []);

    const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value});

    const handleCreateAdmin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post('/api/users', { ...formData });
            setAdmins([res.data.user, ...admins]);
            setFormData({ name: '', email: '', password: '', phone: '' });
            alert('Admin created successfully');
        } catch (err) {
            alert('Error creating admin: ' + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    }

    const handleDelete = async (id) => {
        if(!confirm('Are you sure you want to delete this admin?')) return;
        try {
            await axios.delete(`/api/users/${id}`);
            setAdmins(admins.filter(a => a._id !== id));
        } catch (err) {
            alert('Delete failed');
        }
    }

    const handleToggleStatus = async (admin) => {
        try {
            const newStatus = !admin.isActive;
            const res = await axios.patch(`/api/users/${admin._id}`, { isActive: newStatus });
            setAdmins(admins.map(a => a._id === admin._id ? { ...a, isActive: newStatus } : a));
        } catch (err) {
            alert('Status update failed');
        }
    }

    const openEditModal = (admin) => {
        setEditAdmin({ ...admin, password: '' }); // Don't show hash, empty for no-change
        setShowEditModal(true);
    }

    const handleUpdateAdmin = async (e) => {
        e.preventDefault();
        try {
            const payload = { 
                name: editAdmin.name, 
                email: editAdmin.email, 
                phone: editAdmin.phone 
            };
            if(editAdmin.password) payload.password = editAdmin.password;

            const res = await axios.patch(`/api/users/${editAdmin._id}`, payload);
            setAdmins(admins.map(a => a._id === editAdmin._id ? res.data.user : a));
            setShowEditModal(false);
            setEditAdmin(null);
        } catch (err) {
            alert('Update failed');
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Manage Admins</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Create Form */}
                <div className="lg:col-span-1 bg-white p-6 rounded shadow h-fit">
                    <h2 className="text-lg font-bold mb-4 text-black">Create New Admin</h2>
                    <form onSubmit={handleCreateAdmin} className="space-y-4">
                        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} className="w-full border p-2 rounded text-black" required />
                        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="w-full border p-2 rounded text-black" required />
                        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="w-full border p-2 rounded text-black" required />
                        <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} className="w-full border p-2 rounded text-black" />
                        <button type="submit" disabled={loading} className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
                            {loading ? 'Creating...' : 'Create Admin'}
                        </button>
                    </form>
                </div>

                {/* List */}
                <div className="lg:col-span-2 bg-white p-6 rounded shadow">
                    <h2 className="text-lg font-bold mb-4 text-black">Existing Admins</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                             <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name/Email</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                             </thead>
                             <tbody className="divide-y divide-gray-200">
                                {admins.map(admin => (
                                    <tr key={admin._id}>
                                        <td className="px-4 py-3">
                                            <div className="text-sm font-medium text-gray-900">{admin.name}</div>
                                            <div className="text-sm text-gray-500">{admin.email}</div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <button 
                                                onClick={() => handleToggleStatus(admin)}
                                                className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${admin.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                                            >
                                                {admin.isActive ? 'Active' : 'Disabled'}
                                            </button>
                                        </td>
                                        <td className="px-4 py-3 text-sm font-medium space-x-2">
                                            <button onClick={() => openEditModal(admin)} className="text-lime-600 hover:text-lime-900">Edit</button>
                                            <button onClick={() => handleDelete(admin._id)} className="text-red-600 hover:text-red-900">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                             </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            {showEditModal && editAdmin && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
                        <h2 className="text-lg font-bold mb-4 text-black">Edit Admin</h2>
                        <form onSubmit={handleUpdateAdmin} className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-700">Name</label>
                                <input 
                                    className="w-full border p-2 rounded text-black" 
                                    value={editAdmin.name} 
                                    onChange={e => setEditAdmin({...editAdmin, name: e.target.value})} 
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-700">Email</label>
                                <input 
                                    className="w-full border p-2 rounded text-black" 
                                    value={editAdmin.email} 
                                    onChange={e => setEditAdmin({...editAdmin, email: e.target.value})} 
                                />
                            </div>
                             <div>
                                <label className="block text-sm text-gray-700">Phone</label>
                                <input 
                                    className="w-full border p-2 rounded text-black" 
                                    value={editAdmin.phone || ''} 
                                    onChange={e => setEditAdmin({...editAdmin, phone: e.target.value})} 
                                />
                            </div>
                             <div>
                                <label className="block text-sm text-gray-700">New Password (leave blank to keep)</label>
                                <input 
                                    type="password"
                                    className="w-full border p-2 rounded text-black" 
                                    value={editAdmin.password} 
                                    onChange={e => setEditAdmin({...editAdmin, password: e.target.value})} 
                                />
                            </div>
                            <div className="flex justify-end gap-2 mt-4">
                                <button type="button" onClick={() => setShowEditModal(false)} className="px-4 py-2 border rounded text-gray-600">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
