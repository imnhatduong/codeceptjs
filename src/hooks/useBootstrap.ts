import { defiSdk } from '@/configs';
import { useAuth } from '@/hooks/useAuth';
import { useDynamic } from '@/services';
import { useAuthStore } from '@/stores';
import { useCallback, useEffect } from 'react';

export const useBootstrap = () => {
  const [setIsOnboarding] = useAuthStore(state => [state.setIsOnboarding]);
  const { getExistAccount } = useAuth();

  const { auth } = useDynamic();

  useEffect(() => {
    setIsOnboarding(false);
  }, [setIsOnboarding]);

  const updateDefiSdk = useCallback(async () => {
    if (auth?.token) {
      await defiSdk.setJwt(auth?.token);
      await getExistAccount();
    }
  }, [getExistAccount, auth?.token]);

  useEffect(() => {
    updateDefiSdk();
  }, [updateDefiSdk]);
};
