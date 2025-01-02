import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useDynamic } from '@/services/dynamic/client';
import { useAuthStore, useUserStore } from '@/stores';

export const useAuth = () => {
  const { auth } = useDynamic();
  const [setUser, clearUser] = useUserStore(
    useShallow(state => [state.setUser, state.clearUser]),
  );
  const [setIsAuthenticated, setToken, setIsOnboarding, signOut] = useAuthStore(
    useShallow(state => [
      state.setIsAuthenticated,
      state.setToken,
      state.setIsOnboarding,
      state.signOut,
    ]),
  );

  const onLoginSuccess = useCallback(() => {
    const token = auth.token;
    const user = auth.authenticatedUser;
    if (token) {
      setToken(token);
      setIsAuthenticated(true);
      setIsOnboarding(!!user?.newUser);
      if (user) {
        setUser(user);
      }
    }
  }, [
    auth.authenticatedUser,
    auth.token,
    setIsAuthenticated,
    setIsOnboarding,
    setToken,
    setUser,
  ]);

  const onLogout = useCallback(() => {
    clearUser();
    signOut();
    auth.logout();
  }, [auth, clearUser, signOut]);

  return {
    onLogout,
    onLoginSuccess,
  };
};
