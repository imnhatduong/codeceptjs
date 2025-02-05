import { useCallback, useEffect, useState } from 'react';

import { useAuthStore } from '@/stores';
import { useAppState } from './useAppState';
import { checkAvailableBiometricsAtDevice } from '@/utils/biometric';
import { useBiometric } from './useBiometric';
import { useAutoLogout } from './useAuth';

export const useInitialize = () => {
  const [appIsReady, setAppIsReady] = useState(false);
  const [
    isAuthenticated,
    isEnabledBiometric,
    biometricType,
    lastLogin,
    setEnabledBiometric,
    setLastLogin,
  ] = useAuthStore(state => [
    state.isAuthenticated,
    state.isEnabledBiometric,
    state.biometricType,
    state.lastLogin,
    state.setEnabledBiometric,
    state.setLastLogin,
  ]);
  const { biometricValidation, getBiometric } = useBiometric();
  const [hasAuthError, setHasAuthError] = useState(false);
  const { autoLogout } = useAutoLogout();

  useEffect(() => {
    prepare();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const prepare = async () => {
    let biometric = biometricType;

    // get biometric type of device
    if (!biometricType) {
      biometric = await getBiometric();
    }

    // check biometric is available on device
    const availableBiometric = await checkAvailableBiometricsAtDevice({});

    // Required user authentication if user is authenticated and last login is more than 1 hour
    const now = new Date().getTime();
    const shouldRequiredAuth =
      isAuthenticated && lastLogin && (now - lastLogin) / 60000 >= 60;

    if (!availableBiometric) {
      setEnabledBiometric(false);
    }

    if (!shouldRequiredAuth) {
      setAppIsReady(true);
      return;
    }

    // if biometric is not available, set biometric as false
    // and force user to login
    if (!availableBiometric || !isEnabledBiometric) {
      setAppIsReady(true);
      autoLogout();
    } else if (isEnabledBiometric) {
      // Validate biometric if biometric is available and user has enabled biometric
      biometricValidation({
        type: biometric,
        onSuccess: () => {
          setAppIsReady(true);
        },
        onError: () => {
          setHasAuthError(true);
        },
      });
    }
  };

  const logout = useCallback(() => {
    setHasAuthError(false);
    autoLogout();
  }, [autoLogout, setHasAuthError]);

  useAppState({
    onActive: prepare,
    onInactive: () => {
      if (hasAuthError) {
        setHasAuthError(false);
        return;
      }
      setLastLogin(Date.now());
    },
  });

  return {
    appIsReady,
    hasAuthError,
    setHasAuthError,
    logout,
  };
};
