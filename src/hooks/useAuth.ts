import { useCallback } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useDynamic } from '@/services';
import { useAuthStore, useSwapStore, useUserStore } from '@/stores';
import { UserProfile } from '@dynamic-labs/types';
import { useCreateDefiUser } from '@/apis';
import { defiSdk } from '@/configs';
import { queryClient } from '@/configs';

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
  const clearSolanaTxMode = useSwapStore(state => state.clearSolanaTxMode);
  const { mutate: createDefiUser } = useCreateDefiUser();

  const onLoginSuccess = useCallback(
    async (user?: UserProfile) => {
      const token = auth.token;
      const currentUser = user || auth.authenticatedUser;

      if (token) {
        setToken(token);
        defiSdk.setJwt(token);
      }

      if (currentUser) {
        setIsAuthenticated(true);

        if (!currentUser.newUser) {
          setIsOnboarding(false);
        } else {
          if (wallets.userWallets.length === 0) {
            setIsOnboarding(true);
            await wallets.embedded.createWallet();

            createDefiUser();
          }
        }

        setUser(currentUser);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [auth.authenticatedUser, auth.token, wallets.userWallets.length],
  );

  const onLogout = useCallback(() => {
    clearUser();
    signOut();
    clearSolanaTxMode();
    // There is a slight delay so existing entries don't get re-cached
    setTimeout(() => queryClient.clear(), 10);
    auth.logout();
  }, [auth, clearSolanaTxMode, clearUser, signOut]);

  return {
    onLogout,
    onLoginSuccess,
  };
};
