import { useAuthStore } from '@/stores';
import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';

export const useBootstrap = () => {
  const [setIsOnboarding] = useAuthStore(
    useShallow(state => [state.setIsOnboarding]),
  );

  useEffect(() => {
    setIsOnboarding(false);
  }, [setIsOnboarding]);
};
