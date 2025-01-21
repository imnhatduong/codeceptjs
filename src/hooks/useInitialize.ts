import { useCallback, useState } from 'react';

import { useAuthStore } from '@/stores';
import { useAppState } from './useAppState';
import { checkAvailableBiometricsAtDevice } from '@/utils/biometric';
import { useBiometric } from './useBiometric';
import { useAutoLogout } from './useAuth';

export const useInitialize = () => {
  const [appIsReady, setAppIsReady] = useState(false);
  const [biometricType, setEnabledBiometric] = useAuthStore(state => [
    state.biometricType,
    state.setEnabledBiometric,
  ]);
  const { biometricValidation, getBiometric } = useBiometric();
  const [hasAuthError, setHasAuthError] = useState(false);
  const { autoLogout } = useAutoLogout();

  const prepare = async () => {
    let biometric = biometricType;

    // get biometric type of device
    if (!biometricType) {
      biometric = await getBiometric();
    }

    // check biometric is available on device
    const available = await checkAvailableBiometricsAtDevice({});
    if (!available) {
      setEnabledBiometric(false);
      setAppIsReady(true);
      return;
    }

    biometricValidation({
      type: biometric,
      onSuccess: () => {
        setAppIsReady(true);
      },
      onError: () => {
        setHasAuthError(true);
      },
    });
  };

  const logout = useCallback(() => {
    setHasAuthError(false);
    autoLogout();
  }, [autoLogout, setHasAuthError]);

  useAppState({
    onActive: prepare,
    onInactive: () => {
      setHasAuthError(false);
    },
  });

  return {
    appIsReady,
    hasAuthError,
    setHasAuthError,
    logout,
  };
};
