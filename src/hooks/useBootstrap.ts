import { useDynamic } from '@/services/dynamic/client';
import { useAuthStore } from '@/stores';
import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';

export const useBootstrap = () => {
  const { ui } = useDynamic();
  const [setIsOnboarding] = useAuthStore(
    useShallow(state => [state.setIsOnboarding]),
  );

  useEffect(() => {
    setIsOnboarding(false);
  }, [setIsOnboarding]);

  useEffect(() => {
    ui.auth.hide();
  }, [ui]);
};
