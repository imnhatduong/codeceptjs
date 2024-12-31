import { useAuthStore } from '@/stores';
import { useShallow } from 'zustand/react/shallow';
import * as LocalAuthentication from 'expo-local-authentication';
import { useState } from 'react';

export enum EResult {
  CANCELLED = 'CANCELLED',
  DISABLED = 'DISABLED',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS',
}

export type BiometricsInfo = {
  title: string;
  desc: string;
};

type BiometricMaps = {
  [K in LocalAuthentication.AuthenticationType]?: BiometricsInfo;
};

export const biometricMaps: BiometricMaps = {
  [LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION]: {
    title: 'Face ID',
    desc: 'Use your face to unlock the app with ease.',
  },
  [LocalAuthentication.AuthenticationType.FINGERPRINT]: {
    title: 'Touch ID',
    desc: 'Use your fingerprint to unlock the app with ease.',
  },
};

export const useBiometric = () => {
  const [setEnabledBiometric, setBiometricType] = useAuthStore(
    useShallow(state => [state.setEnabledBiometric, state.setBiometricType]),
  );
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<EResult>();

  const checkSupportedAuthentication = async () => {
    const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
    if (types && types.length) {
      let type;

      if (
        types.find(
          it =>
            it === LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION,
        )
      ) {
        type = LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION;
      } else if (
        types.find(
          it => it === LocalAuthentication.AuthenticationType.FINGERPRINT,
        )
      ) {
        type = LocalAuthentication.AuthenticationType.FINGERPRINT;
      }

      if (type) {
        setBiometricType(type);
      }
    }
  };

  const authenticate = async (type: LocalAuthentication.AuthenticationType) => {
    if (loading) {
      return;
    }

    setLoading(true);
    const biometricInfo = biometricMaps[type];

    try {
      const results = await LocalAuthentication.authenticateAsync({
        promptMessage: biometricInfo?.title,
        fallbackLabel: biometricInfo?.desc,
      });

      if (results.success) {
        setResult(EResult.SUCCESS);
        setEnabledBiometric(true);
      } else if (results.error === 'unknown') {
        setResult(EResult.DISABLED);
      } else if (
        results.error === 'user_cancel' ||
        results.error === 'system_cancel' ||
        results.error === 'app_cancel'
      ) {
        setResult(EResult.CANCELLED);
      }
    } catch (error) {
      setResult(EResult.ERROR);
    }

    setLoading(false);

    return result;
  };

  return {
    authenticate,
    checkSupportedAuthentication,
  };
};
