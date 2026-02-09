import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuthStore } from './useAuth';

export const useAuthGuard = () => {
  const router = useRouter();
  const { isAuthenticated, loadFromStorage } = useAuthStore();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  useEffect(() => {
    if (!isAuthenticated && router.pathname !== '/login' && router.pathname !== '/') {
      router.push('/login');
    }
  }, [isAuthenticated, router]);
};
