import { defiSdk } from '@/configs';
import { useAuth } from '@/hooks/useAuth';
import { useAuthStore } from '@/stores';
import { useCallback, useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';

export const useBootstrap = () => {
  const [setIsOnboarding, token] = useAuthStore(
    useShallow(state => [state.setIsOnboarding, state.token]),
  );
  const { getAccount } = useAuth();

  useEffect(() => {
    setIsOnboarding(false);
  }, [setIsOnboarding]);

  const updateDefiSdk = useCallback(async () => {
    if (token) {
      await defiSdk.setJwt(token);
      await getAccount();
    }
  }, [getAccount, token]);

  useEffect(() => {
    updateDefiSdk();
  }, [updateDefiSdk]);
};
