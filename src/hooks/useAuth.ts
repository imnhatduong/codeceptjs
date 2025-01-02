import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useDynamic } from '@/services/dynamic/client';
import { useAuthStore, useUserStore } from '@/stores';

export const useAuth = () => {
  const { auth } = useDynamic();
  const [setUser] = useUserStore(useShallow(state => [state.setUser]));
  const [setIsAuthenticated, setToken] = useAuthStore(
    useShallow(state => [state.setIsAuthenticated, state.setToken]),
  );

  const onLoginSuccess = useCallback(() => {
    const token = auth.token;
    const user = auth.authenticatedUser;
    if (token) {
      setToken(token);
      setIsAuthenticated(true);
      if (user) {
        setUser(user);
      }
    }
  }, [auth, setIsAuthenticated, setToken, setUser]);

  return {
    onLoginSuccess,
  };
};
