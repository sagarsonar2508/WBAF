import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuthStore } from './useAuth';

export const usePublicOnly = () => {
  const router = useRouter();
  const { loadFromStorage, isAuthenticated } = useAuthStore();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  useEffect(() => {
    if (isAuthenticated && (router.pathname === '/login' || router.pathname === '/')) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);
};
