'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/store/useAuthStore';

export default function AuthModal({ isOpen, onClose, initialMode = 'login' }) {
    const [mode, setMode] = useState(initialMode);
    const [formData, setFormData] = useState({
        email: '', password: '', name: '', phone: '', address: '', landmark: '', location: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const { setUser } = useAuthStore();

    useEffect(() => {
        setMode(initialMode);
        setError('');
        setFormData({ email: '', password: '', name: '', phone: '', address: '', landmark: '', location: '' });
    }, [initialMode, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            if (mode === 'login') {
                const res = await axios.post('/api/auth/login', {
                    email: formData.email,
                    password: formData.password
                });
                if (res.status === 200) {
                    setUser(res.data.user);
                    router.push('/dashboard');
                    onClose();
                }
            } else {
                // Register
                const res = await axios.post('/api/auth/register', formData);
                if (res.status === 201) {
                    // Auto login after register? Or switch to login?
                    // Let's auto login for better UX
                    const loginRes = await axios.post('/api/auth/login', {
                        email: formData.email,
                        password: formData.password
                    });
                     if (loginRes.status === 200) {
                        setUser(loginRes.data.user);
                        router.push('/dashboard');
                        onClose();
                    }
                }
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up">
                {/* Header Toggle */}
                <div className="flex border-b">
                    <button 
                        className={`flex-1 py-4 text-center font-semibold transition-colors ${mode === 'login' ? 'text-green-600 border-b-2 border-green-600 bg-green-50' : 'text-gray-500 hover:text-gray-700'}`}
                        onClick={() => setMode('login')}
                    >
                        Login
                    </button>
                    <button 
                        className={`flex-1 py-4 text-center font-semibold transition-colors ${mode === 'register' ? 'text-green-600 border-b-2 border-green-600 bg-green-50' : 'text-gray-500 hover:text-gray-700'}`}
                        onClick={() => setMode('register')}
                    >
                        Register
                    </button>
                </div>

                <div className="p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                        {mode === 'login' ? 'Welcome Back' : 'Create Account'}
                    </h2>

                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm border border-red-200">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {mode === 'register' && (
                            <div className="animate-fade-in">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input 
                                    name="name" 
                                    type="text" 
                                    required 
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none text-black"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                            <input 
                                name="email" 
                                type="email" 
                                required 
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none text-black"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input 
                                name="password" 
                                type="password" 
                                required 
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none text-black"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        {mode === 'register' && (
                            <div className="space-y-4 animate-fade-in">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                    <input 
                                        name="phone" 
                                        type="tel" 
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none text-black"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                </div>
                                 <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                    <textarea 
                                        name="address" 
                                        rows="2"
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none text-black"
                                        value={formData.address}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        )}

                        <button 
                            type="submit" 
                            disabled={loading}
                            className={`w-full py-3 rounded-lg text-white font-bold text-lg shadow-md transition-all transform active:scale-95 ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-green-600 to-lime-600 hover:shadow-lg'}`}
                        >
                            {loading ? 'Processing...' : (mode === 'login' ? 'Login' : 'Sign Up')}
                        </button>
                    </form>
                    
                     <div className="mt-6 text-center">
                        <button onClick={onClose} className="text-sm text-gray-500 hover:text-gray-800">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
