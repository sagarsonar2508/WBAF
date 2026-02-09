import { create } from 'zustand';

interface AuthState {
  token: string | null;
  businessId: string | null;
  isAuthenticated: boolean;
  setToken: (token: string) => void;
  setBusinessId: (id: string) => void;
  logout: () => void;
  loadFromStorage: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  businessId: null,
  isAuthenticated: false,

  setToken: (token: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
    }
    set({ token, isAuthenticated: !!token });
  },

  setBusinessId: (businessId: string) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('businessId', businessId);
    }
    set({ businessId });
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('businessId');
    }
    set({ token: null, businessId: null, isAuthenticated: false });
  },

  loadFromStorage: () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      const businessId = localStorage.getItem('businessId');
      set({
        token,
        businessId,
        isAuthenticated: !!token,
      });
    }
  },
}));
