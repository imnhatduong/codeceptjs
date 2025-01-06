import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useDynamic } from '@/services/dynamic/client';
import { useAuthStore, useUserStore } from '@/stores';
import { UserProfile } from '@dynamic-labs/types';
import { useCreateDefiUser } from '@/apis';

export const useAuth = () => {
  const { auth, wallets } = useDynamic();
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
  const { mutate: createDefiUser } = useCreateDefiUser();

  const onLoginSuccess = useCallback(
    async (user?: UserProfile) => {
      const token = auth.token;
      const currentUser = user || auth.authenticatedUser;

      if (token) {
        setToken(token);
      }

      if (currentUser) {
        setIsAuthenticated(true);

        if (currentUser.newUser && wallets.userWallets.length === 0) {
          await wallets.embedded.createWallet();
          setUser(currentUser);

          setIsOnboarding(!!currentUser.newUser);
          createDefiUser();
        } else {
          setIsOnboarding(!!currentUser.newUser);
          setUser(currentUser);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [auth.authenticatedUser, auth.token, wallets.userWallets.length],
  );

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
