import { create } from 'zustand';
import axios from 'axios';

const useAuthStore = create((set) => ({
    user: null,
    loading: true,
    error: null,
    
    // Actions
    setUser: (user) => set({ user, loading: false }),
    
    setLoading: (loading) => set({ loading }),
    
    fetchUser: async () => {
        set({ loading: true, error: null });
        try {
            const res = await axios.get('/api/auth/me');
            if (res.data.user) {
                set({ user: res.data.user });
            } else {
                set({ user: null });
            }
        } catch (err) {
            console.error('Failed to fetch user:', err);
            set({ user: null, error: err.message });
        } finally {
            set({ loading: false });
        }
    },

    updateUser: (userData) => set((state) => ({
        user: { ...state.user, ...userData }
    })),

    logout: async () => {
        try {
            await axios.get('/api/auth/logout');
            set({ user: null });
        } catch (err) {
            console.error('Logout failed:', err);
        }
    }
}));

export default useAuthStore;
