import { useDynamic } from '@/services/dynamic/client';
import { useEffect } from 'react';

export const useBootstrap = () => {
  const { ui } = useDynamic();

  useEffect(() => {
    ui.auth.hide();
  }, [ui]);
};
