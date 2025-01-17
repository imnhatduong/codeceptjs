import { useState } from 'react';
import { Alert } from 'react-native';

import { useAuthStore } from '@/stores';
import { useAppState } from './useAppState';
import { checkAvailableBiometricsAtDevice } from '@/utils/biometric';
import { useAutoLogout } from './useAuth';
import { useBiometric } from './useBiometric';

export const useInitialize = () => {
  const [appIsReady, setAppIsReady] = useState(false);
  const [biometricType, setEnabledBiometric] = useAuthStore(state => [
    state.biometricType,
    state.setEnabledBiometric,
  ]);
  const { autoLogout } = useAutoLogout();
  const { biometricValidation, getBiometric } = useBiometric();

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
        Alert.alert(
          'Authentication failed.',
          'Please log in with your email or social account.',
          [{ text: 'OK', onPress: autoLogout }],
        );
      },
    });
  };

  useAppState({
    onActive: prepare,
  });

  return {
    appIsReady,
  };
};
