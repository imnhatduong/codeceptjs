import { defiSdk } from '@/configs';
import { useAuthStore } from '@/stores';
import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';

export const useBootstrap = () => {
  const [setIsOnboarding, token] = useAuthStore(
    useShallow(state => [state.setIsOnboarding, state.token]),
  );

  useEffect(() => {
    setIsOnboarding(false);
  }, [setIsOnboarding]);

  useEffect(() => {
    if (token) {
      defiSdk.setJwt(token);
    }
  }, [token]);
};
